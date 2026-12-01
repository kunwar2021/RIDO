// ============================================================
// Lecture 54: Context API, useContext(), Global State Management
// Lecture 60: JWT Storage, Auth Flow, Protected Routes
// ============================================================
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(localStorage.getItem('rido_token'));
  const [loading, setLoading] = useState(true);

  // On mount — restore session from localStorage (Lecture 60: JWT Storage)
  useEffect(() => {
    const stored = localStorage.getItem('rido_user');
    if (stored && token) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
    setLoading(false);
  }, [token]);

  const login = useCallback(async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { token: t, user: u } = res.data;
    localStorage.setItem('rido_token', t);
    localStorage.setItem('rido_user', JSON.stringify(u));
    setToken(t);
    setUser(u);
    return u;
  }, []);

  const register = useCallback(async (formData) => {
    const res = await authAPI.register(formData);
    const { token: t, user: u } = res.data;
    localStorage.setItem('rido_token', t);
    localStorage.setItem('rido_user', JSON.stringify(u));
    setToken(t);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('rido_token');
    localStorage.removeItem('rido_user');
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = !!token && !!user;
  const isAdmin = user?.role === 'admin' || user?.role === 'fleet_manager' || user?.role === 'manager';

  return (
    <AuthContext.Provider value={{ user, token, loading, isAuthenticated, isAdmin, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook (Lecture 54: useContext)
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;
