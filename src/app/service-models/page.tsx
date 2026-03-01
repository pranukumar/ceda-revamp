import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Service Models",
  description: "Official CEDA service model options for solution build, deployment, and support.",
  path: "/service-models",
});

const STANDARD_SUPPORT = [
  "Manage solution availability on a 24x7 basis.",
  "Provide one-time training to concerned end-users.",
  "Provide support professional for up to six months to assist usage and issue coordination.",
];

export default function ServiceModelsPage() {
  return (
    <>
      <PageTitle
        title="Service Models"
        subtitle="Official service modes that departments can choose based on requirement, deployment preference, and support needs."
        badge="Delivery Model"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">1</div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">Analytics Solution</h2>
            <p className="mt-2 text-sm text-slate-700">
              Solutions are built based on department requirements. Cost depends on scope and tool choice.
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Open-source based implementations avoid tool license costs, while proprietary tool choices include
              applicable licensing costs.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">2</div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">Deployment</h2>
            <p className="mt-2 text-sm text-slate-700">After build, departments can choose one of two hosting options:</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
                <span>Department / State Data Centre (SDC)</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
                <span>NICSI cloud (as per applicable policy pricing)</span>
              </li>
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">3</div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">Standard Support</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {STANDARD_SUPPORT.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-slate-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">4</div>
            <h2 className="mt-4 text-base font-semibold text-slate-900">Premium Support</h2>
            <p className="mt-2 text-sm text-slate-700">
              Premium support is available through annual subscription and covers additions/modifications to analytics
              solutions as per mutually agreed timelines.
            </p>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          <h2 className="text-base font-semibold text-slate-900">Important Operational Note</h2>
          <p className="mt-2">
            Whether deployed in department/state premises or NICSI premises, credentials to data stores used by the
            analytics solution remain with the department.
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          Source reference:{" "}
          <Link
            href="https://ceda.gov.in/service-models.html"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-slate-900 underline"
          >
            ceda.gov.in/service-models.html
          </Link>
        </section>
      </main>
    </>
  );
}
