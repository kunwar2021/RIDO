// ==============================================================================
// Lecture 54 & 60: Context API, Global Auth State, JWT Storage
// ==============================================================================
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

function readStoredSession() {
  try {
    const raw = localStorage.getItem('rido_current_user') || sessionStorage.getItem('rido_current_user');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && (parsed.role === 'driver' || parsed.role === 'company' || parsed.role === 'admin')) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession());
  const [token, setToken] = useState(() => localStorage.getItem('rido_token') || readStoredSession()?.token || null);
  const [loading, setLoading] = useState(false);

  const syncFromStorage = useCallback(() => {
    const session = readStoredSession();
    setUser(session);
    const storedToken = localStorage.getItem('rido_token') || session?.token || null;
    setToken(storedToken);
  }, []);

  // Lecture 50-51: Sync session whenever legacy StorageEngine or another tab changes auth state
  useEffect(() => {
    const handleAuthSync = () => syncFromStorage();
    window.addEventListener('rido:auth_changed', handleAuthSync);
    window.addEventListener('storage', handleAuthSync);
    return () => {
      window.removeEventListener('rido:auth_changed', handleAuthSync);
      window.removeEventListener('storage', handleAuthSync);
    };
  }, [syncFromStorage]);

  const login = useCallback(async (identifier, password, role = 'company') => {
    setLoading(true);
    try {
      const cleanId = (identifier || '').trim();
      const payload = cleanId.includes('@')
        ? { email: cleanId, identifier: cleanId, password, role }
        : { identifier: cleanId, phone: cleanId, password, role };
      const res = await authAPI.login(payload);
      const { token: jwtToken, user: backendUser } = res.data;
      const session = {
        id: backendUser.id || backendUser._id,
        name: backendUser.name,
        initials: (backendUser.name || 'User').split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2),
        role: backendUser.role || role,
        companyName: backendUser.companyName || (role === 'driver' ? 'Fleet Partner' : `${backendUser.name} Enterprises`),
        phone: backendUser.phone || identifier,
        email: backendUser.email || identifier,
        picture: backendUser.picture,
        token: jwtToken,
      };
      if (jwtToken) localStorage.setItem('rido_token', jwtToken);
      localStorage.setItem('rido_current_user', JSON.stringify(session));
      setUser(session);
      setToken(jwtToken || 'session_active');
      window.dispatchEvent(new CustomEvent('rido:auth_changed'));
      return session;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    try {
      const res = await authAPI.register(payload);
      const { token: jwtToken, user: backendUser } = res.data;
      const session = {
        id: backendUser.id || backendUser._id,
        name: backendUser.name,
        initials: (backendUser.name || 'User').split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2),
        role: backendUser.role || payload.role || 'company',
        companyName: backendUser.companyName || payload.companyName,
        phone: backendUser.phone || payload.phone,
        email: backendUser.email || payload.email,
        token: jwtToken,
      };
      if (jwtToken) localStorage.setItem('rido_token', jwtToken);
      localStorage.setItem('rido_current_user', JSON.stringify(session));
      setUser(session);
      setToken(jwtToken || 'session_active');
      window.dispatchEvent(new CustomEvent('rido:auth_changed'));
      return session;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('rido_token');
    localStorage.removeItem('rido_current_user');
    sessionStorage.removeItem('rido_current_user');
    setUser(null);
    setToken(null);
    window.dispatchEvent(new CustomEvent('rido:auth_changed'));
  }, []);

  const isAuthenticated = Boolean(user && (user.role === 'driver' || user.role === 'company' || user.role === 'admin'));

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        role: user?.role || 'guest',
        login,
        register,
        logout,
        syncFromStorage,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
