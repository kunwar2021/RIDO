// ============================================================
// Lecture 52: React Router — BrowserRouter, Routes, Route, Navigate
// Lecture 53: Nested Routes, Layout Component
// Lecture 54: Context API Provider wrapping entire app
// Lecture 60: Protected Routes
// ============================================================
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import Login      from './pages/Login';
import Register   from './pages/Register';
import Dashboard  from './pages/Dashboard';
import Fleet      from './pages/Fleet';
import FleetDetail from './pages/FleetDetail';
import Trips      from './pages/Trips';
import Optimize   from './pages/Optimize';

export default function App() {
  return (
    // Lecture 54: AuthProvider wraps everything — global state via Context API
    <AuthProvider>
      {/* Lecture 52: BrowserRouter */}
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected + Nested Routes — Lecture 53 */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />   {/* Layout renders <Outlet /> for children */}
            </ProtectedRoute>
          }>
            {/* Lecture 52: index redirect */}
            <Route index element={<Navigate to="/dashboard" replace />} />

            {/* Lecture 52: Named routes */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="trips"     element={<Trips />} />
            <Route path="optimize"  element={<Optimize />} />

            {/* Lecture 53: Nested route with Route Parameter :id */}
            <Route path="fleet"     element={<Fleet />} />
            <Route path="fleet/:id" element={<FleetDetail />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
