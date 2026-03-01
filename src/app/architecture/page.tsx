import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Architecture",
  description: `${SITE.title} — Reference architectures for national enterprise data platforms`,
};

function LayerCard({ title, bullets }: { title: string; bullets: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-sm font-semibold text-slate-900">{title}</div>
      <ul className="mt-3 space-y-2 text-sm text-slate-700">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-1 h-2 w-2 rounded-full bg-slate-300" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ArchitecturePage() {
  return (
    <>
      <PageTitle
        title="Architecture Framework"
        subtitle="Reference architecture blueprint for scalable, secure, and standards-aligned analytics across departments."
      />

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* Diagram placeholder */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="text-sm font-semibold text-slate-900">Reference Architecture Diagram</div>
          <p className="mt-2 text-sm text-slate-700">
            Add an approved architecture image/diagram here (PNG/SVG) once validated. Recommended location:
            <span className="font-semibold"> /public/architecture/ceda-reference-arch.svg</span>
          </p>

          <div className="mt-5 rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Diagram insertion (later)</div>
            <p className="mt-2">
              Use Next.js <span className="font-semibold">next/image</span> or an inline SVG. Keep the diagram readable
              on mobile and ensure proper alt text for accessibility.
            </p>
          </div>
        </div>

        {/* Layer model */}
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <LayerCard
            title="1. Data Ingestion & Integration"
            bullets={[
              "Department data sources (apps, ERPs, registers)",
              "Secure connectors, ETL/ELT pipelines",
              "Data validation, deduplication, lineage capture",
            ]}
          />
          <LayerCard
            title="2. Storage / Lakehouse Layer"
            bullets={[
              "Centralized, scalable storage model",
              "Curated datasets and governed zones",
              "Metadata catalog and retention policies",
            ]}
          />
          <LayerCard
            title="3. Processing & Analytics"
            bullets={[
              "Batch and near-real-time processing",
              "Analytics-ready datasets and feature sets",
              "Reusable pipelines aligned to standards",
            ]}
          />
          <LayerCard
            title="4. BI / Dashboards / Reporting"
            bullets={[
              "KPIs, MIS, dashboards for decision support",
              "Role-based access to views and reports",
              "Auditability of published metrics",
            ]}
          />
          <LayerCard
            title="5. AI-ready Enablement"
            bullets={[
              "Model training and validation pipelines",
              "NLP / predictive modeling enablement",
              "Responsible AI controls and monitoring",
            ]}
          />
          <LayerCard
            title="6. Governance & Security Controls"
            bullets={[
              "Data governance, stewardship, quality",
              "Privacy-by-design and secure access",
              "Audit logs, compliance reporting, risk controls",
            ]}
          />
        </div>

        {/* CTA row */}
        <div className="mt-10 grid gap-4 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Standards Alignment</div>
              <p className="mt-2 text-sm text-slate-700">
                This architecture should be implemented along with national standards published under the CEDA
                standards library for governance consistency and auditability.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/standards"
                  className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  View Standards →
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-white"
                >
                  Request Architecture Review
                </Link>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700">
              <div className="font-semibold text-slate-900">Quick Notes</div>
              <ul className="mt-3 space-y-2">
                <li>• Maintain versioned architecture documents</li>
                <li>• Ensure accessibility-friendly diagrams</li>
                <li>• Keep “single source of truth” for KPIs</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}