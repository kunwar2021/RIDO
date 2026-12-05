// ==============================================================================
// RIDO Native React Engine Orchestrator (ES Module Entry)
// Replaces all legacy <script> tags with clean React-controlled ES module imports.
// ==============================================================================
import { CONFIG } from './config.js';
import { Utils } from './utils.js';
import { AppState } from './state.js';
import { ApiClient } from '../services/api.js';
import { StorageEngine } from './storage.js';
import {
  IndiaLocationEngine,
  ALL_INDIA_CITIES_DATABASE,
  STRATEGIC_FREIGHT_CORRIDORS,
  PAN_INDIA_DATASETS,
  DEFAULT_DEMO_DATA,
  PAN_INDIA_FASTAG_TOLLS,
  PAN_INDIA_HIGHWAY_FUEL_STATIONS,
} from './locations.js';
import { OptimizerEngine } from './optimizer.js';
import { MapEngine } from './map.js';
import { FleetManager } from './fleet.js';
import { ScenarioEngine } from './scenarios.js';
import { AnalyticsEngine } from './analytics.js';
import { UIManager } from './ui.js';
import { LiveDispatch } from './liveDispatch.js';
import { TestimonialsCarousel } from './testimonials.js';
import { Motion3D } from './motion3d.js';
import { Truck3D } from './truck3d.js';
import {
  loadVehicleCatalog,
  initializeVehicleSelector,
  openAddCustomVehicleModal,
  closeAddCustomVehicleModal,
  handleSaveCustomVehicleForm,
  handleRegisteredTruckAction,
} from './vehicleCatalog.js';
import { App } from './appCoordinator.js';

let initialized = false;

export function initRidoEngines({ onNavigate, onAuthChange, initialView, initialMode } = {}) {
  if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
    window.Utils = Utils;
    window.AppState = AppState;
    window.ApiClient = ApiClient;
    window.StorageEngine = StorageEngine;
    window.IndiaLocationEngine = IndiaLocationEngine;
    window.ALL_INDIA_CITIES_DATABASE = ALL_INDIA_CITIES_DATABASE;
    window.STRATEGIC_FREIGHT_CORRIDORS = STRATEGIC_FREIGHT_CORRIDORS;
    window.PAN_INDIA_DATASETS = PAN_INDIA_DATASETS;
    window.DEFAULT_DEMO_DATA = DEFAULT_DEMO_DATA;
    window.PAN_INDIA_FASTAG_TOLLS = PAN_INDIA_FASTAG_TOLLS;
    window.PAN_INDIA_HIGHWAY_FUEL_STATIONS = PAN_INDIA_HIGHWAY_FUEL_STATIONS;
    window.OptimizerEngine = OptimizerEngine;
    window.MapEngine = MapEngine;
    window.FleetManager = FleetManager;
    window.ScenarioEngine = ScenarioEngine;
    window.AnalyticsEngine = AnalyticsEngine;
    window.UIManager = UIManager;
    window.LiveDispatch = LiveDispatch;
    window.TestimonialsCarousel = TestimonialsCarousel;
    window.Motion3D = Motion3D;
    window.Truck3D = Truck3D;
    window.loadVehicleCatalog = loadVehicleCatalog;
    window.initializeVehicleSelector = initializeVehicleSelector;
    window.openAddCustomVehicleModal = openAddCustomVehicleModal;
    window.closeAddCustomVehicleModal = closeAddCustomVehicleModal;
    window.handleSaveCustomVehicleForm = handleSaveCustomVehicleForm;
    window.handleRegisteredTruckAction = handleRegisteredTruckAction;
    window.App = App;
  }

  if (StorageEngine && !StorageEngine.__reactPatched) {
    const origSave = StorageEngine.saveUserSession.bind(StorageEngine);
    const origClear = StorageEngine.clearUserSession.bind(StorageEngine);

    StorageEngine.saveUserSession = (session, rememberMe) => {
      origSave(session, rememberMe);
      if (session?.token) localStorage.setItem('rido_token', session.token);
      if (onAuthChange) onAuthChange();
      window.dispatchEvent(new CustomEvent('rido:auth_changed'));
    };

    StorageEngine.clearUserSession = () => {
      origClear();
      localStorage.removeItem('rido_token');
      if (onAuthChange) onAuthChange();
      window.dispatchEvent(new CustomEvent('rido:auth_changed'));
    };

    StorageEngine.__reactPatched = true;
  }

  if (!initialized) {
    initialized = true;

    App.init();
    App.realNavigateTo = App.navigateTo.bind(App);
    App.realLoadSampleCorridor = App.loadSampleCorridor.bind(App);
    App.realCalculateInitialRoute = App.calculateInitialRoute.bind(App);
    App.initDone = true;

    Motion3D.init();
    Truck3D.init();
    TestimonialsCarousel.init();
    loadVehicleCatalog();
  }

  if (App && !App.__reactPatched) {
    const origNavigate = App.navigateTo.bind(App);
    App._origNavigateTo = origNavigate;

    App.navigateTo = (viewId) => {
      origNavigate(viewId);
      const target = App.activeView || viewId;
      if (onNavigate) onNavigate(target);
    };

    App.realNavigateTo = App.navigateTo;
    App.__reactPatched = true;
  }

  if (initialView && App.activeView !== initialView) {
    if (initialMode === 'login') App.toggleAuthMode?.('login');
    if (initialMode === 'signup') App.toggleAuthMode?.('signup');
    App.navigateTo(initialView);
  }

  return App;
}

export {
  CONFIG,
  Utils,
  AppState,
  ApiClient,
  StorageEngine,
  OptimizerEngine,
  MapEngine,
  FleetManager,
  ScenarioEngine,
  AnalyticsEngine,
  UIManager,
  LiveDispatch,
  TestimonialsCarousel,
  Motion3D,
  Truck3D,
  App,
};
