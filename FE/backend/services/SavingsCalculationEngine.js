/**
 * ==============================================================================
 * SavingsCalculationEngine — Dynamic Baseline vs Recommended Savings
 * ==============================================================================
 * Formula:
 *   Savings = Baseline Trip Cost - Recommended Trip Cost
 *
 * Guarantees:
 * - Zero hardcoded savings percentages or multipliers.
 * - Explicitly names the comparison baseline vehicle or benchmark.
 */

const { getEffectiveConfig, sanitizePositiveNumber } = require('../config/logisticsConfig');

function calculateSavings(recommendedVehicle, eligibleVehicles = [], routeSummary = {}, pricingConfig = {}) {
  const cfg = getEffectiveConfig(pricingConfig).costs;
  const distKm = sanitizePositiveNumber(routeSummary.distanceKm, 0);

  if (!recommendedVehicle || !recommendedVehicle.costs) {
    return {
      recommendedVehicleId: null,
      recommendedVehicleName: null,
      recommendedCost: 0,
      baselineCost: 0,
      baselineVehicleId: null,
      baselineVehicleName: null,
      baselineLabel: 'No suitable baseline',
      savingsInr: 0,
      savingsPercentage: 0,
      nextAlternativeCost: 0,
      nextAlternativeVehicleName: null,
      nextAlternativeSavingsInr: 0,
      nextAlternativeSavingsPct: 0
    };
  }

  const recommendedCost = Math.max(0, Math.round(sanitizePositiveNumber(recommendedVehicle.costs.totalTripCost, 0)));
  const alternatives = (Array.isArray(eligibleVehicles) ? eligibleVehicles : []).filter(
    (v) => v && v.costs && String(v.id) !== String(recommendedVehicle.id)
  );

  let baselineCost = 0;
  let baselineVehicleId = null;
  let baselineVehicleName = null;
  let baselineLabel = '';

  let nextAlternativeCost = recommendedCost;
  let nextAlternativeVehicleName = null;

  if (alternatives.length > 0) {
    const sortedAsc = [...alternatives].sort((a, b) => a.costs.totalTripCost - b.costs.totalTripCost);
    const highestAlt = sortedAsc[sortedAsc.length - 1];
    const nextAlt = sortedAsc[0];

    baselineCost = Math.max(0, Math.round(highestAlt.costs.totalTripCost));
    baselineVehicleId = highestAlt.id;
    baselineVehicleName = highestAlt.name;
    baselineLabel = `Highest-cost compliant alternative (${highestAlt.name})`;

    nextAlternativeCost = Math.max(0, Math.round(nextAlt.costs.totalTripCost));
    nextAlternativeVehicleName = nextAlt.name;
  } else {
    // Only 1 suitable vehicle: compare against configured standard highway freight benchmark
    baselineCost = Math.max(recommendedCost, Math.round(distKm * cfg.baselineBenchmarkCostPerKm));
    baselineVehicleId = 'benchmark-standard-diesel';
    baselineVehicleName = 'Standard Highway Freight Benchmark';
    baselineLabel = `Standard Highway Benchmark (₹${cfg.baselineBenchmarkCostPerKm}/km)`;
  }

  const savingsInr = Math.max(0, baselineCost - recommendedCost);
  const savingsPercentage = baselineCost > 0
    ? Number(((savingsInr / baselineCost) * 100).toFixed(1))
    : 0;

  const nextAlternativeSavingsInr = Math.max(0, nextAlternativeCost - recommendedCost);
  const nextAlternativeSavingsPct = nextAlternativeCost > 0
    ? Number(((nextAlternativeSavingsInr / nextAlternativeCost) * 100).toFixed(1))
    : 0;

  return {
    recommendedVehicleId: recommendedVehicle.id,
    recommendedVehicleName: recommendedVehicle.name,
    recommendedCost,
    baselineCost,
    baselineVehicleId,
    baselineVehicleName,
    baselineLabel,
    savingsInr,
    savingsPercentage,
    nextAlternativeCost,
    nextAlternativeVehicleName,
    nextAlternativeSavingsInr,
    nextAlternativeSavingsPct
  };
}

module.exports = {
  calculateSavings
};
