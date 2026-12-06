// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function LiveTrackingSection() {
  return (
    <>
        <section className="view-panel" id="view-live-tracking">
          
          {/*  Top Header  */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3 text-left">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Live Vehicle & Fleet GPS Tracking</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-wider">● STANDBY</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5" id="live-tracking-subtitle">No vehicles are currently being tracked.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5 border-none" id="btn-toggle-live-gps" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleLiveGpsTracking() }}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                <span id="btn-toggle-live-gps-text">Start GPS Tracking</span>
              </button>
            </div>
          </div>

          {/*  Empty State Box (When no trip is active)  */}
          <div id="live-tracking-empty-box" className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-xs mb-5">
            <div className="w-16 h-16 rounded-3xl bg-orange-50 text-orange-600 flex items-center justify-center text-3xl mx-auto mb-3">
              🛰️
            </div>
            <h3 className="text-base font-black text-slate-900 mb-1">No vehicles are currently being tracked.</h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-4" id="live-tracking-empty-text">Calculate a route in the Route Optimizer and start a trip to activate live GPS tracking and telemetry.</p>
            <button type="button" id="btn-live-empty-action" className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs cursor-pointer border-none shadow-md transition-all active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleLiveTrackingEmptyAction() }}>
              Open Route Optimizer
            </button>
          </div>

          {/*  Live Tracking Map and Telemetry Display  */}
          <div id="live-tracking-active-container" className="hidden space-y-5 text-left">
            
            {/*  4 Live GPS Telemetry Cards  */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Current GPS Fix</span>
                  <strong className="text-sm font-black text-slate-900 font-mono" id="live-gps-latlng">28.6139° N, 77.2090° E</strong>
                  <span className="text-[10px] text-emerald-600 font-bold block" id="live-gps-accuracy">Accuracy: ± 8m</span>
                </div>
              </div>

              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-blue">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Vehicle Speed</span>
                  <strong className="text-xl font-black text-slate-900 font-mono" id="live-gps-speed">54 km/h</strong>
                  <span className="text-[10px] text-slate-500 font-mono block">Average Highway Speed</span>
                </div>
              </div>

              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-orange">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Distance Remaining</span>
                  <strong className="text-xl font-black text-orange-600 font-mono" id="live-gps-remaining-dist">184.2 km</strong>
                  <span className="text-[10px] text-slate-500 block" id="live-gps-destination-label">to Delhi Central Hub</span>
                </div>
              </div>

              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Est. Arrival (ETA)</span>
                  <strong className="text-xl font-black text-emerald-600 font-mono" id="live-gps-eta">~ 3h 15m</strong>
                  <span className="text-[10px] text-emerald-700 font-bold block">On Schedule</span>
                </div>
              </div>
            </div>

            {/*  Side-by-Side Split Grid: Driver Details on LEFT, Live Tracking Map on RIGHT  */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              
              {/*  LEFT COLUMN: Driver Details & Dispatch Status (lg:col-span-5 xl:col-span-5)  */}
              <div id="dispatch-left-panel" className="lg:col-span-5 xl:col-span-5 flex flex-col justify-between">
                {/*  Dynamic Driver Details Card injected via LiveDispatch._showDispatchUI()  */}
              </div>

              {/*  RIGHT COLUMN: Live Leaflet Tracking Map (lg:col-span-7 xl:col-span-7)  */}
              <div id="dispatch-map-container" className="lg:col-span-7 xl:col-span-7 bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex flex-col">
                <div className="w-full h-full min-h-[580px] lg:min-h-[640px] rounded-2xl overflow-hidden border border-slate-200 relative flex-1">
                  <div id="live-tracking-map" className="w-full h-full min-h-[580px] lg:min-h-[640px]"></div>
                  
                  {/*  Google Maps Style Layer Switcher  */}
                  <div className="absolute top-4 left-4 z-[400] bg-white/95 backdrop-blur-md p-1 rounded-xl border border-slate-200 shadow-md text-xs font-bold text-slate-800 flex items-center gap-1">
                    <button type="button" className="px-2.5 py-1 rounded-lg text-xs font-bold transition style-pill active bg-slate-900 text-white shadow-2xs cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchLiveTrackingMapStyle('streets') }}>🗺️ Map</button>
                    <button type="button" className="px-2.5 py-1 rounded-lg text-xs font-bold transition style-pill bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchLiveTrackingMapStyle('satellite') }}>🛰️ Satellite</button>
                    <button type="button" className="px-2.5 py-1 rounded-lg text-xs font-bold transition style-pill bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchLiveTrackingMapStyle('terrain') }}>⛰️ Terrain</button>
                  </div>

                  {/*  Floating Vehicle Label  */}
                  <div className="absolute top-4 right-4 z-[400] bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-slate-200 shadow-sm text-xs font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span id="live-map-active-vehicle-label">🚛 Active Fleet Vehicle: Local Live GPS</span>
                  </div>

                  {/*  Recenter Live Tracking Button  */}
                  <div className="absolute bottom-4 right-4 z-[400] flex flex-col gap-1.5">
                    <button type="button" className="w-9 h-9 rounded-xl bg-white shadow-lg border border-slate-200 text-slate-700 hover:text-slate-900 font-black text-sm flex items-center justify-center cursor-pointer transition hover:bg-slate-50" title="Recenter Route" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.recenterLiveTrackingMap() }}>🎯</button>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </section>
    </>
  );
}
