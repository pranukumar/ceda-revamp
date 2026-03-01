import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions for use of the CEDA public portal.",
  path: "/terms",
});

const LAST_REVIEWED = "March 1, 2026";

const TERMS = [
  {
    title: "Acceptance of Terms",
    desc: "By accessing this portal, users agree to use the website in accordance with applicable laws and stated policies.",
  },
  {
    title: "Content Accuracy",
    desc: "Content is published for public information and may be updated periodically. Users should verify critical decisions from official communication channels.",
  },
  {
    title: "Hyperlinking and External Websites",
    desc: "This portal may contain links to external websites for user convenience. CEDA/NICSI is not responsible for content or reliability of external sites.",
  },
  {
    title: "Copyright and Reuse",
    desc: "Unless otherwise stated, content on this portal may be referenced with appropriate attribution to CEDA/NICSI and without distortion of meaning.",
  },
  {
    title: "Prohibited Use",
    desc: "Users must not attempt unauthorized access, disruption, data scraping abuse, or any malicious activity against this portal.",
  },
  {
    title: "Applicable Jurisdiction",
    desc: "Any dispute arising from use of this portal is subject to the applicable laws and jurisdiction of competent courts in India.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageTitle
        title="Terms and Conditions"
        subtitle="Conditions governing usage of the CEDA public portal."
        badge="Policy Document"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-2">
          {TERMS.map((item) => (
            <section key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-700">{item.desc}</p>
            </section>
          ))}
        </div>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-xs text-slate-600">Last reviewed: {LAST_REVIEWED}</p>
        </section>
      </main>
    </>
  );
}
