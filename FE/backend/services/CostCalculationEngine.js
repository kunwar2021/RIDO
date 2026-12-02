/**
 * ==============================================================================
 * CostCalculationEngine — Centralized Vehicle & Trip Cost Calculator
 * ==============================================================================
 * Formula:
 *   Total Trip Cost = Energy Cost + Toll Cost + Driver Allowance
 *                     + Maintenance Cost + Driver Earnings + Operational Overhead
 *
 * Guarantees:
 * - No unexplained hidden costs in final total.
 * - Operational overhead (if > 0) is tracked and exposed as its own line item.
 * - No double-counting of driver allowance vs driver earnings.
 * - EV energy uses kWh/km * electricity tariff (+ optional charging cost).
 * - ICE energy uses fuel mileage (km/L or km/kg) * configured fuel price.
 * - No NaN, undefined, or negative cost values.
 */

const { getEffectiveConfig, sanitizePositiveNumber } = require('../config/logisticsConfig');

function isVehicleElectric(vehicle = {}) {
  const combined = `${vehicle.powertrain || ''} ${vehicle.fuelType || ''} ${vehicle.unit || ''} ${vehicle.category || ''} ${vehicle.name || ''}`.toLowerCase();
  return combined.includes('electric') || combined.includes(' ev') || combined.endsWith('ev') || combined.includes('kwh');
}

function resolveVehicleClass(vehicle = {}) {
  if (vehicle.tollClass && ['lcv', 'icv', 'mcv', 'hcv'].includes(String(vehicle.tollClass).toLowerCase())) {
    return String(vehicle.tollClass).toLowerCase();
  }
  if (vehicle.vehicleClass && ['lcv', 'icv', 'mcv', 'hcv'].includes(String(vehicle.vehicleClass).toLowerCase())) {
    return String(vehicle.vehicleClass).toLowerCase();
  }
  const cap = sanitizePositiveNumber(vehicle.capacityKg ?? vehicle.payloadMax, 5000);
  if (cap <= 3500) return 'lcv';
  if (cap <= 9000) return 'icv';
  if (cap <= 16000) return 'mcv';
  return 'hcv';
}

function parseEfficiency(vehicle = {}, isEV = false) {
  if (isEV) {
    const directKwhPerKm = sanitizePositiveNumber(vehicle.kwhPerKm ?? vehicle.efficiencyKwhPerKm, 0);
    if (directKwhPerKm > 0) {
      return {
        kwhPerKm: directKwhPerKm,
        kmPerKwh: Number((1 / directKwhPerKm).toFixed(2)),
        unit: 'kWh/km'
      };
    }

    let rawNum = sanitizePositiveNumber(vehicle.efficiency, 0);
    if (rawNum <= 0 && typeof vehicle.fuelEfficiency === 'string') {
      const parsed = parseFloat(vehicle.fuelEfficiency);
      if (Number.isFinite(parsed) && parsed > 0) {
        if (vehicle.fuelEfficiency.toLowerCase().includes('charge')) {
          // e.g., "154 km/charge" on a ~26.5 kWh LCV pack (~5.8 km/kWh) or ~38 kWh ICV
          rawNum = parsed >= 170 ? 4.5 : 5.8;
        } else {
          rawNum = parsed;
        }
      }
    }
    const kmPerKwh = rawNum > 0 ? rawNum : 5.8;
    return {
      kwhPerKm: Number((1 / kmPerKwh).toFixed(6)),
      kmPerKwh: Number(kmPerKwh.toFixed(2)),
      unit: 'kWh/km'
    };
  }

  let kmPerLitre = sanitizePositiveNumber(vehicle.efficiency ?? vehicle.efficiencyKmPerLitre, 0);
  if (kmPerLitre <= 0 && typeof vehicle.fuelEfficiency === 'string') {
    const parsed = parseFloat(vehicle.fuelEfficiency);
    if (Number.isFinite(parsed) && parsed > 0) kmPerLitre = parsed;
  }
  if (kmPerLitre <= 0) {
    const cls = resolveVehicleClass(vehicle);
    kmPerLitre = cls === 'lcv' ? 10.5 : cls === 'icv' ? 7.5 : cls === 'mcv' ? 5.5 : 4.2;
  }
  return {
    kmPerLitre: Number(kmPerLitre.toFixed(2)),
    unit: 'km/L'
  };
}

