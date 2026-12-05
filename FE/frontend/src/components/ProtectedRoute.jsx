// ==============================================================================
// Lecture 60: Protected Routes — Guard authenticated & role-restricted routes
// ==============================================================================
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role) && role !== 'admin') {
    const fallback = role === 'driver' ? '/driver-dashboard' : '/operations';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
