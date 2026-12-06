// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function SidebarSection() {
  return (
    <>
      <aside id="rido-persistent-sidebar" className="w-full lg:w-64 bg-white rounded-3xl border border-slate-200/90 shadow-xs p-4 shrink-0 flex flex-col justify-between sticky top-[68px] max-h-[calc(100vh-85px)] overflow-y-auto z-30">
        <div className="space-y-4">
          
          {/*  Sidebar Brand Header  */}
          <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-orange-600 text-white font-black text-xs flex items-center justify-center shadow-xs">R</div>
              <div>
                <span className="text-[9px] font-extrabold tracking-widest text-orange-600 uppercase">Enterprise</span>
                <h3 className="text-sm font-black text-slate-900 leading-tight">Control Tower</h3>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="System Operational & Live"></span>
          </div>

          {/*  Nav Group 1: Core  */}
          <div>
            <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase block mb-1.5 px-2">Core</span>
            <div className="space-y-0.5">
              <button type="button" className="sidebar-nav-btn w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border-none bg-orange-50 text-orange-600" data-snav="operations" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('operations') }}>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>
                  <span>Dashboard</span>
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              </button>
              <button type="button" className="sidebar-nav-btn w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="orders" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('operations'); setTimeout(() => document.getElementById('ct-orders-today-card')?.scrollIntoView({ behavior: 'smooth' }), 120); }}>
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /></svg>
                  <span>Orders Today</span>
                </span>
                <span className="px-1.5 py-0.2 rounded-full bg-slate-100 text-slate-500 font-extrabold text-[10px]" id="sidebar-orders-badge">0</span>
              </button>
              <button type="button" className="sidebar-nav-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="stops" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('stops') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>
                <span>Shipments</span>
              </button>
            </div>
          </div>

          {/*  Nav Group 2: Fleet Operations  */}
          <div>
            <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase block mb-1.5 px-2">Fleet Operations</span>
            <div className="space-y-0.5">
              <button type="button" className="sidebar-nav-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="fleet" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('fleet') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                <span>Vehicles Roster</span>
              </button>
              <button type="button" className="sidebar-nav-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="live-tracking" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span>Live GPS Tracking</span>
              </button>
            </div>
          </div>

          {/*  Nav Group 3: Optimization  */}
          <div>
            <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase block mb-1.5 px-2">Optimization</span>
            <div className="space-y-0.5">
              <button type="button" className="sidebar-nav-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="optimizer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
                <svg className="w-4 h-4 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                <span>Route Optimizer</span>
              </button>
              <button type="button" className="sidebar-nav-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="analytics" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('analytics') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10" /><path d="M12 20V4" /><path d="M6 20v-6" /></svg>
                <span>Cost & Toll Analytics</span>
              </button>
              <button type="button" className="sidebar-nav-btn w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition cursor-pointer border-none bg-transparent" data-snav="settings" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('settings') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                <span>Settings</span>
              </button>
            </div>
          </div>

        </div>

        {/*  Sidebar Footer: Dynamic Real User Profile  */}
        <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-2xs" id="sidebar-user-avatar">
              <span id="sidebar-user-initials">KB</span>
            </div>
            <div className="truncate">
              <span className="text-xs font-black text-slate-900 block truncate" id="sidebar-user-name">Kunwar Bansal</span>
              <span className="text-[10px] text-slate-400 font-semibold block truncate" id="sidebar-user-role">Company Fleet Admin</span>
            </div>
          </div>
          <button type="button" className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer border-none bg-transparent shrink-0" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleLogout() }} title="Sign Out">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
          </button>
        </div>
      </aside>
    </>
  );
}
