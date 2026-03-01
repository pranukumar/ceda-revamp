export type StandardDoc = {
  id: string;
  title: string;
  summary: string;
  version: string;
  status: "Draft" | "Published" | "Under Review";
  lastUpdated: string; // YYYY-MM-DD
  downloadHref?: string; // later: point to PDF in /public or external link
};

export const STANDARDS: StandardDoc[] = [
  {
    id: "data-governance",
    title: "National Data Governance Framework",
    summary: "Ownership, stewardship, quality controls, operating model, and compliance structure.",
    version: "v1.0 (Proposed)",
    status: "Draft",
    lastUpdated: "2026-03-01",
  },
  {
    id: "enterprise-data-arch",
    title: "Enterprise Data Architecture Blueprint",
    summary: "Reference architecture for scalable data platforms, analytics pipelines, and secure access models.",
    version: "v1.0 (Proposed)",
    status: "Draft",
    lastUpdated: "2026-03-01",
  },
  {
    id: "metadata-interoperability",
    title: "Metadata & Interoperability Standards",
    summary: "Common definitions, metadata strategy, and exchange standards for integration and reuse.",
    version: "v1.0 (Proposed)",
    status: "Draft",
    lastUpdated: "2026-03-01",
  },
  {
    id: "analytics-maturity",
    title: "Analytics Maturity Model",
    summary: "Capability assessment model for roadmap planning, adoption tracking, and institutional readiness.",
    version: "v1.0 (Proposed)",
    status: "Draft",
    lastUpdated: "2026-03-01",
  },
];