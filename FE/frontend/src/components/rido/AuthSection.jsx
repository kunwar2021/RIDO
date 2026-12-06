// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function AuthSection() {
  return (
    <>
        <section className="view-panel" id="view-auth">
          <div className="w-full max-w-[1080px] mx-auto py-6 lg:py-8 flex flex-col items-start">
            
            {/*  Top Navigation Back Link & Logo  */}
            <div className="mb-4 flex items-center justify-between w-full">
              <button type="button" className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-orange-600 transition cursor-pointer border-none bg-transparent" onClick={() => { if (window.App?._authMode === 'signup') { window.App.toggleAuthMode('login'); } else { window.App?.navigateTo('landing'); } }}>
                <span>←</span>
                <span id="auth-back-label">Back to Home</span>
              </button>
              <img src="/logo.png" alt="RIDO" className="h-8 w-auto object-contain cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('landing') }} />
            </div>

            {/*  Outer Auth Split Container (Matches Mockup Screens 2 & 3)  */}
            <div className="mockup-auth-container w-full bg-white border border-slate-200 rounded-3xl shadow-lg grid grid-cols-1 lg:grid-cols-12 min-h-[580px] overflow-hidden text-left">
              
              {/*  Left Form Area (7 Cols)  */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                <div>
                  
                  {/*  ================= LOGIN MODE =================  */}
                  <div id="mockup-login-mode">
                    {/*  Heading  */}
                    <div className="mb-5">
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h2>
                      <p className="text-xs text-slate-500 mt-1 font-medium">Sign in to your RIDO account</p>
                    </div>

                    {/*  Role Toggle Tabs: Driver vs Company (Matches Mockup Screen 2)  */}
                    <div className="flex items-center p-1 bg-slate-100 rounded-2xl w-full max-w-[280px] mb-5 border border-slate-200">
                      <button type="button" className="flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer bg-orange-600 text-white shadow-xs" id="auth-login-role-driver" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchAuthRole('driver', 'login') }}>
                        Driver
                      </button>
                      <button type="button" className="flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer text-slate-600 hover:text-slate-900" id="auth-login-role-company" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchAuthRole('company', 'login') }}>
                        Company
                      </button>
                    </div>

                    {/*  Quick Demo Credentials Helper Bar  */}
                    <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200 rounded-2xl mb-4 text-[11px]">
                      <span className="text-slate-500 font-bold flex items-center gap-1.5 shrink-0">
                        <span>⚡</span>
                        <span className="font-extrabold text-slate-700">Quick Test:</span>
                      </span>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <button type="button" className="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 text-slate-700 hover:text-orange-600 font-bold cursor-pointer transition shadow-2xs text-[11px]" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.fillDemoLogin('driver') }}>🚚 Driver</button>
                        <button type="button" className="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 text-slate-700 hover:text-orange-600 font-bold cursor-pointer transition shadow-2xs text-[11px]" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.fillDemoLogin('company') }}>🏢 Company</button>
                        <button type="button" className="px-2.5 py-1 rounded-xl bg-white hover:bg-orange-50 border border-slate-200 text-slate-700 hover:text-orange-600 font-bold cursor-pointer transition shadow-2xs text-[11px]" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.fillDemoLogin('admin') }}>🛡️ Admin</button>
                      </div>
                    </div>

                    {/*  Login Form  */}
                    <form onSubmit={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleMockupLogin(event) }} className="space-y-4">
                      <div id="auth-login-error" className="hidden p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-200 font-semibold"></div>

                      {/*  Mobile / Identifier  */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1" id="login-identifier-label">Mobile Number / Email</label>
                        <div className="relative">
                          <input type="text" id="login-identifier-input" className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" placeholder="+91 98765 43210 or email@domain.com" required />
                          <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        </div>
                      </div>

                      {/*  Password  */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-xs font-bold text-slate-700">Password</label>
                          <a href="javascript:void(0)" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleForgotPassword() }} className="text-xs font-bold text-orange-600 hover:text-orange-700 hover:underline">Forgot Password?</a>
                        </div>
                        <div className="relative">
                          <input type="password" id="login-password-input" className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" placeholder="Enter your password" required />
                          <svg className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.togglePasswordVisibility('login-password-input', event.currentTarget) }}>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                        </div>
                      </div>

                      {/*  Remember Me  */}
                      <div className="flex items-center justify-between text-xs text-slate-600">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input type="checkbox" id="login-remember-input" className="w-4 h-4 text-orange-600 rounded border-slate-300" defaultChecked />
                          <span className="font-medium">Remember Me</span>
                        </label>
                      </div>

                      {/*  Sign In Button  */}
                      <button type="submit" className="w-full py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 border-none">
                        <span>Sign In</span>
                      </button>
                    </form>

                    {/*  Divider  */}
                    <div className="relative flex items-center justify-center my-4">
                      <div className="border-t border-slate-200 w-full"></div>
                      <span className="bg-white px-3 text-[11px] font-mono text-slate-400 uppercase tracking-wider relative">or continue with</span>
                    </div>

                    {/*  Social / Google Sign-In Buttons  */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button type="button" className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs hover:border-slate-300 active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleGoogleSignIn() }}>
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.9c2.27-2.09 3.645-5.17 3.645-9.14z" /><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.9-3.05c-1.08.72-2.45 1.16-4.03 1.16-3.1 0-5.73-2.1-6.66-4.92H1.28v3.13C3.3 21.43 7.37 24 12 24z" /><path fill="#FBBC05" d="M5.34 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.59H1.28C.46 8.21 0 10.05 0 12s.46 3.79 1.28 5.41l4.06-3.13z" /><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.3 2.57 1.28 6.59l4.06 3.13c.93-2.82 3.56-4.97 6.66-4.97z" /></svg>
                        <span>Google</span>
                      </button>
                      <button type="button" className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs hover:border-slate-300 active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleDemoLogin('company') }}>
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24"><rect x="1" y="1" width="10" height="10" fill="#F25022" /><rect x="13" y="1" width="10" height="10" fill="#7FBA00" /><rect x="1" y="13" width="10" height="10" fill="#00A4EF" /><rect x="13" y="13" width="10" height="10" fill="#FFB900" /></svg>
                        <span>Microsoft</span>
                      </button>
                    </div>

                    {/*  Switch to Signup  */}
                    <div className="text-center text-xs text-slate-600">
                      <span>Don't have an account?</span>
                      <button type="button" className="font-extrabold text-orange-600 hover:text-orange-700 ml-1 cursor-pointer bg-transparent border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleAuthMode('signup') }}>Sign Up</button>
                    </div>
                  </div>


                  {/*  ================= SIGNUP MODE =================  */}
                  <div id="mockup-signup-mode" className="hidden">
                    
                    {/*  Role Toggle Tabs: Driver Signup vs Company Signup (Matches Mockup Screen 3)  */}
                    <div className="flex items-center p-1 bg-slate-100 rounded-2xl w-full max-w-[320px] mb-5 border border-slate-200">
                      <button type="button" className="flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer bg-orange-600 text-white shadow-xs" id="auth-signup-role-driver" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchAuthRole('driver', 'signup') }}>
                        Driver Signup
                      </button>
                      <button type="button" className="flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer text-slate-600 hover:text-slate-900" id="auth-signup-role-company" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.switchAuthRole('company', 'signup') }}>
                        Company Signup
                      </button>
                    </div>

                    {/*  Signup Form  */}
                    <form onSubmit={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleMockupSignUp(event) }} className="space-y-3">
                      <div id="auth-signup-error" className="hidden p-3 bg-red-50 text-red-600 text-xs rounded-xl border border-red-200 font-semibold"></div>

                      {/*  Full Name  */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1" id="signup-name-label">Full Name</label>
                        <input type="text" id="signup-name-input" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="Enter your name" required />
                      </div>

                      {/*  Note: Vehicle Registration is completed after login inside the Driver Console  */}

                      {/*  Company Fields (Shown only when Company Signup active)  */}
                      <div id="signup-company-extra-fields" className="hidden space-y-2.5 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl">
                        <div className="flex items-center gap-1.5 pb-1 border-b border-slate-200">
                          <span className="text-xs">🏢</span>
                          <span className="text-[11px] font-black text-slate-900 uppercase tracking-wider">Company Fleet Onboarding</span>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 mb-1">Company / Enterprise Legal Name</label>
                          <input type="text" id="signup-company-name-input" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="e.g. TransIndia Logistics Ltd." />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 mb-1">Corporate Business Email</label>
                          <input type="email" id="signup-company-email-input" className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="operations@transindia.in" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-700 mb-1">Primary Fleet Composition</label>
                          <select id="signup-company-fleet-type" className="w-full p-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold" defaultValue="mixed">
                            <option value="mixed">🚛 Heavy Multi-Axle & 🛻 City Pickups (Mixed Fleet)</option>
                            <option value="heavy_only">🚛 Interstate Long-Haul Heavy Trucks Only</option>
                            <option value="pickups_only">🛻 Intracity Pickups & Electric Vans Only</option>
                          </select>
                        </div>
                      </div>

                      {/*  Mobile Number with +91  */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                        <div className="relative flex">
                          <span className="inline-flex items-center px-3 text-xs font-bold text-slate-500 bg-slate-100 border border-r-0 border-slate-200 rounded-l-xl select-none">+91</span>
                          <input type="tel" id="signup-mobile-input" className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-r-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="Enter mobile number" required />
                        </div>
                      </div>

                      {/*  Password  */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                        <div className="relative">
                          <input type="password" id="signup-password-input" className="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="••••••••••••" required minLength="6" />
                          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.togglePasswordVisibility('signup-password-input', event.currentTarget) }}>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                        </div>
                      </div>

                      {/*  Confirm Password  */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">Confirm Password</label>
                        <div className="relative">
                          <input type="password" id="signup-confirm-input" className="w-full pl-3.5 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="Confirm password" required minLength="6" />
                          <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.togglePasswordVisibility('signup-confirm-input', event.currentTarget) }}>
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                        </div>
                      </div>

                      {/*  Terms  */}
                      <div className="flex items-start gap-2 text-[11px] text-slate-600 pt-1">
                        <input type="checkbox" id="signup-terms-input" className="w-4 h-4 mt-0.5 text-orange-600 rounded border-slate-300 cursor-pointer" required />
                        <label htmlFor="signup-terms-input" className="cursor-pointer">I agree to the <a href="javascript:void(0)" className="text-orange-600 font-bold hover:underline">Terms & Conditions</a></label>
                      </div>

                      {/*  Sign Up Button  */}
                      <button type="submit" className="w-full py-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-md transition-all active:scale-98 cursor-pointer flex items-center justify-center gap-2 border-none mt-2">
                        <span>Create Account</span>
                      </button>
                    </form>

                    {/*  Divider  */}
                    <div className="relative flex items-center justify-center my-4">
                      <div className="border-t border-slate-200 w-full"></div>
                      <span className="bg-white px-3 text-[11px] font-mono text-slate-400 uppercase tracking-wider relative">or sign up with</span>
                    </div>

                    {/*  Social / Google Sign-Up Buttons  */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <button type="button" className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs hover:border-slate-300 active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleGoogleSignIn() }}>
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.9c2.27-2.09 3.645-5.17 3.645-9.14z" /><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.9-3.05c-1.08.72-2.45 1.16-4.03 1.16-3.1 0-5.73-2.1-6.66-4.92H1.28v3.13C3.3 21.43 7.37 24 12 24z" /><path fill="#FBBC05" d="M5.34 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.59H1.28C.46 8.21 0 10.05 0 12s.46 3.79 1.28 5.41l4.06-3.13z" /><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.3 2.57 1.28 6.59l4.06 3.13c.93-2.82 3.56-4.97 6.66-4.97z" /></svg>
                        <span>Google</span>
                      </button>
                      <button type="button" className="py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs hover:border-slate-300 active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleDemoLogin('company') }}>
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24"><rect x="1" y="1" width="10" height="10" fill="#F25022" /><rect x="13" y="1" width="10" height="10" fill="#7FBA00" /><rect x="1" y="13" width="10" height="10" fill="#00A4EF" /><rect x="13" y="13" width="10" height="10" fill="#FFB900" /></svg>
                        <span>Microsoft</span>
                      </button>
                    </div>

                    {/*  Switch to Signin  */}
                    <div className="text-center text-xs text-slate-600 mt-4">
                      <span>Already have an account?</span>
                      <button type="button" className="font-extrabold text-orange-600 hover:text-orange-700 ml-1 cursor-pointer bg-transparent border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.toggleAuthMode('login') }}>Sign In</button>
                    </div>
                  </div>

                </div>
              </div>

              {/*  Right Illustration & Pitch Area (5 Cols - Matches Mockup Screens 2 & 3)  */}
              <div className="lg:col-span-5 mockup-auth-right-hero relative flex flex-col items-center justify-center p-8">
                <div className="mockup-truck-halo"></div>
                
                <div className="relative z-10 flex flex-col items-center text-center max-w-[340px]">
                  <img src="/truck_hero.png" alt="RIDO Fleet" className="max-h-48 object-contain mb-4 select-none pointer-events-none drop-shadow-sm" />
                  
                  <div id="auth-right-pitch-login">
                    <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight">Smarter Routes. Lower Costs.</h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Logistics made simple.</p>
                  </div>

                  <div id="auth-right-pitch-signup" className="hidden">
                    <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight">Join RIDO</h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Plan Smarter. Deliver Faster.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>
    </>
  );
}
