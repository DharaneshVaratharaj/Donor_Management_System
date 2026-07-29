import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Eye, Filter, Pencil, Search, Trash2 } from 'lucide-react';
import Table from '../components/Table.jsx';
import { checkDonorEligibility, createDonor, deleteDonor, getDonors, updateDonor } from '../services/salesforce.js';
import { useAuth } from '../context/useAuth.js';

const defaultForm = {
  name: '',
  age: '',
  weight: '',
  gender: 'Male',
  bloodGroup: 'O+',
  organDonor: 'Yes',
  organType: 'Kidney',
  phoneNumber: '',
  email: '',
  address: '',
  city: '',
  district: '',
  state: '',
  pincode: '',
  latitude: '',
  longitude: '',
  emergencyContact: '',
  lastDonationDate: '',
  availabilityStatus: 'Available',
  medicalConditions: '',
  healthCertificate: '',
  governmentId: '',
};

export default function DonorPage() {
  const { authSession } = useAuth();
  const showRecords = authSession.role === 'admin';
  const [donors, setDonors] = useState([]);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('name');
  const [form, setForm] = useState(defaultForm);
  const [editingId, setEditingId] = useState(null);
  const [eligibilityMessage, setEligibilityMessage] = useState('');

  useEffect(() => {
    if (showRecords) {
      getDonors().then((data) => setDonors(data));
    }
  }, [showRecords]);

  const filtered = useMemo(() => {
    const lower = search.trim().toLowerCase();
    return [...donors]
      .filter((donor) => {
        if (!lower) return true;
        return Object.values(donor).some((value) => String(value).toLowerCase().includes(lower));
      })
      .sort((a, b) => String(a[sortKey]).localeCompare(String(b[sortKey])));
  }, [donors, search, sortKey]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = { ...form, age: Number(form.age), weight: Number(form.weight) };
    const { isEligible, message } = checkDonorEligibility(payload);

    if (!isEligible) {
      setEligibilityMessage(message);
      return;
    }

    setEligibilityMessage(`${message} Donor details saved successfully.`);

    if (editingId) {
      const updated = await updateDonor(editingId, payload);
      setDonors((current) => current.map((item) => (item.id === editingId ? { ...item, ...updated.record } : item)));
      setEditingId(null);
    } else {
      const created = await createDonor(payload);
      setDonors((current) => [...current, { id: Date.now(), ...created.record }]);
    }

    setForm(defaultForm);
  };

  const handleDelete = async (id) => {
    await deleteDonor(id);
    setDonors((current) => current.filter((item) => item.id !== id));
  };

  const rows = filtered.map((donor) => [
    donor.name,
    donor.age,
    donor.gender,
    donor.bloodGroup,
    donor.organDonor,
    donor.organType,
    donor.phoneNumber,
    donor.city,
    donor.availabilityStatus,
    <div key={donor.id} className="flex gap-2">
      <button type="button" onClick={() => { setForm({ ...defaultForm, ...donor }); setEditingId(donor.id); }} className="rounded-xl bg-sky-50 p-2 text-sky-700"><Pencil size={16} /></button>
      <button type="button" onClick={() => handleDelete(donor.id)} className="rounded-xl bg-rose-50 p-2 text-rose-700"><Trash2 size={16} /></button>
      <button type="button" className="rounded-xl bg-emerald-50 p-2 text-emerald-700"><Eye size={16} /></button>
    </div>,
  ]);

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Donor Module</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Donor registration and eligibility</h2>
          </div>
          {showRecords ? (
            <div className="flex gap-2">
              <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 px-3 py-2">
                <Search size={16} className="text-slate-400" />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search donors" className="bg-transparent text-sm outline-none" />
              </label>
              <button type="button" onClick={() => setSortKey('name')} className="btn-secondary">
                <ArrowUpDown size={16} className="mr-2" /> Sort
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div className={showRecords ? 'grid gap-6 xl:grid-cols-[0.9fr_1.1fr]' : 'grid gap-6'}>
        <form onSubmit={handleSubmit} className="glass-card space-y-4 p-5">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-sky-600" />
            <h3 className="text-lg font-semibold text-slate-900">{editingId ? 'Edit donor' : 'Add donor'}</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {Object.entries(defaultForm).map(([key]) => (
              <label key={key} className="block text-sm text-slate-600">
                <span className="mb-1 block capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                <input
                  type={key === 'age' || key === 'weight' || key === 'pincode' ? 'number' : key === 'lastDonationDate' ? 'date' : 'text'}
                  className="soft-input"
                  value={form[key]}
                  onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                />
              </label>
            ))}
          </div>
          <div className={`rounded-2xl px-4 py-3 text-sm ${eligibilityMessage.includes('eligible') || eligibilityMessage.includes('saved') ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
            {eligibilityMessage || 'Eligibility rules: age 18+, weight 55kg+, and 3 months after last blood donation.'}
          </div>
          <button type="submit" className="btn-primary">{editingId ? 'Update donor' : 'Create donor'}</button>
        </form>

        {showRecords ? (
          <div className="space-y-4">
            <Table
              headers={['Name', 'Age', 'Gender', 'Blood Group', 'Organ Donor', 'Organ Type', 'Phone', 'City', 'Availability', 'Action']}
              rows={rows}
              emptyMessage="No donor records found."
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}