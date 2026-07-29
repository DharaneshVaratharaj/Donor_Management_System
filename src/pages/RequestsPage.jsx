import { useState } from 'react';
import { createRequest } from '../services/salesforce.js';
import Table from '../components/Table.jsx';

const initialRequest = {
  bloodGroup: 'O+',
  quantity: 1,
  hospital: 'Apollo Hospitals',
  emergency: 'High',
  requestDate: new Date().toISOString().slice(0, 10),
  status: 'Pending',
};

const demoRows = [
  ['O+', 2, 'Apollo Hospitals', 'High', '2026-07-18', 'Pending'],
  ['A-', 1, 'Fortis', 'Medium', '2026-07-17', 'Matched'],
  ['AB+', 3, 'Care Hospitals', 'Low', '2026-07-16', 'Rejected'],
];

export default function RequestsPage() {
  const [form, setForm] = useState(initialRequest);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    await createRequest(form);
    setSubmitted(true);
    setForm(initialRequest);
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Blood Request Module</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Create and track blood requests</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="glass-card space-y-4 p-5">
          <h3 className="text-lg font-semibold text-slate-900">New blood request</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.keys(initialRequest).filter((key) => key !== 'status').map((key) => (
              <label key={key} className="block text-sm text-slate-600">
                <span className="mb-1 block capitalize">{key}</span>
                <input className="soft-input" value={form[key]} onChange={(e) => setForm((current) => ({ ...current, [key]: e.target.value }))} />
              </label>
            ))}
          </div>
          <button type="submit" className="btn-primary">Submit request</button>
          {submitted ? <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">Blood request created successfully.</div> : null}
        </form>

        <div className="glass-card p-5">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Request status overview</h3>
          <Table headers={['Blood Group', 'Quantity', 'Hospital', 'Emergency', 'Request Date', 'Status']} rows={demoRows} />
        </div>
      </div>
    </div>
  );
}
