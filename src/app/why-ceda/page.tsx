import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Why CEDA",
  description: "Why CEDA was established and the strengths and focus areas identified for government analytics enablement.",
  path: "/why-ceda",
});

const STRENGTHS = [
  "Extensive domain knowledge.",
  "Deep understanding of government processes and functioning.",
  "Ability to provide offerings as managed services.",
  "Ability to quickly respond to Government requirements.",
  "Wide and deep reach within government.",
  "Extensive experience in establishing and managing infrastructure.",
];

const FOCUS_AREAS = [
  "Define departmental analytic needs.",
  "Identify datasets required for those analytic needs.",
  "Determine access to relevant data sources within and outside government.",
  "Build required data analytics solutions.",
  "Enable secure data sharing mechanisms.",
  "Integrate departmental data silos for whole-of-government analytics.",
];

function StrengthIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FocusIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="2.5" fill="currentColor" />
    </svg>
  );
}

export default function WhyCedaPage() {
  return (
    <>
      <PageTitle
        title="Why CEDA"
        subtitle="Deep-scan summary of the official rationale, strengths, and operational focus areas."
        badge="Strategic Rationale"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Why CEDA was established</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            NIC as a premier ICT solution provider to Government and NICSI as a trusted implementation partner have
            jointly established the Centre of Excellence for Data Analytics (CEDA). The objective is to support
            government departments in unlocking the potential of governance data and improving outcomes through
            analytics.
          </p>
          <div className="tricolor-rule mt-4 h-1 w-full rounded-full" />
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-12">
          <article className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                S
              </span>
              Our Strengths
            </div>

            <ul className="mt-4 space-y-3">
              {STRENGTHS.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                    <StrengthIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-white">
                F
              </span>
              Focus Areas
            </div>

            <ul className="mt-4 space-y-3">
              {FOCUS_AREAS.map((item) => (
                <li key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <FocusIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          <p>
            Source references used for this page:{" "}
            <Link href="https://ceda.gov.in/why-ceda.html" className="font-semibold underline" target="_blank" rel="noreferrer">
              why-ceda.html
            </Link>
            {" "}and{" "}
            <Link href="https://ceda.gov.in/our-offerings.html" className="font-semibold underline" target="_blank" rel="noreferrer">
              our-offerings.html
            </Link>
            .
          </p>
        </section>
      </main>
    </>
  );
}
