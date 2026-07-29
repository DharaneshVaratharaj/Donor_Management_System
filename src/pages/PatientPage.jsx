import { useEffect, useMemo, useState } from 'react';
import { Pencil, Search, Trash2 } from 'lucide-react';
import Table from '../components/Table.jsx';
import { createPatient, getPatients } from '../services/salesforce.js';

const defaultForm = {
  patientName: '',
  patientAddress: '',
  age: '',
  gender: 'Male',
  bloodGroupRequired: 'O+',
  requiredOrgan: 'Kidney',
  hospitalName: '',
  hospitalAddress: '',
  doctorName: '',
  phone: '',
  email: '',
  city: '',
  district: '',
  state: '',
  pincode: '',
  emergencyLevel: 'High',
  medicalReport: '',
};

function getInputType(key) {
  if (key === 'age' || key === 'pincode') return 'number';
  if (key === 'email') return 'email';
  if (key === 'phone') return 'tel';
  return 'text';
}

export default function PatientPage() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(defaultForm);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getPatients().then((data) => setPatients(data));
  }, []);

  const filtered = useMemo(() => {
    const lower = search.trim().toLowerCase();
    if (!lower) return patients;
    return patients.filter((patient) => Object.values(patient).some((value) => String(value).toLowerCase().includes(lower)));
  }, [patients, search]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      age: Number(form.age),
    };

    const created = await createPatient(payload);
    setPatients((current) => [...current, { id: Date.now(), ...created.record }]);
    setForm(defaultForm);
    setMessage('Patient details saved successfully.');
  };

  const rows = filtered.map((patient) => [
    patient.patientName,
    patient.patientAddress || patient.address,
    patient.bloodGroupRequired,
    patient.requiredOrgan || patient.organRequired,
    patient.hospitalName,
    patient.hospitalAddress,
    patient.doctorName,
    patient.phone || patient.contactNumber,
    patient.emergencyLevel,
    <div key={patient.id} className="flex gap-2">
      <button type="button" onClick={() => setForm({ ...defaultForm, ...patient })} className="rounded-xl bg-sky-50 p-2 text-sky-700"><Pencil size={16} /></button>
      <button type="button" onClick={() => setPatients((current) => current.filter((item) => item.id !== patient.id))} className="rounded-xl bg-rose-50 p-2 text-rose-700"><Trash2 size={16} /></button>
    </div>,
  ]);

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Patient Module</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Enter patient details and request information</h2>
          </div>
          <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-3 py-2">
            <Search size={16} className="text-slate-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patients" className="bg-transparent text-sm outline-none" />
          </label>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <form onSubmit={handleSubmit} className="glass-card space-y-4 p-5">
          <h3 className="text-lg font-semibold text-slate-900">Create patient profile</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.keys(defaultForm).map((key) => (
              <label key={key} className="block text-sm text-slate-600">
                <span className="mb-1 block capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  type={getInputType(key)}
                  className="soft-input"
                  value={form[key]}
                  onChange={(e) => setForm((current) => ({ ...current, [key]: e.target.value }))}
                />
              </label>
            ))}
          </div>
          {message ? <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div> : null}
          <button type="submit" className="btn-primary">Save patient</button>
        </form>

        <Table headers={['Patient Name', 'Address', 'Blood Group', 'Organ Required', 'Hospital', 'Hospital Address', 'Doctor', 'Phone', 'Emergency', 'Actions']} rows={rows} emptyMessage="No patient records found." />
      </div>
    </div>
  );
}