export default function HospitalDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Hospital Module</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Hospital registration, verification, and emergency coordination</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="glass-card p-4"><p className="text-sm text-slate-500">Total Patients</p><h3 className="text-2xl font-bold text-slate-900">142</h3></div>
        <div className="glass-card p-4"><p className="text-sm text-slate-500">Active Requests</p><h3 className="text-2xl font-bold text-slate-900">24</h3></div>
        <div className="glass-card p-4"><p className="text-sm text-slate-500">Emergency Cases</p><h3 className="text-2xl font-bold text-slate-900">6</h3></div>
        <div className="glass-card p-4"><p className="text-sm text-slate-500">Matched Donors</p><h3 className="text-2xl font-bold text-slate-900">19</h3></div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <form className="glass-card space-y-4 p-5">
          <h3 className="text-lg font-semibold text-slate-900">Hospital Registration</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {['Hospital Name', 'Hospital ID', 'Address', 'District', 'State', 'Phone', 'Email', 'Emergency Contact', 'Number of Beds', 'Blood Bank Available', 'ICU Available', 'Organ Transplant Facility'].map((field) => (
              <label key={field} className="block text-sm text-slate-600">
                <span className="mb-1 block">{field}</span>
                <input className="soft-input" placeholder={field} />
              </label>
            ))}
          </div>
          <button type="button" className="btn-primary">Register Hospital</button>
        </form>

        <div className="glass-card p-5">
          <h3 className="text-lg font-semibold text-slate-900">Hospital Operations</h3>
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-slate-50 p-3">Approve Requests</div>
            <div className="rounded-2xl bg-slate-50 p-3">View Nearby Donors</div>
            <div className="rounded-2xl bg-slate-50 p-3">Manage Patients</div>
            <div className="rounded-2xl bg-slate-50 p-3">Generate Reports</div>
          </div>
        </div>
      </div>
    </div>
  );
}
