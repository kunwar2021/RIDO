// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function NavbarSection() {
  return (
    <>
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-12 py-2 sm:py-2.5 shadow-xs">
      <div className="w-full max-w-[1540px] 3xl:max-w-[1880px] 4k:max-w-[2480px] ultra:max-w-[3600px] mx-auto flex items-center justify-between gap-3">
        
        {/*  1. Left (Brand Logo - Enlarged & Prominent)  */}
        <div className="flex items-center gap-2 cursor-pointer select-none py-0.5 shrink-0" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleBrandLogoClick() }} title="RIDO — Logistics & Delivery">
          <img src="/logo.png" alt="RIDO Logistics & Delivery" className="h-8 sm:h-10 lg:h-12 w-auto object-contain transition-transform hover:scale-105" onError={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; event.currentTarget.style.display='none'; event.currentTarget.nextElementSibling.style.display='flex'; }} />
          <div className="hidden items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-600 text-white flex items-center justify-center font-black text-sm shadow-sm">R</div>
            <div className="flex flex-col text-left">
              <span className="text-sm sm:text-base font-black tracking-tight text-slate-900 leading-none">RIDO</span>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-widest text-orange-600 uppercase">LOGISTICS</span>
            </div>
          </div>
        </div>

        {/*  2. Center (Floating Glassmorphic Pill Navigation - Always Visible)  */}
        

        {/*  3. Right (Utility & Profile Cluster)  */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/*  Compact Search Pill (Desktop)  */}
          <div className="nav-search-pill hidden sm:flex cursor-pointer" style={{display: 'none'}} onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openCommandPalette() }} title="Press Ctrl+K or ⌘K to open Command Palette">
            <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <kbd className="text-[11px] font-mono font-semibold bg-white border border-slate-200 rounded px-1.5 py-0.5 text-slate-500 shadow-2xs">⌘K</kbd>
          </div>

          {/*  Compact Search Icon (Mobile)  */}
          <button type="button" className="sm:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors border-none bg-transparent cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openCommandPalette() }} title="Search">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          {/*  Minimalist Notification Bell with Pulsing Red Dot  */}
          <button type="button" className="relative p-2 sm:p-2.5 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors border-none bg-transparent cursor-pointer" id="notif-toggle-btn" style={{display: 'none'}} onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleNotificationDrawer() }} title="Operational Alerts">
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="notif-pulse-dot"></span>
          </button>

          {/*  Dynamic Auth Container (Get Started)  */}
          <div id="nav-auth-container" className="flex items-center gap-2 relative">
            <button type="button" className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all shadow-2xs cursor-pointer active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; CloudApiModal.open() }} title="Toggle Local vs Deployed Cloud API (Evaluation 2)">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>🌐 Cloud API</span>
            </button>
            <button type="button" className="px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition-all shadow-2xs cursor-pointer active:scale-95" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openRoleModal('company', 'login') }}>
              Sign In
            </button>
            <button className="btn-header-signup px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all shadow-xs cursor-pointer active:scale-95 border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openRoleModal('company', 'signup') }}>
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/*  Mobile Dropdown Slide-Down Drawer Sheet  */}
      <div id="mobile-nav-drawer" className="lg:hidden hidden fixed top-[56px] left-0 right-0 bg-white/98 backdrop-blur-xl border-b border-slate-200 shadow-2xl p-4 transition-all duration-300 z-40 max-h-[calc(100vh-60px)] overflow-y-auto">
        <div className="space-y-1" id="mobile-drawer-links">
          {/*  Populated dynamically via App.renderNavItems()  */}
        </div>
      </div>
    </header>

    {/*  Mobile Bottom Navigation Bar (Ola/Uber Style Thumb Navigation)  */}
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1.5 px-3 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.06)]" id="mobile-bottom-nav">
      <button type="button" className="flex flex-col items-center justify-center p-1 rounded-xl text-slate-500 active:scale-95 transition border-none bg-transparent cursor-pointer" data-mob-nav="operations" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('operations') }}>
        <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>
        <span className="text-[10px] font-bold">HQ</span>
      </button>
      <button type="button" className="flex flex-col items-center justify-center p-1 rounded-xl text-orange-600 active:scale-95 transition border-none bg-transparent cursor-pointer" data-mob-nav="optimizer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
        <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
        <span className="text-[10px] font-black">Optimizer</span>
      </button>
      <button type="button" className="flex flex-col items-center justify-center p-1 rounded-xl text-slate-500 active:scale-95 transition border-none bg-transparent cursor-pointer" data-mob-nav="fleet" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('fleet') }}>
        <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
        <span className="text-[10px] font-bold">Fleet</span>
      </button>
      <button type="button" className="flex flex-col items-center justify-center p-1 rounded-xl text-slate-500 active:scale-95 transition border-none bg-transparent cursor-pointer" data-mob-nav="live-tracking" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
        <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>
        <span className="text-[10px] font-bold">Live</span>
      </button>
      <button type="button" className="flex flex-col items-center justify-center p-1 rounded-xl text-slate-500 active:scale-95 transition border-none bg-transparent cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleMobileMenu() }}>
        <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
        <span className="text-[10px] font-bold">Menu</span>
      </button>
    </nav>
    </>
  );
}
