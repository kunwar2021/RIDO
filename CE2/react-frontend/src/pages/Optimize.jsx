// ============================================================
// Lecture 55: Axios API Integration, Loading & Error States
// Lecture 50-51: useEffect, useState, Dependency Array
// Lecture 49: Conditional Rendering
// ============================================================
import { useState } from 'react';
import { tripsAPI } from '../services/api';
import { LoadingSpinner } from '../components/UI';
import { MapPin } from 'lucide-react';

export default function Optimize() {
  const [form, setForm]       = useState({ origin: '', destination: '', waypoints: '' });
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleOptimize = async (e) => {
    e.preventDefault();
    if (!form.origin || !form.destination) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const stops = form.waypoints
        ? form.waypoints.split(',').map(s => s.trim()).filter(Boolean)
        : [];
      const res = await tripsAPI.optimize({
        origin: form.origin,
        destination: form.destination,
        waypoints: stops,
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Optimization failed.');
    } finally { setLoading(false); }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Route Optimization</h1>
        <p className="text-gray-400 text-sm mt-1">AI-powered logistics route optimization engine</p>
      </div>

      <div className="max-w-2xl">
        {/* Input Form */}
        <form onSubmit={handleOptimize} className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6 space-y-4">
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Origin *</label>
            <input value={form.origin} onChange={e => setForm(f => ({ ...f, origin: e.target.value }))}
              placeholder="e.g. Ludhiana Transport Nagar"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Destination *</label>
            <input value={form.destination} onChange={e => setForm(f => ({ ...f, destination: e.target.value }))}
              placeholder="e.g. Okhla Industrial Area, Delhi"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm" />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-1.5">Waypoints (comma-separated, optional)</label>
            <input value={form.waypoints} onChange={e => setForm(f => ({ ...f, waypoints: e.target.value }))}
              placeholder="e.g. Ambala, Panipat, Karnal"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm" />
          </div>
          <button type="submit" disabled={loading || !form.origin || !form.destination}
            className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
            <MapPin size={16} />
            {loading ? 'Optimizing...' : 'Optimize Route'}
          </button>
        </form>

        {/* Lecture 49: Conditional Rendering */}
        {loading && <LoadingSpinner text="Running optimization engine..." />}

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl p-4 text-sm">{error}</div>
        )}

        {/* Results */}
        {result?.success && (
          <div className="bg-gray-900 border border-emerald-500/30 rounded-xl p-6 space-y-5">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              ✅ Route Optimized
            </div>

            {/* Route Summary */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Optimized Distance',  value: `${result.distanceKm} km`,                           color: 'text-white' },
                { label: 'Baseline Distance',   value: `${result.route?.baselineDistanceKm} km`,            color: 'text-gray-400' },
                { label: 'Distance Saved',      value: `${result.route?.distanceSavedKm} km`,               color: 'text-emerald-400' },
                { label: 'Est. Duration',       value: `${result.route?.estimatedDurationHours} hrs`,        color: 'text-blue-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <p className={`text-lg font-bold ${color}`}>{value}</p>
                </div>
              ))}
            </div>

            {/* Economics */}
            <div className="border-t border-gray-800 pt-4">
              <p className="text-sm font-medium text-gray-300 mb-3">Trip Economics</p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-400">Fuel Cost</span><span className="text-white">₹{result.economics?.fuelCostInr?.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">FASTag Toll</span><span className="text-white">₹{result.economics?.fastagTollInr?.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Driver Batta</span><span className="text-white">₹{result.economics?.driverBattaInr?.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Total Cost</span><span className="text-white font-semibold">₹{result.economics?.totalCostInr?.toLocaleString()}</span></div>
                <div className="col-span-2 flex justify-between border-t border-gray-700 pt-2">
                  <span className="text-gray-400">Cost Savings</span>
                  <span className="text-emerald-400 font-bold">₹{result.economics?.costSavingsInr?.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Waypoints — Lecture 49: Conditional Rendering + Lists */}
            {result.route?.waypointSequence?.length > 0 && (
              <div className="border-t border-gray-800 pt-4">
                <p className="text-sm font-medium text-gray-300 mb-3">Stop Sequence</p>
                <div className="space-y-2">
                  {result.route.waypointSequence.map((wp, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm">
                      <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 text-xs flex items-center justify-center font-bold">{wp.stop}</span>
                      <span className="text-white">{wp.name}</span>
                      <span className="text-gray-500 ml-auto">ETA ~{wp.etaMins} min</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
