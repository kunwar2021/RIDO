// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function OperationsSection() {
  return (
    <>
      <section className="view-panel" id="view-operations">
        
        {/*  ==============================================================================  */}
        {/*  ROUTELOGIC ENTERPRISE CONTROL TOWER: 12-COLUMN SAAS DISPATCH SUITE             */}
        {/*  ==============================================================================  */}
        <div className="w-full space-y-5 text-left">

          {/*  Left Sidebar Navigation Panel (RouteLogic Grouped Style)  */}
          

          {/*  Main Content Area: Header + 4 KPIs + 2-Column Dashboard Grid  */}
          <div className="flex-1 min-w-0 w-full space-y-5">
            
            {/*  Control Tower Header & Action Cluster  */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-wider">Live Corridor HQ</span>
                  <span className="text-xs text-slate-400 font-mono">Today, 26 Oct 2026</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">Operations Control Tower</h2>
                <p className="text-xs text-slate-500 font-medium">Ludhiana ➔ Rajpura Priority Industrial Logistics Corridor</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-xs transition cursor-pointer border-none flex items-center gap-1.5 active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.assignOrder('SO-7811') }}>
                  <span>⚡</span>
                  <span>Auto-Dispatch Fleet</span>
                </button>
                <button type="button" className="px-3 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 transition cursor-pointer flex items-center gap-1.5 shadow-2xs active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.exportTripCSV() }}>
                  <svg className="w-3.5 h-3.5 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/*  Top 4 KPI Summary Cards Row (RouteLogic Metric Specs)  */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              
              {/*  KPI 1: Total Routes  */}
              <div className="ct-kpi-card">
                <div className="flex items-center justify-between text-slate-400 mb-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">Total Routes</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">+3% vs ystd</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <strong className="text-2xl sm:text-3xl font-black text-slate-900 font-mono" id="ct-kpi-routes">24</strong>
                  <span className="text-xs text-slate-500 font-medium">Dispatched</span>
                </div>
              </div>

              {/*  KPI 2: On-Time Rate  */}
              <div className="ct-kpi-card">
                <div className="flex items-center justify-between text-slate-400 mb-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">On-Time %</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-100">Target 95%</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <strong className="text-2xl sm:text-3xl font-black text-emerald-600 font-mono" id="ct-kpi-ontime">94%</strong>
                  <span className="text-xs text-slate-500 font-medium">High SLA</span>
                </div>
              </div>

              {/*  KPI 3: Total Mileage  */}
              <div className="ct-kpi-card">
                <div className="flex items-center justify-between text-slate-400 mb-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">Total Mileage</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">-12% Dist</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <strong className="text-2xl sm:text-3xl font-black text-slate-900 font-mono" id="ct-kpi-mileage">1,842</strong>
                  <span className="text-xs text-slate-500 font-medium">km today</span>
                </div>
              </div>

              {/*  KPI 4: Fleet OpEx Cost  */}
              <div className="ct-kpi-card">
                <div className="flex items-center justify-between text-slate-400 mb-1.5">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider">OpEx Cost</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-orange-50 text-orange-700 text-[10px] font-bold border border-orange-100">₹0 Toll Zone</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <strong className="text-2xl sm:text-3xl font-black text-slate-900 font-mono" id="ct-kpi-cost">₹12,450</strong>
                  <span className="text-xs text-slate-500 font-medium">Fuel + Driver</span>
                </div>
              </div>

            </div>

            {/*  Two-Column Control Tower Grid (8 Cols Center + 4 Cols Right)  */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              
              {/*  Center Column (8 Cols): Map Overview + Orders Today Manifest Table  */}
              <div className="lg:col-span-8 space-y-5">
                
                {/*  Map Overview Container  */}
                <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Live Corridor Map Overview</h3>
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">Ludhiana Hub ➔ Rajpura DC (85.5 km)</span>
                  </div>
                  
                  {/*  Interactive Leaflet Map Div for Control Tower  */}
                  <div id="ct-overview-map" className="w-full h-64 sm:h-72 rounded-2xl bg-slate-100 border border-slate-200 relative overflow-hidden z-10">
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-slate-50/80 pointer-events-none" id="ct-map-placeholder">
                      <svg className="w-8 h-8 text-orange-500 animate-spin mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.25" /><path d="M12 2a10 10 0 0 1 10 10" /></svg>
                      <span className="text-xs font-bold text-slate-600">Initializing Live Corridor Map...</span>
                    </div>
                  </div>
                </div>

                {/*  "Orders Today" Manifest Table  */}
                <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-xs" id="ct-orders-today-card">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 flex-wrap gap-2">
                    <div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Orders Today (Manifest)</h3>
                      <p className="text-[11px] text-slate-400 font-medium">Consignments waiting for vehicle assignment</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-extrabold border border-orange-200">
                      3 Active Orders
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left ct-manifest-table border-collapse">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Corridor / Route</th>
                          <th>Payload</th>
                          <th>Status</th>
                          <th className="text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        
                        {/*  Order 1: Ready to Assign  */}
                        <tr>
                          <td className="font-mono font-bold text-slate-900">SO-7811</td>
                          <td>
                            <strong className="font-bold text-slate-800 block text-xs">Ludhiana Hub ➔ Rajpura DC</strong>
                            <span className="text-[10px] text-slate-400">NH-44 Expressway Corridor</span>
                          </td>
                          <td><span className="font-mono font-bold text-slate-700">5.2 Tons</span></td>
                          <td>
                            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">Ready</span>
                          </td>
                          <td className="text-right">
                            <button type="button" className="px-3 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-[11px] shadow-2xs transition cursor-pointer border-none active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.assignOrder('SO-7811') }}>
                              ⚡ Auto Assign
                            </button>
                          </td>
                        </tr>

                        {/*  Order 2: In Transit  */}
                        <tr>
                          <td className="font-mono font-bold text-slate-900">SO-7812</td>
                          <td>
                            <strong className="font-bold text-slate-800 block text-xs">Khanna Whse ➔ Mandi Gobindgarh</strong>
                            <span className="text-[10px] text-slate-400">Truck: Ashok Leyland BADA DOST</span>
                          </td>
                          <td><span className="font-mono font-bold text-slate-700">1.8 Tons</span></td>
                          <td>
                            <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-black uppercase">In Transit</span>
                          </td>
                          <td className="text-right">
                            <button type="button" className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] shadow-2xs transition cursor-pointer border-none active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                              📍 Live GPS
                            </button>
                          </td>
                        </tr>

                        {/*  Order 3: Scheduled  */}
                        <tr>
                          <td className="font-mono font-bold text-slate-900">SO-7813</td>
                          <td>
                            <strong className="font-bold text-slate-800 block text-xs">Doraha Logistics ➔ Sirhind Bypass</strong>
                            <span className="text-[10px] text-slate-400">Departure: 18:30 IST</span>
                          </td>
                          <td><span className="font-mono font-bold text-slate-700">3.5 Tons</span></td>
                          <td>
                            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase">Scheduled</span>
                          </td>
                          <td className="text-right">
                            <button type="button" className="px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 font-bold text-[11px] transition cursor-pointer active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.assignOrder('SO-7813') }}>
                              ⚡ Auto Assign
                            </button>
                          </td>
                        </tr>

                      </tbody>
                    </table>
                  </div>
                </div>

              </div>

              {/*  Right Column (4 Cols): Active Dispatched Routes  */}
              <div className="lg:col-span-4 space-y-4">
                
                <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200/90 shadow-xs">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Active Dispatches</h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  </div>

                  <div className="space-y-3.5">
                    
                    {/*  Route Card 1: Active Trip R-1042  */}
                    <div className="ct-route-card p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-black text-xs text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">Route #R-1042</span>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">En Route (58 km/h)</span>
                      </div>
                      
                      <div className="text-xs font-black text-slate-900 leading-tight">Ludhiana Hub ➔ Rajpura Focal Point</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5">85.5 km • ₹0 Toll-Free Corridor</div>

                      <div className="my-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-orange-100 text-orange-700 font-black text-[10px] flex items-center justify-center">MY</div>
                          <div>
                            <strong className="text-xs font-bold text-slate-800 block leading-tight">Manoj Yadav</strong>
                            <span className="text-[10px] text-slate-400 font-mono">Eicher Pro 3019 (HR55AB1234)</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] text-slate-400 uppercase font-extrabold block">PIN</span>
                          <span className="font-mono font-black text-xs text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-200">3816</span>
                        </div>
                      </div>

                      <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mb-2">
                        <div className="bg-orange-500 h-1.5 rounded-full" style={{width: '45%'}}></div>
                      </div>
                      <div className="flex justify-between text-[10px] font-medium text-slate-400 mb-3">
                        <span>Payload: 5,000 kg</span>
                        <span className="font-bold text-slate-700">45% Capacity</span>
                      </div>

                      <button type="button" className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition cursor-pointer border-none flex items-center justify-center gap-1.5" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                        <svg className="w-3.5 h-3.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>
                        <span>Track Live GPS Turn-by-Turn</span>
                      </button>
                    </div>

                    {/*  Route Card 2: Active Trip R-1039  */}
                    <div className="ct-route-card p-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white transition">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono font-black text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">Route #R-1039</span>
                        <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">NH-44 Karnal</span>
                      </div>
                      
                      <div className="text-xs font-black text-slate-900 leading-tight">Ambala Depot ➔ Delhi Hub</div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5">198 km • ETA 3h 15m</div>

                      <div className="my-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 font-black text-[10px] flex items-center justify-center">GS</div>
                          <div>
                            <strong className="text-xs font-bold text-slate-800 block leading-tight">Gurpreet Singh</strong>
                            <span className="text-[10px] text-slate-400 font-mono">BharatBenz 1617R</span>
                          </div>
                        </div>
                      </div>

                      <button type="button" className="w-full py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold text-xs transition cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                        View Telemetry
                      </button>
                    </div>

                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}
