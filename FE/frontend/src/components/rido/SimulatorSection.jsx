// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function SimulatorSection() {
  return (
    <>
        <section className="view-panel" id="view-simulator">
          
          <div className="simulator-header">
            <div>
              <h2 className="view-section-title">Fleet "What-If" Scenario Simulator & Sandbox</h2>
              <p className="view-section-desc">Stress-test your fleet operations under extreme logistics scenarios: fuel price surges, unexpected breakdowns, high parcel volume surges, and electric vehicle fleet transition ROI.</p>
            </div>
          </div>

          {/*  Scenario Presets Bar  */}
          <div className="scenario-presets-grid">
            <button className="scenario-preset-card active" data-scenario="fuel_spike" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.loadScenarioPreset('fuel_spike') }}>
              <div className="preset-icon red">⛽</div>
              <div className="preset-info">
                <h4>Fuel Price Surge (+25%)</h4>
                <p>Simulate ₹120/L diesel crisis and assess route cost escalation.</p>
              </div>
            </button>

            <button className="scenario-preset-card" data-scenario="vehicle_breakdown" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.loadScenarioPreset('vehicle_breakdown') }}>
              <div className="preset-icon amber">🚨</div>
              <div className="preset-info">
                <h4>Major Vehicle Breakdown</h4>
                <p>Simulate loss of primary mini-truck and test fleet load redistributions.</p>
              </div>
            </button>

            <button className="scenario-preset-card" data-scenario="demand_surge" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.loadScenarioPreset('demand_surge') }}>
              <div className="preset-icon purple">📦</div>
              <div className="preset-info">
                <h4>Cargo Volume Surge (+50%)</h4>
                <p>Test payload limits and vehicle overloading warning thresholds.</p>
              </div>
            </button>

            <button className="scenario-preset-card" data-scenario="ev_transition" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.loadScenarioPreset('ev_transition') }}>
              <div className="preset-icon green">⚡</div>
              <div className="preset-info">
                <h4>100% EV Transition Study</h4>
                <p>Project economic and CO2 reduction of converting diesel fleet to EVs.</p>
              </div>
            </button>
          </div>

          {/*  Scenario Controls & Live Comparison Matrix  */}
          <div className="sim-sandbox-grid">
            
            {/*  Controls Panel  */}
            <div className="sim-controls-card">
              <div className="sim-card-header">
                <h3>Scenario Parameters</h3>
                <button className="btn-text-xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.resetSimulatorParams() }}>Reset to Baseline</button>
              </div>

              <div className="form-group">
                <div className="slider-label-row">
                  <label htmlFor="sim-param-fuel">Fuel Price (<span className="curr-symbol">₹</span>/L):</label>
                  <strong id="sim-disp-fuel">₹97.0 / L</strong>
                </div>
                <input type="range" id="sim-param-fuel" className="slider-input" min="50" max="160" step="1" defaultValue="97" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onSimParamChange() }} />
              </div>

              <div className="form-group">
                <div className="slider-label-row">
                  <label htmlFor="sim-param-electricity">EV Power Tariff (<span className="curr-symbol">₹</span>/kWh):</label>
                  <strong id="sim-disp-elec">₹8.5 / kWh</strong>
                </div>
                <input type="range" id="sim-param-electricity" className="slider-input" min="4" max="20" step="0.5" defaultValue="8.5" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onSimParamChange() }} />
              </div>

              <div className="form-group">
                <div className="slider-label-row">
                  <label htmlFor="sim-param-weight-mult">Cargo Weight Multiplier:</label>
                  <strong id="sim-disp-weight">1.0x (Normal)</strong>
                </div>
                <input type="range" id="sim-param-weight-mult" className="slider-input" min="0.5" max="2.5" step="0.1" defaultValue="1.0" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onSimParamChange() }} />
              </div>

              <div className="form-group">
                <div className="slider-label-row">
                  <label htmlFor="sim-param-fleet-avail">Available Fleet Count:</label>
                  <strong id="sim-disp-fleet">6 / 6 Vehicles Active</strong>
                </div>
                <input type="range" id="sim-param-fleet-avail" className="slider-input" min="1" max="6" step="1" defaultValue="6" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onSimParamChange() }} />
              </div>

              <div className="sim-cta-box">
                <button className="btn btn-primary btn-block" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.runSimScenarioAnalysis() }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                  Execute Scenario Simulation
                </button>
              </div>
            </div>

            {/*  Live Scenario Projected Impacts  */}
            <div className="sim-results-card">
              <div className="sim-card-header">
                <h3>Projected Impact & Delta Analysis</h3>
                <span className="status-pill active-pill" id="sim-status-tag">Live Sandbox Run</span>
              </div>

              <div className="sim-metrics-grid">
                <div className="sim-metric-box">
                  <span className="sim-m-title">Total Operating Cost</span>
                  <div className="sim-m-val-row">
                    <span className="sim-m-val" id="sim-res-cost">₹562.60</span>
                    <span className="sim-m-delta" id="sim-delta-cost">+0.0%</span>
                  </div>
                  <span className="sim-m-note" id="sim-note-cost">Baseline trip expenditure</span>
                </div>

                <div className="sim-metric-box">
                  <span className="sim-m-title">Total Fuel / Energy Burn</span>
                  <div className="sim-m-val-row">
                    <span className="sim-m-val" id="sim-res-fuel">5.80 L</span>
                    <span className="sim-m-delta" id="sim-delta-fuel">+0.0%</span>
                  </div>
                  <span className="sim-m-note" id="sim-note-fuel">Fuel volume required</span>
                </div>

                <div className="sim-metric-box">
                  <span className="sim-m-title">CO2 Emission Index</span>
                  <div className="sim-m-val-row">
                    <span className="sim-m-val" id="sim-res-co2">15.5 kg</span>
                    <span className="sim-m-delta" id="sim-delta-co2">0.0 kg</span>
                  </div>
                  <span className="sim-m-note" id="sim-note-co2">Carbon footprint</span>
                </div>

                <div className="sim-metric-box">
                  <span className="sim-m-title">Fleet Overload Risk</span>
                  <div className="sim-m-val-row">
                    <span className="sim-m-val" id="sim-res-risk">0% (Safe)</span>
                    <span className="sim-m-delta positive" id="sim-delta-risk">Compliant</span>
                  </div>
                  <span className="sim-m-note" id="sim-note-risk">Payload margin status</span>
                </div>
              </div>

              {/*  Interactive Scenario Chart Canvas  */}
              <div className="sim-chart-container">
                <canvas id="sim-scenario-canvas" height="220"></canvas>
              </div>
            </div>

          </div>

        </section>
    </>
  );
}
