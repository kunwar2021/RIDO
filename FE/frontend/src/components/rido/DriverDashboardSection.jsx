// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function DriverDashboardSection() {
  return (
    <>
      <section className="view-panel" id="view-driver-dashboard">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-left">
          
          {/*  Driver Sidebar (Matches Left Column in Mockup Screen 4)  */}
          <div className="lg:col-span-2 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <button className="driver-side-nav-btn active flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-600 border border-orange-200 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-dashboard') }}>
                <svg className="w-4 h-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
                <span>Home</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-dashboard') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>
                <span>My Trip</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                <span>Active Trip</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('stops') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                <span>Manifest</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-vehicle') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                <span>Vehicle</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.focusDriverAction('fuel') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="18" height="11" rx="2" ry="2" /><line x1="22" y1="11" x2="22" y2="14" /></svg>
                <span>Fuel / Battery</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.focusDriverAction('health') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                <span>Health</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 cursor-pointer border border-emerald-200" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.focusDriverAction('fastag') }}>
                <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7 10h10" /><path d="M7 14h6" /></svg>
                <span>FASTag & Toll</span>
              </button>
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.triggerSOS() }}>
                <svg className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                <span>SOS</span>
              </button>
            </div>

            {/*  Sign Out Button in Sidebar  */}
            <div className="pt-3 border-t border-slate-100">
              <button type="button" className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-2xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleLogout() }}>
                <svg className="w-4 h-4 text-rose-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/*  Main Driver Content (10 Cols)  */}
          <div className="lg:col-span-10 space-y-5">
            
            {/*  Driver Top Header (Matches Mockup Screen 4) with Sign Out button  */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight" id="driver-welcome-title">Welcome back, Pilot 👨‍✈️</h1>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">On Duty</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Driver Control Console • Live Dispatch Feed</p>
              </div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <button type="button" className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-xs border border-orange-200 shadow-2xs cursor-pointer flex items-center gap-1.5" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-vehicle') }}>
                  <span>🚛 My Registered Truck</span>
                </button>
                <button type="button" className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 shadow-2xs cursor-pointer flex items-center gap-1.5" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openRoleModal() }}>
                  <span>🔄 Switch Role</span>
                </button>
                <button type="button" className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-xs border border-rose-200 shadow-2xs cursor-pointer flex items-center gap-1.5" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleLogout() }}>
                  <svg className="w-3.5 h-3.5 text-rose-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/*  Dynamic Active Trip Notification & Action Banner (Uber/Ola Style)  */}
            <div id="driver-active-trip-banner" className="hidden p-5 rounded-2xl border-2 border-orange-500 bg-linear-to-r from-orange-500/10 via-amber-500/5 to-transparent text-left shadow-md transition-all">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center text-2xl font-bold shrink-0 shadow-sm animate-pulse">
                    ⚡
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-orange-600 text-white" id="driver-banner-status-badge">NEW TRIP ASSIGNED</span>
                      <span className="font-mono text-xs font-bold text-slate-500" id="driver-banner-trip-id">TRP-0000</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight" id="driver-banner-route-title">Origin ➔ Destination</h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5" id="driver-banner-subtext">Company dispatch assigned this corridor to your truck. Review route and launch navigation.</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap">
                  <div className="text-right pr-2 hidden sm:block">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Estimated Payout</span>
                    <strong className="text-lg font-black text-orange-600 font-mono" id="driver-banner-payout">₹ 0.00</strong>
                  </div>
                  {/*  Driver Pickup PIN Verification Input  */}
                  <div id="driver-pin-verification-wrap" className="flex items-center gap-2 bg-white/95 backdrop-blur px-3 py-2 rounded-xl border border-orange-300 shadow-sm">
                    <span className="text-xs font-bold text-slate-700">Customer PIN:</span>
                    <input type="text" id="driver-otp-input" maxLength="4" placeholder="4-digit" className="w-16 px-2 py-1 text-center font-mono font-bold text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:border-orange-500" />
                    <button type="button" className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-lg transition cursor-pointer border-none shadow-xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.verifyDriverPickupPin() }}>Verify</button>
                  </div>
                  <button type="button" id="btn-driver-start-trip" className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2 border-none active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.driverStartTrip() }}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                    <span>START TRIP & LAUNCH NAVIGATION</span>
                  </button>
                  <button type="button" id="btn-driver-end-trip" className="hidden px-6 py-3 rounded-xl bg-slate-900 hover:bg-black text-white font-black text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2 border-none active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.driverCompleteTrip() }}>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                    <span>END & COMPLETE TRIP</span>
                  </button>
                </div>
              </div>
            </div>

            {/*  4 Top Status/Metric Cards (Matches Mockup Screen 4)  */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              
              {/*  Card 1: Vehicle  */}
              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Vehicle</span>
                  <strong className="text-lg font-black text-slate-900 font-mono" id="driver-dash-veh-id">--</strong>
                  <span className="text-[10px] text-slate-500 block" id="driver-dash-veh-name">No vehicle assigned</span>
                </div>
              </div>

              {/*  Card 2: Fuel / Battery  */}
              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="18" height="11" rx="2" ry="2" /><line x1="22" y1="11" x2="22" y2="14" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Fuel / Battery</span>
                  <strong className="text-lg font-black text-slate-900 font-mono" id="driver-dash-fuel">--</strong>
                  <span className="text-[10px] text-slate-400 font-semibold block" id="driver-dash-fuel-range">No battery/fuel data</span>
                </div>
              </div>

              {/*  Card 3: Vehicle Health  */}
              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Vehicle Health</span>
                  <strong className="text-lg font-black text-slate-900 font-mono" id="driver-dash-health">--</strong>
                  <span className="text-[10px] text-slate-500 block" id="driver-dash-health-score">No telemetry score</span>
                </div>
              </div>

              {/*  Card 4: Active Trip  */}
              <div className="rido-kpi-card">
                <div className="rido-kpi-icon-wrap rido-kpi-icon-green">
                  <span className="w-3 h-3 rounded-full bg-slate-300" id="driver-dash-status-dot"></span>
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Active Trip</span>
                  <strong className="text-lg font-black text-slate-900" id="driver-dash-status">No active trip</strong>
                  <span className="text-[10px] text-slate-500 block font-mono" id="driver-dash-trip-id">--</span>
                </div>
              </div>

            </div>

            {/*  Middle Row: Trip Overview, Route Map Preview, Delivery Manifest  */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-left">
              
              {/*  Col 1: Trip Overview (4 cols)  */}
              <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Trip Overview</h3>
                </div>
                <div className="space-y-4 my-auto py-2">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Remaining Distance</span>
                    <strong className="text-3xl font-black text-slate-900 font-mono block mt-0.5" id="driver-dash-rem-dist">-- km</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Estimated ETA</span>
                    <strong className="text-2xl font-black text-slate-900 font-mono block mt-0.5" id="driver-dash-eta">--</strong>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                      <span>Progress</span>
                      <span className="font-mono text-slate-500" id="driver-dash-progress">0% Complete</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{width: '0%'}} id="driver-dash-progress-bar"></div>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  <span>Destination: <strong className="text-slate-800 font-bold" id="driver-dash-destination">No active destination</strong></span>
                </div>
              </div>

              {/*  Col 2: Route Map Preview (4 cols)  */}
              <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Active Route Path</h3>
                  <span className="rido-pill status-pill-completed text-[10px]" id="driver-dash-map-badge">GPS Ready</span>
                </div>
                <div className="w-full rounded-xl overflow-hidden border border-slate-200 min-h-[220px] relative">
                  <div id="driver-dash-map" className="w-full h-[220px] bg-slate-100"></div>
                </div>
              </div>

              {/*  Col 3: Your Delivery Manifest (4 cols)  */}
              <div className="lg:col-span-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
                  <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">Your Delivery Manifest</h3>
                  <span className="text-[11px] font-bold text-slate-500" id="driver-dash-stops-summary">0 Stops</span>
                </div>
                <div className="space-y-2.5 overflow-y-auto max-h-[240px] pr-1" id="driver-dash-stops-list">
                  <div className="p-6 text-center text-xs text-slate-400 font-medium bg-slate-50 rounded-2xl">
                    No manifest assigned.
                  </div>
                </div>
              </div>

            </div>

            {/*  Dedicated Driver FASTag & Toll Card  */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-left">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-sm">🛣️</span>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900">FASTag Automated Toll Gate Pass</h3>
                    <p className="text-[11px] text-slate-500" id="driver-dash-fastag-veh">No vehicle assigned • FASTag Gateway Live</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">FASTag Balance</span>
                    <strong className="text-base font-black text-emerald-600 font-mono" id="driver-dash-fastag-balance">₹ 0.00</strong>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-black border border-slate-200 flex items-center gap-1" id="driver-dash-fastag-status">
                    STANDBY
                  </span>
                </div>
              </div>

              {/*  En-Route Toll Plaza Deduction Log  */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs" id="driver-dash-toll-log">
                <div className="p-6 text-center text-xs text-slate-400 font-medium col-span-3 bg-slate-50 rounded-xl">
                  No active toll gate deductions.
                </div>
              </div>
            </div>

            {/*  Bottom Action Bar (Matches Mockup Screen 4)  */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <button type="button" className="py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 border-none active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking') }}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                <span>VIEW ACTIVE TRIP ROUTE</span>
              </button>
              <button type="button" className="py-3 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-extrabold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.focusDriverAction('navigation') }}>
                <svg className="w-4 h-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="3 11 22 2 13 21 11 13 3 11" /></svg>
                <span>LAUNCH NAVIGATION</span>
              </button>
              <button type="button" className="py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 border-none active:scale-98 animate-pulse hover:animate-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.triggerSOS() }}>
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                <span>TRIGGER SOS SUPPORT</span>
              </button>
            </div>

          </div>

        </div>

      </section>
    </>
  );
}
