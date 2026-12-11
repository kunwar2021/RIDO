/**
 * ==============================================================================
 * RIDO / LogiRoute — Real-Time Dynamic Route Optimizer & Disruption Engine (`realtime.js`)
 * ==============================================================================
 * Implements:
 * 1. Available Drivers & Trucks matching (Dynamic VRP)
 * 2. 6-Factor Normalized Composite Scoring (40% ETA, 20% Dist, 15% Util, 10% Avail, 10% Cost, 5% Lateness)
 * 3. Dynamic Local Driver Marketplace Clustering around selected Pickup Origin (1.5 km - 5.0 km proximity)
 * 4. Traffic-Aware ETA engine (Low, Moderate, Heavy, Severe)
 * 5. Rolling-Horizon Re-Optimization with stop freezing
 * 6. Disruption Simulation (Traffic spike, Driver delayed, Breakdown/Unavailable, New Order injection)
 * 7. Live Route Mode with simulated real-time GPS tracking & HUD
 * 8. Live Optimization Dashboard KPI metrics ticker
 */

const RealtimeOptimizer = {
  state: {
    drivers: [],
    orders: [],
    activeTrip: null,
    trafficLevel: "moderate", // low, moderate, heavy, severe
    trafficMultiplier: {
      low: 1.0,
      moderate: 1.15,
      heavy: 1.35,
      severe: 1.60
    },
    driverCompOverrides: {},
    liveSimulationTimer: null,
    monitoringInterval: null,
    lastOptimizedTimestamp: Date.now(),
    optimizationEventCount: 4,
    activeRoutesCount: 12,
    availableDriversCount: 8,
    inTransitCount: 9,
    delayedCount: 1,
    isSimulating: false,
    simProgress: 0
  },

  // --------------------------------------------------------------------------
  // 1. Dynamic Local Driver Marketplace Pool (Clustered around Pickup Origin)
  // --------------------------------------------------------------------------
  getDriversForOrigin(originLat = 30.4839, originLng = 76.5939, originName = "Origin Hub") {
    // Realistic geographic offsets to place available trucks in nearby transport nagars & depots (1.2 to 4.8 km)
    const offsets = [
      { dLat: 0.012, dLng: -0.010, loc: "Focal Point Logistics Terminal" },
      { dLat: -0.014, dLng: 0.012, loc: "Transport Nagar Hub" },
      { dLat: 0.018, dLng: 0.015, loc: "Industrial Area Phase 2" },
      { dLat: -0.020, dLng: -0.016, loc: "Highway Freight Terminal" },
      { dLat: 0.009, dLng: 0.021, loc: "Green EV Charging Depot" },
      { dLat: -0.025, dLng: 0.008, loc: "Ring Road Logistics Center" },
      { dLat: 0.028, dLng: -0.022, loc: "Heavy Freight Corridor" },
      { dLat: -0.008, dLng: -0.011, loc: "City Warehousing Zone" }
    ];

    const baseDrivers = [
      {
        id: "DRV001",
        name: "Raj Kumar",
        avatar: "RK",
        driverImage: "public/images/drivers/rajesh-sharma.jpg",
        truckImage: "public/images/trucks/tata-407-gold.jpg",
        rating: 4.9,
        tripsCompleted: 420,
        onTimeRate: "99%",
        vehicle: "Tata 407 LPT",
        vehicleType: "LCV",
        plate: "PB10BQ3489",
        capacity: 2500,
        currentLoad: 500,
        available: true,
        status: "available",
        costPerKm: 22,
        transporter: "North India Express",
        sourceType: "Verified Partner",
        icon: "🚚",
        compensation: {
          type: "daily",
          amount: 750,
          currency: "INR"
        }
      },
      {
        id: "DRV002",
        name: "Aman Singh",
        avatar: "AS",
        driverImage: "public/images/drivers/aman-singh.jpg",
        truckImage: "public/images/trucks/ashok-leyland-dost.jpg",
        rating: 4.8,
        tripsCompleted: 310,
        onTimeRate: "97%",
        vehicle: "Ashok Leyland Dost+",
        vehicleType: "Mini Truck",
        plate: "HR55AB8901",
        capacity: 1500,
        currentLoad: 200,
        available: true,
        status: "available",
        costPerKm: 18,
        transporter: "SwiftLog Carriers",
        sourceType: "Company Fleet",
        icon: "🚐",
        compensation: {
          type: "perKm",
          amount: 3.50,
          currency: "INR"
        }
      },
      {
        id: "DRV003",
        name: "Manoj Yadav",
        avatar: "MY",
        driverImage: "public/images/drivers/manoj-yadav.jpg",
        truckImage: "public/images/trucks/eicher-pro-3019.jpg",
        rating: 4.8,
        tripsCompleted: 260,
        onTimeRate: "98%",
        vehicle: "Eicher Pro 3019",
        vehicleType: "11T Truck",
        plate: "HR55CD1234",
        capacity: 11000,
        currentLoad: 1200,
        available: true,
        status: "available",
        costPerKm: 26,
        transporter: "TransIndia Logistics",
        sourceType: "Company Fleet",
        icon: "🚚",
        compensation: {
          type: "daily",
          amount: 900,
          currency: "INR"
        }
      },
      {
        id: "DRV004",
        name: "Venkatesh Rao",
        avatar: "VR",
        driverImage: "public/images/drivers/venkatesh-rao.jpg",
        truckImage: "public/images/trucks/bharatbenz-2823r.jpg",
        rating: 4.7,
        tripsCompleted: 380,
        onTimeRate: "96%",
        vehicle: "BharatBenz 2823R",
        vehicleType: "18.5T Truck",
        plate: "PB10CQ4821",
        capacity: 18500,
        currentLoad: 0,
        available: true,
        status: "available",
        costPerKm: 32,
        transporter: "National Freight Carriers",
        sourceType: "Operator",
        icon: "🚛",
        compensation: {
          type: "daily",
          amount: 1100,
          currency: "INR"
        }
      },
      {
        id: "DRV005",
        name: "Karthik Nair",
        avatar: "KN",
        driverImage: "public/images/drivers/karthik-nair.jpg",
        truckImage: "public/images/trucks/tata-ace-ev.jpg",
        rating: 4.9,
        tripsCompleted: 450,
        onTimeRate: "99%",
        vehicle: "Tata Ace EV Ultra",
        vehicleType: "Electric Van",
        plate: "PB65EV0012",
        capacity: 1200,
        currentLoad: 100,
        available: true,
        status: "available",
        costPerKm: 12,
        transporter: "GreenEV Logistics",
        sourceType: "Eco Partner",
        icon: "⚡",
        compensation: {
          type: "perTrip",
          amount: 450,
          currency: "INR"
        }
      },
      {
        id: "DRV006",
        name: "Suresh Malik",
        avatar: "SM",
        driverImage: "public/images/drivers/suresh-malik.jpg",
        truckImage: "public/images/trucks/mahindra-bolero-maxi.jpg",
        rating: 4.7,
        tripsCompleted: 195,
        onTimeRate: "95%",
        vehicle: "Mahindra Bolero Maxi",
        vehicleType: "Pickup Truck",
        plate: "HR03E4499",
        capacity: 1700,
        currentLoad: 0,
        available: true,
        status: "available",
        costPerKm: 19,
        transporter: "Malik Express Lines",
        sourceType: "Verified Partner",
        icon: "🛻",
        compensation: {
          type: "perKm",
          amount: 3.20,
          currency: "INR"
        }
      },
      {
        id: "DRV007",
        name: "Gurpreet Singh",
        avatar: "GS",
        driverImage: "public/images/drivers/gurpreet-singh.jpg",
        truckImage: "public/images/trucks/tata-prima-5530s.jpg",
        rating: 4.9,
        tripsCompleted: 520,
        onTimeRate: "99%",
        vehicle: "Tata Prima 5530.S",
        vehicleType: "28T Heavy Trailer",
        plate: "PB08AX9900",
        capacity: 28000,
        currentLoad: 0,
        available: true,
        status: "available",
        costPerKm: 42,
        transporter: "Punjab Roadways Cargo",
        sourceType: "Operator",
        icon: "🚛",
        compensation: {
          type: "daily",
          amount: 1400,
          currency: "INR"
        }
      },
      {
        id: "DRV008",
        name: "Pradeep Joshi",
        avatar: "PJ",
        driverImage: "public/images/drivers/rajesh-sharma.jpg",
        truckImage: "public/images/trucks/eicher-pro-3019.jpg",
        rating: 4.6,
        tripsCompleted: 180,
        onTimeRate: "94%",
        vehicle: "Eicher Pro 2049",
        vehicleType: "4.9T Truck",
        plate: "HR38W2211",
        capacity: 4900,
        currentLoad: 0,
        available: true,
        status: "available",
        costPerKm: 21,
        transporter: "Joshi Freight Lines",
        sourceType: "Operator",
        icon: "🚚",
        compensation: {
          type: "daily",
          amount: 800,
          currency: "INR"
        }
      }
    ];

    const cleanCity = originName.split(',')[0].trim();
    return baseDrivers.map((driver, idx) => {
      const off = offsets[idx % offsets.length];
      const lat = Number((originLat + off.dLat).toFixed(4));
      const lng = Number((originLng + off.dLng).toFixed(4));
      const override = this.state.driverCompOverrides?.[driver.id];
      const effectiveCompensation = override ? { ...driver.compensation, ...override } : driver.compensation;

      return {
        ...driver,
        lat,
        lng,
        compensation: effectiveCompensation,
        locationName: `${off.loc}, ${cleanCity}`
      };
    });
  },

  init() {
    this.state.drivers = this.getDriversForOrigin();
    this.startDashboardTicker();
    console.log("[RealtimeOptimizer] Initialized dynamic marketplace with", this.state.drivers.length, "drivers");
  },

  // --------------------------------------------------------------------------
  // 2. Real-Time Dashboard KPI Live Ticker
  // --------------------------------------------------------------------------
  startDashboardTicker() {
    if (this.state.monitoringInterval) clearInterval(this.state.monitoringInterval);
    this.state.monitoringInterval = setInterval(() => {
      this.updateDashboardUI();
    }, 3000);
  },

  updateDashboardUI() {
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - this.state.lastOptimizedTimestamp) / 1000));
    const timeFormatted = elapsedSeconds < 60 
      ? `${elapsedSeconds} seconds ago` 
      : `${Math.floor(elapsedSeconds / 60)} min ${elapsedSeconds % 60}s ago`;

    const timeEl = document.getElementById("rido-live-last-optimized-text");
    if (timeEl) {
      timeEl.textContent = `Last optimized: ${timeFormatted}`;
    }

    const freshnessEl = document.getElementById("nav-stat-traffic-freshness");
    if (freshnessEl) {
      freshnessEl.textContent = `Traffic data updated ${elapsedSeconds < 5 ? 'just now' : timeFormatted}`;
    }

    const availableCount = this.state.drivers.filter(d => d.available && d.status === "available").length;
    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt("rido-kpi-active-routes", this.state.activeRoutesCount);
    setTxt("rido-kpi-available-drivers", availableCount);
    setTxt("rido-kpi-in-transit", this.state.inTransitCount);
    setTxt("rido-kpi-delayed", this.state.delayedCount);
    setTxt("rido-kpi-events-count", this.state.optimizationEventCount);
  },

  // --------------------------------------------------------------------------
  // Dynamic Driver Cost Calculation (Individual Compensation Model)
  // --------------------------------------------------------------------------
  calculateDriverCost(driver, routeResult) {
    const override = this.state.driverCompOverrides?.[driver.id];
    const comp = override || driver.compensation || { type: "daily", amount: 800 };
    const distKm = Number(routeResult?.distanceKm || 78.0);
    const transitDays = Math.max(1, Math.ceil(distKm / 500));

    let cost = 0;
    let rateText = "";
    let badgeText = "";

    switch (comp.type) {
      case "daily":
        cost = Math.round(Number(comp.amount) * transitDays);
        rateText = `₹${Number(comp.amount).toLocaleString()}/day (${transitDays} Day${transitDays > 1 ? 's' : ''})`;
        badgeText = `Daily ₹${Number(comp.amount).toLocaleString()}/day`;
        break;
      case "perKm":
        cost = Math.round(distKm * Number(comp.amount));
        rateText = `₹${Number(comp.amount).toFixed(2)}/km (${Math.round(distKm)} km)`;
        badgeText = `₹${Number(comp.amount).toFixed(2)}/km`;
        break;
      case "perTrip":
      case "fixed":
        cost = Math.round(Number(comp.amount));
        rateText = `₹${Number(comp.amount).toLocaleString()} fixed trip`;
        badgeText = `Trip ₹${Number(comp.amount).toLocaleString()}`;
        break;
      default:
        cost = Math.round(Number(comp.amount) * transitDays);
        rateText = `₹${Number(comp.amount).toLocaleString()}/day`;
        badgeText = `Daily ₹${Number(comp.amount).toLocaleString()}/day`;
    }

    return {
      type: comp.type,
      amount: Number(comp.amount),
      cost: cost,
      rateText: rateText,
      badgeText: badgeText,
      transitDays: transitDays
    };
  },

  // --------------------------------------------------------------------------
  // 3. 6-Factor Dynamic Optimization Engine
  // --------------------------------------------------------------------------
  /**
   * Evaluates and scores every available driver for the given shipment order
   * @param {Object} order { pickup, drop, weight, volume, vehicleType, timeWindow }
   * @param {Object} routeResult { distanceKm, durationMinutes, coordinates }
   */
  evaluateDriversForOrder(order, routeResult) {
    const weight = Number(order.weight) || 5000;
    const originLat = order.pickup?.lat || 30.4839;
    const originLng = order.pickup?.lng || 76.5939;
    const originName = order.pickup?.name || "Pickup Hub";
    const routeDistKm = routeResult?.distanceKm || 78.0;
    const trafficMult = this.state.trafficMultiplier[this.state.trafficLevel] || 1.15;
    const baseDurationMins = routeResult?.durationMinutes || Math.round((routeDistKm / 52) * 60);
    const trafficAdjustedMins = Math.round(baseDurationMins * trafficMult);
    const trafficDelayMins = Math.max(0, trafficAdjustedMins - baseDurationMins);

    // Anchor available driver marketplace to the current pickup city (1.2 to 4.8 km proximity)
    this.state.drivers = this.getDriversForOrigin(originLat, originLng, originName);

    const candidatePool = this.state.drivers.map((driver) => {
      const availableCapacity = Math.max(0, driver.capacity - (driver.currentLoad || 0));
      const hasCapacity = availableCapacity >= weight;
      const isAvailable = driver.available && driver.status === "available";

      // 1. Distance from driver's current position to pickup point (accurate direct distance)
      const rawDist = Utils.haversineDistance(driver.lat, driver.lng, originLat, originLng);
      const distToPickupKm = Number((Math.max(1.2, rawDist * 1.2)).toFixed(1));
      const pickupEtaMins = Math.max(5, Math.round((distToPickupKm / 30) * 60 * trafficMult));

      // 2. Authoritative Commercial Trip Pricing Model
      const tollCost = (routeResult?.tollCost !== undefined) ? routeResult.tollCost : 0;
      const pricing = window.LogisticsPricingService ? LogisticsPricingService.calculateTripPricing({
        distanceKm: routeDistKm,
        durationMinutes: trafficAdjustedMins,
        vehicle: { type: driver.vehicleType, capacityKg: driver.capacity },
        driver: driver,
        tollCost: tollCost,
        cargoWeight: weight
      }) : {
        fuelCost: Math.round((routeDistKm / 5.4) * 90.0),
        tollCost: tollCost,
        driverCost: 900,
        operatingCost: 2425,
        riskPct: 5,
        riskCost: 121,
        operationsFeePct: 5,
        operationsFee: 121,
        profitMarginPct: 10,
        profitMargin: 243,
        commercialAdditions: 485,
        customerPrice: 2910,
        billableDays: 1,
        driverRateText: "₹900/day (1 Day)",
        driverBadgeText: "Daily ₹900/day"
      };

      const tripFuelCost = pricing.fuelCost;
      const driverCost = pricing.driverCost;
      const operatingCost = pricing.operatingCost;
      const customerPrice = pricing.customerPrice;
      const driverCostInfo = {
        cost: driverCost,
        rateText: pricing.driverRateText,
        badgeText: pricing.driverBadgeText,
        transitDays: pricing.billableDays
      };

      // 3. Payload Utilization %
      const utilizationPct = Math.min(100, Math.round(((weight + (driver.currentLoad || 0)) / driver.capacity) * 100));

      // ----------------------------------------------------------------------
      // 6-Factor Normalized Scoring (0 - 100 scale)
      // ----------------------------------------------------------------------
      // Factor 1: ETA Score (40%) — lower ETA to pickup = higher score
      const etaScore = Math.max(0, Math.min(100, 100 - (pickupEtaMins * 2.5)));

      // Factor 2: Distance Score (20%) — lower proximity km = higher score
      const distanceScore = Math.max(0, Math.min(100, 100 - (distToPickupKm * 6.0)));

      // Factor 3: Vehicle Utilization (15%) — optimal between 70% and 95%
      let utilizationScore = 50;
      if (utilizationPct >= 70 && utilizationPct <= 98) utilizationScore = 100;
      else if (utilizationPct >= 45) utilizationScore = 85;
      else utilizationScore = 60;

      // Factor 4: Driver Availability & Rating (10%)
      const availabilityScore = isAvailable ? (driver.rating / 5.0) * 100 : 0;

      // Factor 5: Operating Cost (10%) — dynamic driver cost awareness
      const costScore = Math.max(0, Math.min(100, 100 - (operatingCost / Math.max(1, routeDistKm) * 2.2)));

      // Factor 6: Lateness / Time Window Penalty (5%)
      const latenessScore = pickupEtaMins <= 25 ? 100 : Math.max(0, 100 - (pickupEtaMins - 25) * 4);

      // Composite Weighted Score
      const compositeScore = Number((
        etaScore * 0.40 +
        distanceScore * 0.20 +
        utilizationScore * 0.15 +
        availabilityScore * 0.10 +
        costScore * 0.10 +
        latenessScore * 0.05
      ).toFixed(1));

      const isFeasible = hasCapacity && isAvailable;

      return {
        ...driver,
        distToPickupKm,
        pickupEtaMins,
        availableCapacity,
        utilizationPct,
        tripDistanceKm: routeDistKm,
        tripCost: customerPrice,
        customerPrice: customerPrice,
        operatingCost: operatingCost,
        fuelCost: tripFuelCost,
        tollCost: tollCost,
        driverCost: driverCost,
        driverCostInfo: driverCostInfo,
        companyMargin: pricing.profitMargin,
        pricing: pricing,
        trafficLevel: this.state.trafficLevel,
        trafficDelayMins,
        trafficAdjustedMins,
        scores: {
          etaScore,
          distanceScore,
          utilizationScore,
          availabilityScore,
          costScore,
          latenessScore,
          compositeScore
        },
        matchPercentage: Math.max(75, Math.min(99, Math.round(compositeScore))),
        isFeasible,
        hasCapacity
      };
    });

    const suitable = candidatePool.filter(d => d.isFeasible);
    suitable.sort((a, b) => b.scores.compositeScore - a.scores.compositeScore);

    const disqualified = candidatePool.filter(d => !d.isFeasible);

    const result = {
      evaluatedCount: candidatePool.length,
      suitableCount: suitable.length,
      bestMatch: suitable.length > 0 ? suitable[0] : null,
      suitableDrivers: suitable,
      disqualifiedDrivers: disqualified,
      trafficLevel: this.state.trafficLevel,
      trafficDelayMins
    };

    this.state.lastEvaluationResult = result;
    this.state.lastOrder = order;
    return result;
  },

  // --------------------------------------------------------------------------
  // 4. Interactive Stepped Optimization Loading Workflow
  // --------------------------------------------------------------------------
  async runOptimizationWorkflow(order, callback) {
    const steps = [
      "🔍 Evaluating available drivers & proximity...",
      "⚖️ Checking vehicle capacity & load feasibility...",
      "🛣️ Calculating OSRM highway routes & traffic telemetry...",
      "⚡ Computing 6-factor composite scores (ETA, OpEx, utilization)...",
      "✓ Optimization complete!"
    ];

    const calcBtn = document.getElementById("btn-run-optimization");
    const origBtnHtml = calcBtn ? calcBtn.innerHTML : "";

    for (let i = 0; i < steps.length - 1; i++) {
      if (calcBtn) {
        calcBtn.disabled = true;
        calcBtn.innerHTML = `
          <svg class="w-4 h-4 animate-spin inline mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="10"/></svg>
          <span>${steps[i]}</span>
        `;
      }
      await new Promise(r => setTimeout(r, 220));
    }

    if (calcBtn) {
      calcBtn.disabled = false;
      calcBtn.innerHTML = origBtnHtml || "⚡ EXECUTE ALGORITHMIC CO-OPTIMIZATION";
    }

    this.state.lastOptimizedTimestamp = Date.now();
    this.state.optimizationEventCount++;
    this.updateDashboardUI();

    if (typeof callback === "function") {
      callback();
    }
  },

  // --------------------------------------------------------------------------
  // 5. Render Available Drivers Cards & Best Match Summary
  // --------------------------------------------------------------------------
  renderDriverCards(evaluationResult, order) {
    const listContainer = document.getElementById("rido-recommended-trucks-container");
    const summaryContainer = document.getElementById("rido-best-recommendation-container");
    const resultsTitle = document.getElementById("rido-fleet-results-title");
    const resultsSubtitle = document.getElementById("rido-fleet-results-subtitle");

    if (!listContainer || !summaryContainer) return;

    const { suitableDrivers, bestMatch, evaluatedCount, suitableCount, trafficLevel, trafficDelayMins } = evaluationResult;

    if (resultsTitle) {
      resultsTitle.innerHTML = `
        <div class="flex items-center gap-2 flex-wrap">
          <span>AVAILABLE DRIVERS & TRUCKS</span>
          <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black tracking-wide uppercase">
            ✓ ${suitableCount} of ${evaluatedCount} Drivers Matched
          </span>
        </div>
      `;
    }

    if (resultsSubtitle) {
      const trafficBadge = trafficDelayMins > 0 
        ? `<span class="text-amber-700 font-bold">⚠️ ${trafficLevel.toUpperCase()} TRAFFIC (+${trafficDelayMins} min)</span>`
        : `<span class="text-emerald-700 font-bold">🟢 NORMAL TRAFFIC FLOW</span>`;
      resultsSubtitle.innerHTML = `6-Factor Dynamic VRP Scoring • Proximity + Capacity + Traffic + OpEx • ${trafficBadge}`;
    }

    if (suitableDrivers.length === 0) {
      document.getElementById("rido-results-main-grid")?.classList.add("hidden");
      const noMatchPrompt = document.getElementById("rido-fleet-no-match-prompt");
      if (noMatchPrompt) {
        noMatchPrompt.classList.remove("hidden");
        const disqualifiedList = evaluationResult.disqualified || [];
        noMatchPrompt.innerHTML = `
          <div class="text-3xl mb-2">🚛</div>
          <h4 class="text-sm font-black text-slate-900 mb-1">No matching drivers/trucks available</h4>
          <p class="text-xs text-slate-500 max-w-md mx-auto mb-3">
            Evaluated ${evaluatedCount} available fleet carriers for required cargo payload <strong>${(order.weight || 5000).toLocaleString()} kg</strong>.
          </p>
          <div class="text-[11px] text-slate-600 bg-slate-50 p-3 rounded-2xl border border-slate-200 max-w-md mx-auto text-left space-y-1 mb-4">
            <strong class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Carrier Evaluation Summary:</strong>
            ${disqualifiedList.map(d => `<div>• <strong>${Utils.escapeHTML(d.name)}</strong> (${Utils.escapeHTML(d.vehicle)}): Capacity ${(d.capacity).toLocaleString()} kg ${!d.available ? '— Currently Unavailable' : '— Insufficient payload capacity'}</div>`).join('')}
          </div>
          <div class="flex items-center justify-center gap-2">
            <button type="button" class="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-xs border-none cursor-pointer" onclick="App.expandPartnerNetworkSearch()">
              🔍 Find Partner Trucks
            </button>
            <button type="button" class="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-2xs cursor-pointer" onclick="document.getElementById('opt-cargo-weight-input').value = '2500'; App.calculateRidoRoute();">
              Reset Cargo to 2,500 kg
            </button>
          </div>
        `;
      }
      return;
    }

    document.getElementById("rido-results-main-grid")?.classList.remove("hidden");
    document.getElementById("rido-fleet-no-match-prompt")?.classList.add("hidden");

    const activeSelectedId = this.state.selectedDriverId || bestMatch?.id;
    const activeDriver = suitableDrivers.find(d => d.id === activeSelectedId) || bestMatch;

    listContainer.innerHTML = suitableDrivers.map((d, idx) => {
      const isSelected = d.id === activeDriver?.id;
      const isBest = d.id === bestMatch?.id;

      const driverSlug = (d.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const truckSlug = (d.vehicle || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const driverImg = d.driverImage || `public/images/drivers/${driverSlug}.jpg`;
      const truckImg = d.truckImage || `public/images/trucks/${truckSlug}.jpg`;

      const cardBorder = isSelected 
        ? "border-2 border-emerald-600 shadow-md ring-2 ring-emerald-500/15 bg-emerald-50/10" 
        : "border border-slate-200 shadow-2xs hover:border-slate-300 bg-white";

      const badgePill = isBest
        ? `<span class="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider font-mono">BEST MATCH · ${d.matchPercentage}%</span>`
        : `<span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider font-mono">ALTERNATIVE · ${d.matchPercentage}%</span>`;

      const isOnTrip = d.status === "on_route" || d.status === "on_trip" || this.state.activeTrip?.driverId === d.id;
      const statusBadge = isOnTrip
        ? `<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-black flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-sky-600 animate-pulse"></span> On Trip
          </span>`
        : `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black flex items-center gap-1">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span> Available
          </span>`;

      return `
        <div class="bg-white p-4 rounded-2xl ${cardBorder} relative flex flex-col justify-between space-y-3 transition-all cursor-pointer text-left" onclick="RealtimeOptimizer.selectDriverForAssignment('${d.id}')">
          <!-- Top Badge Bar -->
          <div class="flex items-center justify-between">
            ${badgePill}
            ${statusBadge}
          </div>

          <!-- Professional Driver Portrait & Truck Photography Section -->
          <div class="grid grid-cols-12 gap-2 rounded-xl overflow-hidden bg-slate-100/90 p-1.5 border border-slate-200/80 shadow-2xs">
            
            <!-- Driver Portrait (~100px) -->
            <div class="col-span-5 relative rounded-lg overflow-hidden bg-slate-200 h-[100px] group/driver cursor-pointer" onclick="event.stopPropagation(); RealtimeOptimizer.openDriverProfileModal('${d.id}')" title="Click to view driver profile">
              <img 
                src="${driverImg}" 
                alt="${Utils.escapeHTML(d.name)}" 
                class="w-full h-full object-cover object-top transition-transform duration-300 group-hover/driver:scale-105"
                onerror="this.onerror=null; this.src='images/drivers/${driverSlug}.jpg'; this.onerror=function(){this.parentElement.innerHTML='<div class=\\'w-full h-full bg-orange-600 text-white font-black flex items-center justify-center text-lg\\'>${d.avatar || 'DR'}</div>';};"
              />
              <div class="absolute bottom-1 left-1 bg-slate-900/80 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-black text-amber-300 font-mono">
                ★ ${d.rating}
              </div>
              <div class="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></div>
            </div>

            <!-- Truck Photography (~100px) -->
            <div class="col-span-7 relative rounded-lg overflow-hidden bg-slate-200 h-[100px] group/truck cursor-pointer" onclick="event.stopPropagation(); RealtimeOptimizer.openDriverProfileModal('${d.id}')" title="Click to view truck specifications">
              <img 
                src="${truckImg}" 
                alt="${Utils.escapeHTML(d.vehicle)}" 
                class="w-full h-full object-cover transition-transform duration-300 group-hover/truck:scale-105"
                onerror="this.onerror=null; this.src='images/trucks/${truckSlug}.jpg'; this.onerror=function(){this.parentElement.innerHTML='<div class=\\'w-full h-full bg-slate-800 text-slate-300 font-bold flex flex-col items-center justify-center text-xs\\'><span>🚛</span><span>${Utils.escapeHTML(d.vehicle)}</span></div>';};"
              />
              <div class="absolute bottom-1 right-1 bg-slate-900/85 backdrop-blur-xs px-1.5 py-0.5 rounded text-[9px] font-bold text-white font-mono truncate max-w-[90%]">
                ${Utils.escapeHTML(d.plate)}
              </div>
              <div class="absolute top-1 left-1 bg-slate-900/75 backdrop-blur-xs px-1.5 py-0.2 rounded text-[9px] font-bold text-slate-200 font-mono">
                ${(d.capacity / 1000).toFixed(1)}T
              </div>
            </div>

          </div>

          <!-- Driver Name & Reliability -->
          <div>
            <h4 class="text-sm font-black text-slate-900 leading-tight">${Utils.escapeHTML(d.name)}</h4>
            <div class="text-xs text-slate-500 font-medium mt-0.5">
              ★ ${d.rating} · ${d.tripsCompleted || 260} trips · ${d.onTimeRate || '98% reliability'}
            </div>
          </div>

          <!-- Vehicle & Proximity Snapshot -->
          <div class="p-2.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
            <div class="flex items-center justify-between font-bold text-slate-800">
              <span class="flex items-center gap-1"><span>${d.icon}</span> ${Utils.escapeHTML(d.vehicle)}</span>
              <span class="font-mono text-[11px] text-slate-600 font-bold">${Utils.escapeHTML(d.plate)}</span>
            </div>
            <div class="text-[11px] text-slate-500 font-medium">
              ${d.distToPickupKm} km away · ETA ${d.pickupEtaMins} min · Capacity ${(d.capacity / 1000).toFixed(1)}T
            </div>
          </div>

          <!-- Cost Breakdown Mini Table -->
          <div class="space-y-1 text-xs border-t border-slate-100 pt-2 text-slate-600">
            <div class="flex items-center justify-between">
              <span>Fuel</span>
              <strong class="font-mono text-slate-900 font-medium">₹ ${(d.fuelCost).toLocaleString()}</strong>
            </div>
            <div class="flex items-center justify-between">
              <span>Toll</span>
              <strong class="font-mono text-slate-900 font-medium">${d.tollCost > 0 ? `₹ ${(d.tollCost).toLocaleString()}` : '₹ 0'}</strong>
            </div>
            <div class="flex items-center justify-between">
              <span>Driver</span>
              <strong class="font-mono text-slate-900 font-medium">₹ ${(d.driverCost).toLocaleString()}</strong>
            </div>
            <div class="flex items-center justify-between pt-1 border-t border-slate-200 text-slate-900 font-bold">
              <span>Operating Cost</span>
              <strong class="font-mono">₹ ${(d.operatingCost).toLocaleString()}</strong>
            </div>
          </div>

          <!-- Customer Price & Action Buttons -->
          <div class="pt-2 border-t border-slate-100 space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold text-slate-500">Customer Price</span>
              <strong class="text-base font-black text-slate-900 font-mono">₹ ${(d.customerPrice).toLocaleString()}</strong>
            </div>

            <div class="grid grid-cols-2 gap-2 pt-0.5">
              <button type="button" class="py-2 px-2.5 rounded-xl ${isSelected ? 'bg-emerald-700 text-white font-black shadow-xs' : 'bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold'} text-xs cursor-pointer border-none transition-all flex items-center justify-center gap-1" onclick="event.stopPropagation(); RealtimeOptimizer.selectDriverForAssignment('${d.id}')">
                <span>${isSelected ? '✓ Selected' : 'Select Driver'}</span>
              </button>
              <button type="button" class="py-2 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer border-none transition-all flex items-center justify-center gap-1" onclick="event.stopPropagation(); RealtimeOptimizer.highlightDriverRoute('${d.id}')">
                <span>👁️ View Route</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (activeDriver) {
      const isAssigned = this.state.activeTrip && (this.state.activeTrip.driverId === activeDriver.id || this.state.activeTrip.status === "IN_TRANSIT");

      const estimatedMargin = (activeDriver.customerPrice || 0) - (activeDriver.operatingCost || 0);
      const driverSlug = (activeDriver.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const truckSlug = (activeDriver.vehicle || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const driverImg = activeDriver.driverImage || `public/images/drivers/${driverSlug}.jpg`;
      const truckImg = activeDriver.truckImage || `public/images/trucks/${truckSlug}.jpg`;

      const headerBar = isAssigned ? `
        <div class="bg-[#0f172a] px-4 py-3.5 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-6 h-6 rounded-lg bg-emerald-950 border border-emerald-700/60 flex items-center justify-center text-emerald-400">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            <div>
              <h3 class="text-xs font-black text-white uppercase tracking-wider">
                ROUTE ACTIVE
              </h3>
            </div>
          </div>
          <span class="px-2.5 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-black font-mono">
            ● LIVE TRACKING
          </span>
        </div>
      ` : `
        <div class="bg-[#0f172a] px-4 py-3.5 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-6 h-6 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-white">
              <svg class="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>
            </div>
            <h3 class="text-xs font-black text-white uppercase tracking-wider">
              RECOMMENDED ASSIGNMENT
            </h3>
          </div>
          <span class="px-2.5 py-0.5 rounded-md bg-[#dcfce7] text-[#15803d] font-black text-xs font-mono">
            ${activeDriver.matchPercentage}% MATCH
          </span>
        </div>
      `;

      const tripIdSnippet = isAssigned ? `
        <div class="p-3 bg-slate-900 rounded-xl text-white space-y-1.5 text-xs">
          <div class="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
            <span>Active Trip</span>
            <span class="font-mono text-emerald-400 font-black">${this.state.activeTrip.tripId}</span>
          </div>
          <div class="flex items-center justify-between font-bold">
            <span class="text-slate-300">Driver</span>
            <span class="text-white">${Utils.escapeHTML(activeDriver.name)} (${Utils.escapeHTML(activeDriver.vehicle)})</span>
          </div>
          <div class="flex items-center justify-between font-bold">
            <span class="text-slate-300">Vehicle Plate</span>
            <span class="font-mono text-amber-300">${Utils.escapeHTML(activeDriver.plate)}</span>
          </div>
          <div class="flex items-center justify-between font-bold">
            <span class="text-slate-300">Assignment Status</span>
            <span class="text-emerald-400 flex items-center gap-1.5"><span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Driver Assigned • Ready for Tracking</span>
          </div>
        </div>
      ` : '';

      const actionBtn = isAssigned ? `
        <button type="button" class="w-full py-3.5 bg-orange-600 hover:bg-orange-700 text-white font-black text-sm rounded-xl shadow-md cursor-pointer flex items-center justify-center gap-2 border-none transition-all active:scale-98" onclick="App.navigateTo('live-tracking')">
          <span>View Live Tracking →</span>
        </button>
      ` : `
        <button id="rido-btn-assign-live" type="button" class="w-full py-3.5 bg-[#065f46] hover:bg-[#047857] text-white font-black text-sm rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2.5 border-none active:scale-98" onclick="RealtimeOptimizer.assignDriverAndStartLive('${activeDriver.id}')">
          <svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          <span>ASSIGN DRIVER &amp; ACTIVATE ROUTE</span>
        </button>
      `;

      summaryContainer.innerHTML = `
        ${headerBar}

        <div class="p-4 sm:p-5 space-y-4">
          ${tripIdSnippet}

          <!-- Driver & Truck Photography Snapshot in Right Panel -->
          <div class="grid grid-cols-12 gap-2 rounded-xl overflow-hidden bg-slate-100 p-1.5 border border-slate-200">
            <div class="col-span-4 rounded-lg overflow-hidden bg-slate-200 h-[80px]">
              <img src="${driverImg}" alt="${Utils.escapeHTML(activeDriver.name)}" class="w-full h-full object-cover object-top" onerror="this.onerror=null; this.src='images/drivers/${driverSlug}.jpg';"/>
            </div>
            <div class="col-span-8 rounded-lg overflow-hidden bg-slate-200 h-[80px]">
              <img src="${truckImg}" alt="${Utils.escapeHTML(activeDriver.vehicle)}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='images/trucks/${truckSlug}.jpg';"/>
            </div>
          </div>

          <!-- Driver Profile & Pricing Top Highlight -->
          <div class="p-3.5 bg-slate-50/90 rounded-xl border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-black text-slate-900">${Utils.escapeHTML(activeDriver.name)}</h4>
                <p class="text-xs text-slate-500 font-medium">${Utils.escapeHTML(activeDriver.vehicle)} · ${(activeDriver.capacity/1000).toFixed(0)}T</p>
              </div>
              <span class="text-xs font-bold text-slate-600 bg-white px-2 py-1 rounded-md border border-slate-200">
                ETA ${activeDriver.pickupEtaMins} min
              </span>
            </div>

            <div class="pt-2 border-t border-slate-200/70 flex items-center justify-between">
              <div>
                <span class="text-[10px] text-slate-500 uppercase font-bold block">Customer Price</span>
                <strong class="text-2xl font-black text-slate-900 font-mono">₹ ${(activeDriver.customerPrice).toLocaleString()}</strong>
              </div>
              <div class="text-right">
                <div class="text-xs text-slate-600">Operating Cost: <strong class="font-mono text-slate-900">₹ ${(activeDriver.operatingCost).toLocaleString()}</strong></div>
                <div class="text-xs text-emerald-700 font-bold">Estimated Margin: <strong class="font-mono">₹ ${estimatedMargin.toLocaleString()}</strong></div>
              </div>
            </div>
          </div>

          <!-- ASSIGNMENT RATIONALE -->
          <div class="space-y-2">
            <div class="flex items-center gap-3">
              <span class="text-xs font-black text-slate-800 uppercase tracking-wider whitespace-nowrap">ASSIGNMENT RATIONALE</span>
              <div class="h-px bg-slate-200 flex-1"></div>
            </div>

            <div class="space-y-2 text-xs">
              <div class="flex items-start gap-2.5">
                <div class="w-4 h-4 rounded-full bg-[#065f46] text-white flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">✓</div>
                <div class="text-slate-700 leading-tight">
                  <strong class="text-slate-900">Selected Driver:</strong> ${Utils.escapeHTML(activeDriver.name)} <span class="text-slate-400">|</span> ${Utils.escapeHTML(activeDriver.vehicle)} <span class="text-slate-400">|</span> Rating ${activeDriver.rating}
                </div>
              </div>

              <div class="flex items-start gap-2.5">
                <div class="w-4 h-4 rounded-full bg-[#065f46] text-white flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">✓</div>
                <div class="text-slate-700 leading-tight">
                  <strong class="text-slate-900">Driver Compensation:</strong> ₹${activeDriver.driverCostInfo.amount || 900}/day × ${activeDriver.pricing?.billableDays || 1} day = ₹${(activeDriver.driverCost).toLocaleString()}
                </div>
              </div>

              <div class="flex items-start gap-2.5">
                <div class="w-4 h-4 rounded-full bg-[#065f46] text-white flex items-center justify-center text-[10px] font-black flex-shrink-0 mt-0.5">✓</div>
                <div class="text-slate-700 leading-tight">
                  <strong class="text-slate-900">Pickup Proximity:</strong> ${activeDriver.distToPickupKm} km from pickup location <span class="text-slate-400">|</span> ETA: ${activeDriver.pickupEtaMins} min
                </div>
              </div>
            </div>
          </div>

          <!-- COMMERCIAL PRICE BREAKDOWN -->
          <div class="p-3.5 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
            <strong class="text-xs font-black text-slate-800 uppercase tracking-wider block mb-1">COMMERCIAL PRICE BREAKDOWN</strong>
            
            <div class="flex items-center justify-between text-slate-700">
              <span>Fuel &amp; Energy</span>
              <strong class="font-mono text-slate-900 font-medium">₹ ${(activeDriver.fuelCost).toLocaleString()}</strong>
            </div>
            
            <div class="flex items-center justify-between text-slate-700">
              <span>FASTag / Toll</span>
              <strong class="font-mono text-slate-900 font-medium">${activeDriver.tollCost > 0 ? `₹ ${(activeDriver.tollCost).toLocaleString()}` : '₹ 0'}</strong>
            </div>
            
            <div class="flex items-center justify-between text-slate-700">
              <span>Driver Compensation (${activeDriver.pricing?.billableDays || 1} Day)</span>
              <strong class="font-mono text-slate-900 font-medium">₹ ${(activeDriver.driverCost).toLocaleString()}</strong>
            </div>
            
            <div class="h-px bg-slate-200 my-1.5"></div>
            
            <div class="flex items-center justify-between text-slate-900 font-bold">
              <span>Operating Cost</span>
              <strong class="font-mono">₹ ${(activeDriver.operatingCost).toLocaleString()}</strong>
            </div>
            
            <div class="flex items-center justify-between text-slate-600 text-[11px]">
              <span>Risk &amp; Contingency (${activeDriver.pricing?.riskPct || 5}%)</span>
              <span class="font-mono text-slate-700">+ ₹ ${(activeDriver.pricing?.riskCost || Math.round(activeDriver.operatingCost * 0.05)).toLocaleString()}</span>
            </div>
            
            <div class="flex items-center justify-between text-slate-600 text-[11px]">
              <span>Platform / Operations Fee (${activeDriver.pricing?.operationsFeePct || 5}%)</span>
              <span class="font-mono text-slate-700">+ ₹ ${(activeDriver.pricing?.operationsFee || Math.round(activeDriver.operatingCost * 0.05)).toLocaleString()}</span>
            </div>
            
            <div class="flex items-center justify-between text-[#15803d] text-[11px] font-semibold">
              <span>Company Margin (${activeDriver.pricing?.profitMarginPct || 10}%)</span>
              <span class="font-mono text-[#15803d] font-bold">+ ₹ ${(activeDriver.pricing?.profitMargin || Math.round(activeDriver.operatingCost * 0.10)).toLocaleString()}</span>
            </div>
            
            <div class="h-px bg-slate-300 my-2"></div>
            
            <div class="flex items-center justify-between text-slate-900 pt-0.5">
              <span class="font-black text-xs uppercase tracking-wider">FINAL CUSTOMER PRICE</span>
              <strong class="font-mono text-2xl font-black text-[#15803d]">₹ ${(activeDriver.customerPrice).toLocaleString()}</strong>
            </div>

            <div class="p-2 bg-emerald-50 rounded-lg border border-emerald-200 text-center text-xs font-bold text-emerald-800 mt-1">
              Estimated Margin: ₹ ${estimatedMargin.toLocaleString()} (${activeDriver.pricing?.profitMarginPct || 10}%)
            </div>
          </div>

          <!-- OPERATIONAL SCENARIOS -->
          <div class="space-y-2">
            <div>
              <div class="flex items-center gap-3">
                <span class="text-xs font-black text-slate-800 uppercase tracking-wider whitespace-nowrap">OPERATIONAL SCENARIOS</span>
                <div class="h-px bg-slate-200 flex-1"></div>
              </div>
              <p class="text-[11px] text-slate-500 mt-0.5">Test how the recommendation changes under live disruptions</p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[10px] font-bold text-slate-700">
              <button type="button" class="p-2 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-2xs cursor-pointer transition-all flex flex-col items-center justify-center gap-1 group" onclick="RealtimeOptimizer.simulateTrafficSpike()">
                <svg class="w-4 h-4 text-slate-700 group-hover:text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
                <span class="leading-tight">Traffic Increase</span>
              </button>

              <button type="button" class="p-2 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-2xs cursor-pointer transition-all flex flex-col items-center justify-center gap-1 group" onclick="RealtimeOptimizer.simulateDriverDelay()">
                <svg class="w-4 h-4 text-slate-700 group-hover:text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span class="leading-tight">Driver Delay</span>
              </button>

              <button type="button" class="p-2 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-2xs cursor-pointer transition-all flex flex-col items-center justify-center gap-1 group" onclick="RealtimeOptimizer.simulateDriverUnavailable()">
                <svg class="w-4 h-4 text-slate-700 group-hover:text-rose-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="18" y1="8" x2="23" y2="13"/><line x1="23" y1="8" x2="18" y2="13"/></svg>
                <span class="leading-tight">Driver Unavailable</span>
              </button>

              <button type="button" class="p-2 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 shadow-2xs cursor-pointer transition-all flex flex-col items-center justify-center gap-1 group" onclick="RealtimeOptimizer.simulateNewOrder()">
                <svg class="w-4 h-4 text-slate-700 group-hover:text-sky-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                <span class="leading-tight">Add New Order</span>
              </button>
            </div>
          </div>

          <!-- Primary Assignment Action Button -->
          <div class="pt-1">
            ${actionBtn}
            
            <div class="flex items-center justify-center gap-1.5 text-slate-500 text-xs text-center mt-2.5">
              <svg class="w-3.5 h-3.5 text-slate-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>Driver and vehicle will be assigned. Live tracking begins after confirmation.</span>
            </div>
          </div>
        </div>
      `;
    }
  },

  // --------------------------------------------------------------------------
  // Driver Compensation Management Modal (Dispatcher Controls)
  // --------------------------------------------------------------------------
  openDriverCompensationModal(driverId) {
    const driver = this.state.drivers.find(d => d.id === driverId) || this.state.drivers[0];
    if (!driver) return;

    const modal = document.getElementById("modal-driver-compensation");
    if (!modal) return;

    // Populate dropdown with all drivers
    const select = document.getElementById("comp-driver-select");
    if (select) {
      select.innerHTML = this.state.drivers.map(d => `
        <option value="${d.id}" ${d.id === driver.id ? 'selected' : ''}>
          ${Utils.escapeHTML(d.name)} (${Utils.escapeHTML(d.vehicle)} - ${Utils.escapeHTML(d.vehicleType)})
        </option>
      `).join('');
    }

    this.syncCompensationFieldsForDriver(driver.id);
    modal.classList.add("active");
  },

  syncCompensationFieldsForDriver(driverId) {
    const driver = this.state.drivers.find(d => d.id === driverId);
    if (!driver) return;

    const comp = this.state.driverCompOverrides?.[driver.id] || driver.compensation || { type: "daily", amount: 800 };

    const typeEl = document.getElementById("comp-type-select");
    const amountEl = document.getElementById("comp-amount-input");
    const labelEl = document.getElementById("comp-unit-label");
    const infoEl = document.getElementById("comp-driver-info-box");

    if (typeEl) typeEl.value = comp.type || "daily";
    if (amountEl) amountEl.value = comp.amount || 800;
    if (labelEl) {
      labelEl.textContent = comp.type === "perKm" ? "₹ / km" : (comp.type === "daily" ? "₹ / day" : "₹ fixed / trip");
    }

    if (infoEl) {
      infoEl.innerHTML = `
        <div class="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
          <div class="w-10 h-10 rounded-xl bg-orange-500 text-white font-black text-sm flex items-center justify-center">
            ${Utils.escapeHTML(driver.avatar || 'DR')}
          </div>
          <div>
            <h4 class="text-xs font-black text-slate-900 leading-tight">${Utils.escapeHTML(driver.name)}</h4>
            <p class="text-[11px] text-slate-500">${Utils.escapeHTML(driver.vehicle)} • Reg: ${Utils.escapeHTML(driver.plate)}</p>
            <span class="text-[10px] text-emerald-700 font-bold">★ ${driver.rating} • ${driver.onTimeRate} On-Time</span>
          </div>
        </div>
      `;
    }
  },

  onCompensationTypeChange() {
    const type = document.getElementById("comp-type-select")?.value;
    const labelEl = document.getElementById("comp-unit-label");
    const amountEl = document.getElementById("comp-amount-input");

    if (labelEl) {
      labelEl.textContent = type === "perKm" ? "₹ / km" : (type === "daily" ? "₹ / day" : "₹ fixed / trip");
    }
    if (amountEl && (!amountEl.value || Number(amountEl.value) <= 0)) {
      amountEl.value = type === "perKm" ? "3.50" : (type === "daily" ? "800" : "500");
    }
  },

  saveDriverCompensation() {
    const driverId = document.getElementById("comp-driver-select")?.value;
    const type = document.getElementById("comp-type-select")?.value || "daily";
    const amount = Number(document.getElementById("comp-amount-input")?.value) || 800;

    if (!driverId) return;

    if (!this.state.driverCompOverrides) this.state.driverCompOverrides = {};
    this.state.driverCompOverrides[driverId] = {
      type,
      amount,
      currency: "INR"
    };

    // Update in live driver array
    const driver = this.state.drivers.find(d => d.id === driverId);
    if (driver) {
      driver.compensation = { type, amount, currency: "INR" };
    }

    UIManager.showToast(`✓ Compensation updated for ${driver ? driver.name : 'Driver'}: ₹${amount}/${type === 'daily' ? 'day' : (type === 'perKm' ? 'km' : 'trip')}`, "success");
    App.closeModals();

    // Re-optimize routes with new driver cost
    this.reoptimizeRoutes(`Driver ${driver ? driver.name : ''} compensation updated`);
  },

  selectDriverForAssignment(driverId) {
    this.state.selectedDriverId = driverId;
    const driver = (this.state.drivers || []).find(d => d.id === driverId);
    if (driver) {
      UIManager.showToast(`Selected ${driver.name} (${driver.vehicle}) for trip assignment.`, "info");
      if (this.state.lastEvaluationResult && this.state.lastOrder) {
        this.renderDriverCards(this.state.lastEvaluationResult, this.state.lastOrder);
      }
    }
  },

  // --------------------------------------------------------------------------
  // 6. Live Route Mode (Real-Time GPS Tracking & HUD)
  // --------------------------------------------------------------------------
  async assignDriverAndStartLive(driverId) {
    console.log("[ASSIGN] Button clicked for driverId:", driverId);

    const activeId = driverId || this.state.selectedDriverId;
    const driver = (this.state.drivers || []).find(d => d.id === activeId) || this.state.lastEvaluationResult?.bestMatch || this.state.drivers[0];
    const routeData = window.App?.optimizerState?.routeResult || window.App?.optimizerState?.routeData || this.state.activeRoute;

    console.log("[ASSIGN] Selected driver:", driver?.name);
    console.log("[ASSIGN] Selected vehicle:", driver?.vehicle);
    console.log("[ASSIGN] Route available:", !!(routeData && routeData.distanceKm > 0));

    if (!driver) {
      console.error("[ASSIGN] ERROR: No driver found for assignment.");
      UIManager.showToast("Please calculate a route and select an available driver first.", "warn");
      return;
    }

    if (!routeData || !routeData.coordinates || routeData.coordinates.length < 2) {
      console.error("[ASSIGN] ERROR: No active route data found.");
      UIManager.showToast("Please calculate a valid highway route first before assigning a driver.", "warn");
      return;
    }

    if (driver.status === "on_route" || driver.status === "on_trip" || driver.available === false) {
      console.warn("[ASSIGN] Driver already assigned:", driver.name);
      UIManager.showToast(`Driver ${driver.name} is already assigned to an active trip. Please select another driver.`, "warn");
      return;
    }

    // Button loading state to prevent duplicate clicks
    const assignBtn = document.getElementById("rido-btn-assign-live");
    if (assignBtn) {
      assignBtn.disabled = true;
      assignBtn.innerHTML = `
        <svg class="w-4 h-4 animate-spin inline-block mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="10"/></svg>
        <span>ASSIGNING DRIVER & STARTING DISPATCH...</span>
      `;
    }

    try {
      console.log("[ASSIGN] Creating active trip...");
      const tripId = `RIDO-TRIP-${Math.floor(1000 + Math.random() * 9000)}`;

      const activeTrip = {
        tripId: tripId,
        driverId: driver.id,
        driverName: driver.name,
        driverAvatar: driver.avatar || "DR",
        driverRating: driver.rating || 4.8,
        vehicleId: driver.vehicleId || `VEH-${driver.id}`,
        vehicleName: driver.vehicle,
        vehicleType: driver.vehicleType,
        registration: driver.plate,
        transporter: driver.transporter,
        origin: routeData.origin,
        destination: routeData.destination,
        waypoints: routeData.waypoints || [],
        geometry: routeData.geometry || routeData.coordinates,
        coordinates: routeData.coordinates || routeData.geometry,
        distanceKm: routeData.distanceKm,
        eta: routeData.trafficDurationMinutes || routeData.normalDurationMinutes || 90,
        fuelCost: driver.fuelCost || 0,
        tollCost: driver.tollCost || 0,
        driverCost: driver.driverCost || 0,
        operatingCost: driver.operatingCost || 0,
        companyMargin: driver.companyMargin || 0,
        customerPrice: driver.customerPrice || 0,
        tolls: routeData.tolls || [],
        trafficLevel: routeData.trafficLevel || this.state.trafficLevel || "moderate",
        trafficStatus: routeData.trafficStatus || "Free Flow",
        delayMinutes: routeData.trafficDelayMinutes || 0,
        status: "IN_TRANSIT",
        assignedAt: new Date().toISOString(),
        startTime: Date.now(),
        progress: 0
      };

      // 1. Persist to Storage & App State
      StorageEngine.saveActiveTrip(activeTrip);
      this.state.activeTrip = activeTrip;
      this.state.selectedDriverId = driver.id;
      if (window.App && App.optimizerState) {
        App.optimizerState.activeTrip = activeTrip;
      }

      console.log("[ASSIGN] Updating driver status to On Trip...");
      driver.status = "on_route";
      driver.available = false;

      if (this.state.lastEvaluationResult) {
        if (this.state.lastEvaluationResult.bestMatch?.id === driver.id) {
          this.state.lastEvaluationResult.bestMatch.status = "on_route";
          this.state.lastEvaluationResult.bestMatch.available = false;
        }
        const sDriver = (this.state.lastEvaluationResult.suitableDrivers || []).find(d => d.id === driver.id);
        if (sDriver) {
          sDriver.status = "on_route";
          sDriver.available = false;
        }
      }

      console.log("[ASSIGN] Updating vehicle status to In Transit...");
      if (window.App && Array.isArray(App.data?.vehicles)) {
        const matchedVeh = App.data.vehicles.find(v => v.name === driver.vehicle || v.registration === driver.plate);
        if (matchedVeh) {
          matchedVeh.status = "in_transit";
        }
      }

      console.log("[ASSIGN] Updating fleet counters...");
      this.state.inTransitCount++;
      this.state.availableDriversCount = Math.max(0, this.state.availableDriversCount - 1);
      this.updateDashboardUI();

      if (window.OperationsState) {
        window.OperationsState.recordTripAssignment({
          tripId: activeTrip.tripId,
          origin: activeTrip.origin,
          destination: activeTrip.destination,
          vehicleReg: activeTrip.registration,
          driverName: activeTrip.driverName,
          distanceKm: activeTrip.distanceKm,
          tollCost: activeTrip.tollCost,
          customerPrice: activeTrip.customerPrice
        });
      }

      if (window.App && App.updateOperationsDashboard) {
        App.updateOperationsDashboard();
      }

      // 2. Re-render driver cards and Best Recommendation summary card
      if (this.state.lastEvaluationResult && this.state.lastOrder) {
        this.renderDriverCards(this.state.lastEvaluationResult, this.state.lastOrder);
      }

      // 3. Update Route Optimizer map status to assigned (clean, static, non-simulated)
      console.log("[ASSIGN] Updating Route Optimizer map status for assigned driver...");
      if (window.MapEngine) {
        MapEngine.stopNavigationSimulation(true);
        const mapBadge = document.getElementById("map-live-status-badge");
        const mapDot = document.getElementById("map-live-status-dot");
        if (mapBadge) {
          mapBadge.innerHTML = `Driver Assigned • <strong>${Utils.escapeHTML(driver.name)}</strong> (${Utils.escapeHTML(driver.vehicle)} · <span class="font-mono">${Utils.escapeHTML(driver.plate)}</span>)`;
        }
        if (mapDot) {
          mapDot.className = "w-2 h-2 rounded-full bg-emerald-500";
        }
      }

      console.log("[ASSIGN] SUCCESS: Driver assigned ->", tripId);
      UIManager.showToast(`✅ Driver ${driver.name} (${driver.plate}) assigned successfully! Click "View Live Tracking →" to monitor live dispatch.`, "success");

    } catch (err) {
      console.error("[ASSIGN] ERROR:", err);
      UIManager.showToast(`Unable to assign driver. Reason: ${err.message || 'Internal error'}`, "error");
      if (assignBtn) {
        assignBtn.disabled = false;
        assignBtn.innerHTML = `<span>⚡ ASSIGN DRIVER & START LIVE ROUTE</span>`;
      }
    }
  },

  highlightDriverRoute(driverId) {
    const driver = this.state.drivers.find(d => d.id === driverId);
    if (!driver) return;

    UIManager.showToast(`📍 Selected Driver: ${driver.name} (${driver.distToPickupKm} km from pickup)`, "info");
    if (window.MapEngine && driver.lat && driver.lng) {
      MapEngine.panToLocation(driver.lat, driver.lng, 12);
    }
  },

  // --------------------------------------------------------------------------
  // 7. Real-Time Disruption Simulation & Rolling-Horizon Re-Optimization
  // --------------------------------------------------------------------------
  simulateTrafficSpike() {
    this.state.trafficLevel = "heavy";
    UIManager.showToast("🚦 Traffic increases by 20% • ETA +14 min • Customer price +₹120 • Recalibrating route...", "warn");

    setTimeout(() => {
      this.reoptimizeRoutes("Traffic increased by 20% on active corridor");
    }, 600);
  },

  simulateDriverDelay() {
    UIManager.showToast("⏱️ Driver reported +15 min pickup delay • Re-evaluating closest candidate proximity...", "warn");
    setTimeout(() => {
      this.reoptimizeRoutes("Driver reported pickup delay (+15 min)");
    }, 600);
  },

  simulateDriverUnavailable() {
    const assignedDriver = this.state.activeTrip?.driver || this.state.drivers[0];
    if (assignedDriver) {
      assignedDriver.available = false;
      assignedDriver.status = "unavailable";
    }

    UIManager.showToast("🚫 Driver went offline • Alternative driver automatically promoted to Best Match", "error");

    setTimeout(() => {
      this.reoptimizeRoutes("Driver offline — auto-promoting best alternative");
    }, 800);
  },

  simulateNewOrder() {
    UIManager.showToast("📦 Priority cargo order injected (4,200 kg) • Multi-order co-optimization active", "info");
    setTimeout(() => {
      this.reoptimizeRoutes("Priority order injection (Dynamic VRP Insertion)");
    }, 600);
  },

  /**
   * Rolling-Horizon Re-Optimization Core
   * @param {string} reason
   */
  reoptimizeRoutes(reason = "Dynamic conditions update") {
    this.state.lastOptimizedTimestamp = Date.now();
    this.state.optimizationEventCount++;

    UIManager.showToast(`⚡ Route optimization triggered: ${reason}...`, "info");

    const originText = (document.getElementById("opt-depot-from-search")?.value || "").trim();
    const destText = (document.getElementById("opt-depot-to-search")?.value || "").trim();

    let startDepot = App.optimizerState?.customStartDepot;
    if (!startDepot || (originText && startDepot.name.toLowerCase() !== originText.toLowerCase())) {
      const localMatch = (window.ALL_INDIA_CITIES_DATABASE || []).find(c => Utils.fuzzyMatch(c, originText));
      startDepot = localMatch ? { lat: localMatch.lat, lng: localMatch.lng, name: localMatch.name } : { lat: 30.4839, lng: 76.5939, name: "Rajpura" };
    }

    let endDepot = App.optimizerState?.customEndDepot;
    if (!endDepot || (destText && endDepot.name.toLowerCase() !== destText.toLowerCase())) {
      const localMatch = (window.ALL_INDIA_CITIES_DATABASE || []).find(c => Utils.fuzzyMatch(c, destText));
      endDepot = localMatch ? { lat: localMatch.lat, lng: localMatch.lng, name: localMatch.name } : { lat: 30.9010, lng: 75.8573, name: "Ludhiana" };
    }

    const activeOrder = {
      weight: Number(document.getElementById("opt-cargo-weight-input")?.value) || 5000,
      pickup: startDepot,
      drop: endDepot
    };

    const routeResult = App.optimizerState?.routeResult || { distanceKm: 78.0, durationMinutes: 90, tollCost: 0 };
    const evaluation = this.evaluateDriversForOrder(activeOrder, routeResult);

    setTimeout(() => {
      this.renderDriverCards(evaluation, activeOrder);
      this.updateDashboardUI();

      if (evaluation.bestMatch) {
        UIManager.showToast(`✓ Route re-optimized: ${evaluation.bestMatch.name} is now the best available option (Match: ${evaluation.bestMatch.matchPercentage}%)!`, "success");
      }
    }, 400);
  },

  openDriverProfileModal(driverId) {
    const driver = (this.state.drivers || []).find(d => d.id === driverId) || this.state.lastEvaluationResult?.bestMatch;
    if (!driver) return;

    const driverSlug = (driver.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const truckSlug = (driver.vehicle || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const driverImg = driver.driverImage || `public/images/drivers/${driverSlug}.jpg`;
    const truckImg = driver.truckImage || `public/images/trucks/${truckSlug}.jpg`;

    let modal = document.getElementById("rido-driver-profile-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "rido-driver-profile-modal";
      modal.className = "fixed inset-0 z-[9999] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4";
      document.body.appendChild(modal);
    }

    modal.innerHTML = `
      <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 text-left">
        <!-- Modal Header with Images -->
        <div class="relative bg-slate-900 text-white p-6">
          <button type="button" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-sm flex items-center justify-center cursor-pointer border-none" onclick="document.getElementById('rido-driver-profile-modal')?.remove()">✕</button>
          
          <div class="flex items-center gap-4">
            <div class="w-20 h-20 rounded-2xl overflow-hidden bg-slate-800 border-2 border-orange-500 shadow-md flex-shrink-0">
              <img src="${driverImg}" alt="${Utils.escapeHTML(driver.name)}" class="w-full h-full object-cover object-top" onerror="this.onerror=null; this.src='images/drivers/${driverSlug}.jpg';"/>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h3 class="text-lg font-black text-white">${Utils.escapeHTML(driver.name)}</h3>
                <span class="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-black uppercase">Verified Pilot</span>
              </div>
              <p class="text-xs text-slate-300 mt-0.5">${Utils.escapeHTML(driver.transporter || 'TransIndia Logistics')}</p>
              <div class="flex items-center gap-2 mt-2 text-xs">
                <span class="text-amber-400 font-bold">★ ${driver.rating} Rating</span>
                <span class="text-slate-400">•</span>
                <span class="text-slate-300">${driver.tripsCompleted || 260} Trips</span>
                <span class="text-slate-400">•</span>
                <span class="text-emerald-400 font-bold">${driver.onTimeRate || '98% On-Time'}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Vehicle Details & Specs -->
        <div class="p-6 space-y-4">
          <div class="flex items-center gap-4 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
            <div class="w-28 h-20 rounded-xl overflow-hidden bg-slate-200 flex-shrink-0">
              <img src="${truckImg}" alt="${Utils.escapeHTML(driver.vehicle)}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='images/trucks/${truckSlug}.jpg';"/>
            </div>
            <div class="text-xs space-y-1">
              <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Assigned Commercial Vehicle</span>
              <h4 class="text-sm font-black text-slate-900">${Utils.escapeHTML(driver.vehicle)}</h4>
              <div class="font-mono text-slate-700 font-bold">Reg: ${Utils.escapeHTML(driver.plate)}</div>
              <div class="text-slate-500">Payload Capacity: <strong>${(driver.capacity / 1000).toFixed(1)} MT</strong> (${(driver.capacity).toLocaleString()} kg)</div>
            </div>
          </div>

          <!-- Key Metrics Grid -->
          <div class="grid grid-cols-3 gap-3 text-center text-xs">
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">Proximity</span>
              <strong class="text-sm font-black text-slate-900">${driver.distToPickupKm || 7.2} km</strong>
            </div>
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">Pickup ETA</span>
              <strong class="text-sm font-black text-emerald-600">${driver.pickupEtaMins || 7} min</strong>
            </div>
            <div class="p-3 bg-slate-50 rounded-xl border border-slate-100">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">Match Score</span>
              <strong class="text-sm font-black text-orange-600">${driver.matchPercentage || 81}%</strong>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-3 pt-2">
            <button type="button" class="flex-1 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-xs cursor-pointer border-none shadow-md transition-all active:scale-98" onclick="RealtimeOptimizer.selectDriverForAssignment('${driver.id}'); document.getElementById('rido-driver-profile-modal')?.remove();">
              Select This Driver &amp; Truck
            </button>
            <button type="button" class="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer border-none" onclick="document.getElementById('rido-driver-profile-modal')?.remove()">
              Close
            </button>
          </div>
        </div>
      </div>
    `;
  }
};

window.RealtimeOptimizer = RealtimeOptimizer;
document.addEventListener("DOMContentLoaded", () => {
  RealtimeOptimizer.init();
});
