import Link from "next/link";
import { SITE } from "@/content/site";

const groups = [
  {
    title: "Main",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Public Sections",
    links: [
      { label: "Why CEDA", href: "/why-ceda" },
      { label: "Our Offerings", href: "/offerings" },
      { label: "Our Approach", href: "/approach" },
      { label: "Data Analytics EcoSystem", href: "/ecosystem" },
    ],
  },
  {
    title: "Additional",
    links: [
      { label: "Standards", href: "/standards" },
      { label: "Architecture", href: "/architecture" },
      { label: "Knowledge Hub", href: "/knowledge-hub" },
      { label: "Sitemap", href: "/sitemap-page" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-slate-800 bg-slate-950 text-slate-200">
      <div className="pointer-events-none absolute -left-28 top-0 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-0 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.16em]">
            NICSI COE
          </div>
          <div className="mt-3 text-xl font-bold text-white">{SITE.title}</div>
          <div className="mt-2 text-sm text-slate-300">{SITE.tagline}</div>

          <div className="mt-5 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm text-slate-200">
            <div className="font-semibold text-white">Official Contact</div>
            <div className="mt-2">{SITE.contactSafe}</div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <div className="text-sm font-semibold text-white">{group.title}</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex items-center gap-2 hover:text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} NICSI. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/accessibility" className="hover:text-white">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
