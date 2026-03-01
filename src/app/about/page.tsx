import type { Metadata } from "next";
import PageTitle from "@/components/ui/PageTitle";
import { ABOUT } from "@/content/about";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us",
  description: "About CEDA under NICSI and the need for analytics-focused institutional support in government.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageTitle
        title={ABOUT.title}
        subtitle="A NICSI initiative to strengthen analytics adoption, standards, and capacity across government departments."
      />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Background</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{ABOUT.intro}</p>
        </section>

        <section className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-900">{ABOUT.needHeading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{ABOUT.needText}</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">{ABOUT.challengesHeading}</h2>
            <div className="mt-4 space-y-3">
              {ABOUT.challenges.map((item) => (
                <div key={item.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="text-sm font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">{ABOUT.initiativeHeading}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{ABOUT.initiativeText}</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            {ABOUT.focusAreas.map((focus) => (
              <li key={focus} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-slate-400" />
                <span>{focus}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
