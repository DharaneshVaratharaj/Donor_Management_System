import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import StatCard from '../components/StatCard.jsx';
import { dashboardStats } from '../services/salesforce.js';

const pieData = [
  { name: 'O+', value: 12 },
  { name: 'A+', value: 8 },
  { name: 'B+', value: 6 },
  { name: 'AB+', value: 4 },
];

const barData = [
  { month: 'Jan', donations: 8, requests: 6 },
  { month: 'Feb', donations: 10, requests: 7 },
  { month: 'Mar', donations: 11, requests: 9 },
  { month: 'Apr', donations: 7, requests: 8 },
  { month: 'May', donations: 12, requests: 11 },
  { month: 'Jun', donations: 13, requests: 10 },
];

const statusData = [
  { name: 'Pending', value: 5 },
  { name: 'Matched', value: 9 },
  { name: 'Rejected', value: 2 },
  { name: 'Completed', value: 7 },
];

const COLORS = ['#0ea5e9', '#14b8a6', '#fb7185', '#f59e0b'];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Admin Dashboard</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Health donation intelligence</h2>
          </div>
          <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
            Emergency request banner: 2 high-priority matches flagged.
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Donors" value={dashboardStats.totalDonors} tone="sky" subtitle="Active donor registry" />
        <StatCard title="Total Patients" value={dashboardStats.totalPatients} tone="rose" subtitle="Open care records" />
        <StatCard title="Blood Requests" value={dashboardStats.bloodRequests} tone="emerald" subtitle="Total blood requests" />
        <StatCard title="Organ Requests" value={dashboardStats.organRequests} tone="amber" subtitle="Organ matching queue" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <div className="glass-card p-4">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Blood Group Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={90} innerRadius={45} fill="#0ea5e9" label>
                  {pieData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4 xl:col-span-2">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Monthly Donations and Requests</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="donations" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
                <Bar dataKey="requests" fill="#14b8a6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass-card p-4">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Request Status</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} layout="vertical" margin={{ left: 18 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis type="category" dataKey="name" />
                <Tooltip />
                <Bar dataKey="value" fill="#fb7185" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-4">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">Donor Availability</h3>
          <div className="space-y-3">
            {['Available', 'On Hold', 'Unavailable'].map((status, index) => (
              <div key={status} className="rounded-2xl bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">{status}</span>
                  <span className="text-sm font-bold text-slate-900">{[14, 3, 2][index]}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-gradient-to-r from-sky-500 to-cyan-400" style={{ width: `${[68, 14, 10][index]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
