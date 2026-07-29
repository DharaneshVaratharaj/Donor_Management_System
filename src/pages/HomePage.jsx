import { Link } from 'react-router-dom';
import { Activity, ClipboardList, HeartPulse, Home, Hospital, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import { useAuth } from '../context/useAuth.js';

const roleCopy = {
  admin: {
    title: 'Admin home',
    text: 'Review the system dashboard, register donors and patients, and coordinate requests from one place.',
  },
  donor: {
    title: 'Donor home',
    text: 'Enter your donor details, keep your availability current, and watch for notifications from care teams.',
  },
  patient: {
    title: 'Patient home',
    text: 'Enter patient details, create a blood request, and track matching progress with hospitals and donors.',
  },
  hospital: {
    title: 'Hospital home',
    text: 'Review hospital coordination tools and support patient request management.',
  },
};

const quickActions = [
  {
    roles: ['admin'],
    to: '/dashboard',
    title: 'Dashboard',
    text: 'View donor, patient, request, and matching statistics.',
    icon: Activity,
  },
  {
    roles: ['admin', 'patient'],
    to: '/patients',
    title: 'Patient Details',
    text: 'Enter patient information, hospital details, blood group, and organ requirement.',
    icon: Stethoscope,
  },
  {
    roles: ['admin', 'donor'],
    to: '/donors',
    title: 'Donor Details',
    text: 'Register donor contact, blood group, organ donor status, and eligibility details.',
    icon: HeartPulse,
  },
  {
    roles: ['admin', 'patient'],
    to: '/requests',
    title: 'Blood Requests',
    text: 'Create and track urgent blood requests for patients.',
    icon: ClipboardList,
  },
  {
    roles: ['admin', 'hospital'],
    to: '/hospital',
    title: 'Hospital',
    text: 'Manage hospital-side coordination and response work.',
    icon: Hospital,
  },
];

const stats = [
  { label: 'Donor profiles', value: 'Ready', icon: Users },
  { label: 'Patient records', value: 'Open', icon: Stethoscope },
  { label: 'Role access', value: 'Secure', icon: ShieldCheck },
];

export default function HomePage() {
  const { authSession } = useAuth();
  const activeRole = authSession.role || 'patient';
  const copy = roleCopy[activeRole] || roleCopy.patient;
  const actions = quickActions.filter((action) => action.roles.includes(activeRole));

  return (
    <div className="space-y-6">
      <section className="glass-card overflow-hidden p-6">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700">
              <Home size={16} /> Home
            </div>
            <h2 className="text-3xl font-bold text-slate-950 md:text-4xl">{copy.title}</h2>
            <p className="mt-3 max-w-2xl text-slate-600">{copy.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {actions.slice(0, 2).map((action) => (
                <Link key={action.to} to={action.to} className={action.to === '/patients' || action.to === '/donors' ? 'btn-primary' : 'btn-secondary'}>
                  <action.icon size={16} className="mr-2" />
                  {action.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-2xl border border-slate-100 bg-white/80 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-slate-500">{item.label}</span>
                    <Icon size={18} className="text-sky-600" />
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-900">{item.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.to} to={action.to} className="glass-card block p-5 transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{action.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{action.text}</p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}