import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `${SITE.title} — Contact`,
};

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Contact" subtitle="Official communication for CEDA under NICSI." />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">Official Email</div>
          <div className="mt-2 text-slate-700">
            <span className="font-semibold">{SITE.contactSafe}</span>
          </div>

          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <div className="font-semibold text-slate-900">Note</div>
            <p className="mt-2">
              This is the public portal for CEDA under NICSI. Secure department onboarding and collaboration modules
              can be enabled in the next phase as per governance approval.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}