import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description: "Official contact channel for CEDA under NICSI.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageTitle
        title="Contact"
        subtitle="Official communication channel for CEDA under NICSI."
        badge="Support and Queries"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">For official communication</div>
              <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-700">
                <div className="font-semibold text-slate-900">Official Email</div>
                <div className="mt-1 font-semibold">{SITE.contactSafe}</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Note</div>
              <p className="mt-2 text-sm text-slate-700">
                This is the public portal for CEDA under NICSI. Secure department onboarding and collaboration modules
                can be enabled in the next phase as per governance approval.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
