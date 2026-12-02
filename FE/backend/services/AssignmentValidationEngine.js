/**
 * ==============================================================================
 * AssignmentValidationEngine — Pre-Dispatch Validation & Atomic State Mutation
 * ==============================================================================
 * Validates before assigning:
 *   1. Route origin & destination validity
 *   2. Duplicate assignment prevention
 *   3. Vehicle existence & availability
 *   4. Driver availability & non-overlap
 *   5. Cargo payload capacity check
 *   6. Cargo type & route suitability check
 *   7. Deterministic recalculation of final route & trip cost
 */

const { getEffectiveConfig, sanitizePositiveNumber } = require('../config/logisticsConfig');
const { calculateRouteSummary } = require('./RouteEngine');
const { calculateVehicleCost } = require('./CostCalculationEngine');
const { checkVehicleEligibility, normalizeVehicleRecord } = require('./FleetRecommendationEngine');
const { ACTIVE_TRIP_STATUSES } = require('./DriverMatchingEngine');

function validateAndPrepareAssignment({
  vehicleId,
  driverId,
  origin,
  destination,
  stops = [],
  waypoints = [],
  cargoWeightKg = 0,
  cargoType = 'General Cargo',
  routeInput = {},
  pricingConfig = {},
  tollEstimate = null,
  fleet = [],
  activeTrips = [],
  tripCode = null
}) {
  const errors = [];

  const cleanOrigin = String(origin || '').trim();
  const cleanDest = String(destination || '').trim();
  if (!cleanOrigin || !cleanDest) {
    return {
      valid: false,
      statusCode: 400,
      code: 'INVALID_ROUTE',
      message: 'Origin and destination are required before assigning a vehicle.',
      errors: ['Origin and destination are required.']
    };
  }

  if (!vehicleId) {
    return {
      valid: false,
      statusCode: 400,
      code: 'VEHICLE_REQUIRED',
      message: 'Please select a valid vehicle to assign.',
      errors: ['Vehicle ID is required.']
    };
  }

  const normalizedFleet = (Array.isArray(fleet) ? fleet : []).map(normalizeVehicleRecord);
  const rawVehicle = (Array.isArray(fleet) ? fleet : []).find(
    (v) =>
      String(v.id) === String(vehicleId) ||
      String(v.customId) === String(vehicleId) ||
      String(v._id) === String(vehicleId) ||
      String(v.registrationNumber) === String(vehicleId) ||
      String(v.plate) === String(vehicleId)
  );

  if (!rawVehicle) {
    return {
      valid: false,
      statusCode: 404,
      code: 'VEHICLE_NOT_FOUND',
      message: `Selected vehicle '${vehicleId}' does not exist in fleet roster.`,
      errors: [`Vehicle '${vehicleId}' not found.`]
    };
  }

  const vehicle = normalizeVehicleRecord(rawVehicle);
  const safeWeight = sanitizePositiveNumber(cargoWeightKg, NaN);
  if (!Number.isFinite(safeWeight) || safeWeight < 0) {
    return {
      valid: false,
      statusCode: 400,
      code: 'INVALID_CARGO_WEIGHT',
      message: 'Cargo weight must be a valid non-negative number in kg.',
      errors: ['Invalid cargo weight.']
    };
  }

  // Prevent duplicate assignment for same tripCode or same vehicle/driver/corridor
  if (tripCode) {
    const duplicateCode = (Array.isArray(activeTrips) ? activeTrips : []).some(
      (t) => t && String(t.tripCode || t.tripId || '').toUpperCase() === String(tripCode).toUpperCase()
    );
    if (duplicateCode) {
      return {
        valid: false,
        statusCode: 409,
        code: 'DUPLICATE_TRIP',
        message: `Trip '${tripCode}' has already been assigned.`,
        errors: [`Duplicate trip code '${tripCode}'.`]
      };
    }
  }

  const routeSummary = calculateRouteSummary(
    {
      origin: cleanOrigin,
      destination: cleanDest,
      stops,
      waypoints,
      ...routeInput
    },
    pricingConfig
  );

  // Override driverId if explicitly passed & different check
  const effectiveVehicle = driverId ? { ...vehicle, driverId } : vehicle;

  const cargoRules = getEffectiveConfig(pricingConfig).cargoTypes;
  const eligibility = checkVehicleEligibility({
    vehicle: effectiveVehicle,
    routeSummary,
    cargoWeightKg: safeWeight,
    cargoType,
    cargoRules,
    activeTrips,
    extendedSearch: true
  });

  if (!eligibility.eligible) {
    const isConflict = eligibility.exclusionReasons.some(
      (r) => r.includes('not available') || r.includes('already') || r.includes('currently')
    );
    return {
      valid: false,
      statusCode: isConflict ? 409 : 400,
      code: isConflict ? 'RESOURCE_UNAVAILABLE' : 'VALIDATION_FAILED',
      message: eligibility.exclusionReasons[0],
      errors: eligibility.exclusionReasons
    };
  }

  // Double-check duplicate active corridor + vehicle
  const duplicateCorridor = (Array.isArray(activeTrips) ? activeTrips : []).some(
    (t) =>
      t &&
      ACTIVE_TRIP_STATUSES.has(String(t.status || '')) &&
      String(t.vehicleCustomId || t.vehicleId || '') === String(vehicle.customId)
  );
  if (duplicateCorridor) {
    return {
      valid: false,
      statusCode: 409,
      code: 'DUPLICATE_ASSIGNMENT',
      message: `Vehicle '${vehicle.name}' (${vehicle.plate}) is already assigned to an active trip.`,
      errors: [`Vehicle '${vehicle.id}' already has an active assignment.`]
    };
  }

  // Recalculate final cost strictly on backend
  const finalCosts = calculateVehicleCost(effectiveVehicle, routeSummary, pricingConfig, {
    cargoWeightKg: safeWeight,
    tollEstimate
  });

  const assignedTripCode = tripCode || `TRP-${Date.now().toString().slice(-6)}`;

  const tripRecord = {
    tripCode: assignedTripCode,
    tripId: assignedTripCode,
    origin: cleanOrigin,
    destination: cleanDest,
    waypoints: stops,
    cargoWeightKg: safeWeight,
    cargoType,
    vehicleCustomId: vehicle.customId,
    vehicleId: vehicle.id,
    vehicleName: vehicle.name,
    vehicleReg: vehicle.plate,
    vehicleCategory: vehicle.category,
    powertrain: vehicle.powertrain,
    capacityKg: finalCosts.capacityKg,
    utilizationPct: finalCosts.utilizationPct,
    driverId: eligibility.driverEval.driverId,
    driverName: eligibility.driverEval.driverName,
    driverRating: eligibility.driverEval.rating,
    distanceKm: routeSummary.distanceKm,
    drivingMinutes: routeSummary.drivingMinutes,
    drivingFormatted: routeSummary.drivingFormatted,
    durationMinutes: routeSummary.totalDurationMinutes,
    durationHours: routeSummary.totalDurationHours,
    durationFormatted: routeSummary.totalDurationFormatted,
    estimatedArrivalIso: routeSummary.estimatedArrivalIso,
    transitDays: routeSummary.transitDays,
    speedSource: routeSummary.speedSource,
    effectiveAvgSpeedKmh: routeSummary.effectiveAvgSpeedKmh,
    fuelCost: finalCosts.energyCost,
    energyCost: finalCosts.energyCost,
    estimatedTollCost: finalCosts.tollCost,
    tollCost: finalCosts.tollCost,
    driverAllowance: finalCosts.driverAllowance,
    maintenanceCost: finalCosts.maintenanceCost,
    driverEarnings: finalCosts.driverEarnings,
    operationalOverhead: finalCosts.operationalOverhead,
    totalCost: finalCosts.totalTripCost,
    costBreakdown: finalCosts,
    routeSummary,
    status: 'Assigned',
    assignedAt: new Date().toISOString()
  };

  return {
    valid: true,
    statusCode: 201,
    tripRecord,
    vehicleUpdates: {
      status: 'en-route',
      driverStatus: 'in-transit',
      activeTripCode: assignedTripCode
    },
    driverUpdates: {
      driverId: eligibility.driverEval.driverId,
      driverName: eligibility.driverEval.driverName,
      status: 'on-trip',
      activeTripCode: assignedTripCode
    }
  };
}

module.exports = {
  validateAndPrepareAssignment
};
