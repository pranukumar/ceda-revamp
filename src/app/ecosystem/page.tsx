import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Data Analytics EcoSystem",
  description: "Official CEDA view of the data analytics ecosystem through data characteristics and analytics value escalation.",
  path: "/ecosystem",
});

const DIMENSIONS = [
  "Data characteristics: Traditional Data vs Big Data",
  "Analytic Value Escalator: solution complexity vs business value",
];

const CHARACTERISTICS = [
  {
    title: "Traditional Data",
    points: [
      "Manageable volume and speed, usually highly structured.",
      "Commonly stored in relational databases with defined schemas.",
      "Typically processed using centralized architectures and RDBMS-backed applications.",
    ],
  },
  {
    title: "Big Data",
    points: [
      "High volume, high velocity and/or high variety datasets.",
      "Can include structured, semi-structured and unstructured data such as text, video, audio, and images.",
      "Generally processed in distributed architectures using parallel processing for scale and fault tolerance.",
    ],
  },
];

const EXAMPLES = [
  "High-volume data sources such as Aadhaar and GSTN datasets.",
  "High-velocity streams from mobile and crowd-sourced applications.",
  "Varied social and multimedia signals from platforms such as Twitter, Facebook, and YouTube.",
];

const ESCALATOR = [
  {
    title: "Descriptive Analytics",
    question: "What happened?",
    level: "Foundation",
    desc: "Uses KPIs, reports and dashboards to summarize current and past performance for decision support.",
  },
  {
    title: "Diagnostic Analytics",
    question: "Why did it happen?",
    level: "Insight",
    desc: "Uses drill-down and relationship analysis to identify reasons behind trends, outliers and performance gaps.",
  },
  {
    title: "Predictive Analytics",
    question: "What will happen?",
    level: "Forecast",
    desc: "Uses statistical and machine learning techniques to estimate likely future outcomes and support proactive decisions.",
  },
  {
    title: "Prescriptive Analytics",
    question: "What is the best action?",
    level: "Optimization",
    desc: "Uses optimization approaches to recommend the best decision within objectives and constraints.",
  },
];

function Dot() {
  return <span className="mt-2 inline-flex h-2 w-2 shrink-0 rounded-full bg-blue-600" />;
}

export default function EcosystemPage() {
  return (
    <>
      <PageTitle
        title="Data Analytics EcoSystem"
        subtitle="Official ecosystem view based on data characteristics and the analytics value escalator."
        badge="Ecosystem Blueprint"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Two Core Dimensions</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {DIMENSIONS.map((item) => (
              <li key={item} className="flex gap-3">
                <Dot />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-12">
          {CHARACTERISTICS.map((item, idx) => (
            <article key={item.title} className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-white ${idx === 0 ? "bg-indigo-600" : "bg-emerald-600"}`}>
                  {idx + 1}
                </span>
                {item.title}
              </div>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Dot />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-lg font-semibold text-slate-900">Illustrative Big Data Signals</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {EXAMPLES.map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold text-slate-900">Analytic Value Escalator</h2>
          <p className="mt-2 text-sm text-slate-700">
            As organizations move up this ladder, complexity and value both increase. These capabilities are intended
            to be used together for mature, data-driven decision making.
          </p>

          <div className="mt-4 space-y-3">
            {ESCALATOR.map((item, idx) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700">
                    {item.level}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-blue-900">{item.question}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          Source reference:{" "}
          <Link
            href="https://ceda.gov.in/data-analytics-ecoSystem.html"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-slate-900 underline"
          >
            ceda.gov.in/data-analytics-ecoSystem.html
          </Link>
        </section>
      </main>
    </>
  );
}
