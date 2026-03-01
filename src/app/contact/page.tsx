import type { Metadata } from "next";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `${SITE.title} — Contact`,
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">Contact</h1>
      <p className="mt-4 text-slate-700">
        For official communication, write to:
      </p>

      <div className="mt-4 rounded-2xl border bg-white p-6 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">Official Email</div>
        <div className="mt-2 text-slate-700">
          <span className="font-semibold">{SITE.contactSafe}</span>
        </div>

        <div className="mt-6 rounded-xl border bg-slate-50 p-4 text-sm text-slate-700">
          <div className="font-semibold text-slate-900">Note</div>
          <p className="mt-2">
            This is the public portal for CEDA under NICSI. Secure department onboarding and collaboration modules
            can be enabled in the next phase as per governance approval.
          </p>
        </div>
      </div>
    </main>
  );
}