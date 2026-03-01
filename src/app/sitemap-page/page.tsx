import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import { buildPageMetadata } from "@/lib/metadata";

type LinkItem = {
  label: string;
  href: string;
};

type Section = {
  title: string;
  links: LinkItem[];
};

const SECTIONS: Section[] = [
  {
    title: "Main Pages",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Why CEDA", href: "/why-ceda" },
      { label: "Our Approach", href: "/approach" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services and Delivery",
    links: [
      { label: "Our Offerings", href: "/offerings" },
      { label: "Service Models", href: "/service-models" },
      { label: "Data Analytics EcoSystem", href: "/ecosystem" },
    ],
  },
  {
    title: "Additional Sections (Content in Progress)",
    links: [
      { label: "Engagement Model", href: "/engagement" },
      { label: "Capacity Building", href: "/capacity-building" },
      { label: "Standards", href: "/standards" },
      { label: "Architecture", href: "/architecture" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Knowledge Hub", href: "/knowledge-hub" },
    ],
  },
  {
    title: "Policy Pages",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: "Sitemap",
  description: "Human-readable sitemap for the CEDA public portal.",
  path: "/sitemap-page",
});

export default function SitemapPage() {
  return (
    <>
      <PageTitle
        title="Sitemap"
        subtitle="Browse all public pages of the CEDA portal. Sections marked as content in progress will be updated after approval."
        badge="Navigation Index"
      />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          For search engines, use{" "}
          <Link href="/sitemap.xml" className="font-semibold text-slate-900 underline">
            sitemap.xml
          </Link>
          .
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {SECTIONS.map((section) => (
            <section key={section.title} className="mesh-panel rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
              <ul className="mt-4 space-y-2">
                {section.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="inline-flex items-center gap-2 text-sm text-slate-700 hover:text-slate-950 hover:underline">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
    </>
  );
}
