import { useState } from 'react';
import { getMatches } from '../services/salesforce.js';
import Table from '../components/Table.jsx';

const defaultSearch = {
  bloodGroup: 'O+',
  organType: 'Kidney',
  availability: 'Available',
  location: 'Hyderabad',
};

const stubRows = [
  ['Aarav Patel', 'O+', 'Kidney', 'Hyderabad', 'Matched'],
  ['Meera Iyer', 'A-', 'Liver', 'Bengaluru', 'Pending'],
];

export default function MatchingPage() {
  const [criteria, setCriteria] = useState(defaultSearch);
  const [matches, setMatches] = useState([]);
  const [message, setMessage] = useState('');

  const runMatch = async (event) => {
    event.preventDefault();
    const result = await getMatches(criteria);
    setMatches(result);

    if (result.length === 0) {
      setMessage('No suitable donor found.');
      return;
    }

    setMessage('Matched donor found. Donor information displayed below.');
  };

  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Donor Matching</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Find the best donor match</h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={runMatch} className="glass-card space-y-4 p-5">
          <h3 className="text-lg font-semibold text-slate-900">Matching criteria</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {Object.keys(defaultSearch).map((key) => (
              <label key={key} className="block text-sm text-slate-600">
                <span className="mb-1 block capitalize">{key}</span>
                <input className="soft-input" value={criteria[key]} onChange={(e) => setCriteria((current) => ({ ...current, [key]: e.target.value }))} />
              </label>
            ))}
          </div>
          <button type="submit" className="btn-primary">Run donor match</button>
          {message ? <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm text-sky-700">{message}</div> : null}
        </form>

        <div className="glass-card p-5">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Match results</h3>
          <Table headers={['Donor', 'Blood Group', 'Organ Type', 'Location', 'Status']} rows={matches.length > 0 ? matches.map((match) => [match.donor, match.bloodGroup, match.organType, match.location, match.status]) : stubRows} />
        </div>
      </div>
    </div>
  );
}
