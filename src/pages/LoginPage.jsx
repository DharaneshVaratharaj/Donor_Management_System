import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse, ShieldCheck, Hospital, Stethoscope, KeyRound, LockKeyhole, CheckCircle2 } from 'lucide-react';
import { roleCredentials } from '../services/salesforce.js';
import { useAuth } from '../context/useAuth.js';

const roleDetails = {
  admin: { label: 'Admin', icon: ShieldCheck },
  donor: { label: 'Donor', icon: HeartPulse },
  patient: { label: 'Patient', icon: Stethoscope },
  hospital: { label: 'Hospital', icon: Hospital },
};

export default function LoginPage() {
  const [role, setRole] = useState('admin');
  const [username, setUsername] = useState(roleCredentials.admin.username);
  const [password, setPassword] = useState(roleCredentials.admin.password);
  const [rememberMe, setRememberMe] = useState(true);
  const [showReset, setShowReset] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const { setAuthSession } = useAuth();
  const navigate = useNavigate();

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setUsername(roleCredentials[nextRole]?.username || '');
    setPassword(roleCredentials[nextRole]?.password || '');
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const expected = roleCredentials[role];

    if (!expected || username !== expected.username || password !== expected.password) {
      setError('Incorrect credentials. Use the demo account for the selected role.');
      return;
    }

    if (rememberMe) {
      window.localStorage.setItem('remembered-role', role);
    }

    setAuthSession({ username, role, token: `${role}-${Date.now()}` });

    navigate('/home');
  };

  const CurrentIcon = roleDetails[role].icon;

  return (
    <div className="grid min-h-screen w-full grid-cols-1 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.28),_transparent_40%),radial-gradient(circle_at_top_right,_rgba(244,63,94,0.22),_transparent_35%),linear-gradient(135deg,_#f8fbff,_#eef6ff,_#fdf2f8)] lg:grid-cols-[1.1fr_0.9fr]">
      <div className="bg-gradient-to-br from-sky-700 via-cyan-600 to-emerald-500 p-8 text-white">
          <div className="mb-8 flex items-center gap-3">
            <HeartPulse size={28} />
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-sky-100">Healthcare Match</p>
              <h1 className="text-2xl font-semibold">Blood & Organ Donor Management</h1>
            </div>
          </div>
          <div className="space-y-4 text-sky-50/90">
            <p className="text-lg font-medium">Secure, mobile-friendly, role-based donor coordination for hospitals, donors, and patients.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {Object.entries(roleDetails).map(([roleKey, details]) => {
                const Icon = details.icon;
                const active = roleKey === role;
                return (
                  <button
                    key={roleKey}
                    type="button"
                    onClick={() => handleRoleChange(roleKey)}
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      active ? 'border-white bg-white/20' : 'border-white/30 bg-white/5'
                    }`}
                  >
                    <Icon className="mb-2" size={18} />
                    <div className="text-sm font-semibold">{details.label}</div>
                  </button>
                );
              })}
            </div>
          </div>
      </div>

      <div className="p-8">
          <div className="mb-6 flex items-center gap-3 text-slate-700">
            <CurrentIcon size={22} />
            <div>
              <h2 className="text-2xl font-bold">{roleDetails[role].label} login</h2>
              <p className="text-sm text-slate-500">JWT-ready authentication layout with remember me and password recovery.</p>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Role</span>
              <select value={role} onChange={(event) => handleRoleChange(event.target.value)} className="soft-input">
                <option value="admin">Admin</option>
                <option value="donor">Donor</option>
                <option value="patient">Patient</option>
                <option value="hospital">Hospital</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Username</span>
              <input className="soft-input" value={username} onChange={(e) => setUsername(e.target.value)} />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-600">Password</span>
              <input type="password" className="soft-input" value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>

            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                Remember Me
              </label>
              <button type="button" onClick={() => setShowReset((value) => !value)} className="text-sky-700">Forgot Password</button>
            </div>

            {showReset ? (
              <div className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><LockKeyhole size={16} /> Reset Password</div>
                <div className="mt-3 space-y-3">
                  <button type="button" onClick={() => setOtpSent(true)} className="btn-secondary w-full">Send OTP</button>
                  {otpSent ? (
                    <>
                      <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="Enter OTP" className="soft-input" />
                      <button type="button" className="btn-primary w-full">Verify OTP</button>
                    </>
                  ) : null}
                </div>
              </div>
            ) : null}

            {error ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</div> : null}

            <button type="submit" className="btn-primary w-full">Access {roleDetails[role].label} Portal</button>
          </form>
        </div>

    </div>
  );
}
