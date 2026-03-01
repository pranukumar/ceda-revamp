import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";
import { STANDARDS } from "@/content/standards";

export const metadata: Metadata = {
  title: "Standards",
  description: `${SITE.title} — National standards and frameworks`,
};

function StatusPill({ status }: { status: "Draft" | "Published" | "Under Review" }) {
  const cls =
    status === "Published"
      ? "border border-slate-200 bg-white text-slate-900"
      : status === "Under Review"
      ? "border border-slate-200 bg-slate-50 text-slate-900"
      : "border border-slate-200 bg-slate-50 text-slate-700";

  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>{status}</span>;
}

export default function StandardsPage() {
  return (
    <>
      <PageTitle
        title="National Standards & Frameworks"
        subtitle="Versioned documents for reuse, compliance, and repeatable execution across departments."
      />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">How to use</div>
          <p className="mt-2 text-sm text-slate-700">
            Departments should align analytics initiatives with these standards and reference architectures. Download
            links will be published once documents are approved for public release.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {STANDARDS.map((doc) => (
            <div key={doc.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-base font-semibold text-slate-900">{doc.title}</h2>
                <StatusPill status={doc.status} />
              </div>

              <p className="mt-2 text-sm text-slate-700">{doc.summary}</p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-700">
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                  Version: <span className="font-semibold">{doc.version}</span>
                </span>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1">
                  Last updated: <span className="font-semibold">{doc.lastUpdated}</span>
                </span>
              </div>

              <div className="mt-5">
                {doc.downloadHref ? (
                  <a
                    className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                    href={doc.downloadHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download PDF →
                  </a>
                ) : (
                  <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">
                    Download pending approval
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          <div className="font-semibold text-slate-900">Publication & Versioning</div>
          <p className="mt-2">
            Each document will maintain version history and change logs. Published standards will be archived and
            referenced in implementations to ensure auditability and governance consistency.
          </p>
        </div>
      </main>
    </>
  );
}