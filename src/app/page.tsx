import Link from "next/link";
import { SITE } from "@/content/site";
import Section from "@/components/ui/Section";
import Card from "@/components/ui/Card";
import Stat from "@/components/ui/Stat";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* HERO */}
      <section className="surface-dark">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-widest text-slate-200">{SITE.coeLabel}</p>

            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">{SITE.title}</h1>
            <p className="mt-4 text-xl text-slate-200 md:text-2xl">{SITE.tagline}</p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200">
              National standards, reference architectures, and execution support to enable data-driven governance
              across ministries and departments.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100"
              >
                Request Analytics Support
              </Link>

              <Link
                href="/standards"
                className="rounded-md border border-slate-700 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-900"
              >
                Download Frameworks
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 text-xs text-slate-200 md:max-w-xl">
              <div className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
                NICSI branded CoE • MeitY ecosystem
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
                Standards • Architecture • Execution
              </div>
            </div>
          </div>

          {/* Visual Block */}
          <div className="md:col-span-5">
            <div className="h-full rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-6">
              <div className="text-sm font-semibold text-slate-100">National Enterprise Data Stack</div>
              <div className="mt-4 space-y-3 text-sm text-slate-200">
                {[
                  "Data Ingestion & Integration",
                  "Lakehouse / Storage Layer",
                  "Processing & Analytics",
                  "BI / Dashboards",
                  "AI-ready Enablement",
                  "Governance & Security Controls",
                ].map((x) => (
                  <div key={x} className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-3">
                    {x}
                  </div>
                ))}
              </div>

              <Link href="/architecture" className="mt-6 inline-block text-sm font-semibold text-white hover:underline">
                View Architecture Blueprint →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MANDATE */}
      <Section
        title="Our National Mandate"
        subtitle="CEDA operates as a standards authority, architecture authority, and execution partner under NICSI."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card
            title="Standards Authority"
            desc="Define and publish national frameworks for data governance, interoperability, and analytics maturity."
          />
          <Card
            title="Architecture Authority"
            desc="Publish reference architectures for enterprise data platforms, analytics pipelines, and secure data sharing."
          />
          <Card
            title="Execution & Capacity Building"
            desc="Deliver analytics initiatives and build capability through trainings, playbooks, and structured engagement."
          />
        </div>
      </Section>

      {/* STANDARDS */}
      <Section
        variant="muted"
        title="National Standards & Frameworks"
        subtitle="Versioned frameworks designed for reuse and compliance across departments."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card
            title="Data Governance Framework"
            desc="Ownership model, stewardship, quality controls, and governance operating model."
            href="/standards"
          />
          <Card
            title="Enterprise Data Architecture Blueprint"
            desc="Reference architecture for scalable data platforms and analytics enablement."
            href="/architecture"
          />
          <Card
            title="Interoperability & Metadata Standards"
            desc="Common definitions, metadata strategy, and exchange standards for integration."
            href="/standards"
          />
          <Card
            title="Analytics Maturity Model"
            desc="Capability assessment model to guide roadmap planning and adoption."
            href="/standards"
          />
        </div>

        <div className="mt-8">
          <Link
            href="/standards"
            className="inline-flex items-center rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Explore Standards Library →
          </Link>
        </div>
      </Section>

      {/* SERVICES */}
      <Section
        title="Execution Capabilities"
        subtitle="End-to-end delivery support aligned to standards, architecture, and measurable outcomes."
      >
        <div className="grid gap-4 md:grid-cols-4">
          <Card title="Data Engineering" desc="Integration, pipelines, lakehouse foundations, and quality automation." href="/offerings" />
          <Card title="BI & Dashboards" desc="Decision dashboards, KPIs, MIS, and enterprise reporting enablement." href="/offerings" />
          <Card title="Predictive Analytics" desc="Forecasting, risk analytics, anomaly detection, and prescriptive insights." href="/offerings" />
          <Card title="Enterprise Data Platforms" desc="Department-wide platforms with governance and secure access models." href="/offerings" />
        </div>
      </Section>

      {/* ENGAGEMENT */}
      <Section
        variant="muted"
        title="How Departments Engage"
        subtitle="A standard lifecycle that ensures alignment, compliance, delivery quality, and reporting."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="1. Submit Requirement" desc="Departments share objectives, data context, and expected outcomes through official communication." />
          <Card title="2. Standards Alignment & Architecture" desc="CEDA performs assessment and defines reference architecture aligned to national frameworks." />
          <Card title="3. Implementation & Reporting" desc="Execution with milestones, SLA governance (as applicable), and structured reporting to NICSI." />
        </div>

        <div className="mt-8">
          <Link href="/engagement" className="text-sm font-semibold text-slate-900 hover:underline">
            View Engagement Model →
          </Link>
        </div>
      </Section>

      {/* IMPACT */}
      <Section variant="dark" title="Impact & Accountability" subtitle="Reporting-oriented transparency for public portal visibility.">
        <div className="grid gap-4 md:grid-cols-4">
          <Stat label="Ministries / Departments Supported" value="—" />
          <Stat label="Analytics Projects Delivered" value="—" />
          <Stat label="Frameworks Published" value="—" />
          <Stat label="Training Programs Conducted" value="—" />
        </div>
        <p className="mt-4 text-xs text-slate-300">
          Replace “—” with approved numbers once validated. Keep public portal data accurate and up to date.
        </p>
      </Section>

      {/* FINAL CTA */}
      <Section variant="dark">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 md:p-10">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                Ready to enable data-driven governance?
              </h2>
              <p className="mt-3 text-slate-200">
                Engage with CEDA for standards alignment, reference architecture, and execution support under NICSI.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-100"
              >
                Request Support →
              </Link>
              <div className="mt-3 text-xs text-slate-300">Official contact: {SITE.contactSafe}</div>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}