import { FileDown } from 'lucide-react';
import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';

const exportCsv = () => {
  const csv = 'Metric,Value\nDonors,12\nPatients,6\nBlood Requests,20\nMatched,9';
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'donor_report.csv';
  link.click();
  URL.revokeObjectURL(url);
};

const exportExcel = () => {
  const sheetData = [
    ['Metric', 'Value'],
    ['Donors', 12],
    ['Patients', 6],
    ['Blood Requests', 20],
    ['Matched', 9],
  ];
  const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Summary');
  XLSX.writeFile(workbook, 'donor_report.xlsx');
};

const exportPdf = () => {
  const doc = new jsPDF();
  doc.text('Donor Management Report', 18, 18);
  doc.text('Donors: 12', 18, 36);
  doc.text('Patients: 6', 18, 48);
  doc.save('donor_report.pdf');
};

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-600">Reports</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">Export donor analytics</h2>
      </div>

      <div className="glass-card p-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <button type="button" onClick={exportPdf} className="btn-primary"><FileDown size={16} className="mr-2" /> Download PDF</button>
          <button type="button" onClick={exportExcel} className="btn-secondary"><FileDown size={16} className="mr-2" /> Download Excel</button>
          <button type="button" onClick={exportCsv} className="btn-secondary"><FileDown size={16} className="mr-2" /> Download CSV</button>
        </div>
      </div>
    </div>
  );
}
