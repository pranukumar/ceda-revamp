import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import { SITE } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Home",
  description: "CEDA under NICSI supports analytics adoption for government through structured offerings, lifecycle approach, and service models.",
  path: "/",
});

const CORE_STRENGTHS = [
  "Extensive domain knowledge",
  "Deep understanding of government processes and functioning",
  "Managed service delivery capability",
  "Quick response to Government requirements",
  "Wide and deep reach within government",
  "Strong infrastructure setup and operations experience",
];

const FOCUS_AREAS = [
  "Define analytic needs",
  "Identify required datasets",
  "Enable data access planning",
  "Build analytics solutions",
  "Support secure data sharing",
  "Integrate departmental data silos",
];

const APPROACH_STAGES = [
  "Determine Business Objectives",
  "Data Understanding",
  "Data Preparation",
  "Modelling",
  "Evaluation",
  "Deployment",
];

const SERVICE_MODEL_HIGHLIGHTS = [
  "Analytics Solution",
  "Deployment (Department SDC / NICSI Cloud)",
  "Standard Support",
  "Premium Support",
];

function HomeIcon({ kind }: { kind: "strength" | "focus" | "approach" | "service" | "ecosystem" | "about" }) {
  if (kind === "strength") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "focus") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (kind === "approach") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 19V5h14" stroke="currentColor" strokeWidth="2" />
        <circle cx="8" cy="15" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "service") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="11" width="10" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="17" width="13" height="3" rx="1.5" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "ecosystem") {
    return (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
        <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="19" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
        <path d="M7 12h3M14 12h3" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
      <path d="M5 20c1.2-3.3 4-5 7-5s5.8 1.7 7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_320px_at_90%_0%,rgba(37,99,235,0.3),transparent_55%),radial-gradient(700px_280px_at_0%_100%,rgba(20,184,166,0.22),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 mesh-panel opacity-10" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-slate-100">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              {SITE.coeLabel}
            </div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">{SITE.title}</h1>
            <p className="mt-4 text-xl text-slate-200 md:text-2xl">{SITE.tagline}</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-slate-200">
              CEDA has been established under NICSI as a joint initiative of NIC and NICSI to support adoption of data
              analytics and machine learning in government use cases.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100"
              >
                About CEDA
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-slate-500 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="mesh-panel rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
              <div className="text-sm font-semibold text-white">Verified Core Areas</div>
              <div className="mt-4 space-y-3">
                {[
                  "Why CEDA and institutional strengths",
                  "Official service offerings",
                  "CRISP-DM based project lifecycle",
                  "Data ecosystem dimensions and value escalator",
                  "Service models for departments",
                ].map((label) => (
                  <div key={label} className="rounded-xl border border-white/20 bg-slate-950/50 px-4 py-3 text-sm text-slate-100">
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Verified Public Sections"
        subtitle="These pages are refreshed using official source material and structured for faster understanding."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="About Us" desc="Institutional context and need for a dedicated analytics centre." href="/about" icon={<HomeIcon kind="about" />} />
          <Card title="Why CEDA" desc="Official rationale and strategic strengths of NIC/NICSI for CEDA." href="/why-ceda" icon={<HomeIcon kind="strength" />} />
          <Card title="Our Offerings" desc="Department support actions and offering categories." href="/offerings" icon={<HomeIcon kind="focus" />} />
          <Card title="Our Approach" desc="Lifecycle methodology across six analytics stages." href="/approach" icon={<HomeIcon kind="approach" />} />
          <Card title="Data Analytics EcoSystem" desc="Traditional vs big data and analytics value escalator." href="/ecosystem" icon={<HomeIcon kind="ecosystem" />} />
          <Card title="Service Models" desc="Solution, deployment, standard support and premium support." href="/service-models" icon={<HomeIcon kind="service" />} />
        </div>
      </Section>

      <Section variant="muted" title="Strengths and Focus Areas" subtitle="High-level highlights consolidated from official pages.">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
            <h3 className="text-base font-semibold text-slate-900">Our Strengths</h3>
            <ul className="mt-4 space-y-2">
              {CORE_STRENGTHS.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
            <h3 className="text-base font-semibold text-slate-900">Focus Areas</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {FOCUS_AREAS.map((item) => (
                <div key={item} className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Delivery Snapshot" subtitle="Approach and service model summary for quick reference.">
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-8">
            <h3 className="text-base font-semibold text-slate-900">Approach Lifecycle (6 Stages)</h3>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3">
              {APPROACH_STAGES.map((stage, idx) => (
                <div key={stage} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                  <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[11px] font-bold text-white">
                    {idx + 1}
                  </span>
                  {stage}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-4">
            <h3 className="text-base font-semibold text-slate-900">Service Model Highlights</h3>
            <ul className="mt-4 space-y-2">
              {SERVICE_MODEL_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section
        variant="muted"
        title="Additional Sections (Content in Progress)"
        subtitle="These sections remain available and will continue to show placeholder style until approved content is published."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Standards" desc="Standards repository page (content in progress)." href="/standards" />
          <Card title="Architecture" desc="Architecture page (content in progress)." href="/architecture" />
          <Card title="Engagement Model" desc="Engagement details page (content in progress)." href="/engagement" />
          <Card title="Case Studies" desc="Case studies and outcomes page (content in progress)." href="/case-studies" />
          <Card title="Capacity Building" desc="Capacity-building page (content in progress)." href="/capacity-building" />
          <Card title="Knowledge Hub" desc="Knowledge resources page (content in progress)." href="/knowledge-hub" />
        </div>
      </Section>
    </main>
  );
}
