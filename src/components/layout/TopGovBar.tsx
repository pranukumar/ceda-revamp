export default function TopGovBar() {
  return (
    <div className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 text-xs">
        <div className="opacity-90">Government of India | Ministry of Electronics &amp; IT</div>
        <div className="flex gap-4 opacity-90">
          <a className="hover:underline" href="/accessibility">Accessibility</a>
          <a className="hover:underline" href="/sitemap">Sitemap</a>
          <a className="hover:underline" href="/contact">Contact</a>
        </div>
      </div>
    </div>
  );
}