import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Approach",
  description: "Official CEDA approach based on a lifecycle methodology for analytics projects.",
  path: "/approach",
});

const STAGES = [
  {
    title: "Stage One - Determine Business Objectives",
    desc: "Start with departmental problem statements and outcomes. The analytics team works with officials to understand domain context and define the exact objective to be examined through data.",
  },
  {
    title: "Stage Two - Data Understanding",
    desc: "Identify and understand available datasets from single or multiple sources, including inter-department and external data where needed. Preliminary analysis can reveal additional insights that refine project scope.",
  },
  {
    title: "Stage Three - Data Preparation",
    desc: "Prepare the final analytics dataset from raw data through quality checks, cleansing, transformations, and feature preparation. Data quality is treated as the foundation of reliable insights.",
  },
  {
    title: "Stage Four - Modelling",
    desc: "Select suitable statistical or machine-learning techniques, calibrate parameters, and validate model behavior against test data. Iteration with data preparation is often required.",
  },
  {
    title: "Stage Five - Evaluation",
    desc: "Evaluate whether model outcomes align with business objectives and domain expectations. If gaps are found, refine earlier steps before deciding on final adoption of analytics results.",
  },
  {
    title: "Stage Six - Deployment",
    desc: "Organize insights for practical usage through reports, dashboards, or repeatable analytics processes. Deployment may range from simple reporting to enterprise-scale implementation.",
  },
];

function StageIcon({ index }: { index: number }) {
  const palette = [
    "bg-blue-600",
    "bg-indigo-600",
    "bg-cyan-600",
    "bg-emerald-600",
    "bg-amber-600",
    "bg-slate-700",
  ];
  return (
    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white ${palette[index]}`}>
      {index + 1}
    </span>
  );
}

export default function ApproachPage() {
  return (
    <>
      <PageTitle
        title="Our Approach"
        subtitle="CEDA follows a lifecycle methodology where analytics projects progress through structured stages and iterative refinement."
        badge="CRISP-DM Based"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Methodology Overview</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            The data analytics journey is treated as a progressive process of deriving meaningful insights from large
            and diverse datasets. The lifecycle is not rigidly linear; teams move back and forth between stages based
            on findings at each step.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            This cyclical execution model enables both quality control and practical alignment with departmental
            objectives before final deployment.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold text-slate-900">Analytics Lifecycle Stages</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {STAGES.map((stage, index) => (
              <article key={stage.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <StageIcon index={index} />
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{stage.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">{stage.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          Source reference:{" "}
          <Link
            href="https://ceda.gov.in/approach.html"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-slate-900 underline"
          >
            ceda.gov.in/approach.html
          </Link>
        </section>
      </main>
    </>
  );
}
