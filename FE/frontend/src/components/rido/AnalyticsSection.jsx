// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function AnalyticsSection() {
  return (
    <>
        <section className="view-panel" id="view-analytics">
          
          {/*  Top Header  */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3 text-left">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600 animate-pulse"></span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Costs & Analytics</h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Unified FASTag electronic tolls, fuel expenditure curves, OpEx breakdown, delivery SLA trends, and ESG telemetry.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="px-3.5 py-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5 border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
                <span>⚡ Optimize Route</span>
              </button>
            </div>
          </div>

          {/*  4 Top KPI Cards  */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5 text-left">
            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-blue">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Active Toll Corridors</span>
                <strong className="text-2xl font-black text-slate-900 font-mono" id="fastag-kpi-corridors">0 Highways</strong>
              </div>
            </div>

            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7 10h10" /><path d="M7 14h6" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Upcoming FASTag Tolls</span>
                <strong className="text-2xl font-black text-emerald-600 font-mono" id="fastag-kpi-upcoming-tolls">₹ 0.00</strong>
              </div>
            </div>

            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-orange">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><line x1="12" y1="18" x2="12" y2="20" /><line x1="12" y1="4" x2="12" y2="6" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Route OpEx</span>
                <strong className="text-2xl font-black text-slate-900 font-mono" id="fastag-kpi-total-opex">₹ 0.00</strong>
              </div>
            </div>

            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Auto-Debit Health</span>
                <strong className="text-2xl font-black text-emerald-600 font-mono" id="fastag-kpi-autodebit-status">Ready</strong>
              </div>
            </div>
          </div>

          {/*  Section 1: Upcoming FASTags Schedule Table  */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs mb-5 text-left">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 flex-wrap gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">Upcoming FASTag Electronic Toll Plazas Schedule</h3>
                <p className="text-xs text-slate-500">Upcoming automated toll gate deductions mapped by NHAI corridor geometry and fleet GPS vectors.</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                ICICI / NETC FASTag Gateway Live
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="rido-modern-table w-full">
                <thead>
                  <tr>
                    <th>Vehicle</th>
                    <th>Driver</th>
                    <th>Highway Corridor</th>
                    <th>Upcoming Toll Plaza</th>
                    <th>Date / ETA</th>
                    <th>Est. Amount</th>
                    <th className="text-right">Auto-Debit Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100" id="fastag-schedule-tbody">
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-xs text-slate-400 font-medium">
                      No upcoming FASTag tolls scheduled. Calculate and dispatch a route in the Route Optimizer to view live toll deductions.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/*  Section 2: Consolidated Total Route Cost Breakdown  */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5 text-left">
            <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="pb-3 mb-3 border-b border-slate-100">
                <h3 className="text-base font-extrabold text-slate-900">Total Route Cost Breakdown</h3>
                <p className="text-xs text-slate-500">Comprehensive operational cost allocation across fuel, FASTag tolls, driver bata, and vehicle wear.</p>
              </div>

              <div className="space-y-3 my-auto py-2">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center text-sm font-bold">⛽</span>
                    <div>
                      <strong className="text-xs text-slate-900 block">Fuel / Energy Burn</strong>
                      <span className="text-[10px] text-slate-400" id="fastag-cost-fuel-vol">0 Liters • ₹ 0.00</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <strong className="text-sm font-black text-slate-900 font-mono" id="fastag-cost-fuel-val">₹ 0.00</strong>
                    <span className="text-[10px] text-slate-500 block" id="fastag-cost-fuel-pct">0% of total</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">🛣️</span>
                    <div>
                      <strong className="text-xs text-slate-900 block">FASTag Toll Expense</strong>
                      <span className="text-[10px] text-slate-400" id="fastag-cost-toll-count">0 En-Route Automated Gates</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <strong className="text-sm font-black text-emerald-600 font-mono" id="fastag-cost-toll-val">₹ 0.00</strong>
                    <span className="text-[10px] text-slate-500 block" id="fastag-cost-toll-pct">0% of total</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold">👨‍✈️</span>
                    <div>
                      <strong className="text-xs text-slate-900 block">Driver Allowance (Bata)</strong>
                      <span className="text-[10px] text-slate-400" id="fastag-cost-driver-desc">Standard Allowance</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <strong className="text-sm font-black text-slate-900 font-mono" id="fastag-cost-driver-val">₹ 0.00</strong>
                    <span className="text-[10px] text-slate-500 block" id="fastag-cost-driver-pct">0% of total</span>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center text-sm font-bold">🔧</span>
                    <div>
                      <strong className="text-xs text-slate-900 block">Vehicle Maintenance & Wear</strong>
                      <span className="text-[10px] text-slate-400">Tyre, Engine & Lubricant Reserve</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <strong className="text-sm font-black text-slate-900 font-mono" id="fastag-cost-maint-val">₹ 0.00</strong>
                    <span className="text-[10px] text-slate-500 block" id="fastag-cost-maint-pct">0% of total</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-between mt-3">
                <div>
                  <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-wider block">TOTAL ROUTE COST</span>
                  <span className="text-xs text-slate-600" id="fastag-cost-total-desc">No active route corridor</span>
                </div>
                <div className="text-right">
                  <strong className="text-xl font-black text-orange-600 font-mono" id="fastag-cost-total-val">₹ 0.00</strong>
                  <span className="text-[10px] font-mono text-slate-700 font-bold block" id="fastag-cost-total-per-km">Cost / km: ₹ 0.00</span>
                </div>
              </div>
            </div>

            {/*  Right Col: Optimization Savings & Cost Insights  */}
            <div className="lg:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="pb-3 mb-3 border-b border-slate-100">
                <h3 className="text-base font-extrabold text-slate-900">RIDO Co-Optimization Savings</h3>
                <p className="text-xs text-slate-500">Net cost reduction achieved via 2-Opt TSP sequence and payload matching.</p>
              </div>

              <div className="space-y-4 my-auto">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-xl text-center">
                    <span className="text-[10px] text-emerald-800 font-bold uppercase block">NET SAVINGS</span>
                    <strong className="text-xl font-black text-emerald-600 font-mono" id="fastag-savings-net-val">₹ 0.00</strong>
                    <span className="text-[10px] text-emerald-700 font-bold block mt-0.5" id="fastag-savings-net-pct">▼ 0% Cost Reduction</span>
                  </div>
                  <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl text-center">
                    <span className="text-[10px] text-blue-800 font-bold uppercase block">DISTANCE SAVED</span>
                    <strong className="text-xl font-black text-blue-700 font-mono" id="fastag-savings-dist-val">0 km</strong>
                    <span className="text-[10px] text-blue-700 font-bold block mt-0.5" id="fastag-savings-dist-desc">Optimal Routing</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                    <span>OpEx Cost Allocation</span>
                    <span className="font-mono text-slate-500" id="fastag-allocation-title">100% Allocated</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full flex overflow-hidden">
                    <div id="fastag-bar-fuel" className="h-full bg-orange-500" style={{width: '0%'}} title="Fuel"></div>
                    <div id="fastag-bar-toll" className="h-full bg-emerald-500" style={{width: '0%'}} title="Toll"></div>
                    <div id="fastag-bar-driver" className="h-full bg-blue-500" style={{width: '0%'}} title="Driver"></div>
                    <div id="fastag-bar-maint" className="h-full bg-purple-500" style={{width: '0%'}} title="Maintenance"></div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500"></span> Fuel</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Toll</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Driver</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500"></span> Maint</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">Need to calculate next corridor?</span>
                <button type="button" className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs transition cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
                  Route Optimizer ➔
                </button>
              </div>
            </div>
          </div>

          {/*  Section 3: Performance & ESG Delivery Trends (4 Cards)  */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5 text-left">
            
            {/*  Card 1: Delivery Trend Line Chart  */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Delivery Trend</h3>
                <span className="text-[10px] font-bold text-emerald-600">Weekly</span>
              </div>
              <div className="w-full h-44 relative flex items-center justify-center">
                <canvas id="chart-analytics-trend-canvas" className="w-full h-full" height="175"></canvas>
              </div>
            </div>

            {/*  Card 2: Vehicle Utilization Donut Chart  */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Vehicle Utilization</h3>
              </div>
              <div className="w-full h-44 relative flex items-center justify-center">
                <canvas id="chart-analytics-utilization-canvas" className="w-full h-full" height="175"></canvas>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-2xl font-black text-slate-900 font-mono">100%</span>
                </div>
              </div>
            </div>

            {/*  Card 3: Fuel Saved Bar Chart  */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
              <div className="pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Fuel Saved</h3>
                  <span className="text-lg font-black text-slate-900 font-mono block">186 L</span>
                </div>
                <span className="rido-pill status-pill-completed text-[10px]">+18.7%</span>
              </div>
              <div className="w-full h-36 relative flex items-center justify-center">
                <canvas id="chart-fuel-saved-canvas" className="w-full h-full" height="145"></canvas>
              </div>
            </div>

            {/*  Card 4: Fleet Vehicle Showcase  */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between relative overflow-hidden">
              <div className="pb-2 mb-2 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Active Fleet Tier</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">Optimal</span>
              </div>
              <div className="py-2 flex items-center justify-center">
                <img src="/truck_hero.png" alt="RIDO Fleet" className="max-h-24 object-contain" />
              </div>
              <div className="text-xs font-bold text-slate-700 text-center">
                <span>Tata Prima 5530.S Heavy Carrier</span>
                <span className="text-[10px] text-slate-400 block font-mono">TRK-NATIONAL-01 • 98.4% Health Score</span>
              </div>
            </div>

          </div>

          {/*  Hidden Canvas Bindings for Legacy Script Compatibility  */}
          <canvas id="chart-distance-canvas" className="hidden" width="10" height="10"></canvas>
          <canvas id="chart-fuel-canvas" className="hidden" width="10" height="10"></canvas>
          <canvas id="chart-utilization-canvas" className="hidden" width="10" height="10"></canvas>
          <canvas id="chart-delivery-canvas" className="hidden" width="10" height="10"></canvas>

        </section>
    </>
  );
}
