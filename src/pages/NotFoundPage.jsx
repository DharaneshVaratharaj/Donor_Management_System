import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="glass-card max-w-lg p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">404</p>
        <h1 className="mt-4 text-4xl font-bold text-slate-900">Page not found</h1>
        <p className="mt-3 text-slate-500">The requested route is unavailable. You can return to the dashboard securely.</p>
        <Link to="/dashboard" className="btn-primary mt-8">Back to dashboard</Link>
      </div>
    </div>
  );
}