function calculateVehicleCost(vehicle = {}, routeSummary = {}, configOverrides = {}, options = {}) {
  const cfg = getEffectiveConfig(configOverrides).costs;
  const distKm = sanitizePositiveNumber(routeSummary.distanceKm, 0);
  const transitDays = Math.max(1, sanitizePositiveNumber(routeSummary.transitDays, 1));
  const cargoWeightKg = sanitizePositiveNumber(options.cargoWeightKg, 0);
  const capacityKg = Math.max(1, sanitizePositiveNumber(vehicle.capacityKg ?? vehicle.payloadMax, 5000));

  const isEV = isVehicleElectric(vehicle);
  const vehClass = resolveVehicleClass(vehicle);
  const eff = parseEfficiency(vehicle, isEV);

  // 1. Energy / Fuel Cost
  let energyQuantity = 0;
  let energyUnit = isEV ? 'kWh' : 'L';
  let energyUnitRate = 0;
  let chargingCost = 0;
  let energyCost = 0;

  if (isEV) {
    energyUnitRate = sanitizePositiveNumber(configOverrides.electricityTariffPerKwh, cfg.electricityTariffPerKwh);
    energyQuantity = Number((distKm * eff.kwhPerKm).toFixed(2));
    // Account for charging session fee when trip distance requires public charging (> 180 km)
    const chargingStops = distKm > 180 ? Math.floor(distKm / Math.max(180, sanitizePositiveNumber(vehicle.maxRangeKm, 350))) : 0;
    chargingCost = chargingStops * sanitizePositiveNumber(configOverrides.evChargingSessionFee, cfg.evChargingSessionFee);
    energyCost = Math.max(0, Math.round(energyQuantity * energyUnitRate + chargingCost));
  } else {
    energyUnitRate = sanitizePositiveNumber(configOverrides.dieselPricePerLitre, cfg.dieselPricePerLitre);
    energyQuantity = Number((distKm / eff.kmPerLitre).toFixed(2));
    energyCost = Math.max(0, Math.round(energyQuantity * energyUnitRate));
  }

  // 2. FASTag / Toll Charges
  let tollCost = 0;
  let tollSource = 'Class Rate';
  const explicitToll = options.tollEstimate !== undefined && options.tollEstimate !== null && Number.isFinite(Number(options.tollEstimate))
    ? Number(options.tollEstimate)
    : null;

  if (explicitToll !== null && explicitToll >= 0 && options.preferExplicitToll !== false) {
    tollCost = Math.round(explicitToll);
    tollSource = options.tollSource || 'Matched Highway Tolls';
  } else {
    const perKmToll = sanitizePositiveNumber(cfg.tollRatePerKmByClass[vehClass], 1.5);
    tollCost = Math.max(0, Math.round(distKm * perKmToll));
    tollSource = `Estimated (${vehClass.toUpperCase()} @ ₹${perKmToll}/km)`;
  }

  // 3. Driver Allowance (trip batta / per-diem — strictly distinct from earnings)
  let driverAllowance = 0;
  if (distKm <= 0) {
    driverAllowance = 0;
  } else if (distKm <= cfg.driverAllowanceShortHaulKm) {
    driverAllowance = Math.round(cfg.driverAllowanceShortHaulInr);
  } else if (distKm <= cfg.driverAllowanceRegionalKm) {
    driverAllowance = Math.round(cfg.driverAllowanceRegionalInr);
  } else {
    driverAllowance = Math.round(transitDays * cfg.driverAllowancePerDay);
  }

  // 4. Maintenance Cost
  const vehMaintRate = sanitizePositiveNumber(vehicle.maintenanceCostPerKm, NaN);
  const maintRatePerKm = Number.isFinite(vehMaintRate)
    ? vehMaintRate
    : (configOverrides.maintenanceCostPerKm !== undefined || configOverrides.maintenancePerKm !== undefined)
      ? cfg.maintenanceCostPerKm
      : sanitizePositiveNumber(cfg.maintenanceCostPerKmByClass?.[vehClass], cfg.maintenanceCostPerKm);
  const maintenanceCost = Math.max(0, Math.round(distKm * maintRatePerKm));

  // 5. Driver Earnings (explicitly separate from Driver Allowance)
  const operatingSubtotal = energyCost + tollCost + driverAllowance + maintenanceCost;
  const driverEarningPct = cfg.driverEarningPct;
  const driverEarnings = Math.max(0, Math.round(operatingSubtotal * (driverEarningPct / 100)));

  // 6. Operational Overhead (included ONLY if > 0 and ALWAYS exposed as a separate line item)
  const overheadPct = sanitizePositiveNumber(configOverrides.operationalOverheadPct ?? configOverrides.companyMarginPercent, cfg.operationalOverheadPct);
  const operationalOverhead = overheadPct > 0
    ? Math.max(0, Math.round((operatingSubtotal + driverEarnings) * (overheadPct / 100)))
    : 0;

  // 7. Additional configured expenses (if explicitly provided)
  const additionalExpenses = Math.max(0, Math.round(sanitizePositiveNumber(options.additionalExpenses, 0)));

  // Exact additive total — zero unexplained amounts
  const totalTripCost = energyCost + tollCost + driverAllowance + maintenanceCost + driverEarnings + operationalOverhead + additionalExpenses;

  const payloadUtilizationPct = capacityKg > 0 && cargoWeightKg > 0
    ? Number(Math.min(100, (cargoWeightKg / capacityKg) * 100).toFixed(1))
    : 0;
  const rawUtilizationPct = capacityKg > 0
    ? Number(((cargoWeightKg / capacityKg) * 100).toFixed(1))
    : 0;

  // CO2 Emission calculation
  const co2Kg = isEV
    ? Number((energyQuantity * cfg.co2KgPerKwhGrid).toFixed(1))
    : Number((energyQuantity * cfg.co2KgPerLitreDiesel).toFixed(1));

  return {
    isEV,
    vehicleClass: vehClass,
    capacityKg,
    cargoWeightKg,
    utilizationPct: payloadUtilizationPct,
    rawUtilizationPct,
    transitDays,
    efficiencyLabel: isEV ? `${eff.kwhPerKm} kWh/km (${eff.kmPerKwh} km/kWh)` : `${eff.kmPerLitre} km/L`,
    kwhPerKm: eff.kwhPerKm || null,
    kmPerKwh: eff.kmPerKwh || null,
    kmPerLitre: eff.kmPerLitre || null,
    energyQuantity,
    energyUnit,
    energyUnitRate,
    chargingCost,
    energyCost,
    fuelCost: energyCost,
    tollCost,
    tollSource,
    driverAllowance,
    maintenanceRatePerKm: maintRatePerKm,
    maintenanceCost,
    driverEarningPct,
    driverEarnings,
    operationalOverheadPct: overheadPct,
    operationalOverhead,
    additionalExpenses,
    operatingSubtotal,
    totalTripCost,
    costPerKm: distKm > 0 ? Number((totalTripCost / distKm).toFixed(2)) : 0,
    co2Kg
  };
}

module.exports = {
  calculateVehicleCost,
  isVehicleElectric,
  resolveVehicleClass,
  parseEfficiency
};
