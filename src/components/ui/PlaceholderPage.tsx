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
      <PageTitle title={title} subtitle={subtitle} />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">Content pending</p>
          <p className="mt-2 text-sm text-slate-700">
            Paste approved content for this section. Keep it aligned to NICSI CoE governance standards and the public
            portal scope.
          </p>
        </div>
      </main>
    </>
  );
}