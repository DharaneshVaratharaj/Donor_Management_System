import { Camera, Lock, UserRound } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Profile</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">User profile settings</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-card p-6 text-center">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-sky-600 to-cyan-500 text-white">
            <UserRound size={44} />
          </div>
          <h3 className="mt-4 text-xl font-bold text-slate-900">Dr. Ayesha Verma</h3>
          <p className="text-slate-500">Admin • Blood & Organ Donor Manager</p>
          <button type="button" className="btn-secondary mt-5">
            <Camera size={16} className="mr-2" /> Change photo
          </button>
        </div>

        <div className="glass-card p-5 space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Personal details</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="soft-input" value="Ayesha Verma" readOnly />
            <input className="soft-input" value="admin@dms.local" readOnly />
            <input className="soft-input" value="+91 90000 00000" readOnly />
            <input className="soft-input" value="Hyderabad" readOnly />
          </div>
          <div className="flex gap-3">
            <button type="button" className="btn-primary">Edit profile</button>
            <button type="button" className="btn-secondary">
              <Lock size={16} className="mr-2" /> Change password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
