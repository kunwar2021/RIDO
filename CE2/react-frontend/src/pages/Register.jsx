// ============================================================
// Lecture 57: Registration UI — Validation, Controlled Inputs
// Lecture 60: JWT Auth Flow
// ============================================================
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Truck } from 'lucide-react';

const ROLES = ['company', 'driver', 'dispatcher', 'fleet_manager'];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'company', phone: '', companyName: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  // Lecture 57: Validation
  const validate = () => {
    const e = {};
    if (!form.name || form.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.';
    if (!form.password || form.password.length < 6)  e.password = 'Min 6 characters.';
    if (form.password !== form.confirmPassword)       e.confirmPassword = 'Passwords do not match.';
    if (form.phone && !/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter valid 10-digit Indian phone.';
    return e;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: '' }));
    setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, role: form.role, phone: form.phone, companyName: form.companyName });
      navigate('/dashboard');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ name, label, type = 'text', placeholder }) => (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">{label}</label>
      <input
        type={type} name={name} value={form[name]} onChange={handleChange}
        placeholder={placeholder}
        className={`w-full bg-gray-800 border rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition ${errors[name] ? 'border-red-500' : 'border-gray-700'}`}
      />
      {errors[name] && <p className="text-red-400 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Truck size={20} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-white">RIDO</span>
          </div>
          <p className="text-gray-400 text-sm">Create your account</p>
        </div>

        <div className="bg-gray-900 rounded-2xl border border-gray-800 p-8">
          {apiError && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg px-4 py-3 mb-5 text-sm">{apiError}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <Field name="name"            label="Full Name"      placeholder="Rajinder Singh" />
            <Field name="email"           label="Email"          type="email"    placeholder="you@example.com" />
            <Field name="phone"           label="Phone (optional)" placeholder="9876543210" />
            <Field name="companyName"     label="Company (optional)" placeholder="TransIndia Logistics" />

            {/* Role Select */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Role</label>
              <select name="role" value={form.role} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500">
                {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            <Field name="password"        label="Password"       type="password" placeholder="••••••••" />
            <Field name="confirmPassword" label="Confirm Password" type="password" placeholder="••••••••" />

            <button type="submit" disabled={loading}
              className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 mt-2">
              {loading ? <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Creating...</> : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
