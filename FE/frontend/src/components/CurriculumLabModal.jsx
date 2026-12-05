// ==============================================================================
// Native React CurriculumLabModal (replaces public/js/curriculum-lab.js)
// Preserves 100% of original UI + uses Axios & React state
// ==============================================================================
import { useState, useEffect, useCallback, useRef } from 'react';
import { fleetAPI, curriculumAPI, authAPI, uploadAPI } from '../services/api';

const TABS = [
  { id: 'core-js', label: '📘 L1–24: Core JS & ES6' },
  { id: 'async-js', label: '⚡ L25–30: Async & Fetch' },
  { id: 'node-core', label: '🖥️ L31–36: Node.js Core' },
  { id: 'express-mongo', label: '🔐 L37–41: Express, JWT & MongoDB' },
];

export default function CurriculumLabModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('core-js');
  const [outputs, setOutputs] = useState({
    array: "// Click 'Run Demo' to execute filter(), map(), reduce() and sort() on Fleet Telemetry weights...",
    es6: "// Click 'Run Demo' to test destructuring, rest/spread operators, and template strings...",
    storage: "// Click 'Inspect Storage' to view active keys across localStorage and sessionStorage...",
    async: "// Click to execute asynchronous Axios GET /api/fleet using async/await...",
    eventLoop: '// Click to query live Event Loop execution sequence from Node.js server...',
    buffers: '// Click to test Buffer allocation and EventEmitter subscriber queues...',
    db: '// Click to check live Mongoose connection and active models...',
    jwt: '// Click to simulate login, receive JWT token, and verify against protected route...',
    multer: '// Select a receipt image/PDF and click Upload via Multer...',
  });
  const fileInputRef = useRef(null);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    window.CurriculumLab = {
      openModal,
      closeModal,
      switchTab: (tabId) => setActiveTab(tabId),
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [openModal, closeModal]);

  const setOut = (key, value) => {
    setOutputs((prev) => ({
      ...prev,
      [key]: typeof value === 'string' ? value : JSON.stringify(value, null, 2),
    }));
  };

  const runArrayDemo = () => {
    const rawFleet = [
      { name: 'Tata Ace EV', weightKg: 1000, type: 'Electric', costKm: 3.2 },
      { name: 'Ashok Leyland DOST', weightKg: 1860, type: 'Diesel', costKm: 7.8 },
      { name: 'Eicher Pro 2049', weightKg: 2500, type: 'Diesel', costKm: 9.6 },
      { name: 'Tata Ultra T.7', weightKg: 3700, type: 'Electric', costKm: 5.4 },
      { name: 'BharatBenz 1617R', weightKg: 9500, type: 'Diesel', costKm: 15.5 },
    ];
    const electricVehicles = rawFleet.filter((v) => v.type === 'Electric');
    const vehicleLabels = rawFleet.map((v) => `${v.name} (${v.weightKg} kg)`);
    const totalFleetPayloadKg = rawFleet.reduce((sum, v) => sum + v.weightKg, 0);
    const sortedByCost = [...rawFleet].sort((a, b) => a.costKm - b.costKm);

    setOut('array', {
      originalCount: rawFleet.length,
      filteredElectric: electricVehicles,
      mappedLabels: vehicleLabels,
      reducedTotalPayloadKg: totalFleetPayloadKg,
      sortedCheapestFirst: sortedByCost.map((v) => `${v.name} (₹${v.costKm}/km)`),
    });
  };

  const runES6Demo = () => {
    const vehicle = {
      id: 'TRK-9812',
      model: 'Tata Ace EV',
      specs: { capacity: 1000, rangeKm: 154 },
      activeDriver: 'Vikram Singh',
    };
    const {
      model,
      specs: { capacity, rangeKm },
      activeDriver,
    } = vehicle;
    const baseStops = ['Delhi', 'Sonipat'];
    const fullRoute = ['Gurugram', ...baseStops, 'Panipat', 'Karnal'];
    const formatDispatchNotice = (title, ...stops) =>
      `${title}: Dispatched across ${stops.length} checkpoints [${stops.join(' ➔ ')}]`;

    setOut('es6', {
      destructuredVariables: { model, capacity, rangeKm, activeDriver },
      spreadArrayResult: fullRoute,
      restAndTemplateString: formatDispatchNotice('MISSION-CRITICAL ROUTE', ...fullRoute),
    });
  };

  const runStorageDemo = () => {
    sessionStorage.setItem('rido_lab_session_token', 'temp_sess_' + Date.now());
    localStorage.setItem('rido_lab_persistent_pref', 'metric_units');
    setOut('storage', {
      localStorageItemCount: localStorage.length,
      sessionStorageItemCount: sessionStorage.length,
      localStorageSample: {
        rido_active_trip: localStorage.getItem('rido_active_trip') ? 'Stored (JSON Active)' : 'Not set',
        rido_current_user: localStorage.getItem('rido_current_user') ? 'Authenticated' : 'Guest',
        rido_lab_persistent_pref: localStorage.getItem('rido_lab_persistent_pref'),
      },
      sessionStorageSample: {
        rido_lab_session_token: sessionStorage.getItem('rido_lab_session_token'),
      },
    });
  };

  const runAsyncFetchDemo = async () => {
    setOut('async', 'Fetching from /api/fleet via Axios using async/await...');
    try {
      const res = await fleetAPI.getAll();
      setOut('async', { httpStatus: res.status, statusText: res.statusText, data: res.data });
    } catch (err) {
      setOut('async', 'Fetch failed: ' + err.message);
    }
  };

  const runEventLoopDemo = async () => {
    setOut('eventLoop', 'Querying Node.js Event Loop diagnostic trace...');
    try {
      const res = await curriculumAPI.eventLoop();
      setOut('eventLoop', res.data);
    } catch (err) {
      setOut('eventLoop', 'Error: ' + err.message);
    }
  };

  const runBuffersAndEventsDemo = async () => {
    setOut('buffers', 'Querying Buffers & EventEmitter states...');
    try {
      const [bufRes, evRes] = await Promise.all([
        curriculumAPI.buffers({ testConsignment: 'RIDO-CONS-991', weightKg: 2400 }),
        curriculumAPI.events(),
      ]);
      setOut('buffers', { buffersReport: bufRes.data, eventEmitterReport: evRes.data });
    } catch (err) {
      setOut('buffers', 'Error: ' + err.message);
    }
  };

  const runDBStatusDemo = async () => {
    setOut('db', 'Querying MongoDB / Mongoose connection state...');
    try {
      const res = await curriculumAPI.dbStatus();
      setOut('db', res.data);
    } catch (err) {
      setOut('db', 'Error: ' + err.message);
    }
  };

  const runJWTDemo = async () => {
    setOut('jwt', 'Executing JWT login handshake against /api/auth/login...');
    try {
      const loginRes = await authAPI.login({ email: 'admin@rido.in', password: 'Admin@123' });
      const loginData = loginRes.data;
      if (!loginData.success) {
        setOut('jwt', loginData);
        return;
      }
      localStorage.setItem('rido_token', loginData.token);
      const meRes = await authAPI.me();
      setOut('jwt', { step1_loginResponse: loginData, step2_protectedMeRouteResponse: meRes.data });
    } catch (err) {
      setOut('jwt', 'Error: ' + (err.response?.data?.message || err.message));
    }
  };

  const runMulterUploadDemo = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      const dummyBlob = new Blob(['Mock Proof of Delivery - Received in Good Condition'], { type: 'text/plain' });
      const formData = new FormData();
      formData.append('document', dummyBlob, 'mock_pod_receipt.txt');
      setOut('multer', 'Uploading mock document via Multer (/api/upload/document)...');
      try {
        const res = await uploadAPI.document(formData);
        setOut('multer', { note: 'Auto-uploaded mock file (or select your own file above)', result: res.data });
      } catch (err) {
        setOut('multer', 'Upload error: ' + err.message);
      }
      return;
    }

    const formData = new FormData();
    formData.append('pod', file);
    setOut('multer', `Uploading ${file.name} (${file.size} bytes) via Multer (/api/upload/pod)...`);
    try {
      const res = await uploadAPI.pod(formData);
      setOut('multer', res.data);
    } catch (err) {
      setOut('multer', 'Upload error: ' + err.message);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="modal-curriculum-lab"
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="modal-card w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden text-slate-800">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center font-bold text-lg">🎓</span>
            <div>
              <h3 className="text-base font-extrabold tracking-tight">
                Full-Stack Curriculum Laboratory (Lectures 1–60)
              </h3>
              <p className="text-[11px] text-slate-400 font-medium">
                Interactive verification suite for React, JavaScript, Node.js, Express, JWT &amp; MongoDB
              </p>
            </div>
          </div>
          <button
            type="button"
            className="text-slate-400 hover:text-white text-xl font-bold p-1 cursor-pointer bg-transparent border-none"
            onClick={closeModal}
          >
            ✕
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-100 text-xs font-bold overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`curr-tab-btn px-4 py-3 border-b-2 cursor-pointer transition ${
                activeTab === t.id
                  ? 'border-orange-600 text-orange-600 bg-white'
                  : 'border-transparent text-slate-600 hover:text-orange-600'
              }`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'core-js' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200">
                <h4 className="font-extrabold text-orange-950 text-sm mb-1">
                  Lectures 1–24: JavaScript Fundamentals, Arrays, DOM &amp; Modern ES6
                </h4>
                <p className="text-xs text-orange-800">
                  Demonstrates variable scoping, type conversions, array higher-order methods, object destructuring, and
                  form validations in production.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lectures 11–14: Higher-Order Functions (map, filter, reduce, sort)
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runArrayDemo}
                  >
                    Run Demo
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.array}
                </pre>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lectures 15–16 &amp; 24: Object Destructuring, Spread &amp; Template Literals
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runES6Demo}
                  >
                    Run Demo
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.es6}
                </pre>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lecture 23: Browser Storage (localStorage vs sessionStorage)
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-orange-600 hover:bg-orange-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runStorageDemo}
                  >
                    Inspect Storage
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.storage}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'async-js' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200">
                <h4 className="font-extrabold text-blue-950 text-sm mb-1">
                  Lectures 25–30 &amp; 55: Asynchronous JavaScript, Promises &amp; Axios API
                </h4>
                <p className="text-xs text-blue-800">
                  Demonstrates Promise chaining, async/await error boundaries, and REST API consumption via Axios
                  against the Express backend.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lectures 27–28 &amp; 55: Async/Await &amp; Axios API (/api/fleet)
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runAsyncFetchDemo}
                  >
                    Fetch Fleet Telemetry
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.async}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'node-core' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <h4 className="font-extrabold text-emerald-950 text-sm mb-1">
                  Lectures 31–36: Node.js Core Architecture, V8, Event Loop &amp; Streams
                </h4>
                <p className="text-xs text-emerald-800">
                  Traces non-blocking execution order across Call Stack, microtasks, setImmediate and timers, plus live
                  Streams &amp; Buffers.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lectures 31–32: Node.js Event Loop Execution Order Trace
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runEventLoopDemo}
                  >
                    Trace Event Loop
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.eventLoop}
                </pre>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lecture 34: Buffers &amp; EventEmitter Real-Time Signals
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runBuffersAndEventsDemo}
                  >
                    Test Buffers &amp; Events
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.buffers}
                </pre>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lecture 34: Node.js Transform Stream CSV Export
                  </span>
                  <a
                    href="/api/trips/export/csv"
                    className="btn btn-xs bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1 rounded inline-block"
                    download
                  >
                    Download Stream CSV
                  </a>
                </div>
                <p className="text-xs text-slate-500 font-mono">
                  Streams trips directly to HTTP response via pipeline without loading entire payload into RAM.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'express-mongo' && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200">
                <h4 className="font-extrabold text-purple-950 text-sm mb-1">
                  Lectures 37–41 &amp; 60: Express REST, JWT Auth, Multer &amp; MongoDB / Mongoose
                </h4>
                <p className="text-xs text-purple-800">
                  Test live JWT token generation, role-based route verification, Multer document uploads, and Mongoose
                  database state.
                </p>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lecture 41: MongoDB &amp; Mongoose Schemas/Models Status
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-purple-600 hover:bg-purple-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runDBStatusDemo}
                  >
                    Check DB Status
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.db}
                </pre>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">
                    Lectures 38–39 &amp; 60: JWT Token Generation &amp; Protected Route (/api/auth/me)
                  </span>
                  <button
                    type="button"
                    className="btn btn-xs bg-purple-600 hover:bg-purple-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runJWTDemo}
                  >
                    Test JWT Auth
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.jwt}
                </pre>
              </div>
              <div className="border border-slate-200 rounded-xl p-4 bg-white shadow-2xs">
                <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-900">
                    Lecture 40: Multer Proof of Delivery (POD) Upload
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    id="lab-pod-file"
                    className="text-xs text-slate-600"
                    accept="image/*,application/pdf"
                  />
                  <button
                    type="button"
                    className="btn btn-xs bg-purple-600 hover:bg-purple-700 text-white font-bold px-3 py-1 rounded cursor-pointer border-none"
                    onClick={runMulterUploadDemo}
                  >
                    Upload via Multer
                  </button>
                </div>
                <pre className="bg-slate-900 text-slate-100 p-3 rounded-lg text-xs font-mono overflow-x-auto">
                  {outputs.multer}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
          <span>Continuous Assessment Verification Engine • RIDO Enterprise Platform</span>
          <button
            type="button"
            className="px-4 py-1.5 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-700 cursor-pointer border-none"
            onClick={closeModal}
          >
            Close Lab
          </button>
        </div>
      </div>
    </div>
  );
}
