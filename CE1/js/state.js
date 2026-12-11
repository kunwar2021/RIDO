/**
 * ==============================================================================
 * RIDO — Centralized Application State Container (`state.js`)
 * ==============================================================================
 * Single-source of truth for application state, avoiding duplicate or
 * scattered state variables across modules.
 */

const AppState = {
  // Primary Business Datasets (Fleet, Depots, Stops, System Settings)
  data: {
    activeZone: "all_india",
    vehicles: [],
    depots: {},
    stops: [],
    settings: {
      companyName: "RIDO Logistics & Delivery Fleet",
      currency: "₹",
      fuelPrice: CONFIG.ECONOMICS.DEFAULT_DIESEL_PRICE_PER_LITER,
      electricityPrice: CONFIG.ECONOMICS.DEFAULT_ELECTRICITY_PRICE_PER_KWH,
      avgSpeed: CONFIG.ECONOMICS.DEFAULT_AVG_HIGHWAY_SPEED_KMH,
      fastagRate: 2.8,
      driverBata: 650,
      returnToDepot: true,
      prioritizeUrgent: true,
      audioFeedback: true,
      theme: "light"
    }
  },

  // Active Route Optimizer Working State
  optimizer: {
    selectedVehicleId: "TRK-NATIONAL-01",
    selectedStartDepotId: "",
    selectedEndDepotId: "",
    customStartDepot: null,
    customEndDepot: null,
    routeCalculated: false,
    routeState: "EMPTY",
    routingScope: "intercity",
    selectedStopIds: [],
    originalSequence: [],
    optimizedSequence: [],
    originalStats: { distance: 0, fuel: 0, cost: 0, time: 0, co2: 0, tollCost: 0, driverAllowance: 0, maintenanceCost: 0 },
    optimizedStats: { distance: 0, fuel: 0, cost: 0, time: 0, co2: 0, tollCost: 0, driverAllowance: 0, maintenanceCost: 0 },
    savings: { distance: 0, fuel: 0, cost: 0, time: 0, co2: 0, percentage: 0 }
  },

  // What-If Scenario Sandbox Parameters
  simulator: {
    currentPreset: "fuel_spike",
    fuelPrice: CONFIG.ECONOMICS.DEFAULT_DIESEL_PRICE_PER_LITER,
    electricityPrice: CONFIG.ECONOMICS.DEFAULT_ELECTRICITY_PRICE_PER_KWH,
    weightMultiplier: 1.0,
    availableFleetCount: 6
  },

  // Current User Session
  userSession: null,

  // Active View & Layer Flags
  activeView: "landing"
};

window.AppState = AppState;

window.OperationsState = {
  STORAGE_KEY: "logiroute_operations_state_v2",
  get() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return {
      deliveriesCount: 0,
      completedDeliveries: 0,
      onTimeDeliveries: 0,
      totalDistanceKm: 0,
      totalTollCost: 0,
      totalTripCost: 0,
      activeTrips: [],
      completedTrips: [],
      activities: [],
      alerts: [],
      dailyTrend: [0, 0, 0, 0, 0, 0, 0]
    };
  },
  save(state) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  },
  recordTripAssignment(tripData) {
    const state = this.get();
    state.activeTrips = state.activeTrips || [];
    const existingIdx = state.activeTrips.findIndex(t => t.tripId === tripData.tripId);
    if (existingIdx !== -1) {
      state.activeTrips[existingIdx] = { ...state.activeTrips[existingIdx], ...tripData };
    } else {
      state.activeTrips.unshift({
        tripId: tripData.tripId || `TRP-${Date.now().toString().slice(-6)}`,
        origin: tripData.origin || "Pickup Depot",
        destination: tripData.destination || "Destination Hub",
        vehicleReg: tripData.vehicleReg || tripData.vehicle || "Tata 407",
        driverName: tripData.driverName || tripData.driver || "Partner Driver",
        status: "in_transit",
        eta: tripData.eta || "02:30 PM",
        distanceKm: Number(tripData.distanceKm) || 0,
        tollCost: Number(tripData.tollCost) || 0,
        totalCost: Number(tripData.totalCost || tripData.customerPrice) || 0,
        timestamp: new Date().toISOString()
      });
      state.deliveriesCount += 1;
      state.totalDistanceKm += (Number(tripData.distanceKm) || 0);
      state.totalTollCost += (Number(tripData.tollCost) || 0);
      state.totalTripCost += (Number(tripData.totalCost || tripData.customerPrice) || 0);

      const dayIdx = (new Date().getDay() + 6) % 7;
      state.dailyTrend[dayIdx] = (state.dailyTrend[dayIdx] || 0) + 1;

      state.activities = state.activities || [];
      state.activities.unshift({
        id: `act_${Date.now()}`,
        icon: "🚚",
        title: `New trip assigned: ${(tripData.origin || 'Origin').split(',')[0]} ➔ ${(tripData.destination || 'Destination').split(',')[0]}`,
        subtitle: `${tripData.vehicleReg || tripData.vehicle || 'Vehicle'} • ${tripData.driverName || 'Driver'}`,
        time: "Just now"
      });
    }
    this.save(state);
    if (window.App && App.updateOperationsDashboard) App.updateOperationsDashboard();
  },
  recordTripCompletion(tripId) {
    const state = this.get();
    state.activeTrips = state.activeTrips || [];
    const idx = state.activeTrips.findIndex(t => t.tripId === tripId);
    if (idx !== -1) {
      const trip = state.activeTrips.splice(idx, 1)[0];
      trip.status = "delivered";
      trip.completedAt = new Date().toISOString();
      state.completedTrips = state.completedTrips || [];
      state.completedTrips.unshift(trip);
      state.completedDeliveries += 1;
      state.onTimeDeliveries += 1;

      state.activities = state.activities || [];
      state.activities.unshift({
        id: `act_${Date.now()}`,
        icon: "✓",
        title: `Trip completed: ${(trip.origin || 'Origin').split(',')[0]} ➔ ${(trip.destination || 'Destination').split(',')[0]}`,
        subtitle: `${trip.vehicleReg || 'Vehicle'} • Delivered on time`,
        time: "Just now"
      });
      this.save(state);
      if (window.App && App.updateOperationsDashboard) App.updateOperationsDashboard();
    }
  },
  clearAllData() {
    localStorage.removeItem(this.STORAGE_KEY);
    if (window.App && App.updateOperationsDashboard) App.updateOperationsDashboard();
  }
};
