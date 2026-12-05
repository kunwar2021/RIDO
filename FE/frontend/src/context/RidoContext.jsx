// ==============================================================================
// Lecture 54 & 55: Context API, Axios Data Fetching, Loading & Error States
// ==============================================================================
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fleetAPI, tripsAPI, analyticsAPI } from '../services/api';

const RidoContext = createContext(null);

export function RidoProvider({ children }) {
  const [fleet, setFleet] = useState([]);
  const [trips, setTrips] = useState([]);
  const [summary, setSummary] = useState(null);
  const [backendStatus, setBackendStatus] = useState({ status: 'checking' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeView, setActiveView] = useState('landing');
  const [enginesReady, setEnginesReady] = useState(false);

  const refreshData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [healthRes, fleetRes, tripsRes, summaryRes] = await Promise.all([
        analyticsAPI.health(),
        fleetAPI.getAll(),
        tripsAPI.getAll(),
        analyticsAPI.summary(),
      ]);
      setBackendStatus(healthRes.data || { status: 'online' });
      setFleet(fleetRes.data?.vehicles || fleetRes.data?.data || []);
      setTrips(tripsRes.data?.trips || tripsRes.data?.data || []);
      setSummary(summaryRes.data || null);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Backend telemetry sync unavailable');
      setBackendStatus({ status: 'offline' });
    } finally {
      setLoading(false);
    }
  }, []);

  // Lecture 50-51: Initial API fetch on mount
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  return (
    <RidoContext.Provider
      value={{
        fleet,
        trips,
        summary,
        backendStatus,
        loading,
        error,
        activeView,
        setActiveView,
        enginesReady,
        setEnginesReady,
        refreshData,
      }}
    >
      {children}
    </RidoContext.Provider>
  );
}

export function useRido() {
  const ctx = useContext(RidoContext);
  if (!ctx) throw new Error('useRido must be used within RidoProvider');
  return ctx;
}

export default RidoContext;
