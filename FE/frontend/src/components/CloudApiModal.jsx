// ==============================================================================
// Native React CloudApiModal (replaces public/js/cloud-api-modal.js)
// Preserves 100% of original UI + uses Axios & React state
// ==============================================================================
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ApiClient } from '../services/api';
import { UIManager } from '../engine/ui';

export default function CloudApiModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [urlInput, setUrlInput] = useState('http://localhost:5000');
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const syncCurrentValues = useCallback(() => {
    const activeUrl =
      ApiClient.getDeployedApiUrl() ||
      localStorage.getItem('rido_deployed_api_url') ||
      'http://localhost:5000';
    setUrlInput(activeUrl);
    setTestResult(null);
  }, []);

  const open = useCallback(() => {
    syncCurrentValues();
    setIsOpen(true);
  }, [syncCurrentValues]);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Register global bridge so existing buttons calling window.CloudApiModal.open() work seamlessly
  useEffect(() => {
    window.CloudApiModal = { open, close };
    if (window.App) {
      window.App.openCloudApiModal = open;
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, close]);

  const testConnection = async (targetUrl = urlInput) => {
    const rawUrl = (targetUrl || '').trim().replace(/\/+$/, '');
    if (!rawUrl) {
      UIManager.showToast('Please enter a valid Backend URL', 'error');
      return;
    }
    setTesting(true);
    setTestResult({ status: 'loading', rawUrl });

    const startTime = performance.now();
    try {
      const res = await axios.get(`${rawUrl}/api/health`, {
        headers: { Accept: 'application/json' },
        timeout: 5000,
      });
      const latency = Math.round(performance.now() - startTime);
      setTestResult({ status: 'ok', rawUrl, latency, data: res.data });
      UIManager.playSound?.('success');
    } catch (err) {
      setTestResult({
        status: 'error',
        rawUrl,
        message: err.response ? `HTTP Error ${err.response.status}` : err.message,
      });
      UIManager.playSound?.('alert');
    } finally {
      setTesting(false);
    }
  };

  const selectPreset = (preset) => {
    if (preset === 'local') {
      const next = 'http://localhost:5000';
      setUrlInput(next);
      testConnection(next);
    } else {
      const savedCloud = localStorage.getItem('rido_last_cloud_url') || 'https://rido-logistics.onrender.com';
      setUrlInput(savedCloud);
      testConnection(savedCloud);
    }
  };

  const saveAndApply = () => {
    const rawUrl = urlInput.trim().replace(/\/+$/, '');
    if (!rawUrl) return;
    ApiClient.setDeployedApiUrl(rawUrl);
    if (!rawUrl.includes('localhost') && !rawUrl.includes('127.0.0.1')) {
      localStorage.setItem('rido_last_cloud_url', rawUrl);
    }
    UIManager.showToast?.(`Switched API endpoint to ${rawUrl}`, 'success');
    close();
  };

  const isLocal = urlInput.includes('localhost') || urlInput.includes('127.0.0.1');

  if (!isOpen) return null;

  return (
    <div
      id="modal-cloud-api"
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="modal-card w-full max-w-xl flex flex-col rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden text-slate-800">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-base shadow-xs">
              🌐
            </span>
            <div>
              <h3 className="text-base font-extrabold tracking-tight">Cloud API &amp; Deployment Integration</h3>
              <p className="text-[11px] text-slate-400 font-medium">
                Evaluation 2: Seamlessly switch between Localhost and Deployed Cloud Backend
              </p>
            </div>
          </div>
          <button
            type="button"
            className="text-slate-400 hover:text-white text-xl font-bold p-1 cursor-pointer bg-transparent border-none"
            onClick={close}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 text-sm overflow-y-auto max-h-[75vh]">
          <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <span className="text-xs font-bold text-slate-800 block">Backend Architecture</span>
                <span className="text-[11px] text-slate-500 font-mono">
                  MVC (Model-View-Controller) • Node.js • MongoDB
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300">
              Evaluation Ready
            </span>
          </div>

          {/* Mode Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Active Backend Environment
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                id="cloud-mode-local-btn"
                className={`p-3.5 border-2 rounded-xl text-left transition cursor-pointer flex flex-col gap-1 ${
                  isLocal
                    ? 'border-orange-500 bg-orange-50/40'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
                onClick={() => selectPreset('local')}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900">💻 Local Development</span>
                  {isLocal && (
                    <span className="w-3.5 h-3.5 rounded-full border border-orange-500 flex items-center justify-center text-[9px] text-orange-600 font-bold">
                      ✓
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-slate-500 font-mono">http://localhost:5000</span>
              </button>

              <button
                type="button"
                id="cloud-mode-cloud-btn"
                className={`p-3.5 border-2 rounded-xl text-left transition cursor-pointer flex flex-col gap-1 ${
                  !isLocal
                    ? 'border-emerald-500 bg-emerald-50/40'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
                onClick={() => selectPreset('cloud')}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900">☁️ Deployed Cloud API</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-semibold">
                    Render / Railway
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 font-mono truncate">
                  https://rido-logistics.onrender.com
                </span>
              </button>
            </div>
          </div>

          {/* API URL Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Backend API Base URL</span>
              <span className="text-[11px] text-slate-400 font-normal">Stored in browser localStorage</span>
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                id="cloud-api-url-input"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-mono font-medium focus:outline-none focus:border-orange-500 focus:bg-white transition"
                placeholder="https://your-deployed-app.onrender.com"
              />
              <button
                type="button"
                disabled={testing}
                className="px-4 py-2.5 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-xl transition cursor-pointer border-none shrink-0 flex items-center gap-1.5"
                onClick={() => testConnection()}
              >
                <span>⚡</span>
                <span>{testing ? 'Testing...' : 'Ping Test'}</span>
              </button>
            </div>
          </div>

          {/* Diagnostic Output */}
          {testResult?.status === 'loading' && (
            <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/80 text-amber-900 text-xs flex items-center gap-2">
              <span className="inline-block w-3.5 h-3.5 border-2 border-amber-600 border-t-transparent rounded-full animate-spin" />
              <span className="font-bold">Pinging {testResult.rawUrl}/api/health ...</span>
            </div>
          )}

          {testResult?.status === 'ok' && (
            <div className="p-4 rounded-xl border border-emerald-300 bg-emerald-50/90 text-emerald-950 space-y-2 text-xs">
              <div className="flex items-center justify-between font-bold">
                <span className="flex items-center gap-1.5 text-emerald-800">
                  <span>✅</span> <span>Backend Server Online &amp; Responding</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 font-mono text-[10px]">
                  {testResult.latency}ms
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-emerald-200">
                <div>
                  <span className="text-slate-500 font-medium">Architecture:</span>{' '}
                  <strong className="text-emerald-900">{testResult.data?.architecture || 'MVC'}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-medium">Database:</span>{' '}
                  <strong className="text-emerald-900">{testResult.data?.database || 'MongoDB Active'}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-medium">Status:</span>{' '}
                  <strong className="text-emerald-900">{testResult.data?.status || 'online'}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-medium">Uptime:</span>{' '}
                  <strong className="text-emerald-900">
                    {testResult.data?.uptimeSeconds ? `${testResult.data.uptimeSeconds}s` : 'Active'}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {testResult?.status === 'error' && (
            <div className="p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-950 space-y-1 text-xs">
              <div className="font-bold flex items-center gap-1.5 text-rose-800">
                <span>❌</span> <span>Connection Failed</span>
              </div>
              <p className="text-[11px] text-rose-700 leading-normal">
                Could not reach <code>{testResult.rawUrl}/api/health</code>.<br />
                Details: <em>{testResult.message}</em>.<br />
                Ensure the server is running and CORS is enabled.
              </p>
            </div>
          )}

          <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl text-xs text-blue-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-blue-950">
              <span>💡</span>
              <span>Continuous Evaluation Guideline Note</span>
            </div>
            <p className="text-[11.5px] text-blue-800 leading-relaxed">
              When demonstrating to the evaluators, paste your live deployed URL (e.g. from Render or Railway). The
              frontend will dynamically reroute all authentication, telemetry, fleet CRUD, and route optimization calls
              to that cloud backend with zero page reloads.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200 transition cursor-pointer border-none bg-transparent"
            onClick={close}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer border-none active:scale-95"
            onClick={saveAndApply}
          >
            Save &amp; Apply Active Backend
          </button>
        </div>
      </div>
    </div>
  );
}
