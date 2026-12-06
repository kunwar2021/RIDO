// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function StopsSection() {
  return (
    <>
        <section className="view-panel" id="view-stops">
          
          {/*  Top Header  */}
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3 text-left">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Stops Management</h2>
              <p className="text-xs text-slate-500 mt-0.5">Manage delivery waypoints, dispatch priority, SLA fulfillment and status tracking.</p>
            </div>
            <button type="button" className="btn btn-primary font-bold px-4 py-2 rounded-xl text-xs shadow-sm flex items-center gap-1.5 cursor-pointer border-none active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openAddStopModal() }}>
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
              <span>+ Add Stops</span>
            </button>
          </div>

          {/*  Top 4 KPI Cards (Matches Mockup Screen 7)  */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5 text-left">
            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-blue">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Stops</span>
                <strong className="text-2xl font-black text-slate-900 font-mono" id="stops-kpi-total">0</strong>
              </div>
            </div>

            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Completed</span>
                <strong className="text-2xl font-black text-emerald-600 font-mono" id="stops-kpi-completed">0</strong>
              </div>
            </div>

            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-orange">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending</span>
                <strong className="text-2xl font-black text-orange-600 font-mono" id="stops-kpi-pending">0</strong>
              </div>
            </div>

            <div className="rido-kpi-card">
              <div className="rido-kpi-icon-wrap rido-kpi-icon-purple">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Upcoming</span>
                <strong className="text-2xl font-black text-purple-600 font-mono" id="stops-kpi-upcoming">0</strong>
              </div>
            </div>
          </div>

          {/*  Search & Filter Controls  */}
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap text-left">
            <div className="relative flex-1 min-w-[240px]">
              <input type="text" id="stops-search-input" className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 shadow-2xs" placeholder="Search customer, location, stop ID..." onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.filterStops() }} />
              <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </div>
            <div className="flex items-center gap-2" id="stops-status-filters">
              <button className="filter-tab active px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer" data-status="all" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.setStopStatusFilter('all') }}>All Status</button>
              <button className="filter-tab px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer" data-status="Completed" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.setStopStatusFilter('Completed') }}>Completed</button>
              <button className="filter-tab px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer" data-status="Pending" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.setStopStatusFilter('Pending') }}>Pending</button>
            </div>
          </div>

          {/*  Modern Stops Table (Matches Mockup Screen 7)  */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden text-left">
            <div className="overflow-x-auto">
              <table className="rido-modern-table" id="stops-full-table">
                <thead>
                  <tr>
                    <th>Stop ID</th>
                    <th>Customer / Location</th>
                    <th>Status</th>
                    <th>ETA</th>
                    <th>Priority</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody id="stops-full-tbody">
                  {/*  Populated dynamically via JS  */}
                </tbody>
              </table>
            </div>
          </div>

        </section>
    </>
  );
}
