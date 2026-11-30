// ============================================================
// Lecture 50-51: useEffect, API Calls, Dependency Array
// Lecture 49: Lists and Keys, Conditional Rendering
// Lecture 55: Axios, Loading & Error States
// ============================================================
import { useState, useEffect } from 'react';
import { tripsAPI } from '../services/api';
import { LoadingSpinner, ErrorAlert, StatusBadge } from '../components/UI';

export default function Trips() {
  const [trips, setTrips]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState({ origin: '', destination: '', driverName: '', distanceKm: '' });
  const [submitting, setSubmitting] = useState(false);

  // Lecture 50-51: useEffect on mount
  useEffect(() => { fetchTrips(); }, []);

  const fetchTrips = async () => {
    setLoading(true); setError('');
    try {
      const res = await tripsAPI.getAll();
      setTrips(res.data.trips || res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load trips.');
    } finally { setLoading(false); }
  };

  const handleDispatch = async (e) => {
    e.preventDefault();
    if (!form.origin || !form.destination) return;
    setSubmitting(true);
    try {
      const res = await tripsAPI.create({ ...form, distanceKm: Number(form.distanceKm) || 500 });
      setTrips(prev => [res.data.trip || res.data.data, ...prev]);
      setForm({ origin: '', destination: '', driverName: '', distanceKm: '' });
      setShowForm(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Dispatch failed.');
    } finally { setSubmitting(false); }
  };

  const handleExportCSV = async () => {
    try {
      const res = await tripsAPI.exportCSV();
      const url = URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url; a.download = 'rido-trips.csv'; a.click();
      URL.revokeObjectURL(url);
    } catch { alert('Export failed.'); }
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Trip Management</h1>
          <p className="text-gray-400 text-sm mt-1">{trips.length} trips on record</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportCSV}
            className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm transition-colors">
            ↓ Export CSV
          </button>
          <button onClick={() => setShowForm(s => !s)}
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            + Dispatch Trip
          </button>
        </div>
      </div>

      {/* Lecture 49: Conditional Rendering — show form only if toggled */}
      {showForm && (
        <form onSubmit={handleDispatch}
          className="bg-gray-900 border border-emerald-500/30 rounded-xl p-6 mb-6 grid grid-cols-2 gap-4">
          <h3 className="col-span-2 text-white font-semibold mb-1">New Trip Dispatch</h3>
          {[
            { name: 'origin',      placeholder: 'Origin (e.g. New Delhi Hub)',         label: 'Origin *' },
            { name: 'destination', placeholder: 'Destination (e.g. Mumbai Terminal)',   label: 'Destination *' },
            { name: 'driverName',  placeholder: 'Driver name',                          label: 'Driver' },
            { name: 'distanceKm',  placeholder: '1200',                                 label: 'Distance (km)', type: 'number' },
          ].map(({ name, placeholder, label, type = 'text' }) => (
            <div key={name}>
              <label className="block text-xs text-gray-400 mb-1">{label}</label>
              <input type={type} value={form[name]} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
                placeholder={placeholder}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
          ))}
          <div className="col-span-2 flex gap-3">
            <button type="submit" disabled={submitting}
              className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors">
              {submitting ? 'Dispatching...' : 'Dispatch'}
            </button>
            <button type="button" onClick={() => setShowForm(false)}
              className="bg-gray-700 hover:bg-gray-600 text-gray-300 px-5 py-2 rounded-lg text-sm transition-colors">
              Cancel
            </button>
          </div>
        </form>
      )}

      {loading && <LoadingSpinner text="Loading trips..." />}
      {error   && <ErrorAlert message={error} onRetry={fetchTrips} />}

      {/* Trip List — Lecture 49: Lists and Keys */}
      {!loading && !error && (
        trips.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-4xl mb-3">📦</p>
            <p>No trips dispatched yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {trips.map((trip, idx) => (
              <div key={trip._id || trip.id || idx}
                className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex items-center justify-between hover:border-gray-700 transition-colors">
                <div>
                  <p className="font-medium text-white">
                    {trip.origin} <span className="text-gray-500 mx-2">→</span> {trip.destination}
                  </p>
                  <div className="flex gap-4 mt-1 text-xs text-gray-400">
                    <span>🚛 {trip.vehicleCustomId}</span>
                    <span>👤 {trip.driverName}</span>
                    <span>📏 {trip.distanceKm} km</span>
                    {trip.tripCode && <span className="text-gray-500">{trip.tripCode}</span>}
                  </div>
                </div>
                <StatusBadge status={trip.status} />
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
