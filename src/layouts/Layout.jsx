import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Bell, ClipboardList, FileBarChart2, HeartPulse, Home, Hospital, LayoutGrid, LogOut, Settings, Shuffle, UserRound, Users } from 'lucide-react';
import { useAuth } from '../context/useAuth.js';

const adminLinks = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/donors', label: 'Donors', icon: Users },
  { to: '/patients', label: 'Patients', icon: UserRound },
  { to: '/requests', label: 'Requests', icon: ClipboardList },
  { to: '/matching', label: 'Matching', icon: Shuffle },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/reports', label: 'Reports', icon: FileBarChart2 },
  { to: '/hospital', label: 'Hospital', icon: Hospital },
  { to: '/profile', label: 'Profile', icon: HeartPulse },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const donorLinks = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/donors', label: 'Donor Details', icon: Users },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/profile', label: 'Profile', icon: HeartPulse },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const patientLinks = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/patients', label: 'Patient Details', icon: UserRound },
  { to: '/requests', label: 'Blood Requests', icon: ClipboardList },
  { to: '/matching', label: 'Matching', icon: Shuffle },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/profile', label: 'Profile', icon: HeartPulse },
  { to: '/settings', label: 'Settings', icon: Settings },
];

const hospitalLinks = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/hospital', label: 'Hospital', icon: Hospital },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/profile', label: 'Profile', icon: HeartPulse },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Layout() {
  const { authSession, setAuthSession } = useAuth();
  const navigate = useNavigate();

  const links = authSession.role === 'admin'
    ? adminLinks
    : authSession.role === 'donor'
      ? donorLinks
      : authSession.role === 'hospital'
        ? hospitalLinks
        : patientLinks;

  const handleLogout = () => {
    setAuthSession({ username: '', role: '', token: '' });
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950/5 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-4 p-3 md:p-5">
        <aside className="glass-card hidden min-w-[260px] animate-[pulse_8s_ease-in-out_infinite] flex-col justify-between p-4 lg:flex">
          <div>
            <div className="mb-6 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-sky-600 to-cyan-500 p-3 text-white shadow-lg shadow-sky-500/20">
              <HeartPulse size={24} />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-sky-100">Blood & Organ</p>
                <h1 className="text-lg font-bold">Donor Platform</h1>
              </div>
            </div>

            <nav className="space-y-2">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-sky-700'
                    }`
                  }
                >
                  <Icon size={18} />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="rounded-2xl bg-slate-100/80 p-3">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Signed in as</p>
            <p className="mt-1 text-base font-semibold text-slate-800">{authSession.username || 'Guest'}</p>
            <p className="text-sm capitalize text-slate-500">{authSession.role || 'visitor'}</p>
            <button type="button" onClick={handleLogout} className="btn-secondary mt-3 w-full">
              <LogOut size={16} className="mr-2" />
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 rounded-[28px] p-1 md:p-2">
          <Outlet />
        </main>
      </div>
    </div>
  );
}