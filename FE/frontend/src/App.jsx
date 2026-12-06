// ==============================================================================
// Lecture 52, 53, 54, 60: React Router + Nested Layout + Context API + Protected Routes
// ==============================================================================
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RidoProvider, useRido } from './context/RidoContext';
import ProtectedRoute from './components/ProtectedRoute';
import RidoShell from './components/RidoShell';
import { AdminLoginPage, AdminDashboardPage } from './pages/AdminPages';

// Lecture 53: Route Parameter Hook for /fleet/:id
function FleetDetailRouteHook() {
  const { id } = useParams();
  const { enginesReady } = useRido();

  useEffect(() => {
    if (!enginesReady || !id || !window.App) return;
    window.App.openVehicleDetailModal?.(id) || window.App.openEditVehicleModal?.(id);
  }, [id, enginesReady]);

  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <RidoProvider>
        <BrowserRouter>
          <Routes>
            {/* Standalone Admin Portal Routes */}
            <Route path="/admin-login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />

            {/* Lecture 53: Persistent Layout Route with Nested Child Routes */}
            <Route element={<RidoShell />}>
              {/* Public Views */}
              <Route path="/" element={null} />
              <Route path="/landing" element={null} />
              <Route path="/auth" element={null} />
              <Route path="/login" element={null} />
              <Route path="/register" element={null} />

              {/* Protected Application Views (Lecture 60) */}
              <Route path="/operations" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/driver-dashboard" element={<ProtectedRoute allowedRoles={['driver', 'company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/driver-vehicle" element={<ProtectedRoute allowedRoles={['driver', 'company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/optimizer" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/fleet" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/fleet/:id" element={<ProtectedRoute allowedRoles={['company', 'admin']}><FleetDetailRouteHook /></ProtectedRoute>} />
              <Route path="/stops" element={<ProtectedRoute allowedRoles={['driver', 'company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/simulator" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/live-tracking" element={<ProtectedRoute allowedRoles={['driver', 'company', 'admin']}><></></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute allowedRoles={['company', 'admin']}><></></ProtectedRoute>} />
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </RidoProvider>
    </AuthProvider>
  );
}
