import PageTitle from "@/components/ui/PageTitle";

export default function PlaceholderPage({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <>
      <PageTitle title={title} subtitle={subtitle} badge="Section Update" />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            Content pending
          </div>
          <p className="mt-3 text-sm text-slate-700">
            Paste approved content for this section. Keep it aligned to NICSI CoE governance standards and the public
            portal scope.
          </p>
        </div>
      </main>
    </>
  );
}
