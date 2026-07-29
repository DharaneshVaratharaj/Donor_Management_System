import { BellRing } from 'lucide-react';
import Table from '../components/Table.jsx';
import { notifications } from '../services/salesforce.js';

const rows = notifications.map((item) => [item, 'Active', 'Delivered']);

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <div className="flex items-center gap-3">
          <BellRing className="text-sky-600" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Notifications</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Notification center</h2>
          </div>
        </div>
      </div>

      <div className="glass-card p-5">
        <Table headers={['Event', 'Channel', 'Status']} rows={rows} emptyMessage="No notifications to display." />
      </div>
    </div>
  );
}
