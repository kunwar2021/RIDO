/**
 * ==============================================================================
 * FleetRecommendationEngine — Multi-Factor Truck & Driver Ranking Engine
 * ==============================================================================
 * Evaluates vehicles across:
 *   1. Total estimated trip cost
 *   2. Cargo payload capacity & payload utilization ((cargoWeight / capacityKg) * 100)
 *   3. Vehicle availability
 *   4. Driver availability, rating, and on-time performance
 *   5. Pickup ETA
 *   6. Vehicle type & cargo compatibility
 *   7. Route suitability
 *
 * Excludes all vehicles/drivers failing hard constraints with explicit reasons.
 * Produces deterministic match explanations strictly from calculated values.
 */

const { LOGISTICS_CONFIG, getEffectiveConfig, sanitizePositiveNumber } = require('../config/logisticsConfig');
const { calculateVehicleCost, isVehicleElectric, resolveVehicleClass } = require('./CostCalculationEngine');
const { evaluateDriver, ACTIVE_TRIP_STATUSES } = require('./DriverMatchingEngine');

const AVAILABLE_VEHICLE_STATES = new Set(['available', 'standby', 'idle']);

function normalizeVehicleRecord(raw = {}) {
  const capacityKg = sanitizePositiveNumber(raw.capacityKg ?? raw.capacity ?? raw.payloadMax ?? raw.maxPayload, 0);
  const vehClass = resolveVehicleClass({ ...raw, capacityKg });
  const isEV = isVehicleElectric(raw);
  return {
    ...raw,
    id: raw.id || raw.customId || raw._id || raw.registrationNumber || raw.plate,
    customId: raw.customId || raw.id || raw.registrationNumber,
    name: raw.name || 'Commercial Truck',
    plate: raw.plate || raw.registrationNumber || raw.registration || raw.id || 'UNREGISTERED',
    registrationNumber: raw.registrationNumber || raw.plate || raw.registration || raw.id || 'UNREGISTERED',
    capacityKg,
    vehicleClass: vehClass,
    tollClass: raw.tollClass || vehClass,
    isEV,
    powertrain: raw.powertrain || (isEV ? 'Electric EV' : 'Diesel BS-VI'),
    driverName: raw.driverName || raw.driver || 'Unassigned',
    transporter: raw.transporter || 'RIDO Partner Fleet',
    sourceType: raw.sourceType || (isEV ? 'EV Partner' : 'Company Fleet'),
    rating: sanitizePositiveNumber(raw.rating, 4.7),
    onTimeRate: sanitizePositiveNumber(raw.onTimeRate, 95),
    tripsCompleted: sanitizePositiveNumber(raw.tripsCompleted, 120),
    pickupEtaMinutes: Math.max(1, sanitizePositiveNumber(raw.pickupEtaMinutes, parseInt(raw.pickupEta, 10) || 30)),
    pickupEta: raw.pickupEta || `${Math.max(1, sanitizePositiveNumber(raw.pickupEtaMinutes, parseInt(raw.pickupEta, 10) || 30))} min`
  };
}

