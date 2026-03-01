import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for the CEDA public portal under NICSI.",
  path: "/privacy",
});

const LAST_REVIEWED = "March 1, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageTitle
        title="Privacy Policy"
        subtitle="How information is handled on the CEDA public portal."
        badge="Policy Document"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Information Collection</h2>
            <p className="mt-2 text-sm text-slate-700">
              This portal does not collect personal information unless voluntarily submitted by the user through
              official communication channels.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Usage Data and Logs</h2>
            <p className="mt-2 text-sm text-slate-700">
              Standard technical logs may be maintained for security monitoring, service reliability, and operational
              diagnostics in accordance with government policy.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Cookies</h2>
            <p className="mt-2 text-sm text-slate-700">
              Limited cookies may be used for session continuity and accessibility preferences. No profiling usage is
              intended on this portal.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold text-slate-900">Security and Disclosure</h2>
            <p className="mt-2 text-sm text-slate-700">
              Reasonable security safeguards are applied to protect portal data. Information may be disclosed only as
              required under applicable law, court orders, or competent government directives.
            </p>
          </section>
        </div>

        <section className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-base font-semibold text-slate-900">Contact for Privacy Queries</h2>
          <p className="mt-2 text-sm text-slate-700">
            Email: <span className="font-semibold">{SITE.contactSafe}</span>
          </p>
          <p className="mt-2 text-xs text-slate-600">Last reviewed: {LAST_REVIEWED}</p>
        </section>
      </main>
    </>
  );
}
