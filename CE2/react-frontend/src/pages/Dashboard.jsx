// ============================================================
// Lecture 50-51: useEffect, API Calls, Dependency Array
// Lecture 49: Conditional Rendering, Lists and Keys
// Lecture 55: Loading & Error States
// ============================================================
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { analyticsAPI } from '../services/api';
import { LoadingSpinner, ErrorAlert, StatCard } from '../components/UI';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  // Lecture 50-51: useEffect with empty dependency array = run once on mount
  useEffect(() => {
    fetchStats();
  }, []); // dependency array

  const fetchStats = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await analyticsAPI.summary();
      setStats(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-gray-400 mt-1">Here's your fleet overview for today.</p>
      </div>

      {/* Lecture 49: Conditional Rendering */}
      {loading && <LoadingSpinner text="Loading analytics..." />}
      {error   && <ErrorAlert message={error} onRetry={fetchStats} />}

      {!loading && !error && stats && (
        <>
          {/* Stat Cards — Lecture 49: Lists and Keys */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Vehicles',     value: stats.totalVehicles,            icon: '🚛', color: 'emerald' },
              { label: 'Trips Dispatched',   value: stats.totalDispatchedTrips,     icon: '📦', color: 'blue'    },
              { label: 'Total Users',        value: stats.totalUsers,               icon: '👥', color: 'purple'  },
              { label: 'Fuel Saved (L)',     value: stats.totalFuelSavedLiters,     icon: '⛽', color: 'yellow'  },
            ].map((card) => (
              // Lecture 49: key prop on list items
              <StatCard key={card.label} {...card} />
            ))}
          </div>

          {/* Second row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-gray-400 text-sm mb-1">Distance Optimized</p>
              <p className="text-2xl font-bold text-white">{stats.totalDistanceOptimizedKm?.toLocaleString()} km</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-gray-400 text-sm mb-1">Cost Savings</p>
              <p className="text-2xl font-bold text-emerald-400">₹{stats.totalCostSavingsInr?.toLocaleString()}</p>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <p className="text-gray-400 text-sm mb-1">Fleet Efficiency</p>
              <p className="text-2xl font-bold text-blue-400">{stats.fleetEfficiencyRate}</p>
            </div>
          </div>

          {/* Recent Optimizations — Lecture 49: Conditional Rendering + Lists */}
          {stats.recentOptimizations?.length > 0 ? (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Recent Route Optimizations</h2>
              <div className="space-y-3">
                {stats.recentOptimizations.map((opt) => (
                  <div key={opt.id} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-white">{opt.route?.origin} → {opt.route?.destination}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{opt.distanceKm} km optimized</p>
                    </div>
                    <span className="text-emerald-400 text-sm font-medium">
                      ₹{opt.economics?.costSavingsInr?.toLocaleString()} saved
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // Lecture 49: Conditional Rendering — empty state
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-10 text-center">
              <p className="text-4xl mb-3">🗺️</p>
              <p className="text-gray-300 font-medium">No optimizations yet</p>
              <p className="text-gray-500 text-sm mt-1">Go to Optimize to run your first route.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
