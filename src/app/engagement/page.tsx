import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Engagement Model",
  description: `${SITE.title} — How departments engage with CEDA for standards-aligned execution`,
};

function Step({
  num,
  title,
  desc,
  bullets,
}: {
  num: string;
  title: string;
  desc: string;
  bullets: string[];
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-sm font-bold text-slate-900">
          {num}
        </div>
        <div>
          <div className="text-base font-semibold text-slate-900">{title}</div>
          <p className="mt-2 text-sm text-slate-700">{desc}</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-slate-300" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function EngagementPage() {
  return (
    <>
      <PageTitle
        title="Engagement Model"
        subtitle="A standard lifecycle for intake, alignment, execution, and reporting under NICSI governance."
      />

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Overview */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
          <div className="font-semibold text-slate-900">Purpose</div>
          <p className="mt-2">
            This engagement model ensures projects align to national standards, follow reference architecture, and
            maintain reporting and accountability across delivery stages.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Step
            num="1"
            title="Submit Requirement"
            desc="Departments share objectives, data context, and expected outcomes through official communication."
            bullets={[
              "Scope & objectives (problem statement + expected KPIs)",
              "Available data sources and constraints",
              "Timeline expectations and stakeholders",
            ]}
          />
          <Step
            num="2"
            title="Standards Alignment & Architecture"
            desc="CEDA performs assessment and defines the standards-aligned blueprint for execution."
            bullets={[
              "Feasibility & readiness assessment",
              "Reference architecture and governance mapping",
              "Delivery plan, milestones, and measurement approach",
            ]}
          />
          <Step
            num="3"
            title="Implementation & Reporting"
            desc="Execution with defined milestones, quality checks, and reporting to NICSI as per governance."
            bullets={[
              "Implementation and validation of datasets/models/dashboards",
              "Security, access control, and audit readiness",
              "Handover, training, and closure reporting",
            ]}
          />
        </div>

        {/* SLA & Governance */}
        <div className="mt-10 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">SLA & Governance (Public Summary)</div>
              <p className="mt-2 text-sm text-slate-700">
                SLA terms and escalation matrices depend on the project category, data sensitivity, and governance
                approvals. Use this section to publish the approved high-level SLA framework.
              </p>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <div className="font-semibold text-slate-900">SLA Examples (Placeholder)</div>
                  <ul className="mt-2 space-y-2">
                    <li>• Intake acknowledgement: —</li>
                    <li>• Assessment timeline: —</li>
                    <li>• Reporting frequency: —</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <div className="font-semibold text-slate-900">Escalation (Placeholder)</div>
                  <ul className="mt-2 space-y-2">
                    <li>• Level 1: Project lead</li>
                    <li>• Level 2: CoE governance</li>
                    <li>• Level 3: NICSI oversight</li>
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Request Engagement →
                </Link>
                <Link
                  href="/standards"
                  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-white"
                >
                  View Standards →
                </Link>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
              <div className="font-semibold text-slate-900">What to include in request</div>
              <ul className="mt-3 space-y-2">
                <li>• Problem statement + objectives</li>
                <li>• Key KPIs / outcomes</li>
                <li>• Data availability and ownership</li>
                <li>• Timeline & stakeholders</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}