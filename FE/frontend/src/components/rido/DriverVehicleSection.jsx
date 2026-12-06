// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function DriverVehicleSection() {
  return (
    <>
      <section className="view-panel" id="view-driver-vehicle">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 text-left">
          
          {/*  Driver Sidebar  */}
          <div className="lg:col-span-2 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-1">
              <button className="driver-side-nav-btn flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-dashboard') }}>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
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
              <button className="driver-side-nav-btn active flex items-center gap-2.5 w-full p-2.5 rounded-xl text-xs font-bold bg-orange-50 text-orange-600 border border-orange-200 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-vehicle') }}>
                <svg className="w-4 h-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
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
                <svg className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /></svg>
                <span>SOS</span>
              </button>
            </div>

            <div className="pt-3 border-t border-slate-100">
              <button type="button" className="w-full py-2.5 px-3 rounded-xl bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-600 border border-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-2xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleLogout() }}>
                <svg className="w-4 h-4 text-rose-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/*  Main Vehicle Registration Content (10 Cols)  */}
          <div className="lg:col-span-10 space-y-6">
            
            {/*  Header with Back Button  */}
            <div className="flex items-center justify-between flex-wrap gap-4 pb-2 border-b border-slate-200">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Register / Add New Truck</h1>
                <p className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">Add your truck details to start operating</p>
              </div>
              <div>
                <button type="button" className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs border border-slate-200 shadow-2xs cursor-pointer flex items-center gap-1.5 transition-all active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-dashboard') }}>
                  <span>← Back to Dashboard</span>
                </button>
              </div>
            </div>

            {/*  Stepper Progress Header  */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-black text-xs flex items-center justify-center shrink-0">1</span>
                  <div>
                    <strong className="block text-slate-900 font-black">Manufacturer</strong>
                    <span className="text-[11px] text-slate-400">Select manufacturer</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-black text-xs flex items-center justify-center shrink-0">2</span>
                  <div>
                    <strong className="block text-slate-900 font-black">Category</strong>
                    <span className="text-[11px] text-slate-400">Select category</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-black text-xs flex items-center justify-center shrink-0">3</span>
                  <div>
                    <strong className="block text-slate-900 font-black">Model</strong>
                    <span className="text-[11px] text-slate-400">Select model</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-orange-600 text-white font-black text-xs flex items-center justify-center shrink-0">4</span>
                  <div>
                    <strong className="block text-slate-900 font-black">Variant</strong>
                    <span className="text-[11px] text-slate-400">Select variant</span>
                  </div>
                </div>
              </div>
            </div>

            {/*  2-Column Split (Left: 8 Cols Selector + Details; Right: 4 Cols Specs + Registered Trucks)  */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 text-left">
              
              {/*  Left Column: 8 Cols  */}
              <div className="xl:col-span-8 space-y-6">
                
                {/*  4-Stage Searchable Selection Box  */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    
                    {/*  Col 1: Manufacturer  */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black text-slate-900">Manufacturer <span className="text-orange-600">*</span></label>
                      <div className="relative">
                        <input type="text" id="vreg-search-manufacturer" className="form-input w-full text-xs font-semibold py-2 pl-3 pr-7 rounded-xl border-slate-200" placeholder="🔍 Search manufacturer..." />
                      </div>
                      <div id="vreg-manufacturers-list" className="space-y-1 max-h-72 overflow-y-auto pr-1">
                        {/*  Loaded dynamically from vehicles.json  */}
                      </div>
                      <button type="button" className="text-orange-600 font-bold text-[11px] hover:underline flex items-center gap-1 mt-2 cursor-pointer border-none bg-transparent" onClick={(event) => { window.openAddCustomVehicleModal?.() }}>
                        <span>+ Vehicle not listed? Add custom vehicle</span>
                      </button>
                    </div>

                    {/*  Col 2: Category  */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black text-slate-900">Category <span className="text-orange-600">*</span></label>
                      <div className="relative">
                        <input type="text" id="vreg-search-category" className="form-input w-full text-xs font-semibold py-2 pl-3 pr-7 rounded-xl border-slate-200" placeholder="🔍 Select category..." />
                      </div>
                      <div id="vreg-categories-list" className="space-y-1 max-h-72 overflow-y-auto pr-1">
                        {/*  Loaded dynamically  */}
                      </div>
                    </div>

                    {/*  Col 3: Model  */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black text-slate-900">Model <span className="text-orange-600">*</span></label>
                      <div className="relative">
                        <input type="text" id="vreg-search-model" className="form-input w-full text-xs font-semibold py-2 pl-3 pr-7 rounded-xl border-slate-200" placeholder="🔍 Search model..." />
                      </div>
                      <div id="vreg-models-list" className="space-y-1 max-h-72 overflow-y-auto pr-1">
                        {/*  Loaded dynamically  */}
                      </div>
                    </div>

                    {/*  Col 4: Variant  */}
                    <div className="space-y-2">
                      <label className="block text-xs font-black text-slate-900">Variant <span className="text-orange-600">*</span></label>
                      <div className="relative">
                        <input type="text" id="vreg-search-variant" className="form-input w-full text-xs font-semibold py-2 pl-3 pr-7 rounded-xl border-slate-200" placeholder="🔍 Search variant..." />
                      </div>
                      <div id="vreg-variants-list" className="space-y-1 max-h-72 overflow-y-auto pr-1">
                        {/*  Loaded dynamically  */}
                      </div>
                      <button type="button" className="text-orange-600 font-bold text-[11px] hover:underline flex items-center gap-1 mt-2 cursor-pointer border-none bg-transparent" onClick={(event) => { window.openAddCustomVehicleModal?.() }}>
                        <span>+ Vehicle not listed? Add custom vehicle</span>
                      </button>
                    </div>

                  </div>
                </div>

                {/*  Form: Other Details  */}
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
                  <h3 className="text-sm font-black text-slate-900 mb-4 tracking-tight uppercase">Other Details</h3>
                  
                  <form id="form-register-new-truck" className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">Registration Number <span className="text-orange-600">*</span></label>
                        <input type="text" id="vreg-form-plate" className="form-input w-full text-xs font-mono font-black uppercase tracking-wider" placeholder="PB 10 AB 1234" required />
                        <span className="text-[10px] text-slate-400 mt-1 block">Format: PB 10 AB 1234</span>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">Powertrain <span className="text-orange-600">*</span></label>
                        <select id="vreg-form-powertrain" className="form-input w-full text-xs font-bold text-slate-800">
                          <option value="Diesel BS-VI">Diesel BS-VI</option>
                          <option value="Electric (EV)">Electric (EV)</option>
                          <option value="CNG BS-VI">CNG BS-VI</option>
                          <option value="LNG">LNG</option>
                          <option value="Diesel Euro VI">Diesel Euro VI</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">Current Fuel / Battery % <span className="text-orange-600">*</span></label>
                        <div className="relative">
                          <input type="number" id="vreg-form-fuel" className="form-input w-full text-xs font-mono font-bold pr-8" defaultValue="85" min="0" max="100" required />
                          <span className="absolute right-3 top-2.5 text-xs text-slate-400 font-bold">%</span>
                        </div>
                        <span className="text-[10px] text-slate-400 mt-1 block">Enter value between 0 - 100</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">Network Availability <span className="text-orange-600">*</span></label>
                        <select id="vreg-form-availability" className="form-input w-full text-xs font-bold text-emerald-800 bg-emerald-50/50">
                          <option value="Available">🟢 Available for Trips</option>
                          <option value="In Service">🟡 In Service / Workshop</option>
                          <option value="Off Duty">⚪ Off Duty / Resting</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-800 mb-1">Notes (Optional)</label>
                        <input type="text" id="vreg-form-notes" className="form-input w-full text-xs" placeholder="Enter any notes about this vehicle..." />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                      <button type="button" className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-dashboard') }}>
                        Cancel
                      </button>
                      <button type="submit" className="px-6 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold shadow-md transition-all cursor-pointer flex items-center gap-2 border-none active:scale-98">
                        <span>💾 Save Truck Information</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/*  4 Value Features Badges  */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 text-left flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-base shrink-0">🛡️</div>
                    <div>
                      <strong className="block text-[11px] font-black text-slate-900">Secure & Compliant</strong>
                      <span className="text-[10px] text-slate-500">All vehicles verified</span>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 text-left flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-base shrink-0">⛽</div>
                    <div>
                      <strong className="block text-[11px] font-black text-slate-900">Fuel Efficient</strong>
                      <span className="text-[10px] text-slate-500">Optimized for mileage</span>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 text-left flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center text-base shrink-0">📍</div>
                    <div>
                      <strong className="block text-[11px] font-black text-slate-900">Real-time Tracking</strong>
                      <span className="text-[10px] text-slate-500">Live telemetry</span>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 text-left flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-base shrink-0">🔧</div>
                    <div>
                      <strong className="block text-[11px] font-black text-slate-900">Well Maintained</strong>
                      <span className="text-[10px] text-slate-500">Regular checkups</span>
                    </div>
                  </div>
                </div>

              </div>

              {/*  Right Column: 4 Cols  */}
              <div className="xl:col-span-4 space-y-6">
                
                {/*  Card 1: VEHICLE DETAILS PREVIEW  */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-4 text-left">
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Vehicle Details Preview</h3>
                  
                  <div className="text-center py-2 border-b border-slate-100">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-tr from-slate-100 to-orange-50 text-orange-600 mx-auto flex items-center justify-center text-4xl shadow-inner mb-2">
                      🚛
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider" id="vreg-preview-make">Tata Motors</div>
                    <h4 className="text-base font-black text-slate-900" id="vreg-preview-title">Tata Motors Prima 5530.S</h4>
                    <span className="inline-block mt-1.5 px-3 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200 text-xs font-bold font-mono" id="vreg-preview-badge">Heavy Trailer • 28T</span>
                  </div>

                  {/*  Technical Specs List  */}
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>🚚</span> Category</span>
                      <strong className="font-bold text-slate-900" id="vreg-spec-category">Heavy Truck</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>⚖️</span> GVW</span>
                      <strong className="font-bold text-slate-900 font-mono" id="vreg-spec-gvw">55T</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>📦</span> Payload</span>
                      <strong className="font-bold text-slate-900 font-mono" id="vreg-spec-payload">28T</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>⛽</span> Fuel Type</span>
                      <strong className="font-bold text-slate-900" id="vreg-spec-fuel">Diesel</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>⚡</span> Powertrain</span>
                      <strong className="font-bold text-slate-900" id="vreg-spec-powertrain">Diesel BS-VI</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>⚙️</span> Engine</span>
                      <strong className="font-bold text-slate-900 text-[11px]" id="vreg-spec-engine">Cummins ISBe 6.7L</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>🐎</span> Horsepower</span>
                      <strong className="font-bold text-slate-900 font-mono" id="vreg-spec-hp">280 HP</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>🛞</span> Axles</span>
                      <strong className="font-bold text-slate-900 font-mono" id="vreg-spec-axles">4</strong>
                    </div>
                    <div className="flex items-center justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>🕹️</span> Transmission</span>
                      <strong className="font-bold text-slate-900 text-[11px]" id="vreg-spec-trans">Manual (9 Speed)</strong>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-slate-500 flex items-center gap-1.5"><span>📏</span> Wheelbase</span>
                      <strong className="font-bold text-slate-900 font-mono" id="vreg-spec-wheelbase">5300 mm</strong>
                    </div>
                  </div>
                </div>

                {/*  Card 2: REGISTERED VEHICLES  */}
                <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3.5 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider">Registered Vehicles</h3>
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center" id="vreg-registered-count-badge">0</span>
                  </div>

                  <div id="vreg-registered-list" className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {/*  Dynamic Registered Trucks List from localStorage  */}
                  </div>

                  <div className="pt-2 border-t border-slate-100 text-center">
                    <button type="button" className="text-xs font-bold text-orange-600 hover:text-orange-700 cursor-pointer border-none bg-transparent" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('driver-dashboard') }}>
                      View All Vehicles →
                    </button>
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
