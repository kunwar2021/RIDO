// ============================================================
// Lecture 53: Route Parameters — useParams()
// Lecture 50-51: useEffect with route param as dependency
// Lecture 55: Loading & Error States
// ============================================================
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fleetAPI } from '../services/api';
import { LoadingSpinner, ErrorAlert, StatusBadge } from '../components/UI';
import { ArrowLeft } from 'lucide-react';

export default function FleetDetail() {
  // Lecture 53: useParams — read :id from URL
  const { id } = useParams();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  // Lecture 50-51: useEffect with [id] as dependency — refetch when ID changes
  useEffect(() => {
    if (!id) return;
    setLoading(true); setError('');
    fleetAPI.getById(id)
      .then(res => setVehicle(res.data.vehicle || res.data.data))
      .catch(err => setError(err.response?.data?.message || 'Vehicle not found.'))
      .finally(() => setLoading(false));
  }, [id]); // ← dependency array contains 'id'

  return (
    <div className="p-8">
      {/* Back Navigation */}
      <button onClick={() => navigate('/fleet')}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 text-sm">
        <ArrowLeft size={16} /> Back to Fleet
      </button>

      {loading && <LoadingSpinner text="Loading vehicle..." />}
      {error   && <ErrorAlert message={error} onRetry={() => navigate('/fleet')} />}

      {!loading && !error && vehicle && (
        <div className="max-w-2xl">
          {/* Header */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-4">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-white">{vehicle.name}</h1>
                <p className="text-gray-400 text-sm mt-1">{vehicle.registrationNumber}</p>
              </div>
              <StatusBadge status={vehicle.status} />
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Category',         value: vehicle.category },
                { label: 'Powertrain',       value: vehicle.powertrain },
                { label: 'Payload Capacity', value: `${vehicle.capacityKg?.toLocaleString()} kg` },
                { label: 'Fuel Efficiency',  value: vehicle.fuelEfficiency },
                { label: 'Cost per km',      value: `₹${vehicle.costPerKm}` },
                { label: 'Driver',           value: vehicle.driverName },
                { label: 'Location',         value: vehicle.currentLocation },
                { label: 'Health Score',     value: `${vehicle.healthScore ?? 95}%` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-gray-800 rounded-lg p-3">
                  <p className="text-xs text-gray-400 mb-1">{label}</p>
                  <p className="text-sm font-medium text-white">{value || '—'}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Energy Level */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
            <h3 className="text-sm font-medium text-gray-300 mb-3">
              {vehicle.powertrain === 'Electric (EV)' ? '🔋 Battery Level' : '⛽ Fuel Level'}
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${vehicle.powertrain === 'Electric (EV)' ? 'bg-purple-500' : 'bg-yellow-500'}`}
                  style={{ width: `${vehicle.batteryLevel ?? vehicle.fuelLevel ?? 0}%` }}
                />
              </div>
              <span className="text-white font-bold">{vehicle.batteryLevel ?? vehicle.fuelLevel ?? 0}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
