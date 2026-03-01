export default function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="text-4xl font-bold tracking-tight text-white md:text-5xl">{value}</div>
      <div className="mt-2 text-sm text-slate-200">{label}</div>
    </div>
  );
}