export default function Toast({ message, tone = 'sky' }) {
  const tones = {
    sky: 'bg-sky-600 text-white',
    rose: 'bg-rose-600 text-white',
    emerald: 'bg-emerald-600 text-white',
  };

  return (
    <div className={`rounded-2xl px-4 py-3 text-sm font-medium shadow-lg ${tones[tone]}`}>
      {message}
    </div>
  );
}
