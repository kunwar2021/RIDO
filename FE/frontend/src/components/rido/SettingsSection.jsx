// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function SettingsSection() {
  return (
    <>
        <section className="view-panel" id="view-settings">
          
          <div className="settings-view-header">
            <div>
              <h2 className="view-section-title">System Settings & Algorithmic Parameters</h2>
              <p className="view-section-desc">Configure default economic constants, routing constraints, depot coordinates, local storage backups, and UI preferences.</p>
            </div>
          </div>

          <div className="settings-grid">
            
            {/*  General Settings Card  */}
            <div className="settings-card">
              <h3 className="settings-card-title">General & Economics</h3>
              
              <div className="form-group">
                <label htmlFor="set-company-name">Logistics Enterprise Name</label>
                <input type="text" id="set-company-name" className="form-input" defaultValue="RIDO Logistics Hub" />
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="set-currency">Currency Symbol</label>
                  <select id="set-currency" className="form-select" defaultValue="₹">
                    <option value="₹">₹ (INR - Rupee)</option>
                    <option value="$">$ (USD - Dollar)</option>
                    <option value="€">€ (EUR - Euro)</option>
                    <option value="£">£ (GBP - Pound)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="set-distance-unit">Distance Unit</label>
                  <select id="set-distance-unit" className="form-select" defaultValue="km">
                    <option value="km">Kilometers (km)</option>
                    <option value="miles">Miles (mi)</option>
                  </select>
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="set-fuel-price">Default Fuel Price (<span className="curr-symbol">₹</span>/L)</label>
                  <input type="number" id="set-fuel-price" className="form-input" defaultValue="97.0" step="0.5" />
                </div>
                <div className="form-group">
                  <label htmlFor="set-avg-speed">Average Fleet Speed (km/h)</label>
                  <input type="number" id="set-avg-speed" className="form-input" defaultValue="55" step="5" />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="set-fastag-rate">FASTag Toll Rate (<span className="curr-symbol">₹</span>/km avg)</label>
                  <input type="number" id="set-fastag-rate" className="form-input" defaultValue="2.8" step="0.1" />
                </div>
                <div className="form-group">
                  <label htmlFor="set-driver-bata">Driver Daily Allowance (<span className="curr-symbol">₹</span>/day)</label>
                  <input type="number" id="set-driver-bata" className="form-input" defaultValue="650" step="50" />
                </div>
              </div>
            </div>

            {/*  Optimization Constraints Settings Card  */}
            <div className="settings-card">
              <h3 className="settings-card-title">Routing & Co-Optimization Engine</h3>
              
              <div className="toggle-setting-row">
                <div className="toggle-info">
                  <strong>Return to Depot (Round Trip)</strong>
                  <p>Vehicle starts at depot and returns to depot after completing all stops.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" id="set-return-depot" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-setting-row">
                <div className="toggle-info">
                  <strong>Strict Priority Weighting</strong>
                  <p>Prioritize Urgent and High priority packages earlier in the sequence.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" id="set-prioritize-urgent" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-setting-row">
                <div className="toggle-info">
                  <strong>Strict Vehicle Capacity Enforcement</strong>
                  <p>Block dispatch if cumulative stop payload exceeds vehicle max payload.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" id="set-enforce-capacity" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-setting-row">
                <div className="toggle-info">
                  <strong>Synthesizer Audio Feedback</strong>
                  <p>Play subtle audio cues during optimization and button clicks.</p>
                </div>
                <label className="switch">
                  <input type="checkbox" id="set-audio-feedback" defaultChecked />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>

            {/*  Data & Backup Management Card  */}
            <div className="settings-card full-width">
              <h3 className="settings-card-title">Data Storage & Demo Reset</h3>
              <p className="settings-card-subtitle">All vehicles, stops, and settings are saved automatically in your browser's local storage.</p>
              
              <div className="data-actions-row">
                <button className="btn btn-outline" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.exportDataJSON() }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                  Export Data (JSON)
                </button>
                <button className="btn btn-outline" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.triggerImportJSON() }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                  Import Data (JSON)
                </button>
                <input type="file" id="import-json-file" className="hidden" accept=".json" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleImportFile(event) }} />
                
                <button className="btn btn-danger" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.resetToDefaultDemoData() }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" /></svg>
                  Reset Demo Data (Pan-India)
                </button>
              </div>
            </div>

            {/*  User & Driver Management + Demo Switcher Card  */}
            <div className="settings-card full-width">
              <h3 className="settings-card-title">User & Driver Management / Demo Mode</h3>
              <p className="settings-card-subtitle">Manage administrative and driver credentials or switch instantly between demonstration portal roles.</p>
              
              <div className="flex items-center gap-3 flex-wrap pt-2">
                <button type="button" className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition shadow-xs cursor-pointer border-none flex items-center gap-2" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.loadDemoExperience('admin') }}>
                  <span>🏢</span>
                  <span>Load Admin Demo (Operations & Fleet)</span>
                </button>
                <button type="button" className="px-4 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold transition shadow-xs cursor-pointer border-none flex items-center gap-2" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.loadDemoExperience('driver') }}>
                  <span>🚚</span>
                  <span>Load Driver Demo (Assigned Trip & GPS)</span>
                </button>
              </div>
            </div>

          </div>

        </section>
    </>
  );
}
