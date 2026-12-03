/**
 * ==============================================================================
 * Controller: Trip Operations & Route Optimization (MVC Architecture)
 * ==============================================================================
 * Manages trip dispatches, Node.js stream-based CSV exports, Mongoose populate,
 * and logistics route optimization algorithms.
 */

const Trip = require('../models/Trip');
const { dispatchEvents, appendDispatchLog, streamTripsAsCSV } = require('../core/fsStreamManager');
const fleetController = require('./fleet.controller');
const { getEffectiveConfig } = require('../config/logisticsConfig');
const RouteEngine = require('../services/RouteEngine');
const FleetRecommendationEngine = require('../services/FleetRecommendationEngine');
const SavingsCalculationEngine = require('../services/SavingsCalculationEngine');
const AssignmentValidationEngine = require('../services/AssignmentValidationEngine');

// In-Memory Fallback Trips
const inMemoryTrips = [];

const optimizationLogs = [];

async function getActiveTripsSnapshot() {
  try {
    const dbTrips = await Trip.find({ status: { $in: ['Assigned', 'In-Transit', 'In Transit'] } });
    if (dbTrips && dbTrips.length > 0) {
      return [...dbTrips.map((t) => t.toObject()), ...inMemoryTrips];
    }
  } catch (e) {}
  return [...inMemoryTrips];
}

// 1. Get all trips with populated relations (GET /api/trips)
exports.getAllTrips = async (req, res, next) => {
  try {
    try {
      const trips = await Trip.find().withFullDetails();
      return res.json({
        success: true,
        source: 'MongoDB Mongoose Model (Populated)',
        count: trips.length,
        trips,
        data: trips
      });
    } catch (e) {
      console.warn('[Trip Controller] MongoDB fetch error, using fallback:', e.message);
    }

    res.json({
      success: true,
      source: 'In-Memory Trips',
      count: inMemoryTrips.length,
      trips: inMemoryTrips,
      data: inMemoryTrips
    });
  } catch (err) {
    next(err);
  }
};

// 2. Dispatch a new trip (POST /api/trips or /api/trips/dispatch)
exports.createTrip = async (req, res, next) => {
  try {
    const vehicleId = req.body.vehicleId || req.body.vehicleCustomId || 'bharatbenz-1617r';
    const driverName = req.body.driverName || req.body.clientName || 'Assigned Logistics Driver';
    const origin = req.body.origin || 'New Delhi Central Hub';
    const destination = req.body.destination || 'Mumbai Nhava Sheva Terminal';
    const waypoints = req.body.waypoints || req.body.stops || [];
    const distanceKm = Number(req.body.distanceKm) || 1250;
    const tollCost = Number(req.body.tollCost) || 2850;

    const tripCode = `TRIP-${Date.now().toString().slice(-6)}`;
    const tripData = {
      tripCode,
      origin,
      destination,
      vehicleCustomId: vehicleId,
      driverName,
      status: 'In-Transit',
      distanceKm,
      estimatedTollCost: tollCost,
      fuelSavedPercentage: 14.5,
      waypoints
    };

    try {
      const newTrip = new Trip(tripData);
      await newTrip.save();

      dispatchEvents.emit('tripDispatched', tripData);
      await appendDispatchLog(tripData);

      return res.status(201).json({
        success: true,
        message: 'Trip successfully dispatched and saved to MongoDB.',
        trip: newTrip,
        data: newTrip
      });
    } catch (mongoErr) {
      dispatchEvents.emit('tripDispatched', tripData);
      await appendDispatchLog(tripData);
      const fallback = { ...tripData, _id: `mem-${Date.now()}`, id: tripCode };
      inMemoryTrips.unshift(fallback);

      return res.status(201).json({
        success: true,
        message: 'Trip dispatched (Fallback Cache).',
        trip: fallback,
        data: fallback
      });
    }
  } catch (err) {
    next(err);
  }
};

