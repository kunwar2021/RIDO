// ============================================================
// Lecture 49: Lists and Keys, Conditional Rendering
// Lecture 50-51: useEffect, API Calls, Dependency Array
// Lecture 52: Navigation (Link to detail page)
// Lecture 55: Loading & Error States, Axios
// ============================================================
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fleetAPI } from '../services/api';
import { LoadingSpinner, ErrorAlert, StatusBadge } from '../components/UI';
import { useAuth } from '../context/AuthContext';

const FILTERS = ['all', 'available', 'en-route', 'maintenance', 'charging'];

export default function Fleet() {
  const { isAdmin } = useAuth();
  const navigate    = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');
  const [filter, setFilter]     = useState('all');
  const [search, setSearch]     = useState('');

  // Lecture 50-51: useEffect re-runs when 'filter' changes (dependency array)
  useEffect(() => {
    fetchFleet();
  }, [filter]);

  const fetchFleet = async () => {
    setLoading(true); setError('');
    try {
      const params = filter !== 'all' ? { status: filter } : {};
      const res = await fleetAPI.getAll(params);
      setVehicles(res.data.vehicles || res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load fleet.');
    } finally {
      setLoading(false);
    }
  };

  // Lecture 49: Conditional Rendering — filter list in-component
  const displayed = vehicles.filter(v =>
    !search || v.name?.toLowerCase().includes(search.toLowerCase()) ||
    v.registrationNumber?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Fleet Management</h1>
          <p className="text-gray-400 text-sm mt-1">{vehicles.length} vehicles registered</p>
        </div>
        {/* Lecture 49: Conditional Rendering based on role */}
        {isAdmin && (
          <button onClick={() => navigate('/fleet/new')}
            className="bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            + Add Vehicle
          </button>
        )}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or plate..."
          className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
        />
        <div className="flex gap-2 flex-wrap">
          {/* Lecture 49: Lists and Keys */}
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${
                filter === f ? 'bg-emerald-500 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* States */}
      {loading && <LoadingSpinner text="Loading fleet..." />}
      {error   && <ErrorAlert message={error} onRetry={fetchFleet} />}

      {/* Vehicle Grid — Lecture 49: Lists and Keys */}
      {!loading && !error && (
        displayed.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p className="text-4xl mb-3">🚛</p>
            <p>No vehicles found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {displayed.map((vehicle) => (
              // Lecture 49: key prop required on list items
              <div key={vehicle._id || vehicle.id}
                onClick={() => navigate(`/fleet/${vehicle._id || vehicle.id || vehicle.customId}`)}
                className="bg-gray-900 border border-gray-800 rounded-xl p-5 cursor-pointer hover:border-emerald-500/50 transition-all hover:bg-gray-800/50">

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white">{vehicle.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{vehicle.registrationNumber}</p>
                  </div>
                  <StatusBadge status={vehicle.status} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 mt-4">
                  <span>📦 {vehicle.capacityKg?.toLocaleString()} kg</span>
                  <span>⚡ {vehicle.powertrain}</span>
                  <span>📍 {vehicle.currentLocation}</span>
                  <span>👤 {vehicle.driverName}</span>
                </div>

                {/* Lecture 49: Conditional — show battery or fuel */}
                <div className="mt-3 pt-3 border-t border-gray-800">
                  {vehicle.powertrain === 'Electric (EV)' ? (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-400">Battery</span>
                        <span className="text-purple-400">{vehicle.batteryLevel ?? '—'}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-700 rounded-full">
                        <div className="h-full bg-purple-500 rounded-full" style={{ width: `${vehicle.batteryLevel ?? 0}%` }} />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-400">Fuel</span>
                        <span className="text-yellow-400">{vehicle.fuelLevel ?? '—'}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-700 rounded-full">
                        <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${vehicle.fuelLevel ?? 0}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
}
