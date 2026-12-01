// ============================================================
// Lecture 55: Loading & Error State Components (Reusable)
// Lecture 58-59: Reusable Components, Best Practices
// ============================================================

// Loading Spinner
export function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}

// Error Alert
export function ErrorAlert({ message, onRetry }) {
  return (
    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 flex items-start gap-4">
      <span className="text-red-400 text-xl">⚠️</span>
      <div className="flex-1">
        <p className="text-red-300 font-medium">Something went wrong</p>
        <p className="text-red-400/70 text-sm mt-1">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-3 px-4 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg text-sm transition-colors"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}

// Status Badge — Lecture 49: Conditional Rendering
export function StatusBadge({ status }) {
  const styles = {
    available:   'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    'en-route':  'bg-blue-500/20 text-blue-400 border-blue-500/30',
    maintenance: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    charging:    'bg-purple-500/20 text-purple-400 border-purple-500/30',
    'In-Transit':'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Completed:   'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    Cancelled:   'bg-red-500/20 text-red-400 border-red-500/30',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || 'bg-gray-700 text-gray-300 border-gray-600'}`}>
      {status}
    </span>
  );
}

// Stat Card — Reusable (Lecture 58-59)
export function StatCard({ label, value, icon, color = 'emerald' }) {
  const colors = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    blue:    'bg-blue-500/10 text-blue-400 border-blue-500/20',
    purple:  'bg-purple-500/10 text-purple-400 border-purple-500/20',
    yellow:  'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  };
  return (
    <div className={`rounded-xl border p-5 ${colors[color]}`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-2xl font-bold text-white">{value ?? '—'}</p>
      <p className="text-sm mt-1 opacity-70">{label}</p>
    </div>
  );
}
