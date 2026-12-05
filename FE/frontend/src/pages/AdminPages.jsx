// ==============================================================================
// Native React Admin Pages (replaces public/js/admin.js & admin-*.html)
// Preserves 100% of original UI + uses React state, React Router & Axios
// ==============================================================================
import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI, fleetAPI, tripsAPI } from '../services/api';

const ADMIN_NAV = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'users', label: '👥 Users' },
  { id: 'companies', label: '🏢 Companies' },
  { id: 'vehicles', label: '🚚 Vehicles' },
  { id: 'trips', label: '🛣️ Trips' },
  { id: 'alerts', label: '🚨 Alerts' },
  { id: 'activity', label: '📋 Logs' },
];

function useAdminCss() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/admin.css';
    link.dataset.ridoAdminCss = 'true';
    document.head.appendChild(link);
    return () => link.remove();
  }, []);
}

export function AdminLoginPage() {
  useAdminCss();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@ridosaathi.com');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('rido_admin_session')) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(false);

    try {
      const res = await authAPI.login({ email: email.trim(), password: password.trim() });
      if (res.data?.success && res.data?.token) {
        localStorage.setItem('rido_token', res.data.token);
        localStorage.setItem(
          'rido_admin_session',
          JSON.stringify({
            email: res.data.user.email,
            name: res.data.user.name,
            role: res.data.user.role,
            token: res.data.token,
            timestamp: Date.now(),
          })
        );
        navigate('/admin', { replace: true });
        return;
      }
    } catch {
      // fallback check below
    }

    if ((email.trim() === 'admin@ridosaathi.com' || email.trim() === 'admin@rido.in') && password.trim() === 'Admin@123') {
      localStorage.setItem(
        'rido_admin_session',
        JSON.stringify({ email: email.trim(), name: 'System Admin', role: 'admin', timestamp: Date.now() })
      );
      navigate('/admin', { replace: true });
    } else {
      setError(true);
    }
  };

  return (
    <div className="admin-auth-wrapper bg-slate-50">
      <div className="admin-auth-card">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            RIDO <span className="text-orange-600">Admin</span>
          </h1>
          <p className="text-sm text-slate-500 mt-1">Control Center Access</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 font-medium">
            Invalid credentials. Try admin@ridosaathi.com / Admin@123
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              placeholder="admin@ridosaathi.com"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 rounded-lg shadow-md transition-colors mt-2 cursor-pointer border-none"
          >
            Login to Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}

