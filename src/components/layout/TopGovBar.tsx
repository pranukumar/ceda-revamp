export default function TopGovBar() {
  return (
    <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
        <div className="flex max-w-[62%] items-center gap-2 truncate opacity-95">
          <span className="inline-flex items-center gap-0.5">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          </span>
          <span className="truncate">Government of India | Ministry of Electronics and IT</span>
        </div>
        <div className="flex items-center gap-3 opacity-95 sm:gap-4">
          <span className="hidden rounded border border-white/25 bg-white/10 px-2 py-1 text-[11px] lg:inline">
            Language: EN
          </span>
          <a className="hidden hover:underline sm:inline" href="/accessibility">
            Accessibility
          </a>
          <a className="hidden hover:underline sm:inline" href="/sitemap-page">
            Sitemap
          </a>
          <a className="hover:underline" href="/contact">
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}
