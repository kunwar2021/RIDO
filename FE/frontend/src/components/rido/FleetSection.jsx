// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function FleetSection() {
  return (
    <>
        <section className="view-panel" id="view-fleet">
          
          {/*  Fleet Header  */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3 text-left">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Fleet Roster & Vehicle Health Management</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Manage company-owned vehicles, track health, fuel/battery status, maintenance, and availability.</p>
            </div>
            <div>
              <button type="button" className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs cursor-pointer border-none transition shadow-sm flex items-center gap-1.5 active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openAddVehicleModal() }}>
                <span className="text-sm font-black">+</span>
                <span>Add New Vehicle</span>
              </button>
            </div>
          </div>

          {/*  Fleet Filter Bar & Search  */}
          <div className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3 flex-wrap mb-6 text-left">
            <div className="flex items-center gap-1.5 flex-wrap" id="fleet-status-filters">
              <button className="filter-tab active px-3.5 py-1.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-600 border border-orange-200 cursor-pointer flex items-center gap-1.5 transition" data-filter="all">
                <span>🪟</span> <span>All Vehicles (<span id="fleet-tab-all">0</span>)</span>
              </button>
              <button className="filter-tab px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 cursor-pointer flex items-center gap-1.5 transition" data-filter="Available">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> <span>Available (<span id="fleet-tab-avail">0</span>)</span>
              </button>
              <button className="filter-tab px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 cursor-pointer flex items-center gap-1.5 transition" data-filter="On Route">
                <span>🚙</span> <span>On Route (<span id="fleet-tab-route">0</span>)</span>
              </button>
              <button className="filter-tab px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 cursor-pointer flex items-center gap-1.5 transition" data-filter="Low Fuel">
                <span>⛽</span> <span>Low Fuel/Battery (<span id="fleet-tab-fuel">0</span>)</span>
              </button>
              <button className="filter-tab px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 cursor-pointer flex items-center gap-1.5 transition" data-filter="Maintenance">
                <span>🔧</span> <span>Maintenance (<span id="fleet-tab-maint">0</span>)</span>
              </button>
              <button className="filter-tab px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 cursor-pointer flex items-center gap-1.5 transition" data-filter="Breakdown">
                <span>⚠️</span> <span>Breakdown (<span id="fleet-tab-break">0</span>)</span>
              </button>
            </div>
            
            <div className="relative min-w-[280px] flex-1 sm:flex-initial">
              <input type="text" id="fleet-search-input" className="w-full pl-9 pr-4 py-2 bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition shadow-2xs" placeholder="Search by Vehicle ID, Model, Registration..." />
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </div>
          </div>

          {/*  Vehicle Cards Grid (4 Columns)  */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 text-left mb-8" id="fleet-cards-container">
            <div className="col-span-full p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-xs">
              <div className="text-4xl mb-3">🚛</div>
              <h3 className="text-base font-black text-slate-900 mb-1">No vehicles added yet.</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">Add your first truck or delivery vehicle to manage routes, track vehicles, and monitor FASTags.</p>
              <button type="button" className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs cursor-pointer border-none shadow-md" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openAddVehicleModal() }}>
                + Add Vehicle
              </button>
            </div>
          </div>

        </section>
    </>
  );
}
