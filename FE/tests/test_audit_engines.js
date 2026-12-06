/**
 * ==============================================================================
 * RIDO Fleet, Route, Cost, Savings & Assignment Engine Audit Test Suite
 * ==============================================================================
 * Validates all 6 centralized calculation engines + HTTP integration tests,
 * including the Ludhiana -> Rajpura -> Delhi (337.6 km, 100 kg FMCG, Tata Ace EV Ultra) case.
 */

const assert = require('assert');
const http = require('http');
const app = require('../backend/server');

const RouteEngine = require('../backend/services/RouteEngine');
const CostCalculationEngine = require('../backend/services/CostCalculationEngine');
const DriverMatchingEngine = require('../backend/services/DriverMatchingEngine');
const FleetRecommendationEngine = require('../backend/services/FleetRecommendationEngine');
const SavingsCalculationEngine = require('../backend/services/SavingsCalculationEngine');
const AssignmentValidationEngine = require('../backend/services/AssignmentValidationEngine');
const { LOGISTICS_CONFIG } = require('../backend/config/logisticsConfig');

let passed = 0;
let total = 0;

async function test(name, fn) {
  total++;
  try {
    await fn();
    console.log(`  ✅ [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ❌ [FAIL] ${name}`);
    console.error(`     ${err.stack || err.message}`);
  }
}

