// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function OptimizerSection() {
  return (
    <>
        <section className="view-panel" id="view-optimizer">

          {/*  Compatibility Hidden Elements  */}
          <select id="opt-depot-from-select" className="hidden"></select>
          <select id="opt-depot-to-select" className="hidden"></select>
          <select id="opt-vehicle-select" className="hidden"></select>
          <div id="step2-location-prompt" className="hidden"></div>
          <div id="step2-fleet-section" className="hidden"><div id="opt-fleets-container"></div></div>
          <div id="step3-map-section" className="hidden"></div>
          <div className="hidden" id="multi-fleet-route-comparison"><table className="w-full"><tbody id="multi-fleet-comp-tbody"></tbody></table></div>
          <strong id="opt-payload-badge" className="hidden"></strong>

          {/*  Page Title & Fleet Status Bar  */}
          <div className="flex items-center justify-between flex-wrap gap-3 pb-3 mb-4 border-b border-slate-200 text-left">
            <div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Route Optimizer</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Plan the most efficient trip for your fleet</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-2xs flex items-center gap-2">
                <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px]">Fleet Status:</span>
                <span className="text-emerald-700 flex items-center gap-1.5" id="opt-fleet-avail-count"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 8 Available</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600" id="opt-fleet-trip-count">0 On Trip</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600" id="opt-fleet-maint-count">0 Maintenance</span>
              </div>
            </div>
          </div>

          {/*  Main Top Grid: Left 4 Cols (Trip Planning & Pricing) + Right 8 Cols (Route Summary & Map)  */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 text-left mb-5">
            
            {/*  Left Column (4 cols): Route Configuration & Pricing Config  */}
            <div className="xl:col-span-4 space-y-4">
              
              {/*  Card 1: ROUTE CONFIGURATION  */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-black text-slate-900 tracking-wider uppercase">Route Configuration</h3>
                    <p className="text-[11px] text-slate-400">Enter your route and cargo details to find the best fleet option.</p>
                  </div>
                </div>

                {/*  Origin, Intermediate Stops & Destination with Vertical Route Connector  */}
                <div className="relative space-y-3">
                  {/*  Origin  */}
                  <div>
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Origin (Start Location)</label>
                    <div className="relative hub-field-group">
                      <div className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 focus-within:ring-2 focus-within:ring-orange-500 focus-within:bg-white transition-all">
                        <span className="w-3 h-3 rounded-full bg-emerald-500 shrink-0 shadow-2xs"></span>
                        <input type="text" id="opt-depot-from-search" className="w-full bg-transparent border-none outline-none font-bold text-xs text-slate-900 placeholder:text-slate-400" defaultValue="" placeholder="Enter pickup location" autoComplete="off" />
                        <button type="button" className="text-slate-400 hover:text-slate-600 font-bold px-1 cursor-pointer bg-transparent border-none text-xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.clearHubSearch('from') }} title="Clear origin">✕</button>
                      </div>
                      <div className="hub-suggestions-dropdown hidden" id="from-hub-suggestions"></div>
                    </div>
                  </div>

                  {/*  Vertical Connector Line  */}
                  <div className="pl-4.5 -my-1.5 flex items-center">
                    <div className="w-0.5 h-4 bg-slate-300 border-l border-dashed border-slate-400"></div>
                  </div>

                  {/*  Intermediate Stops Section  */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider" id="opt-stops-count-label">Intermediate Stops (0)</label>
                      <button type="button" className="text-[11px] font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 cursor-pointer border-none bg-transparent" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.addIntermediateStop() }} id="btn-add-intermediate-stop">
                        <span>+ Add Stop</span>
                      </button>
                    </div>
                    
                    <div className="space-y-2" id="opt-stops-pills-list">
                      {/*  Rendered dynamically by App.renderStopsInputs()  */}
                    </div>
                  </div>

                  {/*  Vertical Connector Line  */}
                  <div className="pl-4.5 -my-1.5 flex items-center">
                    <div className="w-0.5 h-4 bg-slate-300 border-l border-dashed border-slate-400"></div>
                  </div>

                  {/*  Destination  */}
                  <div>
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Destination (Drop Hub)</label>
                    <div className="relative hub-field-group">
                      <div className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900 focus-within:ring-2 focus-within:ring-orange-500 focus-within:bg-white transition-all">
                        <span className="w-3 h-3 rounded-full bg-rose-500 shrink-0 shadow-2xs"></span>
                        <input type="text" id="opt-depot-to-search" className="w-full bg-transparent border-none outline-none font-bold text-xs text-slate-900 placeholder:text-slate-400" defaultValue="" placeholder="Enter drop location" autoComplete="off" />
                        <button type="button" className="text-slate-400 hover:text-slate-600 font-bold px-1 cursor-pointer bg-transparent border-none text-xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.clearHubSearch('to') }} title="Clear destination">✕</button>
                      </div>
                      <div className="hub-suggestions-dropdown hidden" id="to-hub-suggestions"></div>
                    </div>
                  </div>
                </div>

                {/*  Cargo Load Weight & Cargo Type  */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Payload (Cargo Weight)</label>
                    <div className="relative">
                      <input type="number" id="opt-cargo-weight-input" className="form-input w-full text-xs font-mono font-black pr-8" defaultValue="" placeholder="Enter weight" min="0" max="45000" step="100" />
                      <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">kg</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Cargo Type</label>
                    <select id="opt-cargo-type-select" className="form-input w-full text-xs font-bold text-slate-800" defaultValue="">
                      <option value="" disabled>Select cargo type</option>
                      <option value="General Cargo">General Cargo</option>
                      <option value="FMCG">FMCG</option>
                      <option value="Machinery">Machinery</option>
                      <option value="Food">Food</option>
                      <option value="Agricultural">Agricultural</option>
                      <option value="Fragile">Fragile</option>
                      <option value="Temperature Controlled">Temperature Controlled</option>
                      <option value="Hazardous">Hazardous</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                {/*  Vehicle Selection Preference  */}
                <div>
                  <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1.5">Vehicle Selection Preference</label>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-2xl">
                    <button type="button" id="opt-pref-auto" className="py-2 px-2.5 rounded-xl bg-orange-500 text-white text-[11px] font-extrabold shadow-2xs transition-all border-none cursor-pointer text-left" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleVehicleSelectionPreference('auto') }}>
                      <span className="block">Auto-select best truck</span>
                      <span className="text-[9px] opacity-85 font-medium block">System will recommend</span>
                    </button>
                    <button type="button" id="opt-pref-manual" className="py-2 px-2.5 rounded-xl bg-transparent text-slate-700 hover:bg-white text-[11px] font-bold transition-all border-none cursor-pointer text-left" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleVehicleSelectionPreference('manual') }}>
                      <span className="block">Compare specific trucks</span>
                      <span className="text-[9px] text-slate-400 font-medium block">Manually select trucks</span>
                    </button>
                  </div>
                </div>

                {/*  Primary CTA: Calculate Route & Optimize Fleet  */}
                <button type="button" className="w-full py-3.5 px-4 bg-orange-600 hover:bg-orange-700 text-white font-black text-xs rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 border-none active:scale-98" id="btn-run-optimization" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.calculateRidoRoute() }}>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                  <span>⚡ CALCULATE ROUTE & OPTIMIZE FLEET</span>
                </button>
              </div>

              {/*  Card 2: PRICING CONFIG (Editable)  */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="text-xs font-black text-slate-900 uppercase tracking-wider">Pricing Config (Editable)</span>
                  <span className="text-slate-400 text-xs">⚙️</span>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Diesel Price / Litre</span>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-bold">₹</span>
                      <input type="number" id="cfg-diesel-price" className="w-16 p-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-mono font-bold text-xs" defaultValue="0" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onPricingConfigChange() }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Driver Allowance / Day</span>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-bold">₹</span>
                      <input type="number" id="cfg-driver-allowance" className="w-16 p-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-mono font-bold text-xs" defaultValue="0" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onPricingConfigChange() }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Maintenance Cost / km</span>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-bold">₹</span>
                      <input type="number" id="cfg-maint-cost" className="w-16 p-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-mono font-bold text-xs" defaultValue="0" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onPricingConfigChange() }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Company Margin %</span>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-bold">%</span>
                      <input type="number" id="cfg-margin-pct" className="w-16 p-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-mono font-bold text-xs" defaultValue="0" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onPricingConfigChange() }} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-medium">Driver Earning %</span>
                    <div className="flex items-center gap-1">
                      <span className="text-slate-400 font-bold">%</span>
                      <input type="number" id="cfg-driver-earning-pct" className="w-16 p-1 bg-slate-50 border border-slate-200 rounded-lg text-right font-mono font-bold text-xs" defaultValue="0" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onPricingConfigChange() }} />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/*  Right Column (8 cols): Route Summary & Interactive Map & KPI Bar  */}
            <div className="xl:col-span-8 space-y-4">
              
              {/*  Container with Route Summary + Map  */}
              <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  
                  {/*  Route Summary Mini Panel (4 cols)  */}
                  <div className="md:col-span-4 p-4 bg-slate-50/80 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-3 text-left">
                    <div>
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-200">Route Summary</h4>
                      <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-1 mb-2">
                        <span>🗺️</span>
                        <span id="route-provider-text" className="text-slate-500 font-medium">Calibrated Road Engine</span>
                      </div>
                      <div className="space-y-2.5 mt-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 flex items-center gap-1.5"><span>🛣️</span> Total Distance</span>
                          <strong className="font-black text-slate-900 font-mono" id="nav-stat-distance">--</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 flex items-center gap-1.5" id="nav-stat-time-label"><span>⏱️</span> Total Trip Duration</span>
                          <strong className="font-black text-slate-900 font-mono" id="nav-stat-time">--</strong>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 flex items-center gap-1.5"><span>🚘</span> Driving Time / ETA</span>
                          <strong className="font-bold text-slate-700 font-mono" id="nav-stat-driving">--</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 flex items-center gap-1.5"><span>📅</span> Trip Schedule (Days)</span>
                          <strong className="font-black text-slate-900 font-mono" id="nav-stat-days">--</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 flex items-center gap-1.5" id="nav-stat-speed-label"><span>🧭</span> Avg. Speed (OSRM)</span>
                          <strong className="font-black text-slate-900 font-mono" id="nav-stat-speed">--</strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-500 flex items-center gap-1.5"><span>💳</span> Toll / FASTag (Est.)</span>
                          <strong className="font-black text-slate-900 font-mono" id="nav-stat-toll">--</strong>
                        </div>
                        <div className="flex items-center justify-between pt-1 border-t border-slate-200">
                          <span className="text-slate-500 flex items-center gap-1.5"><span>🚛</span> Recommended Trucks</span>
                          <strong className="font-black text-slate-900 font-mono" id="nav-stat-trucks">--</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/*  Google Maps Interactive Viewport (8 cols)  */}
                  <div className="md:col-span-8 rounded-2xl overflow-hidden border border-slate-200 relative min-h-[380px]">
                    <div id="interactive-fleet-map" className="w-full h-full min-h-[380px]"></div>
                    
                    {/*  Google Maps Layer Switcher  */}
                    <div className="absolute top-3 left-3 z-[400] bg-white/95 backdrop-blur-sm p-1 rounded-xl border border-slate-200 shadow-md text-xs font-bold text-slate-800 flex items-center gap-1">
                      <button type="button" className="px-2.5 py-1 rounded-lg text-xs font-bold transition style-pill active bg-slate-900 text-white shadow-2xs cursor-pointer border-none" data-style="streets" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; MapEngine.switchStyle('streets') }}>🗺️ Map</button>
                      <button type="button" className="px-2.5 py-1 rounded-lg text-xs font-bold transition style-pill bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer border-none" data-style="satellite" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; MapEngine.switchStyle('satellite') }}>🛰️ Satellite</button>
                      <button type="button" className="px-2.5 py-1 rounded-lg text-xs font-bold transition style-pill bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer border-none" data-style="terrain" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; MapEngine.switchStyle('terrain') }}>⛰️ Terrain</button>
                    </div>

                    {/*  Floating Map Status HUD  */}
                    <div className="absolute top-3 right-3 z-[400] bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs text-xs font-bold text-slate-800 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                      <span id="map-live-status-badge">Enter origin and destination to calculate a route.</span>
                    </div>

                    {/*  Recenter Quick Control  */}
                    <div className="absolute bottom-3 right-3 z-[400]">
                      <button type="button" className="w-8 h-8 rounded-lg bg-white shadow-md border border-slate-200 text-slate-700 hover:text-slate-900 font-black text-xs flex items-center justify-center cursor-pointer transition hover:bg-slate-50" title="Recenter Corridor" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; MapEngine.fitBounds() }}>🎯</button>
                    </div>
                  </div>

                </div>

                {/*  3 Metric Summary Cards Bar  */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-3 border-t border-slate-100 text-left">
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block" id="nav-sum-fuel-label">Est. Energy / Fuel Cost</span>
                    <strong className="text-sm font-black text-slate-900 font-mono" id="nav-sum-fuel">--</strong>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Est. Total Trip Cost</span>
                    <strong className="text-sm font-black text-slate-900 font-mono" id="nav-sum-cost">--</strong>
                  </div>
                  <div className="p-3 bg-emerald-50/80 rounded-2xl border border-emerald-200 flex items-center justify-between gap-2 min-w-0">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">Best Option Savings</span>
                      <strong className="text-sm font-black text-emerald-700 font-mono block truncate" id="nav-sum-savings">--</strong>
                      <span className="text-[10px] text-emerald-700/80 font-medium block truncate" id="nav-sum-savings-baseline">vs Alternative</span>
                    </div>
                    <button type="button" className="px-2.5 py-1 rounded-lg bg-white text-[10px] font-extrabold text-slate-700 border border-slate-200 hover:bg-slate-50 cursor-pointer shadow-2xs shrink-0 whitespace-nowrap" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openFareBreakdownModal() }}>
                      📄 View Breakdown
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/*  Empty State Prompt When No Route is Calculated  */}
          <div id="rido-fleet-empty-prompt" className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-xs mb-8">
            <div className="text-3xl mb-2">🛣️</div>
            <h4 className="text-sm font-black text-slate-900 mb-1">No Active Route Calculated</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">Enter an origin and destination above, then click <strong className="text-orange-600">"⚡ CALCULATE ROUTE & OPTIMIZE FLEET"</strong> to view trip economics and suitable fleet recommendations.</p>
          </div>

          {/*  Dispatched / Assigned Trip Prompt (Shows after Assigning a Truck)  */}
          <div id="rido-fleet-assigned-prompt" className="p-8 text-center bg-white rounded-3xl border border-emerald-200 shadow-xs mb-8 hidden">
            <div className="text-3xl mb-2">🚚</div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              TRUCK ASSIGNED & DISPATCHED
            </div>
            <h4 className="text-sm font-black text-slate-900 mb-1" id="rido-fleet-assigned-title">Driver Assigned & Dispatched</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto mb-4" id="rido-fleet-assigned-desc">This trip has been dispatched and driver is currently en route. You can monitor live GPS telemetry on the Live Tracking screen.</p>
            <div className="flex items-center justify-center gap-3">
              <button type="button" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-xs border-none cursor-pointer flex items-center gap-2 transition" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                <span>🛰️ Open Live Tracking</span>
                <span>→</span>
              </button>
              <button type="button" className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-2xs cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.resetOptimizerForm() }}>
                Plan Another Trip
              </button>
            </div>
          </div>

          {/*  ==============================================================  */}
          {/*  LOWER SECTION: SUITABLE FLEET VEHICLES & BEST RECOMMENDATION     */}
          {/*  ==============================================================  */}
          {/*  ==============================================================  */}
          {/*  LOWER SECTION: SUITABLE FLEET VEHICLES & BEST RECOMMENDATION     */}
          {/*  ==============================================================  */}
          <div className="space-y-4 text-left hidden" id="rido-fleet-results-section">
            
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <h3 className="text-base font-black text-slate-900 tracking-tight" id="rido-fleet-results-title">RECOMMENDED DRIVERS & TRUCKS</h3>
                <p className="text-xs text-slate-500 font-medium" id="rido-fleet-results-subtitle">Suitable options found • Sorted by total trip cost (low to high)</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 shadow-2xs cursor-pointer flex items-center gap-1.5 transition-all" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openFleetComparisonModal() }}>
                  <span>📊 Compare Table View</span>
                </button>
              </div>
            </div>

            {/*  Grid: Left 8 Cols (Dynamic Fleet Option Cards) + Right 4 Cols (Best Recommendation Summary Card)  */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5" id="rido-results-main-grid">
              
              {/*  Left (8 cols): Dynamic Recommended Truck & Driver Cards Container  */}
              <div className="xl:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="rido-recommended-trucks-container">
                {/*  Dynamically populated by App.renderRecommendedVehicles()  */}
              </div>

              {/*  Right (4 cols): Dynamic Best Recommendation Card & Driver Preview  */}
              <div className="xl:col-span-4 bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-left" id="rido-best-recommendation-container">
                {/*  Dynamically populated by App.renderRecommendedVehicles()  */}
              </div>

            </div>

            {/*  Empty / No Match State (When cargo exceeds all capacities)  */}
            <div id="rido-fleet-no-match-prompt" className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-xs hidden">
              <div className="text-3xl mb-2">🚛</div>
              <h4 className="text-sm font-black text-slate-900 mb-1">No suitable trucks currently available</h4>
              <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">No available truck in the fleet matches the required payload capacity. Try adjusting your cargo load weight or search the extended partner carrier network.</p>
              <div className="flex items-center justify-center gap-2">
                <button type="button" className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-xs border-none cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.expandPartnerNetworkSearch() }}>
                  🔍 Find Partner Trucks
                </button>
                <button type="button" className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 shadow-2xs cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; document.getElementById('opt-cargo-weight-input').value = '5000'; App.calculateRidoRoute(); }}>
                  Reset Cargo to 5,000 kg
                </button>
              </div>
            </div>

          </div>

        </section>
    </>
  );
}
