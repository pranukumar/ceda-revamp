import Link from "next/link";
import { SITE } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <div className="text-sm font-semibold">{SITE.title}</div>
          <div className="mt-2 text-xs opacity-80">{SITE.tagline}</div>
          <div className="mt-4 text-xs opacity-80">Contact: {SITE.contactSafe}</div>
        </div>

        <div className="text-sm">
          <div className="font-semibold">About</div>
          <ul className="mt-3 space-y-2 text-xs opacity-90">
            <li><Link href="/about" className="hover:underline">About CEDA</Link></li>
            <li><Link href="/why-ceda" className="hover:underline">Why CEDA</Link></li>
          </ul>
        </div>

        <div className="text-sm">
          <div className="font-semibold">Services</div>
          <ul className="mt-3 space-y-2 text-xs opacity-90">
            <li><Link href="/offerings" className="hover:underline">Offerings</Link></li>
            <li><Link href="/service-models" className="hover:underline">Service Models</Link></li>
          </ul>
        </div>

        <div className="text-sm">
          <div className="font-semibold">Resources</div>
          <ul className="mt-3 space-y-2 text-xs opacity-90">
            <li><Link href="/ecosystem" className="hover:underline">Ecosystem</Link></li>
            <li><Link href="/approach" className="hover:underline">Approach</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-4 text-xs opacity-80 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} NICSI. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/accessibility" className="hover:underline">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}