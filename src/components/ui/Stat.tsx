export default function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-400/15 blur-2xl" />
      <div className="text-4xl font-bold tracking-tight text-white md:text-5xl">{value}</div>
      <div className="mt-2 text-sm text-slate-200">{label}</div>
    </div>
  );
}
