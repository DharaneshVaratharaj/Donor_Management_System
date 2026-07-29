import { MoonStar, Globe2, BellRing } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Settings</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Application preferences</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-card p-5">
          <div className="mb-3 flex items-center gap-2 text-slate-900"><MoonStar size={18} /> Dark mode</div>
          <label className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"><span>Enable dark mode</span><input type="checkbox" /></label>
        </div>
        <div className="glass-card p-5">
          <div className="mb-3 flex items-center gap-2 text-slate-900"><Globe2 size={18} /> Language selector</div>
          <select className="soft-input">
            <option>English</option>
            <option>Hindi</option>
            <option>Kannada</option>
          </select>
        </div>
        <div className="glass-card p-5">
          <div className="mb-3 flex items-center gap-2 text-slate-900"><BellRing size={18} /> Notification settings</div>
          <label className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"><span>Email alerts</span><input type="checkbox" defaultChecked /></label>
        </div>
      </div>
    </div>
  );
}