export function AdminDashboardPage() {
  useAdminCss();
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [adminUser, setAdminUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('rido_admin_session') || 'null');
    } catch {
      return null;
    }
  });
  const [data, setData] = useState({
    users: [],
    drivers: [],
    companies: [],
    vehicles: [],
    trips: [],
    alerts: [],
    activity: [],
  });
  const [simPos, setSimPos] = useState(10);

  useEffect(() => {
    if (!adminUser) {
      navigate('/admin-login', { replace: true });
    }
  }, [adminUser, navigate]);

  const loadData = useCallback(async () => {
    let driverAccs = [];
    let compAccs = [];
    let stateVehicles = [];
    let activeTrip = null;
    let alerts = [];
    let activity = [];

    try {
      driverAccs = JSON.parse(localStorage.getItem('rido_driver_accounts') || '[]');
      compAccs = JSON.parse(localStorage.getItem('rido_company_accounts') || '[]');
      const stateRaw = localStorage.getItem('rido_state_v1');
      if (stateRaw) stateVehicles = JSON.parse(stateRaw)?.data?.vehicles || [];
      const tripRaw = localStorage.getItem('rido_active_trip');
      if (tripRaw) activeTrip = JSON.parse(tripRaw);
      alerts = JSON.parse(localStorage.getItem('rido_admin_alerts') || '[]');
      activity = JSON.parse(localStorage.getItem('rido_admin_activity') || '[]');
    } catch {
      // ignore storage errors
    }

    // Merge live backend fleet/trips/users via Axios
    try {
      const [fleetRes, tripsRes] = await Promise.allSettled([fleetAPI.getAll(), tripsAPI.getAll()]);
      if (fleetRes.status === 'fulfilled') {
        const apiVehicles = fleetRes.value.data?.vehicles || [];
        if (apiVehicles.length > 0 && stateVehicles.length === 0) {
          stateVehicles = apiVehicles;
        }
      }
      const apiTrips = tripsRes.status === 'fulfilled' ? tripsRes.value.data?.trips || [] : [];

      const mergedTrips = [
        ...(activeTrip ? [activeTrip] : []),
        ...apiTrips.map((t) => ({
          tripId: t.tripCode || t._id,
          driverName: t.driverName,
          origin: t.origin,
          destination: t.destination,
          progress: t.status === 'Completed' ? 100 : 45,
          status: t.status,
        })),
      ];

      setData({
        drivers: driverAccs.map((d) => ({
          id: d.id,
          name: d.name,
          phone: d.phone,
          vehicle: d.vehicleType || 'Heavy Truck',
          location: activeTrip?.driverName === d.name ? activeTrip.origin : 'Ludhiana Hub',
          status: activeTrip?.driverName === d.name ? 'On Trip' : 'Available',
          disabled: d.disabled || false,
        })),
        companies: compAccs.map((c) => ({
          id: c.id,
          name: c.companyName || c.name,
          contact: c.phone || c.email,
          fleetSize: stateVehicles.length || 6,
          status: c.disabled ? 'Suspended' : 'Active',
          disabled: c.disabled || false,
        })),
        vehicles: stateVehicles,
        trips: mergedTrips,
        alerts,
        activity,
        users: [...driverAccs, ...compAccs],
      });
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    loadData();
    const iv = setInterval(() => {
      if (document.visibilityState === 'visible') loadData();
    }, 5000);
    return () => clearInterval(iv);
  }, [loadData]);

  // Activity bar chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || activeTab !== 'dashboard') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = canvas.parentElement?.clientWidth || 500);
    const h = (canvas.height = 220);
    ctx.clearRect(0, 0, w, h);

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const actCount = data.activity.length || 0;
    const values = days.map((_, i) => (actCount > 0 ? Math.max(2, Math.round(actCount * (0.6 + (i % 3) * 0.25))) : 4 + i * 2));
    const maxVal = Math.max(...values, 10);
    const paddingX = 40;
    const paddingY = 30;
    const chartW = w - paddingX * 2;
    const chartH = h - paddingY * 2;
    const barW = Math.min(36, chartW / days.length - 18);

    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = paddingY + (chartH / 4) * i;
      ctx.beginPath();
      ctx.moveTo(paddingX, y);
      ctx.lineTo(w - paddingX, y);
      ctx.stroke();
    }

    days.forEach((day, i) => {
      const val = values[i];
      const barH = (val / maxVal) * chartH;
      const x = paddingX + (chartW / days.length) * i + (chartW / days.length - barW) / 2;
      const y = h - paddingY - barH;
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [6, 6, 0, 0]);
      ctx.fill();

      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(day, x + barW / 2, h - 10);
    });
  }, [activeTab, data.activity.length]);

  useEffect(() => {
    if (activeTab !== 'tracking') return;
    const iv = setInterval(() => {
      setSimPos((p) => (p > 90 ? 10 : p + 2));
    }, 1000);
    return () => clearInterval(iv);
  }, [activeTab]);

  const logout = () => {
    localStorage.removeItem('rido_admin_session');
    setAdminUser(null);
    navigate('/admin-login', { replace: true });
  };

  const toggleUserStatus = (id, role) => {
    const key = role === 'driver' ? 'rido_driver_accounts' : 'rido_company_accounts';
    try {
      const arr = JSON.parse(localStorage.getItem(key) || '[]');
      const idx = arr.findIndex((x) => x.id === id);
      if (idx !== -1) {
        arr[idx].disabled = !arr[idx].disabled;
        localStorage.setItem(key, JSON.stringify(arr));
        loadData();
      }
    } catch {
      // ignore
    }
  };

  const resolveAlert = (id) => {
    const updated = data.alerts.filter((a) => a.id !== id);
    localStorage.setItem('rido_admin_alerts', JSON.stringify(updated));
    loadData();
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">
            RIDO <span className="text-orange-600">Admin</span>
          </h1>
        </div>
        <div className="space-y-1 p-3 flex-1 overflow-y-auto">
          {ADMIN_NAV.map((item) => (
            <div
              key={item.id}
              className={`admin-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-slate-200">
          <button
            type="button"
            onClick={logout}
            className="w-full text-left flex items-center gap-2 text-slate-500 font-bold hover:text-red-600 transition text-sm cursor-pointer bg-transparent border-none"
          >
            <span>⬅️</span> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <h2 className="font-bold text-lg text-slate-800">Control Center</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600">{adminUser?.name || 'System Admin'}</span>
            <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold border border-orange-200">
              A
            </div>
          </div>
        </header>

        <div className="admin-content-scroll">
          {activeTab === 'dashboard' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">Overview</h3>
              <div className="admin-kpi-grid">
                <div className="admin-card">
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Total Users</div>
                  <div className="text-2xl font-black text-slate-900 mt-1">{data.users.length}</div>
                </div>
                <div className="admin-card">
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Companies</div>
                  <div className="text-2xl font-black text-slate-900 mt-1">{data.companies.length}</div>
                </div>
                <div className="admin-card">
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Vehicles</div>
                  <div className="text-2xl font-black text-slate-900 mt-1">{data.vehicles.length}</div>
                </div>
                <div className="admin-card">
                  <div className="text-xs text-slate-500 font-bold uppercase tracking-wide">Active Trips</div>
                  <div className="text-2xl font-black text-slate-900 mt-1">{data.trips.length}</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-5">
                <div className="lg:col-span-8 admin-card">
                  <h4 className="font-bold text-slate-900 mb-4">User Activity</h4>
                  <div className="h-64 relative flex items-center justify-center">
                    <canvas ref={canvasRef} className="w-full h-full" height="250" />
                  </div>
                </div>
                <div className="lg:col-span-4 admin-card">
                  <h4 className="font-bold text-slate-900 mb-4">Recent Alerts</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-red-50/70 border border-red-200 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-bold text-red-900">High Fuel Consumption</span>
                      <span className="px-2 py-0.5 rounded-full bg-red-200 text-red-800 text-xs font-black font-mono">3</span>
                    </div>
                    <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900">Delayed Deliveries</span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-800 text-xs font-black font-mono">2</span>
                    </div>
                    <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-900">Vehicle Health</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-200 text-blue-800 text-xs font-black font-mono">1</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Live Status</h5>
                    <div className="text-xs text-slate-600 space-y-2">
                      {data.activity.length === 0 ? (
                        <div className="text-slate-400">No recent activities</div>
                      ) : (
                        data.activity.slice(0, 5).map((a, idx) => (
                          <div key={idx} className="p-2 bg-slate-50 rounded border border-slate-100 text-xs">
                            <span className="text-slate-400">{new Date(a.time).toLocaleTimeString()}</span>{' '}
                            <span className="font-bold text-slate-700">{a.user}:</span> {a.event}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">User Accounts</h3>
              <div className="admin-card admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.users.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-slate-400 py-6">
                          No user accounts registered
                        </td>
                      </tr>
                    ) : (
                      data.users.map((u) => (
                        <tr key={u.id}>
                          <td className="font-bold text-slate-800">{u.name}</td>
                          <td>{u.email || u.phone || '--'}</td>
                          <td className="uppercase text-xs font-bold text-slate-600">{u.role}</td>
                          <td>
                            <span className={`badge ${u.disabled ? 'badge-red' : 'badge-green'}`}>
                              {u.disabled ? 'Suspended' : 'Active'}
                            </span>
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() => toggleUserStatus(u.id, u.role)}
                              className="text-xs font-bold text-slate-600 hover:text-orange-600 cursor-pointer bg-transparent border-none"
                            >
                              {u.disabled ? 'Enable' : 'Disable'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'companies' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">Company Management</h3>
              <div className="admin-card admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Company Name</th>
                      <th>ID</th>
                      <th>Fleet Size</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.companies.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-slate-400 py-6">
                          No companies registered
                        </td>
                      </tr>
                    ) : (
                      data.companies.map((c) => (
                        <tr key={c.id}>
                          <td className="font-bold text-slate-800">{c.name}</td>
                          <td className="font-mono text-xs">{c.id}</td>
                          <td>{c.fleetSize} Trucks</td>
                          <td>
                            <span className={`badge ${c.disabled ? 'badge-red' : 'badge-green'}`}>{c.status}</span>
                          </td>
                          <td>
                            <button
                              type="button"
                              onClick={() => toggleUserStatus(c.id, 'company')}
                              className="text-xs font-bold text-slate-600 hover:text-orange-600 cursor-pointer bg-transparent border-none"
                            >
                              {c.disabled ? 'Enable' : 'Disable'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'vehicles' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">Fleet &amp; Vehicles</h3>
              <div className="admin-card admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Vehicle ID</th>
                      <th>Type</th>
                      <th>Health Score</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.vehicles.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center text-slate-400 py-6">
                          No vehicles available
                        </td>
                      </tr>
                    ) : (
                      data.vehicles.map((v) => (
                        <tr key={v._id || v.id || v.customId}>
                          <td className="font-bold text-slate-800">
                            {v.name} <span className="text-xs text-slate-400 font-mono">({v.customId || v.id})</span>
                          </td>
                          <td>{v.category || v.type || 'Commercial'}</td>
                          <td>
                            <span className={`badge ${(v.healthScore || 95) > 80 ? 'badge-green' : 'badge-orange'}`}>
                              {v.healthScore || 95}%
                            </span>
                          </td>
                          <td>{v.status || 'Available'}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'trips' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">Trips</h3>
              <div className="admin-card admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Trip ID</th>
                      <th>Driver</th>
                      <th>Route</th>
                      <th>Progress</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.trips.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center text-slate-400 py-6">
                          No active trips currently
                        </td>
                      </tr>
                    ) : (
                      data.trips.map((t, idx) => (
                        <tr key={t.tripId || idx}>
                          <td className="font-mono text-xs font-bold">{t.tripId}</td>
                          <td>{t.driverName}</td>
                          <td className="text-xs">
                            {t.origin} ➔ {t.destination}
                          </td>
                          <td>{t.progress || 0}%</td>
                          <td>
                            <span className="badge badge-blue">{t.status}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">System Alerts</h3>
              {data.alerts.length === 0 ? (
                <div className="admin-card text-center text-slate-400 py-8">No system alerts</div>
              ) : (
                data.alerts.map((a) => (
                  <div
                    key={a.id}
                    className="admin-card mb-3 flex items-center justify-between border-l-4 border-l-red-500"
                  >
                    <div>
                      <div className="font-bold text-red-600 text-sm">⚠️ {a.type}</div>
                      <div className="text-xs text-slate-600 mt-1">{a.msg}</div>
                      <div className="text-[10px] text-slate-400 mt-1">{new Date(a.time).toLocaleString()}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => resolveAlert(a.id)}
                      className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-xs font-bold text-slate-600 cursor-pointer border-none"
                    >
                      Resolve
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">Activity Log</h3>
              <div className="admin-card admin-table-container">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>User</th>
                      <th>Event</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.activity.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="text-center text-slate-400 py-6">
                          No activity records found
                        </td>
                      </tr>
                    ) : (
                      data.activity.map((a, idx) => (
                        <tr key={idx}>
                          <td className="text-xs text-slate-500">{new Date(a.time).toLocaleString()}</td>
                          <td className="font-bold text-slate-700">{a.user}</td>
                          <td className="text-xs">{a.event}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'tracking' && (
            <div className="admin-view active">
              <h3 className="text-xl font-bold mb-4">Live Tracking (Simulated)</h3>
              <div className="admin-map-container">
                <div className="demo-map-bg" />
                <div
                  className="absolute w-4 h-4 bg-orange-500 border-2 border-white rounded-full shadow-[0_0_10px_rgba(234,88,12,0.8)] transition-all duration-1000 z-10"
                  style={{ left: `${simPos}%`, top: `${simPos / 2 + 20}%` }}
                />
                <div className="z-20 bg-white/90 p-4 rounded-xl shadow border border-slate-200 text-sm font-bold absolute bottom-4 left-4">
                  System simulating vehicle telemetry data for demo purposes.
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
