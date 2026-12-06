// Auto-converted from original RIDO UI — preserves 100% of original DOM & styling
export default function ModalsSection() {
  return (
    <>
  <div className="modal-overlay hidden" id="modal-vehicle">
    <div className="modal-card max-w-lg">
      <div className="modal-header">
        <h3 id="modal-vehicle-title">Add Vehicle</h3>
        <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>
      <form id="form-vehicle" onSubmit={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleSaveVehicle(event) }} className="space-y-3">
        <input type="hidden" id="veh-edit-id" defaultValue="" />
        
        {/*  Vehicle Type (Only Two Options: Truck / Small Pickup Truck)  */}
        <div className="form-group">
          <label htmlFor="veh-input-type" className="block text-xs font-bold text-slate-700 mb-1">Vehicle Type</label>
          <select id="veh-input-type" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none cursor-pointer" defaultValue="Truck">
            <option value="Truck">🚛 Truck</option>
            <option value="Small Pickup Truck">🛻 Small Pickup Truck</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="form-group">
            <label htmlFor="veh-input-brand" className="block text-xs font-bold text-slate-700 mb-1">Brand</label>
            <input type="text" id="veh-input-brand" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none" placeholder="e.g. Tata Motors / Mahindra" required />
          </div>
          <div className="form-group">
            <label htmlFor="veh-input-name" className="block text-xs font-bold text-slate-700 mb-1">Model</label>
            <input type="text" id="veh-input-name" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none" placeholder="e.g. Prima 5530.S / Bolero Maxi" required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="form-group">
            <label htmlFor="veh-input-id" className="block text-xs font-bold text-slate-700 mb-1">Vehicle Number (Registration)</label>
            <input type="text" id="veh-input-id" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold outline-none uppercase" placeholder="e.g. PB 10 CQ 4821" required />
          </div>
          <div className="form-group">
            <label htmlFor="veh-input-powertrain" className="block text-xs font-bold text-slate-700 mb-1">Fuel Type</label>
            <select id="veh-input-powertrain" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none cursor-pointer" defaultValue="Diesel">
              <option value="Diesel">Diesel</option>
              <option value="Petrol">Petrol</option>
              <option value="CNG">CNG</option>
              <option value="EV">EV (Electric)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="form-group">
            <label htmlFor="veh-input-payload" className="block text-xs font-bold text-slate-700 mb-1">Load Capacity (kg)</label>
            <input type="number" id="veh-input-payload" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold outline-none" placeholder="e.g. 15000" min="50" max="60000" required />
          </div>
          <div className="form-group">
            <label htmlFor="veh-input-status" className="block text-xs font-bold text-slate-700 mb-1">Vehicle Status</label>
            <select id="veh-input-status" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none cursor-pointer" defaultValue="Available">
              <option value="Available">Available</option>
              <option value="On Trip">On Trip</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="veh-input-fastag" className="block text-xs font-bold text-slate-700 mb-1">FASTag ID / Tag Number</label>
          <input type="text" id="veh-input-fastag" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono outline-none" placeholder="e.g. ICICI-FASTAG-4821" />
        </div>

        <div className="form-group">
          <label htmlFor="veh-input-driver" className="block text-xs font-bold text-slate-700 mb-1">Assigned Driver (Optional)</label>
          <input type="text" id="veh-input-driver" className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium outline-none" placeholder="Leave blank if unassigned" />
        </div>

        <div className="modal-footer flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
          <button type="button" className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs cursor-pointer border-none shadow-sm" id="btn-save-vehicle">Save Vehicle</button>
        </div>
      </form>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: ADD / EDIT DELIVERY STOP                 */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-stop">
    <div className="modal-card">
      <div className="modal-header">
        <h3 id="modal-stop-title">Add New Delivery Stop</h3>
        <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>
      <form id="form-stop" onSubmit={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.handleSaveStop(event) }}>
        <input type="hidden" id="stop-edit-id" defaultValue="" />

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="stop-input-id">Stop ID</label>
            <input type="text" id="stop-input-id" className="form-input" placeholder="e.g. STP-109" required />
          </div>
          <div className="form-group">
            <label htmlFor="stop-input-customer">Customer / Consignee</label>
            <input type="text" id="stop-input-customer" className="form-input" placeholder="e.g. Nexus Mall Retail" required />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="stop-input-preset">Quick Preset Destination (All India Cities & Commercial Hubs)</label>
          <select id="stop-input-preset" className="form-select" onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onStopPresetSelectChange() }}>
            <option value="">-- Select Indian City / Hub or Enter Custom Below --</option>
            <optgroup label="🇮🇳 National Mega Metro Corridors">
              <option value="delhi_cp" data-name="Connaught Place, Central Delhi" data-lat="28.6315" data-lng="77.2167">Delhi — Connaught Place, Central Delhi</option>
              <option value="gurugram_cyber" data-name="DLF Cyber City, Gurugram, Haryana" data-lat="28.4950" data-lng="77.0895">Gurugram — DLF Cyber City Logistics</option>
              <option value="noida_62" data-name="Sector 62 Institutional Area, Noida, UP" data-lat="28.6280" data-lng="77.3649">Noida — Sector 62 Tech Hub</option>
              <option value="mumbai_bkc" data-name="Bandra-Kurla Complex (BKC), Mumbai" data-lat="19.0664" data-lng="72.8677">Mumbai — Bandra-Kurla Complex (BKC)</option>
              <option value="mumbai_jnpt" data-name="JNPT Nhava Sheva Freight Port, Navi Mumbai" data-lat="18.9483" data-lng="72.9467">Navi Mumbai — JNPT Port Freight Terminal</option>
              <option value="pune_hinj" data-name="Hinjewadi Infotech Park, Pune, Maharashtra" data-lat="18.5913" data-lng="73.7389">Pune — Hinjewadi Infotech Park</option>
              <option value="blr_whitefield" data-name="Whitefield Export Promotion Industrial Park, Bengaluru" data-lat="12.9698" data-lng="77.7499">Bengaluru — Whitefield EPIP Zone</option>
              <option value="blr_peenya" data-name="Peenya Industrial Area, Bengaluru" data-lat="13.0285" data-lng="77.5197">Bengaluru — Peenya Industrial Complex</option>
              <option value="hyd_hitec" data-name="HITEC City, Madhapur, Hyderabad, Telangana" data-lat="17.4435" data-lng="78.3772">Hyderabad — HITEC Cyber City</option>
              <option value="chennai_port" data-name="Chennai Harbour Logistics Terminal, Tamil Nadu" data-lat="13.0827" data-lng="80.2938">Chennai — Harbour Freight Terminal</option>
              <option value="kolkata_dankuni" data-name="Dankuni Freight & Cargo Hub, Kolkata, West Bengal" data-lat="22.6845" data-lng="88.2917">Kolkata — Dankuni Multimodal Hub</option>
              <option value="ahmedabad_sanand" data-name="Sanand GIDC Industrial Estate, Ahmedabad, Gujarat" data-lat="22.9868" data-lng="72.3813">Ahmedabad — Sanand GIDC Estate</option>
            </optgroup>
            <optgroup label="🏙️ North India Hubs">
              <option value="chd_17" data-name="Sector 17 Plaza, Chandigarh" data-lat="30.7415" data-lng="76.7684">Chandigarh — Sector 17 City Center</option>
              <option value="mohali_8" data-name="Phase 8 Industrial Area, Mohali, Punjab" data-lat="30.7046" data-lng="76.7179">Mohali — Phase 8 Industrial Area</option>
              <option value="panchkula_5" data-name="Sector 5, Panchkula, Haryana" data-lat="30.6942" data-lng="76.8606">Panchkula — Sector 5 Hub</option>
              <option value="zirakpur" data-name="VIP Road, Zirakpur, Punjab" data-lat="30.6425" data-lng="76.8173">Zirakpur — VIP Road Logistics</option>
              <option value="ludhiana" data-name="Industrial Area-A, Ludhiana, Punjab" data-lat="30.9010" data-lng="75.8573">Ludhiana — Industrial Area-A</option>
              <option value="amritsar" data-name="GT Road, Amritsar, Punjab" data-lat="31.6340" data-lng="74.8723">Amritsar — GT Road Cargo</option>
              <option value="jaipur" data-name="Sitapura Industrial Area, Jaipur, Rajasthan" data-lat="26.7824" data-lng="75.8284">Jaipur — Sitapura Industrial Area</option>
              <option value="lucknow" data-name="Transport Nagar, Lucknow, Uttar Pradesh" data-lat="26.7816" data-lng="80.8872">Lucknow — Transport Nagar Hub</option>
              <option value="kanpur" data-name="Fazalganj Industrial Area, Kanpur, UP" data-lat="26.4670" data-lng="80.3120">Kanpur — Fazalganj Industrial Zone</option>
              <option value="agra" data-name="Sikandra Industrial Area, Agra, UP" data-lat="27.2152" data-lng="77.9405">Agra — Sikandra Industrial Area</option>
              <option value="dehradun" data-name="Patel Nagar, Dehradun, Uttarakhand" data-lat="30.3060" data-lng="78.0210">Dehradun — Patel Nagar Depot</option>
              <option value="jammu" data-name="Bari Brahmana Industrial Complex, Jammu" data-lat="32.6394" data-lng="74.9284">Jammu — Bari Brahmana Industrial Hub</option>
            </optgroup>
            <optgroup label="🏙️ West & Central India Hubs">
              <option value="surat" data-name="Sachin GIDC Industrial Area, Surat, Gujarat" data-lat="21.0850" data-lng="72.8750">Surat — Sachin GIDC Industrial Area</option>
              <option value="vadodara" data-name="Makarpura GIDC, Vadodara, Gujarat" data-lat="22.2510" data-lng="73.1950">Vadodara — Makarpura GIDC</option>
              <option value="indore" data-name="Pithampur Industrial Area, Indore, MP" data-lat="22.6140" data-lng="75.6880">Indore — Pithampur Auto Cluster</option>
              <option value="bhopal" data-name="Govindpura Industrial Area, Bhopal, MP" data-lat="23.2599" data-lng="77.4470">Bhopal — Govindpura Industrial Hub</option>
              <option value="nagpur_mihan" data-name="MIHAN SEZ Multi-modal Logistics, Nagpur" data-lat="21.0560" data-lng="79.0558">Nagpur — MIHAN Multimodal Cargo Terminal</option>
              <option value="raipur" data-name="Urla Industrial Area, Raipur, Chhattisgarh" data-lat="21.2850" data-lng="81.6050">Raipur — Urla Industrial Area</option>
              <option value="goa" data-name="Verna Industrial Estate, Goa" data-lat="15.3580" data-lng="73.9310">Goa — Verna Industrial Estate</option>
            </optgroup>
            <optgroup label="🏙️ South India Hubs">
              <option value="kochi" data-name="Cochin Port Trust Logistics, Willingdon Island, Kochi" data-lat="9.9570" data-lng="76.2710">Kochi — Cochin Port Cargo Base</option>
              <option value="coimbatore" data-name="SIDCO Industrial Estate, Coimbatore, Tamil Nadu" data-lat="10.9650" data-lng="76.9720">Coimbatore — SIDCO Industrial Estate</option>
              <option value="mysuru" data-name="Hebbal Industrial Area, Mysuru, Karnataka" data-lat="12.3610" data-lng="76.6020">Mysuru — Hebbal Industrial Area</option>
              <option value="vizag" data-name="Visakhapatnam Port Cargo Hub, Andhra Pradesh" data-lat="17.6868" data-lng="83.2185">Visakhapatnam — Port Cargo Hub</option>
              <option value="vijayawada" data-name="Auto Nagar, Vijayawada, Andhra Pradesh" data-lat="16.5062" data-lng="80.6480">Vijayawada — Auto Nagar Depot</option>
            </optgroup>
            <optgroup label="🏙️ East & North-East India Hubs">
              <option value="patna" data-name="Patliputra Industrial Area, Patna, Bihar" data-lat="25.6320" data-lng="85.1140">Patna — Patliputra Industrial Area</option>
              <option value="bhubaneswar" data-name="Mancheswar Industrial Estate, Bhubaneswar, Odisha" data-lat="20.3170" data-lng="85.8620">Bhubaneswar — Mancheswar Industrial Estate</option>
              <option value="ranchi" data-name="Tupudana Industrial Area, Ranchi, Jharkhand" data-lat="23.2980" data-lng="85.3120">Ranchi — Tupudana Industrial Zone</option>
              <option value="guwahati" data-name="Amingaon Inland Container Depot, Guwahati, Assam" data-lat="26.1750" data-lng="91.6820">Guwahati — Amingaon Container Depot</option>
            </optgroup>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="stop-input-address">Address / Destination Description</label>
          <input type="text" id="stop-input-address" className="form-input" placeholder="e.g. SCO 45, Sector 17, Chandigarh" required />
        </div>

        <div className="form-row-2">
          <div className="form-group">
            <label htmlFor="stop-input-lat">Latitude</label>
            <input type="number" id="stop-input-lat" className="form-input" step="0.0001" placeholder="e.g. 30.7415" required />
          </div>
          <div className="form-group">
            <label htmlFor="stop-input-lng">Longitude</label>
            <input type="number" id="stop-input-lng" className="form-input" step="0.0001" placeholder="e.g. 76.7684" required />
          </div>
        </div>

        <div className="form-row-3">
          <div className="form-group">
            <label htmlFor="stop-input-priority">Priority</label>
            <select id="stop-input-priority" className="form-select" defaultValue="High">
              <option value="Urgent">🔴 Urgent</option>
              <option value="High">🟠 High</option>
              <option value="Medium">🔵 Medium</option>
              <option value="Low">⚪ Low</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="stop-input-weight">Package Weight (kg)</label>
            <input type="number" id="stop-input-weight" className="form-input" defaultValue="120" min="1" required />
          </div>
          <div className="form-group">
            <label htmlFor="stop-input-status">Status</label>
            <select id="stop-input-status" className="form-select">
              <option value="Pending">Pending</option>
              <option value="In Transit">In Transit</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Cancel</button>
          <button type="submit" className="btn btn-primary" id="btn-save-stop">Save Delivery Stop</button>
        </div>
      </form>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: AUTONOMOUS AI OPTIMIZATION PIPELINE      */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-ai-pipeline">
    <div className="modal-card ai-pipeline-modal">
      <div className="pipeline-header">
        <div className="pipeline-title-group">
          <div className="ai-orb"></div>
          <div>
            <h3>Autonomous Co-Optimization Engine</h3>
            <p>2-Opt Topological Heuristic & Vehicle Feasibility Solver</p>
          </div>
        </div>
      </div>

      {/*  Pipeline Diagnostic Steps  */}
      <div className="pipeline-steps-list" id="pipeline-steps-list">
        <div className="pipe-step" id="p-step-1">
          <div className="step-indicator"><div className="spinner-small"></div></div>
          <div className="step-content">
            <strong>1. Ingesting Delivery Nodes & Spatial Matrix</strong>
            <span>Fetching GPS coordinates and constructing Haversine distance matrix...</span>
          </div>
        </div>

        <div className="pipe-step" id="p-step-2">
          <div className="step-indicator"><span>2</span></div>
          <div className="step-content">
            <strong>2. Evaluating Fleet Vehicle Feasibility</strong>
            <span>Checking payload limits, powertrain mileage, and battery/fuel sufficiency...</span>
          </div>
        </div>

        <div className="pipe-step" id="p-step-3">
          <div className="step-indicator"><span>3</span></div>
          <div className="step-content">
            <strong>3. Executing 2-Opt Iterative Edge-Swap Solver</strong>
            <span>Uncrossing spatial intersections & optimizing stop sequence...</span>
          </div>
        </div>

        <div className="pipe-step" id="p-step-4">
          <div className="step-indicator"><span>4</span></div>
          <div className="step-content">
            <strong>4. Calculating Thermodynamic Fuel & Operating Cost</strong>
            <span>Modeling fuel burn rate, dispatch fees, and CO2 emission differentials...</span>
          </div>
        </div>

        <div className="pipe-step" id="p-step-5">
          <div className="step-indicator"><span>5</span></div>
          <div className="step-content">
            <strong>5. Co-Optimization Finalized</strong>
            <span>Generated optimal vehicle + route pairing with maximum efficiency.</span>
          </div>
        </div>
      </div>

      {/*  Live Terminal Output Bar  */}
      <div className="pipeline-terminal" id="pipeline-terminal">
        <div className="terminal-line">[AI_CORE] Initializing Haversine pairwise distance calculator...</div>
      </div>

      <div className="pipeline-progress-bar">
        <div className="pipeline-progress-fill" id="pipeline-bar-fill"></div>
      </div>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: EMERGENCY BREAKDOWN & AUTO-REASSIGNMENT   */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-breakdown">
    <div className="modal-card breakdown-modal">
      <div className="modal-header border-danger">
        <div className="danger-title-group">
          <span className="danger-icon">🚨</span>
          <div>
            <h3 className="text-danger">Live Vehicle Breakdown Alert & AI Rescue Protocol</h3>
            <p>Simulating emergency mid-route breakdown and automated dispatch recovery</p>
          </div>
        </div>
        <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="breakdown-body" id="breakdown-modal-content">
        {/*  Injected via JS  */}
      </div>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: STARTUP COMMAND PALETTE (Ctrl+K / ⌘K)    */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-command-palette" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card cmd-palette-modal">
      <div className="cmd-palette-input-wrap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input type="text" id="cmd-palette-input" className="cmd-palette-input" placeholder="Type a city (e.g. Ludhiana, Rajpura), vehicle, stop, or action..." autoComplete="off" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.filterCommandPalette(event.currentTarget.value) }} />
        <kbd className="cmd-esc" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>ESC</kbd>
      </div>

      <div className="cmd-palette-results" id="cmd-palette-results">
        {/*  Populated dynamically via JS  */}
      </div>

      <div className="cmd-palette-footer">
        <div className="cmd-hints">
          <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
          <span><kbd>↵</kbd> to select</span>
          <span><kbd>ESC</kbd> to dismiss</span>
        </div>
        <span className="cmd-brand-tag">RIDO Suite</span>
      </div>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: DIGITAL WAYBILL & DRIVER DISPATCH SLIP   */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-whatsapp-dispatch" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card whatsapp-dispatch-modal">
      <div className="modal-header">
        <div className="modal-title-group">
          <div className="whatsapp-icon-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width: '20px', height: '20px', color: '#2563eb'}}>
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
          </div>
          <div>
            <h3>Driver Dispatch Manifest & Digital Waybill</h3>
            <p>Official Turn-by-Turn Routing, FASTag Toll Pass & Telemetry Dispatch Record</p>
          </div>
        </div>
        <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="whatsapp-manifest-body" id="whatsapp-manifest-content">
        {/*  Injected via JS  */}
      </div>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: OPERATIONAL NOTIFICATIONS & TELEMETRY    */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-notifications" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card notif-drawer-modal">
      
      {/*  Panel Header: Crisp White Title, Muted Counter, Top-Left Bell & Top-Right Close  */}
      <div className="notif-panel-header">
        <div className="notif-header-left">
          <div className="notif-bell-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-orange-400">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </div>
          <div>
            <h3 className="notif-heading">Notifications</h3>
            <p className="notif-subheading">4 maintenance alerts</p>
          </div>
        </div>
        <button className="notif-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }} title="Close Notifications" aria-label="Close">✕</button>
      </div>

      {/*  Notification Stream Cards  */}
      <div className="notif-cards-list" id="notif-stream-list">
        
        {/*  Notification 1: Critical Maintenance Alert  */}
        <div className="notif-card-item unread">
          <div className="notif-dot-wrap">
            <span className="notif-status-dot dot-orange"></span>
          </div>
          <div className="notif-card-body">
            <div className="notif-card-top">
              <h4 className="notif-card-title">🔧 Maintenance due: Truck RJ 14 GA 1234</h4>
              <span className="notif-card-time">10 min ago</span>
            </div>
            <p className="notif-card-desc">Scheduled service due in 2 days. The vehicle has completed 12,450 km since its last comprehensive maintenance check. Engine oil, brake pads, and air filter replacement recommended. Please schedule a service appointment at the nearest authorized workshop.</p>
          </div>
        </div>

        {/*  Notification 2: Oil Service Due  */}
        <div className="notif-card-item unread">
          <div className="notif-dot-wrap">
            <span className="notif-status-dot dot-amber"></span>
          </div>
          <div className="notif-card-body">
            <div className="notif-card-top">
              <h4 className="notif-card-title">⚠️ Oil service due: Truck HR 55 AB 1234</h4>
              <span className="notif-card-time">25 min ago</span>
            </div>
            <p className="notif-card-desc">Service recommended after 500 km. Oil viscosity degradation detected based on mileage tracking. Continuing to operate beyond the recommended interval may cause increased engine wear and reduced fuel efficiency.</p>
          </div>
        </div>

        {/*  Notification 3: Insurance Reminder  */}
        <div className="notif-card-item unread">
          <div className="notif-dot-wrap">
            <span className="notif-status-dot dot-blue"></span>
          </div>
          <div className="notif-card-body">
            <div className="notif-card-top">
              <h4 className="notif-card-title">📋 Insurance expiring: Truck MH 12 AB 5678</h4>
              <span className="notif-card-time">1 hour ago</span>
            </div>
            <p className="notif-card-desc">Insurance expires in 15 days. The comprehensive vehicle insurance policy (Policy #INS-2025-MH12AB5678) is nearing renewal. Ensure timely renewal to avoid operating without valid coverage and potential regulatory penalties.</p>
          </div>
        </div>

        {/*  Notification 4: Preventive Maintenance  */}
        <div className="notif-card-item">
          <div className="notif-dot-wrap">
            <span className="notif-status-dot dot-orange"></span>
          </div>
          <div className="notif-card-body">
            <div className="notif-card-top">
              <h4 className="notif-card-title">🔩 Preventive maintenance: Truck PB 10 CQ 4821</h4>
              <span className="notif-card-time">2 hours ago</span>
            </div>
            <p className="notif-card-desc">Service scheduled for tomorrow. Preventive maintenance includes tire rotation, coolant level check, brake inspection, and transmission fluid top-up. The vehicle will be unavailable for dispatch during the service window (9:00 AM – 1:00 PM).</p>
          </div>
        </div>

      </div>

      {/*  Bottom Action with Subtle Divider  */}
      <div className="notif-panel-footer">
        <button className="notif-mark-read-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.clearAllNotifications() }}>
          Mark all as read
        </button>
      </div>

    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL: FLEET ROI & CARBON SAVINGS CALCULATOR    */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-roi-calculator" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card roi-calculator-modal">
      <div className="modal-header">
        <div className="modal-title-group">
          <span className="roi-icon-lead">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width: '18px', height: '18px', color: '#10b981'}}>
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </span>
          <div>
            <h3>Enterprise Fleet ROI & Transition Modeler</h3>
            <p>Analyze projected operational cost reduction and ESG emissions compliance</p>
          </div>
        </div>
        <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="roi-calc-grid">
        <div className="roi-input-pane">
          <div className="form-group">
            <label>Total Fleet Size (Units)</label>
            <input type="number" id="roi-fleet-size" className="form-input" defaultValue="25" min="1" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.calculateRoiSavings() }} />
          </div>
          <div className="form-group">
            <label>Average Daily Distance per Vehicle (km)</label>
            <input type="number" id="roi-daily-km" className="form-input" defaultValue="180" min="10" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.calculateRoiSavings() }} />
          </div>
          <div className="form-group">
            <label>Target Fleet Electrification Ratio (%)</label>
            <input type="range" id="roi-ev-ratio" className="form-range" defaultValue="40" min="0" max="100" onInput={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.calculateRoiSavings() }} />
            <div className="range-val-label"><span id="roi-ev-ratio-val">40%</span> EV Fleet Allocation</div>
          </div>
        </div>

        <div className="roi-result-pane">
          <div className="roi-stat-box primary">
            <span className="roi-stat-title">PROJECTED ANNUAL OPEX REDUCTION</span>
            <span className="roi-stat-val" id="roi-annual-savings">₹14,28,400</span>
            <span className="roi-stat-sub">via 2-Opt algorithmic routing and EV energy parity</span>
          </div>

          <div className="roi-stat-box green mt-2">
            <span className="roi-stat-title">ANNUAL CO2 EMISSIONS MITIGATION</span>
            <span className="roi-stat-val" id="roi-annual-co2">38.4 Metric Tons</span>
            <span className="roi-stat-sub">Compliant with Corporate Sustainability Reporting Directive (CSRD)</span>
          </div>
        </div>
      </div>

      <div className="modal-footer">
        <button className="btn btn-outline" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Close</button>
        <button className="btn btn-primary" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.showToast('Executive ROI Report generated successfully.', 'success'); App.closeModals(); }}>Export Executive Report</button>
      </div>
    </div>
  </div>

  {/*  ==============================================  */}
  {/*  MODAL 5: DRIVER FLEET SUPPORT REQUEST           */}
  {/*  ==============================================  */}
  <div className="modal-overlay hidden" id="modal-fleet-request" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card auth-modal-card max-w-[560px] w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden text-left">
      
      {/*  Top Modal Header  */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl shrink-0 font-bold">
            🛠️
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">Request Fleet Support</h3>
            <p className="text-xs text-slate-500 mt-0.5">Send direct operational dispatch alert to TransIndia Fleet HQ</p>
          </div>
        </div>
        <button className="modal-close-btn w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      {/*  Active Context Banner  */}
      <div className="mb-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3 text-xs">
        <div>
          <div className="font-bold text-slate-900" id="freq-modal-veh">Vehicle: Tata Prima 5530.S (TRK-NATIONAL-01)</div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5" id="freq-modal-trip">Active Trip: TRIP-DEL-MUM-402 • Pilot: Rajinder Singh</div>
        </div>
        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-orange-100 text-orange-800 border border-orange-200 shrink-0">ACTIVE DUTY</span>
      </div>

      <form id="form-fleet-request" onSubmit={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.submitFleetRequest(event) }} className="flex flex-col gap-3.5">
        {/*  Request Category  */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">Assistance Category <span className="text-rose-500">*</span></label>
          <select id="freq-category" className="form-input w-full text-xs font-semibold" required>
            <option value="VEHICLE_ISSUE">🔧 Vehicle Issue (Mechanical fault, low tire pressure, battery/engine warning)</option>
            <option value="ROUTE_DELAY">🚦 Route / Delay Alert (Severe traffic jam, highway obstruction, customer unreachable)</option>
            <option value="REASSIGNMENT">🔄 Re-Assignment Request (Request relief driver, vehicle swap, or dropoff handoff)</option>
            <option value="EXPENSE_ADVANCE">🎫 Expense / Toll Advance (FASTag wallet reload, emergency diesel/repair allowance)</option>
            <option value="GENERAL_DISPATCH">📞 General Dispatch Communication</option>
          </select>
        </div>

        {/*  Priority / Urgency  */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">Urgency Level</label>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-white cursor-pointer hover:border-slate-300 transition-all">
              <input type="radio" name="freq-priority" defaultValue="NORMAL" defaultChecked className="text-orange-600" />
              <span className="text-xs font-semibold text-slate-700">● Normal Operational</span>
            </label>
            <label className="flex items-center gap-2 p-2.5 rounded-xl border border-rose-200 bg-rose-50/50 cursor-pointer hover:border-rose-300 transition-all">
              <input type="radio" name="freq-priority" defaultValue="URGENT" className="text-rose-600" />
              <span className="text-xs font-bold text-rose-700">⚡ Urgent (Highway Blocker)</span>
            </label>
          </div>
        </div>

        {/*  Message Details  */}
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">Operational Notes / Live Location Context <span className="text-rose-500">*</span></label>
          <textarea id="freq-details" rows="3" className="form-input w-full text-xs" placeholder="Describe the situation (e.g., Near Kishangarh Bypass NH-48: Coolant alert displayed on CAN bus. Requesting mobile technician authorization)..." required></textarea>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
          <button type="button" className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center gap-1.5">
            <span>📡 Submit to Dispatch HQ</span>
          </button>
        </div>
      </form>

    </div>
  </div>



  {/*  Modal 8: Fleet Side-by-Side Comparison Modal  */}
  <div className="modal-overlay hidden" id="modal-fleet-compare">
    <div className="modal-card max-w-4xl w-full p-6 text-left relative max-h-[90vh] overflow-y-auto">
      <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>

      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
        <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl shrink-0">
          ⇄
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-900">Side-by-Side Fleet Comparison</h3>
          <p className="text-xs text-slate-500 mt-0.5">Evaluate payload capacity, transit time, fuel/energy efficiency, and operating costs across selected vehicles.</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200" id="fleet-compare-table-wrap">
        {/*  Injected dynamically via App.renderFleetComparisonModal()  */}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
        <span className="text-[11px] text-slate-400 font-mono">Comparing selected fleet units for active corridor</span>
        <button className="btn btn-sm btn-outline font-bold px-4 py-2 rounded-xl border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Close Comparison</button>
      </div>
    </div>
  </div>

  {/*  Modal 9: Driver Truck Registration Modal (Uber/Ola Style)  */}
  <div className="modal-overlay hidden" id="modal-driver-truck">
    <div className="modal-card max-w-lg w-full p-6 text-left relative">
      <button className="modal-close-btn" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>

      <div className="flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
        <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-xl shrink-0">
          🚛
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-900">My Registered Commercial Truck</h3>
          <p className="text-xs text-slate-500 mt-0.5">Register or update your commercial freight vehicle on the RouteSaathi network.</p>
        </div>
      </div>

      <form id="form-driver-truck" onSubmit={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.saveDriverTruckForm(event) }} className="space-y-3.5">
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">Vehicle License Plate / Reg No. <span className="text-rose-500">*</span></label>
          <input type="text" id="dtruck-plate" className="form-input w-full text-xs font-mono font-bold uppercase" placeholder="e.g. PB 10 CQ 4821 or MH 12 QX 4521" required />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Make / Model <span className="text-rose-500">*</span></label>
            <select id="dtruck-model" className="form-input w-full text-xs font-semibold" required onChange={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.onDriverTruckModelChange() }}>
              <option value="Tata Prima 5530.S">Tata Prima 5530.S (Heavy Trailer • 28T)</option>
              <option value="BharatBenz 2823R">BharatBenz 2823R (Multi-Axle • 18.5T)</option>
              <option value="Eicher Pro 3019">Eicher Pro 3019 (Heavy Carrier • 11T)</option>
              <option value="Ashok Leyland 4220">Ashok Leyland 4220 (29T Multi-Axle)</option>
              <option value="Tata 407 LPT">Tata 407 LPT (Medium Truck • 3.8T)</option>
              <option value="Mahindra Bolero Maxi Truck">Mahindra Bolero Pickup (1.7T)</option>
              <option value="Tata Ace EV Ultra">Tata Ace EV Ultra (Electric • 1.2T)</option>
              <option value="Mahindra Zor Grand EV">Mahindra Zor Grand EV (450 kg)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Powertrain</label>
            <input type="text" id="dtruck-powertrain" className="form-input w-full text-xs font-semibold bg-slate-50" readOnly defaultValue="Diesel BS-VI" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Max Payload Capacity (kg)</label>
            <input type="number" id="dtruck-capacity" className="form-input w-full text-xs font-mono font-bold" defaultValue="28000" min="400" max="45000" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Current Fuel / Battery %</label>
            <input type="number" id="dtruck-fuel" className="form-input w-full text-xs font-mono font-bold" defaultValue="85" min="5" max="100" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">FASTag Tag ID</label>
            <input type="text" id="dtruck-fastag" className="form-input w-full text-xs font-mono" placeholder="NETC-TAG-XXXX" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Network Availability</label>
            <select id="dtruck-status" className="form-input w-full text-xs font-bold text-emerald-700 bg-emerald-50/50">
              <option value="Available">🟢 Available for Trips</option>
              <option value="Off Duty">⚪ Off Duty / Resting</option>
              <option value="Maintenance">🟡 In Service / Workshop</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <button type="button" className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer flex items-center gap-1.5">
            <span>💾 Save Truck Information</span>
          </button>
        </div>
      </form>
    </div>
  </div>

  {/*  Modal: Add Custom Vehicle  */}
  <div className="modal-overlay hidden" id="modal-add-custom-vehicle">
    <div className="modal-card max-w-lg p-6 bg-white rounded-3xl shadow-2xl border border-slate-100 text-left">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
        <div>
          <h3 className="text-base font-black text-slate-900">Add Custom Vehicle</h3>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Define your custom vehicle specs to add to the local catalog</p>
        </div>
        <button type="button" className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs cursor-pointer border-none" onClick={(event) => { window.closeAddCustomVehicleModal?.() }}>✕</button>
      </div>

      <form onSubmit={(event) => { window.handleSaveCustomVehicleForm?.(event) }} className="space-y-3.5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Manufacturer *</label>
            <input type="text" id="cust-veh-make" className="form-input w-full text-xs" placeholder="e.g. Tata Motors" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Model *</label>
            <input type="text" id="cust-veh-model" className="form-input w-full text-xs" placeholder="e.g. Prima 5530.S" required />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Variant Name *</label>
            <input type="text" id="cust-veh-variant" className="form-input w-full text-xs" placeholder="e.g. Heavy Trailer • 28T" required />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Category *</label>
            <select id="cust-veh-category" className="form-input w-full text-xs">
              <option value="Heavy Truck">Heavy Truck</option>
              <option value="Medium Truck">Medium Truck</option>
              <option value="Light Truck">Light Truck</option>
              <option value="Mini Truck">Mini Truck</option>
              <option value="Pickup">Pickup</option>
              <option value="Tractor Head / Prime Mover">Tractor Head / Prime Mover</option>
              <option value="Tipper">Tipper</option>
              <option value="Cargo Truck">Cargo Truck</option>
              <option value="Multi-Axle Truck">Multi-Axle Truck</option>
              <option value="Trailer">Trailer</option>
              <option value="Electric Truck">Electric Truck</option>
              <option value="CNG Truck">CNG Truck</option>
              <option value="LNG Truck">LNG Truck</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Max Payload Capacity</label>
            <input type="text" id="cust-veh-payload" className="form-input w-full text-xs" placeholder="e.g. 28T" defaultValue="28T" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Powertrain</label>
            <select id="cust-veh-powertrain" className="form-input w-full text-xs">
              <option value="Diesel BS-VI">Diesel BS-VI</option>
              <option value="Electric (EV)">Electric (EV)</option>
              <option value="CNG BS-VI">CNG BS-VI</option>
              <option value="LNG">LNG</option>
              <option value="Diesel Euro VI">Diesel Euro VI</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Engine</label>
            <input type="text" id="cust-veh-engine" className="form-input w-full text-xs" placeholder="Cummins 6.7L" defaultValue="Cummins ISBe 6.7L" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Horsepower</label>
            <input type="text" id="cust-veh-hp" className="form-input w-full text-xs" placeholder="280 HP" defaultValue="280 HP" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">Axles</label>
            <input type="number" id="cust-veh-axles" className="form-input w-full text-xs" min="2" max="10" defaultValue="4" />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <button type="button" className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer" onClick={(event) => { window.closeAddCustomVehicleModal?.() }}>Cancel</button>
          <button type="submit" className="px-5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer">
            <span>Add to Catalog</span>
          </button>
        </div>
      </form>
    </div>
  </div>
  {/*  ==============================================================  */}
  {/*  MODAL: DRIVER ASSIGNMENT WORKFLOW (STEP 3)                        */}
  {/*  ==============================================================  */}
  <div className="modal-overlay hidden" id="modal-driver-assignment" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card auth-modal-card max-w-[620px] w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden text-left">
      
      {/*  Stepper Header  */}
      <div className="mb-5 pb-3 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">1 Route</span>
          <span className="text-slate-300">→</span>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">2 Vehicle</span>
          <span className="text-slate-300">→</span>
          <span className="px-2.5 py-0.5 rounded-full bg-orange-600 text-white font-black">3 Driver</span>
          <span className="text-slate-300">→</span>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-400">4 Confirm</span>
        </div>
        <button className="modal-close-btn w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-black text-slate-900 tracking-tight">Assign Fleet Driver</h3>
        <p className="text-xs text-slate-500">Select an available certified pilot for <strong className="text-slate-800 font-bold" id="assign-modal-veh-name">Eicher Pro 3019 (HR 55 AB 1234)</strong></p>
      </div>

      {/*  Drivers List  */}
      <div className="space-y-3 mb-5" id="assign-drivers-list">
        
        {/*  Driver 1 (Recommended)  */}
        <div className="p-3.5 rounded-2xl border-2 border-orange-500 bg-orange-50/40 flex items-center justify-between flex-wrap gap-3 cursor-pointer hover:shadow-xs transition-all" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectDriverForTrip('Rajinder Singh', '4.8', 'HR 55 AB 1234') }}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-orange-100 text-orange-700 font-black text-lg flex items-center justify-center shrink-0">
              👨‍✈️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-sm font-black text-slate-900">Rajinder Singh</strong>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">🟢 Available</span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">⭐ 4.8 Rating • 248 Trips • 98% On-time • 12 km away</p>
            </div>
          </div>
          <button type="button" className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs shadow-xs cursor-pointer border-none transition-all">
            ASSIGN
          </button>
        </div>

        {/*  Driver 2  */}
        <div className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-between flex-wrap gap-3 cursor-pointer transition-all" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectDriverForTrip('Manoj Yadav', '4.7', 'HR 55 AB 1234') }}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 font-black text-lg flex items-center justify-center shrink-0">
              👨‍✈️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-sm font-black text-slate-900">Manoj Yadav</strong>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">🟢 Available</span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">⭐ 4.7 Rating • 182 Trips • 96% On-time • 18 km away</p>
            </div>
          </div>
          <button type="button" className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-extrabold text-xs cursor-pointer transition-all">
            ASSIGN
          </button>
        </div>

        {/*  Driver 3  */}
        <div className="p-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-between flex-wrap gap-3 cursor-pointer transition-all" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectDriverForTrip('Venkatesh Rao', '4.9', 'HR 55 AB 1234') }}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-700 font-black text-lg flex items-center justify-center shrink-0">
              👨‍✈️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <strong className="text-sm font-black text-slate-900">Venkatesh Rao</strong>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">🟢 Available</span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">⭐ 4.9 Rating • 310 Trips • 99% On-time • 8 km away</p>
            </div>
          </div>
          <button type="button" className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-extrabold text-xs cursor-pointer transition-all">
            ASSIGN
          </button>
        </div>

      </div>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <button type="button" className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>Cancel</button>
        <span className="text-[11px] text-slate-400 font-medium">Click any driver to proceed to confirmation</span>
      </div>

    </div>
  </div>

  {/*  ==============================================================  */}
  {/*  MODAL: CONFIRM TRIP DISPATCH (STEP 4)                             */}
  {/*  ==============================================================  */}
  <div className="modal-overlay hidden" id="modal-confirm-trip" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card auth-modal-card max-w-[580px] w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden text-left">
      
      {/*  Stepper Header  */}
      <div className="mb-4 pb-3 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">1 Route</span>
          <span className="text-slate-300">→</span>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">2 Vehicle</span>
          <span className="text-slate-300">→</span>
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500">3 Driver</span>
          <span className="text-slate-300">→</span>
          <span className="px-2.5 py-0.5 rounded-full bg-orange-600 text-white font-black">4 Confirm</span>
        </div>
        <button className="modal-close-btn w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="mb-4">
        <h3 className="text-xl font-black text-slate-900 tracking-tight">Confirm Trip Dispatch</h3>
        <p className="text-xs text-slate-500">Review final route parameters, assigned driver, and trip economics.</p>
      </div>

      {/*  Details Summary Grid  */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5 text-xs mb-5">
        <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Pickup</span>
            <strong className="text-slate-900 font-black" id="confirm-pickup">Kurukshetra, Haryana</strong>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Drop</span>
            <strong className="text-slate-900 font-black" id="confirm-drop">Madurai, Tamil Nadu</strong>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pb-2 border-b border-slate-200">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Payload</span>
            <strong className="text-slate-900 font-bold" id="confirm-payload">5,000 kg</strong>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Truck</span>
            <strong className="text-slate-900 font-bold" id="confirm-truck">Eicher Pro 3019</strong>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Driver</span>
            <strong className="text-slate-900 font-bold" id="confirm-driver">Rajinder Singh</strong>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Distance</span>
            <strong className="text-slate-900 font-mono font-bold" id="confirm-distance">1,689 km</strong>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">ETA</span>
            <strong className="text-slate-900 font-mono font-bold" id="confirm-eta">27h 35m</strong>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Est. Cost</span>
            <strong className="text-orange-600 font-mono font-black" id="confirm-cost">₹ 21,050</strong>
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Exp. Margin</span>
            <strong className="text-emerald-700 font-mono font-black" id="confirm-margin">₹ 6,150</strong>
          </div>
        </div>
      </div>

      {/*  Actions  */}
      <div className="flex items-center justify-between gap-3">
        <button type="button" className="px-5 py-3 rounded-2xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-extrabold transition-all cursor-pointer" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.openDriverAssignmentModal() }}>
          ← Back
        </button>
        <button type="button" className="flex-1 py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white font-black text-xs rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 border-none active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.executeTripDispatch() }}>
          <span>✓ CREATE & ASSIGN TRIP</span>
        </button>
      </div>

    </div>
  </div>

  {/*  ==============================================================  */}
  {/*  MODAL: TRIP ASSIGNED SUCCESS STATE                              */}
  {/*  ==============================================================  */}
  <div className="modal-overlay hidden" id="modal-trip-success" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card auth-modal-card max-w-[500px] w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden text-center">
      
      <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-4 font-bold shadow-xs">
        ✓
      </div>

      <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-black uppercase tracking-wider mb-2">
        🟢 Driver Assigned & Notified
      </span>

      <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-1">Trip Assigned Successfully</h3>
      <p className="text-xs font-mono font-bold text-slate-400 mb-4" id="success-trip-id">RID-TRIP-00124</p>

      <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 mb-6 space-y-1">
        <div className="font-black text-slate-900" id="success-trip-summary">Eicher Pro 3019 • Rajinder Singh</div>
        <div className="text-slate-500 font-medium" id="success-trip-route">Kurukshetra, Haryana ➔ Madurai, Tamil Nadu</div>
      </div>

      <div className="flex flex-col gap-2.5">
        <button type="button" className="w-full py-3.5 px-4 bg-orange-600 hover:bg-orange-700 text-white font-black text-xs rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 border-none active:scale-98" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('live-tracking'); App.closeModals(); }}>
          <span>VIEW ACTIVE TRIP ROUTE</span>
        </button>
        <button type="button" className="w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl transition-all cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.navigateTo('fleet'); App.closeModals(); }}>
          <span>TRACK FLEET VEHICLES</span>
        </button>
      </div>

    </div>
  </div>

  {/*  ==============================================================  */}
  {/*  MODAL: DETAILED FARE & COST BREAKDOWN                           */}
  {/*  ==============================================================  */}
  <div className="modal-overlay hidden" id="modal-fare-breakdown" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card auth-modal-card max-w-[540px] w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden text-left">
      
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">Trip Cost Breakdown</h3>
          <p className="text-xs text-slate-500">Transparent logistics economics and company margins</p>
        </div>
        <button className="modal-close-btn w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="space-y-2.5 text-xs">
        <div className="flex items-center justify-between text-slate-600 pb-2 border-b border-slate-100">
          <span className="font-medium">Total Highway Distance</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-dist">-- km</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span id="fare-modal-fuel-label">Fuel / Energy Cost</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-fuel">₹ --</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span>FASTag / NHAI Highway Tolls</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-toll">₹ --</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span id="fare-modal-allowance-label">Driver Allowance</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-allowance">₹ --</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span id="fare-modal-maint-label">Vehicle Maintenance</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-maint">₹ --</span>
        </div>
        <div className="flex items-center justify-between text-slate-600">
          <span id="fare-modal-earn-label">Driver Earnings</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-driver-earn">₹ --</span>
        </div>
        <div className="flex items-center justify-between text-slate-600 pb-2 border-b border-slate-100 hidden" id="fare-modal-overhead-row">
          <span id="fare-modal-overhead-label">Operational Overhead</span>
          <span className="font-mono font-bold text-slate-900" id="fare-modal-overhead">₹ 0</span>
        </div>

        <div className="flex items-center justify-between pt-1">
          <strong className="text-slate-900 text-sm font-black">Estimated Total Trip Cost</strong>
          <strong className="font-mono font-black text-base text-orange-600" id="fare-modal-total-cost">₹ --</strong>
        </div>
        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-2xl border border-emerald-200 mt-3">
          <span className="text-emerald-900 font-bold" id="fare-modal-margin-label">Savings vs Comparison Baseline</span>
          <strong className="font-mono font-black text-base text-emerald-700" id="fare-modal-margin">₹ --</strong>
        </div>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
        <button type="button" className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>
          Close Breakdown
        </button>
      </div>

    </div>
  </div>

  {/*  ==============================================================  */}
  {/*  MODAL: FULL FLEET COMPARISON MATRIX TABLE                       */}
  {/*  ==============================================================  */}
  <div className="modal-overlay hidden" id="modal-fleet-comparison-table" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; if(event.target===event.currentTarget)App.closeModals() }}>
    <div className="modal-card auth-modal-card max-w-[840px] w-full bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 relative overflow-hidden text-left">
      
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 flex-wrap gap-2">
        <div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">Fleet Comparison Matrix</h3>
          <p className="text-xs text-slate-500">Compare payload capacity, fuel cost, tolls, and total OpEx across available trucks</p>
        </div>
        <button className="modal-close-btn w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer text-sm font-bold border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>✕</button>
      </div>

      <div className="overflow-x-auto mb-4">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
              <th className="p-3">Truck Model</th>
              <th className="p-3">Capacity</th>
              <th className="p-3">Utilization</th>
              <th className="p-3">Fuel</th>
              <th className="p-3">Toll</th>
              <th className="p-3">Driver</th>
              <th className="p-3">Total Cost</th>
              <th className="p-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100" id="fleet-matrix-tbody">
            <tr className="bg-emerald-50/50 font-semibold">
              <td className="p-3">
                <div className="font-black text-slate-900 flex items-center gap-1.5">
                  <span>🏆</span> <span>Eicher Pro 3019</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-700 font-bold">HR 55 AB 1234</span>
              </td>
              <td className="p-3 font-mono">11,000 kg</td>
              <td className="p-3 font-black text-emerald-700">45%</td>
              <td className="p-3 font-mono">₹ 8,900</td>
              <td className="p-3 font-mono">₹ 4,650</td>
              <td className="p-3 font-mono">₹ 3,500</td>
              <td className="p-3 font-mono font-black text-slate-900">₹ 21,050</td>
              <td className="p-3 text-right">
                <button className="px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-bold text-[11px] cursor-pointer border-none shadow-2xs" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectAndAssignVehicle('eicher-pro-3019'); App.closeModals(); }}>Select</button>
              </td>
            </tr>
            <tr className="hover:bg-slate-50">
              <td className="p-3">
                <div className="font-bold text-slate-900">BharatBenz 2823R</div>
                <span className="text-[10px] font-mono text-slate-400">PB 10 CQ 4821</span>
              </td>
              <td className="p-3 font-mono">18,500 kg</td>
              <td className="p-3 text-slate-700">27%</td>
              <td className="p-3 font-mono">₹ 11,600</td>
              <td className="p-3 font-mono">₹ 4,650</td>
              <td className="p-3 font-mono">₹ 3,500</td>
              <td className="p-3 font-mono font-bold text-slate-900">₹ 24,550</td>
              <td className="p-3 text-right">
                <button className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectAndAssignVehicle('bharatbenz-2823r'); App.closeModals(); }}>Select</button>
              </td>
            </tr>
            <tr className="hover:bg-slate-50">
              <td className="p-3">
                <div className="font-bold text-slate-900">Tata Prima 5530.S</div>
                <span className="text-[10px] font-mono text-slate-400">PB 11 CD 5678</span>
              </td>
              <td className="p-3 font-mono">28,000 kg</td>
              <td className="p-3 text-slate-700">18%</td>
              <td className="p-3 font-mono">₹ 14,850</td>
              <td className="p-3 font-mono">₹ 4,650</td>
              <td className="p-3 font-mono">₹ 3,500</td>
              <td className="p-3 font-mono font-bold text-slate-900">₹ 28,400</td>
              <td className="p-3 text-right">
                <button className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectAndAssignVehicle('tata-prima-5530s'); App.closeModals(); }}>Select</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <button type="button" className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeModals() }}>
          Close
        </button>
      </div>

    </div>
  </div>

  {/*  Modal: Authentic Google Account Chooser (Google OAuth 2.0 GIS Flow)  */}
  <div className="modal fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs hidden items-center justify-center p-4 transition-all" id="modal-google-auth">
    <div className="modal-content bg-white w-full max-w-[440px] rounded-3xl p-6 sm:p-7 shadow-2xl border border-slate-100 relative text-left animate-in fade-in zoom-in-95 duration-200">
      
      {/*  Close Button  */}
      <button type="button" className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition border-none" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.closeGoogleModal() }}>
        ✕
      </button>

      {/*  Google Brand Header  */}
      <div className="flex items-center gap-3 mb-5">
        <svg className="w-7 h-7 shrink-0" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3.05h3.9c2.27-2.09 3.645-5.17 3.645-9.14z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.9-3.05c-1.08.72-2.45 1.16-4.03 1.16-3.1 0-5.73-2.1-6.66-4.92H1.28v3.13C3.3 21.43 7.37 24 12 24z" />
          <path fill="#FBBC05" d="M5.34 14.28c-.24-.72-.38-1.49-.38-2.28s.14-1.56.38-2.28V6.59H1.28C.46 8.21 0 10.05 0 12s.46 3.79 1.28 5.41l4.06-3.13z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.37 0 3.3 2.57 1.28 6.59l4.06 3.13c.93-2.82 3.56-4.97 6.66-4.97z" />
        </svg>
        <div>
          <h3 className="text-base font-bold text-slate-900 leading-tight">Sign in with Google</h3>
          <p className="text-xs text-slate-500 mt-0.5">Choose an account to continue to <span className="font-bold text-slate-700">RIDO Logistics</span></p>
        </div>
      </div>

      {/*  Account List  */}
      <div className="space-y-2 mb-4" id="google-account-list">
        {/*  Account 1  */}
        <button type="button" className="w-full p-3 rounded-2xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/40 text-left flex items-center justify-between transition-all cursor-pointer group" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectGoogleAccount('kunwar.bansal@gmail.com', 'Kunwar Bansal', 'https://lh3.googleusercontent.com/a/ACg8ocI-sample') }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
              KB
            </div>
            <div>
              <strong className="text-xs font-bold text-slate-900 block group-hover:text-orange-600 transition">Kunwar Bansal</strong>
              <span className="text-[11px] text-slate-500 font-mono">kunwar.bansal@gmail.com</span>
            </div>
          </div>
          <span className="text-slate-400 group-hover:text-orange-600 transition text-xs font-bold">➔</span>
        </button>

        {/*  Account 2  */}
        <button type="button" className="w-full p-3 rounded-2xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/40 text-left flex items-center justify-between transition-all cursor-pointer group" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.selectGoogleAccount('fleet.partner@gmail.com', 'Fleet Partner Admin', 'https://lh3.googleusercontent.com/a/ACg8ocK-fleet') }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-600 text-white font-bold text-sm flex items-center justify-center shadow-xs">
              FP
            </div>
            <div>
              <strong className="text-xs font-bold text-slate-900 block group-hover:text-orange-600 transition">Fleet Partner Admin</strong>
              <span className="text-[11px] text-slate-500 font-mono">fleet.partner@gmail.com</span>
            </div>
          </div>
          <span className="text-slate-400 group-hover:text-orange-600 transition text-xs font-bold">➔</span>
        </button>
      </div>

      {/*  Custom Google Account Form  */}
      <div className="pt-3 border-t border-slate-100">
        <label className="block text-[11px] font-bold text-slate-600 mb-1.5">Or use another Google account:</label>
        <div className="flex gap-2">
          <input type="email" id="google-custom-email-input" className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500" placeholder="your.name@gmail.com" />
          <button type="button" className="px-4 py-2 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-xl transition cursor-pointer border-none shrink-0" onClick={(event) => { const { App, UIManager, CloudApiModal, CurriculumLab, LiveDispatch, FleetManager, MapEngine, ScenarioEngine, AnalyticsEngine, AdminApp, StorageEngine } = window; App.submitCustomGoogleAccount() }}>
            Continue
          </button>
        </div>
      </div>

      {/*  Disclaimer & Security  */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
        <span>🔒 Secure OAuth 2.0 handshake</span>
        <div className="flex gap-2">
          <a href="javascript:void(0)" className="hover:underline">Privacy</a>
          <span>•</span>
          <a href="javascript:void(0)" className="hover:underline">Terms</a>
        </div>
      </div>

    </div>
  </div>

  <div className="toast-container" id="toast-container"></div>
    </>
  );
}