function checkVehicleEligibility({ vehicle, routeSummary, cargoWeightKg, cargoType, cargoRules, activeTrips, extendedSearch }) {
  const reasons = [];

  // 1. Extended partner visibility rule (mirrors existing UX toggle)
  if (!extendedSearch && vehicle.isExtendedOnly) {
    reasons.push('Requires extended partner network search');
  }

  // 2. Vehicle availability
  const statusNorm = String(vehicle.status || 'available').trim().toLowerCase();
  if (!AVAILABLE_VEHICLE_STATES.has(statusNorm)) {
    reasons.push(`Vehicle status is '${vehicle.status}' (not available)`);
  }

  const vehActiveTrip = (Array.isArray(activeTrips) ? activeTrips : []).some((t) => {
    if (!t || !ACTIVE_TRIP_STATUSES.has(String(t.status || ''))) return false;
    return (
      String(t.vehicleId || '') === String(vehicle.id) ||
      String(t.vehicleCustomId || '') === String(vehicle.customId) ||
      (vehicle.plate && String(t.vehicleReg || '').toLowerCase() === String(vehicle.plate).toLowerCase())
    );
  });
  if (vehActiveTrip) {
    reasons.push('Vehicle is already assigned to an active trip');
  }

  // 3. Payload capacity
  if (vehicle.capacityKg <= 0) {
    reasons.push('Invalid vehicle payload capacity (<= 0 kg)');
  } else if (cargoWeightKg > vehicle.capacityKg) {
    reasons.push(`Insufficient payload capacity: cargo ${cargoWeightKg.toLocaleString()} kg exceeds limit ${vehicle.capacityKg.toLocaleString()} kg`);
  }

  // 4. Cargo compatibility
  const rule = cargoRules[cargoType] || cargoRules['General Cargo'];
  if (rule) {
    if (rule.allowedClasses && !rule.allowedClasses.includes(vehicle.vehicleClass)) {
      reasons.push(`Vehicle class '${vehicle.vehicleClass.toUpperCase()}' is unsuitable for '${cargoType}'`);
    }
    if (rule.minCapacityKg && vehicle.capacityKg < rule.minCapacityKg) {
      reasons.push(`Cargo '${cargoType}' requires minimum ${rule.minCapacityKg.toLocaleString()} kg class carrier`);
    }
    if (rule.requiresReefer && vehicle.supportsReefer === false) {
      reasons.push(`Vehicle lacks refrigeration/temperature control required for '${cargoType}'`);
    }
  }
  if (Array.isArray(vehicle.supportedCargoTypes) && vehicle.supportedCargoTypes.length > 0) {
    const normalizedSupported = vehicle.supportedCargoTypes.map((c) => c.toLowerCase());
    if (!normalizedSupported.includes(String(cargoType).toLowerCase())) {
      reasons.push(`Vehicle is not configured for cargo type '${cargoType}'`);
    }
  }

  // 5. Route suitability & range constraints
  const distKm = sanitizePositiveNumber(routeSummary.distanceKm, 0);
  const maxRangeKm = sanitizePositiveNumber(vehicle.maxRangeKm, 0);
  if (maxRangeKm > 0) {
    if (!vehicle.isEV && distKm > maxRangeKm) {
      reasons.push(`Route distance (${distKm} km) exceeds vehicle operational range (${maxRangeKm} km)`);
    } else if (vehicle.isEV && distKm > maxRangeKm * 1.8) {
      reasons.push(`EV route distance (${distKm} km) exceeds safe single-corridor EV range (${Math.round(maxRangeKm * 1.8)} km)`);
    }
  }

  // 6. Driver matching & availability
  const driverEval = evaluateDriver(vehicle, cargoType, activeTrips);
  if (!driverEval.isAvailable && driverEval.rejectionReason) {
    reasons.push(driverEval.rejectionReason);
  }

  return {
    eligible: reasons.length === 0,
    exclusionReasons: reasons,
    driverEval
  };
}

function buildDeterministicExplanation(candidate, allEligible, routeSummary, cargoWeightKg, cargoType) {
  const c = candidate.costs;
  const reasons = [];

  // Cost comparison sentence based strictly on real calculated numbers
  if (allEligible.length > 1) {
    const sortedByCost = [...allEligible].sort((a, b) => a.costs.totalTripCost - b.costs.totalTripCost);
    const priciest = sortedByCost[sortedByCost.length - 1];
    if (candidate.costs.totalTripCost === sortedByCost[0].costs.totalTripCost && priciest.id !== candidate.id) {
      const diff = priciest.costs.totalTripCost - candidate.costs.totalTripCost;
      reasons.push(
        `Lowest total trip cost at ₹${c.totalTripCost.toLocaleString()} (saves ₹${diff.toLocaleString()} vs ${priciest.name})`
      );
    } else {
      reasons.push(
        `Highest composite score (${candidate.score}/100) with estimated trip cost ₹${c.totalTripCost.toLocaleString()}`
      );
    }
  } else {
    reasons.push(`Estimated total trip cost ₹${c.totalTripCost.toLocaleString()} for ${routeSummary.distanceKm} km`);
  }

  // Payload utilization explanation
  reasons.push(
    `Fits ${cargoWeightKg.toLocaleString()} kg ${cargoType} within ${c.capacityKg.toLocaleString()} kg capacity (${c.utilizationPct}% payload utilization)`
  );

  // Energy efficiency
  reasons.push(
    c.isEV
      ? `Electric powertrain (${c.energyQuantity} kWh @ ₹${c.energyUnitRate}/kWh = ₹${c.energyCost.toLocaleString()} energy cost)`
      : `Diesel powertrain (${c.energyQuantity} L @ ₹${c.energyUnitRate}/L = ₹${c.energyCost.toLocaleString()} fuel cost)`
  );

  // Driver reliability & ETA
  reasons.push(
    `Driver ${candidate.driverName} available (★ ${candidate.rating}, ${candidate.onTimeRate}% on-time, ${candidate.pickupEta} pickup ETA)`
  );

  // Transporter
  reasons.push(`Operated by ${candidate.transporter} • Route travel time ${routeSummary.totalDurationFormatted}`);

  return reasons;
}

