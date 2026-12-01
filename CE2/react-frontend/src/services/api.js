// ============================================================
// Lecture 55: Axios, API Integration, Loading & Error States
// Lecture 60: JWT Storage, CORS, Auth Flow
// ============================================================
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach JWT token from localStorage (Lecture 60)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('rido_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('rido_token');
      localStorage.removeItem('rido_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ── Auth ────────────────────────────────────────────────────
export const authAPI = {
  login:    (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me:       ()     => api.get('/auth/me'),
};

// ── Fleet ───────────────────────────────────────────────────
export const fleetAPI = {
  getAll:   (params) => api.get('/fleet', { params }),
  getById:  (id)     => api.get(`/fleet/${id}`),
  create:   (data)   => api.post('/fleet', data),
  update:   (id, data) => api.put(`/fleet/${id}`, data),
  remove:   (id)     => api.delete(`/fleet/${id}`),
};

// ── Trips ───────────────────────────────────────────────────
export const tripsAPI = {
  getAll:   ()     => api.get('/trips'),
  create:   (data) => api.post('/trips', data),
  optimize: (data) => api.post('/trips/optimize', data),
  exportCSV: ()   => api.get('/trips/export/csv', { responseType: 'blob' }),
};

// ── Analytics ───────────────────────────────────────────────
export const analyticsAPI = {
  summary: () => api.get('/analytics/summary'),
  health:  () => api.get('/health'),
};

export default api;
