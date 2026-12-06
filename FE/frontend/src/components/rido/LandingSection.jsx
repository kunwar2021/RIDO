// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function LandingSection() {
  return (
    <>
      <section className="view-panel active" id="view-landing">
        <div className="landing-page-container w-full max-w-[1540px] mx-auto flex flex-col gap-12 lg:gap-14 pb-16">
          
          {/*  ==============================================================  */}
          {/*  1. SPLIT HERO SECTION: 50% Left Text & CTAs, 50% Right Truck Visual  */}
          {/*  ==============================================================  */}
          <div className="landing-hero-split items-center py-4 lg:py-6">
            
            {/*  Left Hero Content (Group A: 50% Column, Max-W 580px, Positioned with Left Inset)  */}
            <div className="w-full max-w-[580px] lg:pl-6 xl:pl-8 flex flex-col items-start text-left justify-center z-10 relative">
              
              {/*  1. Eyebrow Badge (14px)  */}
              <div className="landing-badge inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 font-mono text-[13px] sm:text-[14px] font-bold tracking-wider mb-5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                <span>YOUR SMARTER LOGISTICS COMPANION</span>
              </div>
              
              {/*  2. Main Heading (62-72px Desktop, Tight 0.90-0.92 Leading, 0-4px Gap, Unbroken Single Line)  */}
              <h1 className="landing-title text-[36px] sm:text-[48px] lg:text-[62px] xl:text-[70px] font-extrabold text-slate-900 tracking-tight leading-[0.92] mb-5 flex flex-col items-start w-full">
                <span className="block whitespace-nowrap">Every Route.</span>
                <span className="block mt-0 sm:mt-1 whitespace-nowrap text-orange-600">
                  Delivered Faster.
                </span>
              </h1>
              
              {/*  3. Description Paragraph (Max-W 540px, 18px font)  */}
              <p className="landing-subtitle text-base sm:text-lg lg:text-[18px] text-slate-600 leading-relaxed mb-6 max-w-[540px] font-normal">
                RIDO helps you plan better routes, choose the right vehicle, track your fleet, and reduce fuel and delivery costs — all from one simple platform.
              </p>
              
              {/*  4. Symmetrical CTA Buttons (Equal Width & Equal Height)  */}
              <div className="landing-cta-row flex items-stretch gap-3 w-full mb-5 max-w-[560px]">
                <button className="btn btn-hero-primary flex-1 h-[52px] px-3 rounded-2xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-[13.5px] sm:text-[14px] shadow-md shadow-orange-500/25 transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer whitespace-nowrap" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
                  <svg className="w-4 h-4 text-amber-200 shrink-0" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                  <span>Optimize My Route</span>
                </button>
                <button className="btn btn-hero-secondary flex-1 h-[52px] px-3 rounded-2xl bg-white hover:bg-orange-50 text-slate-800 font-semibold text-[13.5px] sm:text-[14px] border border-orange-200 shadow-2xs transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer whitespace-nowrap" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
                  <svg className="w-4 h-4 text-orange-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" /><circle cx="12" cy="10" r="3" /></svg>
                  <span>Plan a Route</span>
                </button>
                <button className="btn btn-hero-tertiary flex-1 h-[52px] px-3 rounded-2xl bg-white hover:bg-orange-50 text-slate-700 font-semibold text-[13.5px] sm:text-[14px] border border-orange-200 shadow-2xs transition-all flex items-center justify-center gap-2 active:scale-98 cursor-pointer whitespace-nowrap" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('fleet') }}>
                  <svg className="w-4 h-4 text-orange-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="9" y1="9" x2="9" y2="15" /><line x1="15" y1="9" x2="15" y2="15" /></svg>
                  <span>View Fleet</span>
                </button>
              </div>

              {/*  5. Symmetrical Supporting Feature Strip (Evenly Justified across 560px Button Width)  */}
              <div className="landing-features-strip flex items-center justify-between w-full max-w-[560px] text-[12.5px] sm:text-[13px] text-slate-500 font-medium select-none pt-1">
                <span>Smart Routing</span>
                <span className="w-1 h-1 rounded-full bg-orange-300"></span>
                <span>Fleet Tracking</span>
                <span className="w-1 h-1 rounded-full bg-orange-300"></span>
                <span>Vehicle Optimization</span>
                <span className="w-1 h-1 rounded-full bg-orange-300"></span>
                <span>Live Insights</span>
              </div>

            </div>

            {/*  Right Hero Visual (Group B: 50% Column, Centered Vehicle Stage)  */}
            <div className="w-full flex items-center justify-center relative select-none z-10" id="hero-truck-container">
              <div className="hero-truck-stage">
                
                {/*  1. Soft Ambient Warm Aura  */}
                <div className="hero-truck-aura"></div>

                {/*  2. Animated Speed Streaks Behind Truck  */}
                <div className="hero-speed-streaks">
                  <span className="speed-streak s1"></span>
                  <span className="speed-streak s2"></span>
                  <span className="speed-streak s3"></span>
                </div>

                {/*  3. Minimal Elegant Route Arc, Traveling Dot & Waypoint Pin  */}
                <svg className="hero-truck-vector-bg" viewBox="0 0 720 420" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="heroTruckPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ea580c" stopOpacity="0.85" />
                      <stop offset="50%" stopColor="#f97316" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>

                  {/*  Faint Subtle Route Arc in Background (Smooth 5.4s Loop Stream)  */}
                  <path id="heroRouteTrajectoryPath" d="M 140,300 C 200,160 320,24 435,16 C 535,12 620,80 655,250" fill="none" stroke="url(#heroTruckPathGrad)" strokeWidth="2" className="hero-route-stream-active" />
                  
                  {/*  Traveling Orange Navigation Dot on Route  */}
                  <circle r="6" fill="#ea580c" fillOpacity="0.25">
                    <animateMotion dur="5.4s" repeatCount="indefinite">
                      <mpath href="#heroRouteTrajectoryPath" />
                    </animateMotion>
                  </circle>
                  <circle r="3" fill="#ea580c" stroke="#ffffff" strokeWidth="1.5">
                    <animateMotion dur="5.4s" repeatCount="indefinite">
                      <mpath href="#heroRouteTrajectoryPath" />
                    </animateMotion>
                  </circle>

                  {/*  Orange Destination Pin at Apex with Gentle Periodic Pulse  */}
                  <g transform="translate(435, 16)" className="cursor-pointer">
                    <circle cx="8" cy="8" r="14" fill="#ea580c" fillOpacity="0.12" className="hero-waypoint-pulse" />
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 6 8 16 8 16s8-10 8-16c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" fill="#ea580c" />
                    <circle cx="8" cy="8" r="2.5" fill="#ffffff" />
                  </g>
                </svg>

                {/*  4. Hand-Drawn Moving Overloaded Delivery Truck (Transparent & Motion Animated)  */}
                <div className="hero-truck-wrapper" id="hero-truck-interactive">
                  <img src="/truck_hero.png?v=6.0" alt="RIDO Overloaded Fleet Delivery Truck in Motion" className="hero-truck-img" />
                </div>

                {/*  5. Floating Live Telemetry HUD Badge  */}
                <div className="hero-truck-hud-badge">
                  <span className="hud-dot"></span>
                  <span>64 km/h • NH-44 Freight Traversal</span>
                </div>

              </div>

              </div>
            </div>

          </div>

          {/*  ==============================================================  */}
          {/*  2. SECTION 1: HOW RIDO WORKS (3 Steps + Advantage Card)          */}
          {/*  ==============================================================  */}
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 lg:p-8 shadow-xs w-full flex flex-col gap-6 text-left">
            
            {/*  Section Header  */}
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
                <span className="font-mono text-xs font-bold text-orange-600 uppercase tracking-widest">HOW RIDO WORKS</span>
              </div>
              <p className="text-xs text-slate-500 font-medium pl-4.5">Simple steps. Smarter deliveries.</p>
            </div>

            {/*  4-Column / Split Grid: 3 Steps + Right Advantage Card  */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full items-stretch">
              
              {/*  3 Steps (lg:col-span-8 / 9)  */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch relative">
                
                {/*  STEP 01: PLAN  */}
                <div className="flex flex-col justify-between text-left group relative">
                  <div>
                    <div className="flex items-start gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-xl border border-orange-200 bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" /><line x1="8" y1="2" x2="8" y2="18" /><line x1="16" y1="6" x2="16" y2="22" /></svg>
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">
                          <span className="text-orange-600 mr-1 font-mono">01</span>
                          <span className="text-slate-900">PLAN</span>
                        </div>
                        <p className="text-[11.5px] text-slate-500 leading-snug mt-0.5">Add locations, set priorities and plan routes in minutes.</p>
                      </div>
                    </div>
                  </div>

                  {/*  Visual Mockup Box: Map Texture + Stops List + Route Connector  */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 mt-3 flex-1 flex flex-col justify-between min-h-[175px] relative overflow-hidden">
                    {/*  Subtle Map Street Grid Vector Background  */}
                    <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 200 160">
                      <line x1="0" y1="40" x2="200" y2="40" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="0" y1="90" x2="200" y2="90" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="0" y1="130" x2="200" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="60" y1="0" x2="60" y2="160" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="130" y1="0" x2="130" y2="160" stroke="#cbd5e1" strokeWidth="1" />
                    </svg>

                    <div className="flex items-center justify-between relative z-10">
                      {/*  Stops Floating List  */}
                      <div className="bg-white/95 border border-slate-200/90 rounded-xl p-2.5 shadow-2xs flex flex-col gap-1.5 text-[10.5px] font-medium text-slate-700 w-[55%]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                          <span className="truncate font-semibold">Pickup</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
                          <span className="truncate">Stop 1</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
                          <span className="truncate">Stop 2</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
                          <span className="truncate">Stop 3</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></span>
                          <span className="truncate">Stop 4</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                          <svg className="w-2.5 h-2.5 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                          <span className="truncate">Drop Location</span>
                        </div>
                      </div>

                      {/*  Route trajectory line SVG  */}
                      <svg className="w-[42%] h-28" viewBox="0 0 80 110" fill="none">
                        <path d="M 10,95 C 20,80 30,65 50,60 C 65,55 70,35 60,18" stroke="#f97316" strokeWidth="2.5" strokeDasharray="3,3" fill="none" />
                        {/*  Waypoints  */}
                        <circle cx="10" cy="95" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />
                        <circle cx="28" cy="72" r="3" fill="#f97316" />
                        <circle cx="50" cy="60" r="3" fill="#f97316" />
                        <circle cx="60" cy="18" r="4" fill="#ea580c" stroke="#ffffff" strokeWidth="1.5" />
                      </svg>
                    </div>

                  </div>
                </div>

                {/*  STEP 02: OPTIMIZE  */}
                <div className="flex flex-col justify-between text-left group relative">
                  <div>
                    <div className="flex items-start gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-xl border border-orange-200 bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">
                          <span className="text-orange-600 mr-1 font-mono">02</span>
                          <span className="text-slate-900">OPTIMIZE</span>
                        </div>
                        <p className="text-[11.5px] text-slate-500 leading-snug mt-0.5">Our engine evaluates multiple possibilities and suggests the best route.</p>
                      </div>
                    </div>
                  </div>

                  {/*  Visual Mockup Box: Route Alternatives List  */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 mt-3 flex-1 flex flex-col justify-between min-h-[175px] text-left">
                    {/*  Recommended Route  */}
                    <div className="bg-white border border-orange-200/90 rounded-xl p-2.5 shadow-2xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10.5px] font-bold text-slate-800">Recommended Route</span>
                        <span className="text-[8.5px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Best</span>
                      </div>
                      <svg className="w-full h-4 my-0.5" viewBox="0 0 140 16">
                        <path d="M 0,8 Q 35,0 70,12 T 140,4" stroke="#ea580c" strokeWidth="2" fill="none" />
                      </svg>
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="font-bold text-slate-900">812 km</span>
                        <span className="text-emerald-600 font-medium">Fastest & Efficient</span>
                      </div>
                    </div>

                    {/*  Alternative 1  */}
                    <div className="bg-white/80 border border-slate-200/80 rounded-xl p-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-semibold text-slate-600">Alternative 1</span>
                        <span className="font-mono font-bold text-slate-700">847 km</span>
                      </div>
                      <svg className="w-full h-3 my-0.5" viewBox="0 0 140 12">
                        <path d="M 0,6 Q 40,12 80,4 T 140,8" stroke="#8b5cf6" strokeWidth="1.8" fill="none" />
                      </svg>
                      <span className="text-[9px] text-slate-400 font-mono block text-right">More Distance</span>
                    </div>

                    {/*  Alternative 2  */}
                    <div className="bg-white/80 border border-slate-200/80 rounded-xl p-2">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-semibold text-slate-600">Alternative 2</span>
                        <span className="font-mono font-bold text-slate-700">892 km</span>
                      </div>
                      <svg className="w-full h-3 my-0.5" viewBox="0 0 140 12">
                        <path d="M 0,6 Q 30,2 70,10 T 140,6" stroke="#38bdf8" strokeWidth="1.8" fill="none" />
                      </svg>
                      <span className="text-[9px] text-slate-400 font-mono block text-right">More Time</span>
                    </div>
                  </div>
                </div>

                {/*  STEP 03: DELIVER  */}
                <div className="flex flex-col justify-between text-left group relative">
                  <div>
                    <div className="flex items-start gap-3 mb-2.5">
                      <div className="w-9 h-9 rounded-xl border border-orange-200 bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 shadow-2xs">
                        <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                      </div>
                      <div>
                        <div className="text-sm font-bold tracking-tight">
                          <span className="text-orange-600 mr-1 font-mono">03</span>
                          <span className="text-slate-900">DELIVER</span>
                        </div>
                        <p className="text-[11.5px] text-slate-500 leading-snug mt-0.5">Track in real-time, stay updated and deliver with confidence.</p>
                      </div>
                    </div>
                  </div>

                  {/*  Visual Mockup Box: Live Delivery Map & Moving Truck  */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 mt-3 flex-1 flex flex-col justify-between min-h-[175px] relative overflow-hidden text-left">
                    {/*  Subtle Map Street Grid Vector Background  */}
                    <svg className="absolute inset-0 w-full h-full opacity-25 pointer-events-none" viewBox="0 0 200 160">
                      <line x1="0" y1="50" x2="200" y2="50" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="0" y1="110" x2="200" y2="110" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="80" y1="0" x2="80" y2="160" stroke="#cbd5e1" strokeWidth="1" />
                      <line x1="150" y1="0" x2="150" y2="160" stroke="#cbd5e1" strokeWidth="1" />
                    </svg>

                    {/*  Live Tracking Status Pill Card  */}
                    <div className="bg-white/95 border border-slate-200 rounded-xl p-2 shadow-2xs z-10 w-fit">
                      <span className="text-[9.5px] font-bold text-slate-700 block">Live Tracking</span>
                      <div className="flex items-center gap-3 mt-0.5">
                        <div className="flex items-center gap-1.5 text-[9.5px] font-bold text-emerald-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span>On Time</span>
                        </div>
                        <span className="font-mono text-[9.5px] font-bold text-slate-800">85% Completed</span>
                      </div>
                    </div>

                    {/*  Animated Delivery Path & Truck SVG  */}
                    <svg className="w-full h-20 relative z-10 mt-1" viewBox="0 0 180 70">
                      {/*  Base Traversal Path  */}
                      <path d="M 10,55 Q 60,60 95,30 T 165,15" stroke="#10b981" strokeWidth="3" strokeLinecap="round" fill="none" />
                      <path d="M 10,55 Q 60,60 95,30 T 165,15" stroke="#ffffff" strokeWidth="1" strokeDasharray="3,3" fill="none" />
                      
                      {/*  Origin Pin  */}
                      <circle cx="10" cy="55" r="4" fill="#10b981" stroke="#ffffff" strokeWidth="1.5" />

                      {/*  Delivery Truck at (x=90, y=18)  */}
                      <g transform="translate(90, 18)">
                        <rect width="20" height="13" rx="2" fill="#ea580c" />
                        <path d="M 13,3 L 18,3 L 20,7 L 20,13 L 13,13 Z" fill="#c2410c" />
                        <circle cx="4.5" cy="13" r="2.5" fill="#1e293b" />
                        <circle cx="15.5" cy="13" r="2.5" fill="#1e293b" />
                      </g>

                      {/*  Destination Pin at (x=165, y=15)  */}
                      <g transform="translate(160, 5)">
                        <path d="M5 0C2.24 0 0 2.24 0 5c0 3.75 5 10 5 10s5-6.25 5-10c0-2.76-2.24-5-5-5zm0 7c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" fill="#0284c7" />
                      </g>
                    </svg>
                  </div>
                </div>

              </div>

              {/*  RIGHT CARD: The RIDO Advantage (4 Columns on lg)  */}
              <div className="lg:col-span-4 bg-gradient-to-br from-orange-50/90 via-amber-50/70 to-orange-100/60 border border-orange-200/90 rounded-2xl p-6 shadow-2xs flex flex-col justify-between text-left">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-orange-600 text-white flex items-center justify-center shadow-sm mb-3">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-1.5">The RIDO Advantage</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">Everything you need to run modern logistics with complete visibility and maximum efficiency.</p>

                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5.5 h-5.5 rounded-md bg-orange-100/90 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <span className="text-xs font-semibold text-slate-800">Smarter Decisions</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-5.5 h-5.5 rounded-md bg-orange-100/90 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <span className="text-xs font-semibold text-slate-800">Better Efficiency</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-5.5 h-5.5 rounded-md bg-orange-100/90 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <span className="text-xs font-semibold text-slate-800">Lower Costs</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-5.5 h-5.5 rounded-md bg-orange-100/90 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <span className="text-xs font-semibold text-slate-800">Happier Customers</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-5.5 h-5.5 rounded-md bg-orange-100/90 border border-orange-200 text-orange-600 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      <span className="text-xs font-semibold text-slate-800">Sustainable Operations</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/*  ==============================================================  */}
          {/*  3. SECTION 2: REAL IMPACT WE DELIVER (4 Metrics + Global Map)    */}
          {/*  ==============================================================  */}
          <div className="flex flex-col gap-3 w-full">
            {/*  Section Header  */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
              <span className="font-mono text-xs font-bold text-orange-600 uppercase tracking-widest">REAL IMPACT WE DELIVER</span>
            </div>

            {/*  Impact Card: Metrics on Left + Map on Right  */}
            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8 w-full">
              
              {/*  4 Metrics Grid  */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-3/5 text-left">
                {/*  Metric 1: Fuel Saved  */}
                <div className="flex flex-col items-start gap-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl shrink-0">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 leading-tight">18%</div>
                  <div className="text-sm font-bold text-slate-800">Fuel Saved</div>
                  <p className="text-xs text-slate-500 leading-snug">Lower fuel usage with optimized routing.</p>
                </div>

                {/*  Metric 2: Cost Reduction  */}
                <div className="flex flex-col items-start gap-2">
                  <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-xl shrink-0">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="5" width="20" height="14" rx="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 leading-tight">24%</div>
                  <div className="text-sm font-bold text-slate-800">Cost Reduction</div>
                  <p className="text-xs text-slate-500 leading-snug">Reduce operational and transportation costs.</p>
                </div>

                {/*  Metric 3: On-Time Deliveries  */}
                <div className="flex flex-col items-start gap-2">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xl shrink-0">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 leading-tight">98.6%</div>
                  <div className="text-sm font-bold text-slate-800">On-Time Deliveries</div>
                  <p className="text-xs text-slate-500 leading-snug">Improve reliability and customer satisfaction.</p>
                </div>

                {/*  Metric 4: Cities Covered  */}
                <div className="flex flex-col items-start gap-2">
                  <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center text-xl shrink-0">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold font-mono text-slate-900 leading-tight">35+</div>
                  <div className="text-sm font-bold text-slate-800">Cities Covered</div>
                  <p className="text-xs text-slate-500 leading-snug">A growing network to serve you better.</p>
                </div>
              </div>

              {/*  Right: Global Network Map Graphic  */}
              <div className="w-full lg:w-2/5 flex items-center justify-center relative min-h-[180px]">
                <svg className="w-full max-w-[380px] h-auto" viewBox="0 0 400 200" fill="none">
                  {/*  Dotted Map Continents Texture  */}
                  <g opacity="0.35">
                    <circle cx="80" cy="60" r="1.5" fill="#f97316" />
                    <circle cx="95" cy="55" r="1.5" fill="#f97316" />
                    <circle cx="110" cy="70" r="1.5" fill="#f97316" />
                    <circle cx="140" cy="90" r="1.5" fill="#f97316" />
                    <circle cx="170" cy="120" r="1.5" fill="#f97316" />
                    <circle cx="210" cy="80" r="1.5" fill="#f97316" />
                    <circle cx="250" cy="60" r="1.5" fill="#f97316" />
                    <circle cx="290" cy="75" r="1.5" fill="#f97316" />
                    <circle cx="330" cy="90" r="1.5" fill="#f97316" />
                    <circle cx="360" cy="130" r="1.5" fill="#f97316" />
                  </g>

                  {/*  Network Flight Arc Connections  */}
                  <path d="M 60,110 Q 130,30 200,100" stroke="#fdba74" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                  <path d="M 200,100 Q 270,30 340,90" stroke="#fdba74" strokeWidth="1.5" strokeDasharray="3,3" fill="none" />
                  <path d="M 120,50 Q 200,100 280,150" stroke="#fed7aa" strokeWidth="1.2" strokeDasharray="2,2" fill="none" />
                  <path d="M 80,140 Q 200,100 320,50" stroke="#fed7aa" strokeWidth="1.2" strokeDasharray="2,2" fill="none" />

                  {/*  Outer Hub Waypoint Nodes  */}
                  <circle cx="60" cy="110" r="4" fill="#ea580c" />
                  <circle cx="120" cy="50" r="4" fill="#f97316" />
                  <circle cx="280" cy="150" r="4" fill="#f59e0b" />
                  <circle cx="340" cy="90" r="4" fill="#ea580c" />
                  <circle cx="320" cy="50" r="3.5" fill="#f97316" />
                  <circle cx="80" cy="140" r="3.5" fill="#f59e0b" />

                  {/*  Central Glowing RIDO Hub Pin  */}
                  <circle cx="200" cy="100" r="24" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
                  <circle cx="200" cy="100" r="18" fill="#ea580c" className="animate-pulse" />
                  {/*  Layers Icon  */}
                  <g transform="translate(193, 93)">
                    <path d="M7 1L1 4l6 3 6-3-6-3zM1 8l6 3 6-3M1 12l6 3 6-3" stroke="#ffffff" strokeWidth="1.5" fill="none" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/*  ==============================================================  */}
          {/*  4. SECTION 3: POWERFUL CAPABILITIES, BUILT FOR MODERN LOGISTICS  */}
          {/*  ==============================================================  */}
          <div className="flex flex-col gap-3 w-full">
            {/*  Section Header  */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-600"></span>
              <span className="font-mono text-xs font-bold text-orange-600 uppercase tracking-widest">POWERFUL CAPABILITIES, BUILT FOR MODERN LOGISTICS</span>
            </div>

            {/*  12-Column Grid: 6 Capability Cards (8 Cols) + Platform Mockup (4 Cols)  */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 w-full items-stretch">
              
              {/*  Left 6 Capability Cards  */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                
                {/*  Card 1: Smart Route Planning  */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col items-start text-left">
                  <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center text-lg mb-3 shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Smart Route Planning</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Plan optimal routes with real-time traffic, distance & constraints.</p>
                </div>

                {/*  Card 2: Fleet Management  */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col items-start text-left">
                  <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center text-lg mb-3 shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Fleet Management</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Manage vehicles, drivers and trips in one place.</p>
                </div>

                {/*  Card 3: Real-time Tracking  */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col items-start text-left">
                  <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg mb-3 shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Real-time Tracking</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Track your fleet and shipments with live location updates.</p>
                </div>

                {/*  Card 4: Intelligent Alerts  */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col items-start text-left">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-lg mb-3 shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Intelligent Alerts</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Get notified about delays, issues and important updates.</p>
                </div>

                {/*  Card 5: Analytics & Reports  */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col items-start text-left">
                  <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg mb-3 shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Analytics & Reports</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Make data-driven decisions with powerful insights.</p>
                </div>

                {/*  Card 6: Secure & Reliable  */}
                <div className="bg-white border border-slate-200/90 rounded-3xl p-5 shadow-2xs hover:shadow-md transition-all flex flex-col items-start text-left">
                  <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center text-lg mb-3 shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1">Secure & Reliable</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">Enterprise-grade security for your data and operations.</p>
                </div>

              </div>

              {/*  Right Platform Showcase Card (Laptop + Mobile Mockup)  */}
              <div className="lg:col-span-4 bg-gradient-to-br from-orange-50/80 via-amber-50/60 to-orange-100/50 border border-orange-200/90 rounded-3xl p-6 shadow-2xs flex flex-col justify-between text-left items-start">
                
                {/*  Laptop + Smartphone SVG Device Mockup  */}
                <div className="w-full relative flex items-center justify-center py-2">
                  <svg className="w-full max-w-[260px] h-auto" viewBox="0 0 320 180" fill="none">
                    {/*  Laptop Screen Outer  */}
                    <rect x="50" y="15" width="220" height="130" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    {/*  Laptop Inner Display  */}
                    <rect x="56" y="21" width="208" height="118" rx="4" fill="#ffffff" />
                    {/*  Screen Mockup UI  */}
                    <rect x="62" y="26" width="45" height="108" rx="2" fill="#f8fafc" />
                    <rect x="112" y="26" width="146" height="70" rx="2" fill="#fff7ed" />
                    {/*  Route map lines on screen  */}
                    <path d="M 120,80 Q 150,40 180,65 T 240,45" stroke="#ea580c" strokeWidth="2" fill="none" />
                    <circle cx="120" cy="80" r="3" fill="#10b981" />
                    <circle cx="240" cy="45" r="3" fill="#ea580c" />
                    <rect x="112" y="102" width="68" height="32" rx="2" fill="#f1f5f9" />
                    <rect x="186" y="102" width="72" height="32" rx="2" fill="#f1f5f9" />
                    {/*  Laptop Base / Keyboard Deck  */}
                    <path d="M 25,145 L 295,145 L 280,154 L 40,154 Z" fill="#94a3b8" />
                    <rect x="130" y="146" width="60" height="3" rx="1.5" fill="#cbd5e1" />

                    {/*  Smartphone Overlay on Left  */}
                    <g transform="translate(18, 55)">
                      <rect x="0" y="0" width="48" height="92" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
                      <rect x="3" y="4" width="42" height="84" rx="4" fill="#ffffff" />
                      {/*  Mobile map UI  */}
                      <rect x="6" y="8" width="36" height="42" rx="2" fill="#fff7ed" />
                      <path d="M 10,40 Q 24,15 38,28" stroke="#ea580c" strokeWidth="1.5" fill="none" />
                      <circle cx="38" cy="28" r="2" fill="#ea580c" />
                      <rect x="6" y="54" width="36" height="8" rx="2" fill="#f1f5f9" />
                      <rect x="6" y="66" width="36" height="18" rx="2" fill="#ea580c" />
                    </g>
                  </svg>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-1">One Platform. Complete Control.</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">Plan, manage and deliver — all from one smart platform.</p>
                  
                  <button className="px-5 py-2.5 rounded-xl bg-orange-600 text-white hover:bg-orange-700 font-bold text-xs shadow-md flex items-center gap-2 transition-all hover:scale-102 cursor-pointer active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }}>
                    <span>Explore Platform</span>
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </button>
                </div>

              </div>

            </div>
          </div>

          {/*  ==============================================================  */}
          {/*  4. SECTION 4: TESTIMONIALS CAROUSEL (TRUSTED BY MODERN TEAMS)   */}
          {/*  ==============================================================  */}
          <section className="landing-testimonials-section w-full max-w-[1540px] 3xl:max-w-[1880px] 4k:max-w-[2480px] ultra:max-w-[3600px] mx-auto my-12 lg:my-16 relative px-4 sm:px-6 lg:px-8" id="testimonials-section">
            
            {/*  Subtle Background Route Vector Accents  */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 -z-10">
              <svg className="w-full h-full" viewBox="0 0 1200 400" fill="none" preserveAspectRatio="none">
                <path d="M 50,180 Q 300,50 600,200 T 1150,120" stroke="#f97316" strokeWidth="2" strokeDasharray="6,8" fill="none" opacity="0.6" />
                <circle cx="200" cy="115" r="4.5" fill="#ea580c" />
                <circle cx="600" cy="200" r="5.5" stroke="#ea580c" strokeWidth="2" fill="#fff7ed" />
                <circle cx="950" cy="140" r="4.5" fill="#ea580c" />
              </svg>
            </div>

            {/*  Section Header  */}
            <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-widest mb-3 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span>
                <span>TRUSTED BY MODERN LOGISTICS TEAMS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl 4k:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-3">
                Built for teams that move <span className="text-orange-600">every day.</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base 4k:text-lg leading-relaxed max-w-2xl mx-auto">
                See how logistics teams use RIDO to simplify routing, improve visibility, and deliver more efficiently.
              </p>
            </div>

            {/*  Carousel Component with Controls  */}
            <div className="relative w-full focus:outline-none" id="rido-testimonial-carousel-container" tabIndex="0" aria-label="Customer Testimonials Carousel">
              
              {/*  Left Arrow Control Button  */}
              <button type="button" className="absolute left-0 sm:-left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-md text-slate-700 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50/80 transition-all flex items-center justify-center cursor-pointer active:scale-90" id="testimonial-prev-btn" aria-label="Previous Testimonials">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="15 18 9 12 15 6" /></svg>
              </button>

              {/*  Right Arrow Control Button  */}
              <button type="button" className="absolute right-0 sm:-right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-md text-slate-700 hover:text-orange-600 hover:border-orange-300 hover:bg-orange-50/80 transition-all flex items-center justify-center cursor-pointer active:scale-90" id="testimonial-next-btn" aria-label="Next Testimonials">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="9 18 15 12 9 6" /></svg>
              </button>

              {/*  Slides Track Wrapper  */}
              <div className="testimonial-track-wrapper">
                <div className="testimonial-track" id="testimonial-slides-track">
                  {/*  Rendered dynamically via JavaScript dataset  */}
                </div>
              </div>

              {/*  Pagination Indicator Dots  */}
              <div className="flex items-center justify-center gap-2 mt-6" id="testimonial-pagination-dots">
                {/*  Dots rendered dynamically  */}
              </div>

            </div>

          </section>

          {/*  ==============================================================  */}
          {/*  5. RIDO PREMIUM HOMEPAGE FOOTER (Symmetrical Layout)    */}
          {/*  ==============================================================  */}
          <footer className="rs-footer-section mt-12 w-full">
            <div className="rs-footer-blueprint-grid"></div>
            <div className="rs-footer-glow-aura"></div>
            
            <div className="rs-footer-container">
              
              {/*  1. Centered 60/40 CTA Banner Card with Trajectory Map Background  */}
              <div className="rs-footer-cta-card rounded-3xl p-8 sm:p-10 lg:p-12 relative overflow-hidden flex flex-col justify-between gap-8 text-left">
                
                {/*  Background Route Trajectory Graphic with Waypoint & Parcel Nodes  */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 900 240" fill="none" preserveAspectRatio="none">
                  {/*  Dashed Trajectory Arc  */}
                  <path d="M 380,195 Q 520,130 580,45 T 880,55" stroke="#fb923c" strokeWidth="2" strokeDasharray="6,6" fill="none" opacity="0.65" />
                  
                  {/*  Node 1: Origin Ring  */}
                  <circle cx="420" cy="170" r="5" stroke="#f97316" strokeWidth="2" fill="#fff7ed" />

                  {/*  Node 2: Orange Destination Pin at (580, 45)  */}
                  <g transform="translate(555, 12)">
                    <circle cx="25" cy="25" r="20" fill="#ffedd5" fillOpacity="0.7" />
                    <path d="M25 14C21.68 14 19 16.68 19 20c0 4.5 6 12 6 12s6-7.5 6-12c0-3.32-2.68-6-6-6zm0 8.25c-1.24 0-2.25-1.01-2.25-2.25s1.01-2.25 2.25-2.25 2.25 1.01 2.25 2.25-1.01 2.25-2.25 2.25z" fill="#ea580c" />
                  </g>

                  {/*  Node 3: Mid Route Ring  */}
                  <circle cx="700" cy="48" r="4.5" stroke="#f97316" strokeWidth="2" fill="#fff7ed" />

                  {/*  Node 4: Package / Parcel Icon Node at (800, 55)  */}
                  <g transform="translate(775, 25)">
                    <circle cx="25" cy="25" r="20" fill="#ffedd5" fillOpacity="0.7" />
                    <rect x="17" y="17" width="16" height="16" rx="2.5" stroke="#ea580c" strokeWidth="1.6" fill="#ffffff" />
                    <path d="M17 22l8 3.5 8-3.5M25 25.5v7" stroke="#ea580c" strokeWidth="1.4" />
                  </g>
                </svg>

                <div className="relative z-10 flex flex-col items-start gap-3 max-w-3xl">
                  <div className="flex items-center gap-3">
                    {/*  Top Left Lightning Circle  */}
                    <div className="w-10 h-10 rounded-2xl bg-orange-100/90 border border-orange-200 text-orange-600 flex items-center justify-center shadow-2xs">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/80 border border-orange-200 text-orange-700 font-mono text-[11px] font-bold tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-orange-600"></span>
                      <span>ENTERPRISE CO-OPTIMIZATION</span>
                    </div>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    Let’s make your deliveries <span className="text-orange-600">run better.</span>
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                    Plan smarter routes, manage your fleet, and keep every delivery moving with RIDO.
                  </p>
                </div>

              </div>

              {/*  2. Strict 4-Column Main Grid with Category Accents & Icons  */}
              <div className="rs-footer-grid">
                
                {/*  Column 1: Brand & Identity  */}
                <div className="rs-footer-col">
                  {/*  Logo + RIDO Text  */}
                  <div className="flex items-center gap-2 cursor-pointer select-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('landing') }} title="RIDO — Logistics & Delivery">
                    <img src="/logo.png?v=9.1" alt="RIDO" className="h-9 w-auto object-contain" />
                  </div>

                  <p className="text-xs font-medium text-slate-600">
                    Logistics & Delivery Excellence
                  </p>

                  <div className="w-6 h-0.5 bg-orange-500 my-0.5"></div>

                  <div className="text-xs text-slate-700 leading-relaxed font-medium">
                    Plan smarter. Drive better.<br />Deliver more.
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-orange-700 font-mono text-[11px] font-semibold mt-1">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                    <span>Systems Live • NHAI Corridors Connected</span>
                  </div>
                </div>

                {/*  Column 2: PLATFORM  */}
                <div className="rs-footer-col">
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">PLATFORM</h4>
                    <div className="w-6 h-0.5 bg-orange-500 mt-1 mb-3"></div>
                  </div>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <a href="javascript:void(0)" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('optimizer') }} className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-orange-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a4.5 4.5 0 0 0 0-9H7a3 3 0 0 1 0-6h11" /><circle cx="18" cy="4" r="3" /></svg>
                        <span>Route Planning</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('fleet') }} className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                        <span>Fleet Management</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('fleet') }} className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                        <span>Live Tracking</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('analytics') }} className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                        <span>Analytics</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/*  Column 3: SOLUTIONS  */}
                <div className="rs-footer-col">
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">SOLUTIONS</h4>
                    <div className="w-6 h-0.5 bg-orange-500 mt-1 mb-3"></div>
                  </div>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                        <span>Logistics Teams</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
                        <span>Delivery Fleets</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /><line x1="12" y1="2" x2="12" y2="9" /><line x1="12" y1="15" x2="12" y2="22" /><line x1="2" y1="12" x2="9" y2="12" /><line x1="15" y1="12" x2="22" y2="12" /></svg>
                        <span>Transport Operators</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><line x1="9" y1="22" x2="9" y2="22" /><line x1="8" y1="6" x2="8" y2="6" /><line x1="16" y1="6" x2="16" y2="6" /><line x1="8" y1="10" x2="8" y2="10" /><line x1="16" y1="10" x2="16" y2="10" /><line x1="8" y1="14" x2="8" y2="14" /><line x1="16" y1="14" x2="16" y2="14" /><line x1="8" y1="18" x2="8" y2="18" /><line x1="16" y1="18" x2="16" y2="18" /></svg>
                        <span>Enterprise</span>
                      </a>
                    </li>
                  </ul>
                </div>

                {/*  Column 4: COMPANY  */}
                <div className="rs-footer-col">
                  <div>
                    <h4 className="font-mono text-xs font-bold text-slate-900 uppercase tracking-wider">COMPANY</h4>
                    <div className="w-6 h-0.5 bg-orange-500 mt-1 mb-3"></div>
                  </div>
                  <ul className="flex flex-col gap-3">
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                        <span>About Us</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                        <span>How It Works</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                        <span>Contact</span>
                      </a>
                    </li>
                    <li>
                      <a href="javascript:void(0)" className="rs-footer-link flex items-center gap-2.5">
                        <svg className="w-4 h-4 text-slate-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                        <span>Privacy Policy</span>
                      </a>
                    </li>
                  </ul>
                </div>

              </div>

              {/*  3. Symmetrical 3-Column Bottom Bar  */}
              <div className="rs-footer-bottom-grid text-xs text-slate-500">
                
                {/*  Left: Copyright  */}
                <div className="flex items-center justify-start gap-1.5 font-medium text-slate-600 text-left">
                  <span>© 2026 RIDO Logistics & Delivery. All Rights Reserved.</span>
                </div>

                {/*  Center: Built in India Statement  */}
                <div className="text-slate-600 font-medium text-center flex items-center justify-center gap-1.5">
                  <span className="text-orange-500">🧡</span>
                  <span>Built in <strong className="text-orange-600 font-bold">India</strong> for smarter movement.</span>
                </div>

                {/*  Right: Social Cluster in Rounded Squares  */}
                <div className="flex items-center justify-end gap-2.5">
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="rs-social-btn" title="LinkedIn" aria-label="LinkedIn">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="rs-social-btn" title="Instagram" aria-label="Instagram">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="rs-social-btn" title="X (Twitter)" aria-label="X">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                  </a>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="rs-social-btn" title="GitHub" aria-label="GitHub">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
                  </a>
                </div>

              </div>

            </div>
          </footer>
      </section>
    </>
  );
}