function evaluateAndRankFleet({
  fleet = LOGISTICS_CONFIG.defaultMarketplaceFleet,
  routeSummary,
  cargoWeightKg = 1000,
  cargoType = 'General Cargo',
  pricingConfig = {},
  activeTrips = [],
  tollEstimate = null,
  preferredVehicleId = null,
  extendedSearch = false
}) {
  const effectiveCfg = getEffectiveConfig(pricingConfig);
  const weights = effectiveCfg.scoringWeights;
  const cargoRules = effectiveCfg.cargoTypes;
  const safeWeight = Math.max(0, sanitizePositiveNumber(cargoWeightKg, 0));

  const pool = (Array.isArray(fleet) && fleet.length > 0 ? fleet : LOGISTICS_CONFIG.defaultMarketplaceFleet)
    .map(normalizeVehicleRecord);

  const eligibleRaw = [];
  const ineligibleVehicles = [];

  for (const veh of pool) {
    const eligibility = checkVehicleEligibility({
      vehicle: veh,
      routeSummary,
      cargoWeightKg: safeWeight,
      cargoType,
      cargoRules,
      activeTrips,
      extendedSearch
    });

    if (!eligibility.eligible) {
      ineligibleVehicles.push({
        id: veh.id,
        name: veh.name,
        plate: veh.plate,
        capacityKg: veh.capacityKg,
        status: veh.status,
        driverName: veh.driverName,
        exclusionReasons: eligibility.exclusionReasons
      });
      continue;
    }

    const costs = calculateVehicleCost(veh, routeSummary, pricingConfig, {
      cargoWeightKg: safeWeight,
      tollEstimate
    });

    eligibleRaw.push({
      ...veh,
      driverId: eligibility.driverEval.driverId,
      driverScore: eligibility.driverEval.driverScore,
      costs
    });
  }

  if (eligibleRaw.length === 0) {
    return {
      suitableVehicles: [],
      bestRecommendation: null,
      ineligibleVehicles,
      allEvaluatedCount: pool.length
    };
  }

  // Normalization ranges across eligible vehicles
  const costValues = eligibleRaw.map((v) => v.costs.totalTripCost);
  const minCost = Math.min(...costValues);
  const maxCost = Math.max(...costValues);
  const costSpread = maxCost - minCost;

  const etaValues = eligibleRaw.map((v) => v.pickupEtaMinutes);
  const minEta = Math.min(...etaValues);
  const maxEta = Math.max(...etaValues);
  const etaSpread = maxEta - minEta;

  const scored = eligibleRaw.map((v) => {
    // 1. Cost score (0-100): lower cost => higher score
    const costScore = costSpread > 0
      ? ((maxCost - v.costs.totalTripCost) / costSpread) * 100
      : 100;

    // 2. Payload utilization & capacity fit score (0-100):
    // Prefer higher utilization up to 90% so tiny loads don't win with giant 28T trucks
    const util = v.costs.utilizationPct;
    let utilizationScore = 50;
    if (safeWeight === 0) {
      utilizationScore = 75;
    } else if (util <= 90) {
      utilizationScore = 30 + (util / 90) * 70;
    } else {
      // slight safety buffer penalty between 90% and 100%
      utilizationScore = Math.max(75, 100 - (util - 90) * 2);
    }

    // 3. Driver reliability score (0-100)
    const reliabilityScore = v.driverScore;

    // 4. Pickup ETA score (0-100)
    const etaScore = etaSpread > 0
      ? ((maxEta - v.pickupEtaMinutes) / etaSpread) * 100
      : 100;

    // 5. Route & cargo suitability score (0-100)
    let suitabilityScore = 80;
    if (v.isEV && routeSummary.distanceKm <= (v.maxRangeKm || 480)) {
      suitabilityScore += 15; // clean low-energy fit for range-compatible route
    } else if (!v.isEV && routeSummary.distanceKm > 500) {
      suitabilityScore += 12; // highway diesel suitability on long-haul routes
    }
    if (preferredVehicleId && String(v.id) === String(preferredVehicleId)) {
      suitabilityScore = Math.min(100, suitabilityScore + 10);
    }
    suitabilityScore = Math.min(100, suitabilityScore);

    const compositeScore = Number((
      costScore * weights.cost +
      utilizationScore * weights.utilizationAndCapacity +
      reliabilityScore * weights.driverReliability +
      etaScore * weights.pickupEta +
      suitabilityScore * weights.routeAndCargoSuitability
    ).toFixed(1));

    return {
      ...v,
      score: Math.min(100, Math.max(0, Math.round(compositeScore))),
      compositeScore,
      scoreBreakdown: {
        costScore: Math.round(costScore),
        utilizationScore: Math.round(utilizationScore),
        reliabilityScore: Math.round(reliabilityScore),
        etaScore: Math.round(etaScore),
        suitabilityScore: Math.round(suitabilityScore)
      }
    };
  });

  // Sort strictly by composite score desc, tie-break by lower cost, then higher driver rating
  scored.sort((a, b) => {
    if (b.compositeScore !== a.compositeScore) return b.compositeScore - a.compositeScore;
    if (a.costs.totalTripCost !== b.costs.totalTripCost) return a.costs.totalTripCost - b.costs.totalTripCost;
    return b.rating - a.rating;
  });

  const best = scored[0];
  best.reasons = buildDeterministicExplanation(best, scored, routeSummary, safeWeight, cargoType);

  return {
    suitableVehicles: scored,
    bestRecommendation: best,
    ineligibleVehicles,
    allEvaluatedCount: pool.length
  };
}

module.exports = {
  evaluateAndRankFleet,
  normalizeVehicleRecord,
  checkVehicleEligibility,
  buildDeterministicExplanation
};