// 3. Export trips as streaming CSV (GET /api/trips/export/csv)
exports.exportTripsCsv = async (req, res, next) => {
  try {
    let dataset = inMemoryTrips;
    try {
      const dbTrips = await Trip.find();
      if (dbTrips && dbTrips.length > 0) dataset = dbTrips;
    } catch (e) {}

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="rido-trips-${Date.now()}.csv"`);
    res.setHeader('Transfer-Encoding', 'chunked');

    streamTripsAsCSV(dataset, res);
  } catch (err) {
    next(err);
  }
};

// 4. Centralized Route, Fleet Recommendation, Cost & Savings Optimization
//    (POST /api/optimize-route or /api/trips/optimize)
exports.optimizeRoute = async (req, res, next) => {
  try {
    const {
      origin,
      destination,
      stops = [],
      waypoints = [],
      cargoWeightKg = 1500,
      cargoType = 'General Cargo',
      distanceKm,
      osrmDistanceMeters,
      osrmDurationSeconds,
      osrmDurationMinutes,
      durationSeconds,
      durationMinutes,
      durationProvider,
      provider,
      fallbackSpeedKmh,
      tolls = [],
      tollEstimate = null,
      pricingConfig = {},
      fleet = null,
      preferredVehicleId = null,
      extendedSearch = false,
      stopDwellMinutes,
      loadingUnloadingMinutes,
      driverBreakMinutes,
      configuredDelayMinutes
    } = req.body;

    const rawWaypoints = Array.isArray(stops) && stops.length > 0 ? stops : (Array.isArray(waypoints) ? waypoints : []);

    // 1. Route Summary (OSRM actual duration prioritized over clearly-labeled fallback)
    const routeSummary = RouteEngine.calculateRouteSummary(
      {
        origin: origin || 'Ludhiana Central Cargo Hub',
        destination: destination || 'Delhi Central Hub',
        stops: rawWaypoints,
        waypoints: Array.isArray(waypoints) ? waypoints : [],
        distanceKm,
        osrmDistanceMeters,
        osrmDurationSeconds,
        osrmDurationMinutes,
        durationSeconds,
        durationMinutes,
        durationProvider: durationProvider || provider,
        fallbackSpeedKmh,
        tolls,
        stopDwellMinutes,
        loadingUnloadingMinutes,
        driverBreakMinutes,
        configuredDelayMinutes
      },
      pricingConfig
    );

    // 2. Load unified live fleet & active trips so optimize and assign share identical availability state
    const activeTrips = await getActiveTripsSnapshot();
    const roster = await fleetController.getMarketplaceRoster(fleet);

    // 3. Evaluate & score compliant fleet + drivers
    const recommendation = FleetRecommendationEngine.evaluateAndRankFleet({
      fleet: roster,
      routeSummary,
      cargoWeightKg: Number(cargoWeightKg) || 0,
      cargoType,
      pricingConfig,
      activeTrips,
      tollEstimate,
      preferredVehicleId,
      extendedSearch: Boolean(extendedSearch)
    });

    // 4. Dynamic Savings against explicit baseline
    const savings = SavingsCalculationEngine.calculateSavings(
      recommendation.bestRecommendation,
      recommendation.suitableVehicles,
      routeSummary,
      pricingConfig
    );

    const best = recommendation.bestRecommendation;
    const bestCosts = best ? best.costs : null;

    // 5. Preserve backward-compatible route & economics keys for existing callers/tests
    const unoptimizedBaselineKm = Number((routeSummary.distanceKm * 1.15).toFixed(1));
    const distanceSavedKm = Number(Math.max(0, unoptimizedBaselineKm - routeSummary.distanceKm).toFixed(1));
    const routeDetails = {
      origin: routeSummary.origin,
      destination: routeSummary.destination,
      waypointSequence: rawWaypoints.map((w, idx) => ({
        stop: idx + 1,
        name: typeof w === 'string' ? w : (w.name || `Waypoint ${idx + 1}`),
        etaMins: Math.round(((idx + 1) / (rawWaypoints.length + 1)) * routeSummary.totalDurationMinutes)
      })),
      optimizedDistanceKm: routeSummary.distanceKm,
      baselineDistanceKm: unoptimizedBaselineKm,
      distanceSavedKm,
      estimatedDurationHours: routeSummary.totalDurationHours,
      drivingMinutes: routeSummary.drivingMinutes,
      totalDurationMinutes: routeSummary.totalDurationMinutes,
      drivingFormatted: routeSummary.drivingFormatted,
      totalDurationFormatted: routeSummary.totalDurationFormatted
    };

    const appliedConfig = getEffectiveConfig(pricingConfig).costs;

    const result = {
      success: true,
      id: `RIDO-OPT-${Date.now()}`,
      timestamp: new Date().toISOString(),
      distanceKm: routeSummary.distanceKm,
      routeSummary,
      route: routeDetails,
      optimizedRoute: routeDetails,
      suitableVehicles: recommendation.suitableVehicles,
      bestRecommendation: recommendation.bestRecommendation,
      ineligibleVehicles: recommendation.ineligibleVehicles,
      allEvaluatedCount: recommendation.allEvaluatedCount,
      savings,
      appliedConfig,
      economics: {
        totalCostInr: bestCosts ? bestCosts.totalTripCost : 0,
        fuelCostInr: bestCosts ? bestCosts.energyCost : 0,
        energyCostInr: bestCosts ? bestCosts.energyCost : 0,
        fastagTollInr: bestCosts ? bestCosts.tollCost : 0,
        driverBattaInr: bestCosts ? bestCosts.driverAllowance : 0,
        driverAllowanceInr: bestCosts ? bestCosts.driverAllowance : 0,
        maintenanceCostInr: bestCosts ? bestCosts.maintenanceCost : 0,
        driverEarningsInr: bestCosts ? bestCosts.driverEarnings : 0,
        operationalOverheadInr: bestCosts ? bestCosts.operationalOverhead : 0,
        costSavingsInr: savings.savingsInr,
        savingsPercentage: savings.savingsPercentage,
        baselineLabel: savings.baselineLabel,
        co2AbatementKg: bestCosts ? Number((routeSummary.distanceKm * 0.25 - bestCosts.co2Kg).toFixed(1)) : 0
      }
    };

    optimizationLogs.unshift(result);
    if (optimizationLogs.length > 50) optimizationLogs.pop();

    res.json(result);
  } catch (err) {
    next(err);
  }
};

// 4b. Get centralized pricing & logistics defaults (GET /api/trips/config)
exports.getLogisticsConfig = (req, res) => {
  res.json({
    success: true,
    config: getEffectiveConfig()
  });
};

// 4c. Validated Driver & Vehicle Assignment (POST /api/trips/assign)
exports.assignTrip = async (req, res, next) => {
  try {
    const {
      vehicleId,
      driverId,
      origin,
      destination,
      stops = [],
      waypoints = [],
      cargoWeightKg = 0,
      cargoType = 'General Cargo',
      distanceKm,
      osrmDurationSeconds,
      osrmDurationMinutes,
      durationProvider,
      tollEstimate = null,
      pricingConfig = {},
      fleet = null,
      tripCode = null
    } = req.body;

    const activeTrips = await getActiveTripsSnapshot();
    const roster = await fleetController.getMarketplaceRoster(fleet);

    const validation = AssignmentValidationEngine.validateAndPrepareAssignment({
      vehicleId,
      driverId,
      origin,
      destination,
      stops,
      waypoints,
      cargoWeightKg,
      cargoType,
      routeInput: {
        distanceKm,
        osrmDurationSeconds,
        osrmDurationMinutes,
        durationProvider
      },
      pricingConfig,
      tollEstimate,
      fleet: roster,
      activeTrips,
      tripCode
    });

    if (!validation.valid) {
      return res.status(validation.statusCode || 400).json({
        success: false,
        code: validation.code,
        message: validation.message,
        errors: validation.errors
      });
    }

    const tripData = validation.tripRecord;

    // Atomically update vehicle & driver availability state
    const updatedVehicle = await fleetController.updateRosterVehicleState(tripData.vehicleId, validation.vehicleUpdates);

    try {
      const newTrip = new Trip({
        ...tripData,
        waypoints: (Array.isArray(stops) ? stops : []).map((s, idx) => ({
          id: s.id || `STP-${idx + 1}`,
          customer: s.customer || s.name || `Stop ${idx + 1}`,
          address: s.address || s.name || cleanStr(destination),
          lat: Number(s.lat) || 28.6139,
          lng: Number(s.lng) || 77.2090,
          weightKg: Number(s.weight || s.weightKg || 0),
          status: 'Pending'
        }))
      });
      await newTrip.save();
    } catch (mongoErr) {
      inMemoryTrips.unshift({ ...tripData, _id: `mem-${Date.now()}`, id: tripData.tripCode });
    }

    dispatchEvents.emit('tripDispatched', tripData);
    await appendDispatchLog(tripData);

    return res.status(201).json({
      success: true,
      message: `Trip ${tripData.tripCode} assigned to ${tripData.driverName} (${tripData.vehicleName}).`,
      trip: tripData,
      data: tripData,
      vehicle: updatedVehicle
    });
  } catch (err) {
    next(err);
  }
};

function cleanStr(v) {
  return String(v || '').trim() || 'Hub';
}

// 4d. Complete / Release an assigned trip (POST /api/trips/:tripCode/complete)
exports.completeTrip = async (req, res, next) => {
  try {
    const { tripCode } = req.params;
    const upper = String(tripCode || '').toUpperCase();
    let releasedVehicleId = null;

    const memTrip = inMemoryTrips.find((t) => String(t.tripCode || t.tripId || '').toUpperCase() === upper);
    if (memTrip) {
      memTrip.status = 'Completed';
      releasedVehicleId = memTrip.vehicleId || memTrip.vehicleCustomId;
    }

    try {
      const dbTrip = await Trip.findOneAndUpdate(
        { tripCode: upper },
        { $set: { status: 'Completed' } },
        { new: true }
      );
      if (dbTrip) {
        releasedVehicleId = releasedVehicleId || dbTrip.vehicleCustomId;
      }
    } catch (e) {}

    if (releasedVehicleId) {
      await fleetController.updateRosterVehicleState(releasedVehicleId, {
        status: 'available',
        driverStatus: 'available',
        activeTripCode: null
      });
    }

    return res.json({
      success: true,
      message: `Trip ${upper} marked Completed.`,
      releasedVehicleId
    });
  } catch (err) {
    next(err);
  }
};

// Google Encoded Polyline Algorithm Format decoder
function decodePolyline(encoded) {
  if (!encoded) return [];
  const points = [];
  let index = 0, len = encoded.length;
  let lat = 0, lng = 0;

  while (index < len) {
    let b, shift = 0, result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlat = ((result & 1) ? ~(result >> 1) : (result >> 1));
    lat += dlat;

    shift = 0;
    result = 0;
    do {
      b = encoded.charCodeAt(index++) - 63;
      result |= (b & 0x1f) << shift;
      shift += 5;
    } while (b >= 0x20);
    const dlng = ((result & 1) ? ~(result >> 1) : (result >> 1));
    lng += dlng;

    points.push([lat / 1e5, lng / 1e5]);
  }
  return points;
}

// 5. Query Official Google Routes API v2 (POST /api/trips/google-directions)
exports.getGoogleDirections = async (req, res, next) => {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    const { waypoints } = req.body;

    if (!apiKey || apiKey.trim() === '' || apiKey.includes('YOUR_GOOGLE')) {
      return res.json({
        success: false,
        hasGoogleKey: false,
        message: 'GOOGLE_MAPS_API_KEY is not configured in .env. Falling back to calibrated OSRM + NHAI engine.'
      });
    }

    if (!waypoints || !Array.isArray(waypoints) || waypoints.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'At least origin and destination waypoints are required.'
      });
    }

    const origin = waypoints[0];
    const destination = waypoints[waypoints.length - 1];
    const intermediates = waypoints.slice(1, -1).map(wp => ({
      location: {
        latLng: {
          latitude: Number(wp.lat),
          longitude: Number(wp.lng)
        }
      }
    }));

    const googleBody = {
      origin: {
        location: {
          latLng: {
            latitude: Number(origin.lat),
            longitude: Number(origin.lng)
          }
        }
      },
      destination: {
        location: {
          latLng: {
            latitude: Number(destination.lat),
            longitude: Number(destination.lng)
          }
        }
      },
      intermediates: intermediates.length > 0 ? intermediates : undefined,
      travelMode: "DRIVE",
      routingPreference: "TRAFFIC_AWARE",
      extraComputations: ["TOLLS"],
      units: "METRIC"
    };

    const googleRes = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline,routes.legs,routes.travelAdvisory.tollInfo"
      },
      body: JSON.stringify(googleBody)
    });

    if (!googleRes.ok) {
      const errText = await googleRes.text();
      console.warn("[Google Routes API Error]:", errText);
      return res.json({
        success: false,
        hasGoogleKey: true,
        error: errText,
        message: 'Google Routes API error. Falling back to calibrated local routing engine.'
      });
    }

    const data = await googleRes.json();
    const route = data.routes && data.routes[0];
    if (!route) {
      return res.json({
        success: false,
        hasGoogleKey: true,
        message: 'No route found by Google Routes API.'
      });
    }

    const distanceKm = Number(((route.distanceMeters || 0) / 1000).toFixed(1));
    const durationSeconds = parseInt(route.duration || "0", 10);
    const durationMinutes = Math.round(durationSeconds / 60);

    // Parse Google FASTag Toll Information
    let tollCost = 0;
    let tollCurrency = 'INR';
    if (route.travelAdvisory && route.travelAdvisory.tollInfo && route.travelAdvisory.tollInfo.estimatedPrice) {
      const prices = route.travelAdvisory.tollInfo.estimatedPrice;
      if (prices && prices.length > 0) {
        tollCost = Number(prices[0].units || 0);
        tollCurrency = prices[0].currencyCode || 'INR';
      }
    }

    const coordinates = decodePolyline(route.polyline?.encodedPolyline);

    return res.json({
      success: true,
      hasGoogleKey: true,
      provider: "Google Maps Platform (Routes API v2)",
      distanceKm,
      distanceMeters: route.distanceMeters,
      durationMinutes,
      durationSeconds,
      tollCost,
      tollCurrency,
      coordinates,
      legs: route.legs || [],
      calculatedAt: Date.now()
    });
  } catch (err) {
    console.error("[getGoogleDirections exception]:", err);
    res.json({
      success: false,
      hasGoogleKey: true,
      error: err.message,
      message: 'Failed to connect to Google Routes API.'
    });
  }
};

exports.getOptimizationLogs = () => optimizationLogs;
