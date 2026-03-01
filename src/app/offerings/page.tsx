import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Offerings",
  description: "Official CEDA offerings and service support model for government departments.",
  path: "/offerings",
});

const DEPARTMENT_SUPPORT = [
  "Define departmental analytic needs.",
  "Identify the datasets required to meet those needs.",
  "Determine access to relevant data sources within and outside government.",
  "Build required data analytics solutions.",
  "Enable secure sharing of data.",
  "Integrate departmental data silos for whole-of-government analytics.",
];

const OFFERINGS = [
  {
    title: "Data Quality Assessment Services",
    desc: "Data profiling and quality assessment support so datasets can be cleansed and made analytics-ready.",
  },
  {
    title: "Custom-built Data Analytics Solutions",
    desc: "Solutions designed for specific departmental or cross-department problem statements and use cases.",
  },
  {
    title: "Pre-Built Domain-specific Analytics Solutions",
    desc: "Reusable domain solutions that can be adapted quickly across states/departments with required transformations.",
  },
  {
    title: "Social Media Analytics Platform",
    desc: "Analytics capabilities to help departments analyze citizen responses and sentiment trends more effectively.",
  },
  {
    title: "Self Service Analytics",
    desc: "Simplified data access and tools that enable departments to perform analysis with minimal technical support.",
  },
  {
    title: "Analytics on Mobile",
    desc: "Mobile-accessible analytics outputs for officials to access insights while on the move.",
  },
];

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    <path key="a" d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
    <path key="b" d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
    <path key="c" d="M12 4l8 4-8 4-8-4 8-4zM4 12l8 4 8-4" stroke="currentColor" strokeWidth="2" />,
    <path key="d" d="M4 18V6l16 6-16 6z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
    <path key="e" d="M7 7h10v10H7zM10 10h4M10 13h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
    <path key="f" d="M8 5h8a2 2 0 012 2v10a2 2 0 01-2 2H8a2 2 0 01-2-2V7a2 2 0 012-2z" stroke="currentColor" strokeWidth="2" />,
  ];

  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {icons[index] ?? icons[0]}
    </svg>
  );
}

export default function OfferingsPage() {
  return (
    <>
      <PageTitle
        title="Our Offerings"
        subtitle="Official offering categories and departmental support areas, represented in a clearer execution-oriented format."
        badge="Service Portfolio"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">How CEDA Supports Departments</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {DEPARTMENT_SUPPORT.map((item) => (
              <div key={item} className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                <div className="flex gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 rounded-full bg-blue-600" />
                  <span>{item}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold text-slate-900">Offering Categories</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-900">
                  <ServiceIcon index={index} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          Source reference:{" "}
          <Link
            href="https://ceda.gov.in/our-offerings.html"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-slate-900 underline"
          >
            ceda.gov.in/our-offerings.html
          </Link>
        </section>
      </main>
    </>
  );
}
