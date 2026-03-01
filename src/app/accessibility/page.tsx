import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Accessibility Statement",
  description: "Accessibility commitments and support channels for the CEDA portal.",
  path: "/accessibility",
});

const LAST_REVIEWED = "March 1, 2026";

const FEATURES = [
  "Keyboard-accessible navigation and visible focus indicators.",
  "Skip-to-content support for assistive technology users.",
  "Responsive layouts for desktop and mobile devices.",
  "Readable contrast and scalable text support.",
  "Semantic headings and structured page landmarks.",
];

export default function AccessibilityPage() {
  return (
    <>
      <PageTitle
        title="Accessibility Statement"
        subtitle="Commitment to inclusive access for all users of the CEDA public portal."
        badge="Accessibility"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Standards Alignment</h2>
          <p className="mt-2 text-sm text-slate-700">
            This portal is being developed with reference to accessibility best practices and Indian government web
            guidelines, with an objective to align with widely accepted accessibility standards.
          </p>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-base font-semibold text-slate-900">Accessibility Features</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {FEATURES.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-base font-semibold text-slate-900">Feedback and Support</h2>
          <p className="mt-2 text-sm text-slate-700">
            If you face accessibility barriers, report the issue with page URL and problem details at{" "}
            <span className="font-semibold">{SITE.contactSafe}</span>.
          </p>
          <p className="mt-2 text-xs text-slate-600">Last reviewed: {LAST_REVIEWED}</p>
        </section>
      </main>
    </>
  );
}