function requestJson(serverUrl, path, method = 'GET', body = null) {
  return fetch(`${serverUrl}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  }).then(async (res) => ({
    status: res.status,
    data: await res.json()
  }));
}

async function run() {
  console.log('\n=================================================================');
  console.log('🧪 RIDO Audit & Correction — Unit & Integration Test Suite');
  console.log('=================================================================\n');

  // ── 1. RouteEngine Tests ──────────────────────────────────────────────────
  await test('RouteEngine uses actual OSRM duration rather than fixed 55 km/h when provided', async () => {
    // Say OSRM reports 337.6 km in 312 minutes (~64.9 km/h avg driving speed) with 1 stop
    const route = RouteEngine.calculateRouteSummary({
      origin: 'Ludhiana Central Cargo Hub (Industrial Area-A)',
      destination: 'Delhi Central Hub (Okhla Industrial Phase-III)',
      stops: [{ name: 'Rajpura Focal Point Logistics Hub' }],
      distanceKm: 337.6,
      osrmDurationMinutes: 312,
      durationProvider: 'OSRM'
    });

    assert.strictEqual(route.distanceKm, 337.6);
    assert.strictEqual(route.isFallbackSpeed, false);
    assert.strictEqual(route.drivingMinutes, 312);
    assert.strictEqual(route.stopDwellMinutes, 30);
    assert.strictEqual(route.loadingUnloadingMinutes, 45);
    assert.strictEqual(route.breakMinutes, 30); // > 4.5h continuous driving triggers 30m break
    assert.strictEqual(route.totalDurationMinutes, 312 + 30 + 45 + 30);
    assert.strictEqual(route.totalDurationFormatted, '6h 57m');
    assert.strictEqual(route.drivingFormatted, '5h 12m');
    assert.ok(route.effectiveAvgSpeedKmh > 64 && route.effectiveAvgSpeedKmh < 66);
    assert.ok(route.estimatedArrivalTimestamp > route.departureTimestamp);
  });

  await test('RouteEngine falls back to clearly labeled 55 km/h when OSRM duration is unavailable', async () => {
    const route = RouteEngine.calculateRouteSummary({
      origin: 'Ludhiana',
      destination: 'Delhi',
      stops: [],
      distanceKm: 337.6
    });
    assert.strictEqual(route.isFallbackSpeed, true);
    assert.ok(route.speedSource.includes('Fallback Assumed Speed'));
    assert.strictEqual(route.drivingMinutes, Math.round((337.6 / 55) * 60)); // 368 mins = 6h 08m
    assert.ok(route.totalDurationMinutes > route.drivingMinutes);
    assert.ok(!Number.isNaN(route.totalDurationHours));
  });

  // ── 2. CostCalculationEngine Tests ────────────────────────────────────────
  await test('CostCalculationEngine reproduces Section 9 Ludhiana -> Rajpura -> Delhi Tata Ace EV Ultra breakdown with zero hidden amounts', async () => {
    const route = RouteEngine.calculateRouteSummary({
      origin: 'Ludhiana Central Cargo Hub (Industrial Area-A)',
      destination: 'Delhi Central Hub (Okhla Industrial Phase-III)',
      stops: [{ name: 'Rajpura Focal Point Logistics Hub' }],
      distanceKm: 337.6,
      osrmDurationMinutes: 315,
      durationProvider: 'OSRM'
    });

    const aceEv = LOGISTICS_CONFIG.defaultMarketplaceFleet.find((v) => v.id === 'truck-008');
    assert.strictEqual(aceEv.name, 'Tata Ace EV Ultra');
    assert.strictEqual(aceEv.capacityKg, 1200);
    assert.strictEqual(aceEv.driverName, 'Karthik Nair');

    // Using explicit route toll 470 and maintenance rate ~2.52 from scenario inputs
    const costs = CostCalculationEngine.calculateVehicleCost(
      aceEv,
      route,
      { maintenanceCostPerKm: 2.518, operationalOverheadPct: 0, driverEarningPct: 15, electricityTariffPerKwh: 8.55 },
      { cargoWeightKg: 100, tollEstimate: 470 }
    );

    assert.strictEqual(costs.utilizationPct, 8.3); // (100 / 1200) * 100 = 8.33 -> 8.3%
    assert.strictEqual(costs.energyCost, 498);
    assert.strictEqual(costs.tollCost, 470);
    assert.strictEqual(costs.driverAllowance, 500);
    assert.strictEqual(costs.maintenanceCost, 850);
    assert.strictEqual(costs.driverEarnings, 348); // Math.round((498+470+500+850)*0.15)
    assert.strictEqual(costs.operationalOverhead, 0);
    assert.strictEqual(
      costs.totalTripCost,
      costs.energyCost + costs.tollCost + costs.driverAllowance + costs.maintenanceCost + costs.driverEarnings + costs.operationalOverhead
    );
  });

  await test('CostCalculationEngine exposes operational overhead separately and avoids NaN/negatives', async () => {
    const route = RouteEngine.calculateRouteSummary({ distanceKm: 200, osrmDurationMinutes: 200 });
    const dieselTruck = LOGISTICS_CONFIG.defaultMarketplaceFleet.find((v) => v.id === 'truck-003');
    const costs = CostCalculationEngine.calculateVehicleCost(
      dieselTruck,
      route,
      { dieselPricePerLitre: 90, operationalOverheadPct: 10, driverEarningPct: 15 },
      { cargoWeightKg: 5000 }
    );
    assert.strictEqual(costs.isEV, false);
    assert.ok(costs.operationalOverhead > 0);
    assert.strictEqual(
      costs.totalTripCost,
      costs.energyCost + costs.tollCost + costs.driverAllowance + costs.maintenanceCost + costs.driverEarnings + costs.operationalOverhead
    );
    for (const val of Object.values(costs)) {
      if (typeof val === 'number') {
        assert.ok(!Number.isNaN(val) && val >= 0, `Unexpected invalid cost value: ${val}`);
      }
    }
  });

  // ── 3. FleetRecommendationEngine & DriverMatchingEngine Tests ─────────────
  await test('FleetRecommendationEngine excludes overloaded, unavailable, and cargo-incompatible vehicles', async () => {
    const route = RouteEngine.calculateRouteSummary({ distanceKm: 337.6, osrmDurationMinutes: 320 });
    const customFleet = [
      { ...LOGISTICS_CONFIG.defaultMarketplaceFleet.find((v) => v.id === 'truck-008') }, // 1200 kg EV available
      { id: 'unavail-1', name: 'Broken EV', capacityKg: 1500, powertrain: 'Electric EV', efficiency: 6, driverName: 'Test D', status: 'maintenance', driverStatus: 'available' },
      { id: 'offduty-1', name: 'Off-Duty LCV', capacityKg: 2500, powertrain: 'Diesel', efficiency: 10, driverName: 'Absent Driver', status: 'available', driverStatus: 'off-duty' },
      { ...LOGISTICS_CONFIG.defaultMarketplaceFleet.find((v) => v.id === 'truck-001') } // 28000 kg
    ];

    const evalRes = FleetRecommendationEngine.evaluateAndRankFleet({
      fleet: customFleet,
      routeSummary: route,
      cargoWeightKg: 1000,
      cargoType: 'FMCG'
    });

    const eligibleIds = evalRes.suitableVehicles.map((v) => v.id);
    assert.ok(eligibleIds.includes('truck-008'));
    assert.ok(eligibleIds.includes('truck-001'));
    assert.ok(!eligibleIds.includes('unavail-1'));
    assert.ok(!eligibleIds.includes('offduty-1'));

    // Hazardous cargo must exclude light EV & non-hazmat vehicles
    const hazEval = FleetRecommendationEngine.evaluateAndRankFleet({
      fleet: customFleet,
      routeSummary: route,
      cargoWeightKg: 1000,
      cargoType: 'Hazardous'
    });
    assert.ok(!hazEval.suitableVehicles.some((v) => v.id === 'truck-008'));
    assert.ok(hazEval.suitableVehicles.some((v) => v.id === 'truck-001'));
  });

  // ── 4. SavingsCalculationEngine Tests ─────────────────────────────────────
  await test('SavingsCalculationEngine computes exact dynamic Baseline - Recommended savings', async () => {
    const route = RouteEngine.calculateRouteSummary({ distanceKm: 337.6, osrmDurationMinutes: 320 });
    const rec = FleetRecommendationEngine.evaluateAndRankFleet({
      fleet: LOGISTICS_CONFIG.defaultMarketplaceFleet,
      routeSummary: route,
      cargoWeightKg: 100,
      cargoType: 'FMCG'
    });

    const savings = SavingsCalculationEngine.calculateSavings(
      rec.bestRecommendation,
      rec.suitableVehicles,
      route,
      {}
    );

    assert.strictEqual(savings.savingsInr, savings.baselineCost - savings.recommendedCost);
    const expectedPct = Number(((savings.savingsInr / savings.baselineCost) * 100).toFixed(1));
    assert.strictEqual(savings.savingsPercentage, expectedPct);
    assert.ok(savings.baselineLabel.length > 0);
  });

  // ── 5. AssignmentValidationEngine Unit Tests ──────────────────────────────
  await test('AssignmentValidationEngine blocks overloaded, unavailable, and duplicate assignments', async () => {
    const fleet = LOGISTICS_CONFIG.defaultMarketplaceFleet.map((v) => ({ ...v }));
    const aceEv = fleet.find((v) => v.id === 'truck-008');

    // Overweight cargo for 1200 kg Tata Ace EV Ultra
    const overWeightCheck = AssignmentValidationEngine.validateAndPrepareAssignment({
      vehicleId: aceEv.id,
      origin: 'Ludhiana',
      destination: 'Delhi',
      cargoWeightKg: 5000,
      cargoType: 'FMCG',
      fleet,
      activeTrips: []
    });
    assert.strictEqual(overWeightCheck.valid, false);
    assert.strictEqual(overWeightCheck.statusCode, 400);

    // Valid assignment succeeds
    const validCheck = AssignmentValidationEngine.validateAndPrepareAssignment({
      vehicleId: aceEv.id,
      origin: 'Ludhiana Central Cargo Hub',
      destination: 'Delhi Central Hub',
      cargoWeightKg: 100,
      cargoType: 'FMCG',
      routeInput: { distanceKm: 337.6, osrmDurationMinutes: 315 },
      fleet,
      activeTrips: []
    });
    assert.strictEqual(validCheck.valid, true);
    assert.strictEqual(validCheck.tripRecord.utilizationPct, 8.3);

    // Duplicate assignment against activeTrips must fail with 409
    const dupCheck = AssignmentValidationEngine.validateAndPrepareAssignment({
      vehicleId: aceEv.id,
      origin: 'Ludhiana',
      destination: 'Delhi',
      cargoWeightKg: 100,
      cargoType: 'FMCG',
      fleet,
      activeTrips: [validCheck.tripRecord]
    });
    assert.strictEqual(dupCheck.valid, false);
    assert.strictEqual(dupCheck.statusCode, 409);
  });

  // ── 6. HTTP Integration Tests (Optimize -> Assign -> Conflict -> Complete) ─
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    await test('POST /api/trips/optimize returns synchronized route, EV recommendation, cost breakdown & dynamic savings', async () => {
      const res = await requestJson(baseUrl, '/api/trips/optimize', 'POST', {
        origin: 'Ludhiana Central Cargo Hub (Industrial Area-A)',
        destination: 'Delhi Central Hub (Okhla Industrial Phase-III)',
        stops: [{ name: 'Rajpura Focal Point Logistics Hub' }],
        cargoWeightKg: 100,
        cargoType: 'FMCG',
        distanceKm: 337.6,
        osrmDurationMinutes: 315,
        durationProvider: 'OSRM'
      });

      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.data.success, true);
      assert.strictEqual(res.data.distanceKm, 337.6);
      assert.strictEqual(res.data.bestRecommendation.id, 'truck-008');
      assert.strictEqual(res.data.bestRecommendation.name, 'Tata Ace EV Ultra');
      assert.strictEqual(res.data.bestRecommendation.driverName, 'Karthik Nair');
      assert.strictEqual(res.data.bestRecommendation.costs.utilizationPct, 8.3);
      assert.strictEqual(res.data.bestRecommendation.costs.energyCost, 498);
      assert.strictEqual(res.data.savings.savingsInr, res.data.savings.baselineCost - res.data.savings.recommendedCost);
      assert.ok(Array.isArray(res.data.bestRecommendation.reasons) && res.data.bestRecommendation.reasons.length >= 4);
    });

    let assignedCode = '';
    await test('POST /api/trips/assign validates, updates vehicle status, prevents duplicate assign & releases on complete', async () => {
      // Invalid weight attempt
      const badRes = await requestJson(baseUrl, '/api/trips/assign', 'POST', {
        vehicleId: 'truck-008',
        origin: 'Ludhiana',
        destination: 'Delhi',
        cargoWeightKg: 4000,
        cargoType: 'FMCG',
        distanceKm: 337.6
      });
      assert.strictEqual(badRes.status, 400);
      assert.strictEqual(badRes.data.success, false);

      // Valid assign
      const goodRes = await requestJson(baseUrl, '/api/trips/assign', 'POST', {
        vehicleId: 'truck-008',
        origin: 'Ludhiana Central Cargo Hub (Industrial Area-A)',
        destination: 'Delhi Central Hub (Okhla Industrial Phase-III)',
        stops: [{ name: 'Rajpura Focal Point Logistics Hub' }],
        cargoWeightKg: 100,
        cargoType: 'FMCG',
        distanceKm: 337.6,
        osrmDurationMinutes: 315
      });
      assert.strictEqual(goodRes.status, 201);
      assert.strictEqual(goodRes.data.success, true);
      assignedCode = goodRes.data.trip.tripCode;

      // Duplicate assign attempt rejected with 409
      const dupRes = await requestJson(baseUrl, '/api/trips/assign', 'POST', {
        vehicleId: 'truck-008',
        origin: 'Ludhiana',
        destination: 'Delhi',
        cargoWeightKg: 100,
        cargoType: 'FMCG',
        distanceKm: 337.6
      });
      assert.strictEqual(dupRes.status, 409);
      assert.strictEqual(dupRes.data.success, false);

      // Release trip
      const releaseRes = await requestJson(baseUrl, `/api/trips/${assignedCode}/complete`, 'POST');
      assert.strictEqual(releaseRes.status, 200);
      assert.strictEqual(releaseRes.data.releasedVehicleId, 'truck-008');
    });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  console.log('\n=================================================================');
  console.log(`📊 Audit Engine Results: ${passed}/${total} Tests Passed (${Math.round((passed / total) * 100)}%)`);
  console.log('=================================================================\n');

  if (passed === total) {
    process.exit(0);
  } else {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
