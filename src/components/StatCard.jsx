export default function StatCard({ title, value, tone = 'sky', subtitle }) {
  const toneClasses = {
    sky: 'from-sky-500 to-cyan-400',
    rose: 'from-rose-500 to-pink-400',
    emerald: 'from-emerald-500 to-teal-400',
    amber: 'from-amber-500 to-orange-400',
  };

  return (
    <div className="glass-card overflow-hidden p-4">
      <div className={`mb-3 h-1.5 rounded-full bg-gradient-to-r ${toneClasses[tone]}`} />
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <h3 className="mt-2 text-3xl font-bold text-slate-900">{value}</h3>
      {subtitle ? <p className="mt-2 text-sm text-slate-500">{subtitle}</p> : null}
    </div>
  );
}
