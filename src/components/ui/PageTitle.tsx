type PageTitleProps = {
  title: string;
  subtitle?: string;
  badge?: string;
};

function iconFor(title: string) {
  const t = title.toLowerCase();
  if (t.includes("about")) return "about";
  if (t.includes("why")) return "insight";
  if (t.includes("offer")) return "services";
  if (t.includes("approach")) return "path";
  if (t.includes("ecosystem")) return "ecosystem";
  if (t.includes("service model")) return "model";
  if (t.includes("contact")) return "contact";
  if (t.includes("architecture")) return "architecture";
  if (t.includes("engagement")) return "engagement";
  if (t.includes("case")) return "case";
  if (t.includes("capacity")) return "capacity";
  if (t.includes("knowledge")) return "knowledge";
  if (t.includes("standard")) return "standards";
  if (t.includes("sitemap")) return "sitemap";
  if (t.includes("privacy")) return "privacy";
  if (t.includes("terms")) return "terms";
  if (t.includes("accessibility")) return "accessibility";
  return "generic";
}

function Icon({ kind }: { kind: string }) {
  if (kind === "about") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="2" />
        <path d="M5 20c1.2-3.3 4-5 7-5s5.8 1.7 7 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "insight") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 16l4-4 3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M17 8h2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "services") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "path") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 19V5h14" stroke="currentColor" strokeWidth="2" />
        <circle cx="8" cy="15" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "ecosystem") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
        <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="19" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
        <path d="M7 12h3M14 12h3" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "model") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="11" width="10" height="4" rx="1.5" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="17" width="13" height="3" rx="1.5" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "contact") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 7h16v10H4z" stroke="currentColor" strokeWidth="2" />
        <path d="M4 8l8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "architecture") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 20V8l8-4 8 4v12" stroke="currentColor" strokeWidth="2" />
        <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "engagement") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 12h10M12 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "case") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
        <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "capacity") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 14l8-4 8 4-8 4-8-4z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 10V6" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "knowledge") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 6h10a3 3 0 013 3v9H8a3 3 0 00-3 3V6z" stroke="currentColor" strokeWidth="2" />
        <path d="M8 10h7M8 14h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "standards") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M6 4h9l3 3v13H6z" stroke="currentColor" strokeWidth="2" />
        <path d="M15 4v3h3M9 12h6M9 16h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "sitemap") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="10" y="3" width="4" height="4" stroke="currentColor" strokeWidth="2" />
        <rect x="3" y="17" width="4" height="4" stroke="currentColor" strokeWidth="2" />
        <rect x="10" y="17" width="4" height="4" stroke="currentColor" strokeWidth="2" />
        <rect x="17" y="17" width="4" height="4" stroke="currentColor" strokeWidth="2" />
        <path d="M12 7v5M5 17v-2h14v2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "privacy" || kind === "terms" || kind === "accessibility") {
    return (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export default function PageTitle({ title, subtitle, badge = "CEDA Portal" }: PageTitleProps) {
  const kind = iconFor(title);

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-r from-orange-50 via-white to-emerald-50">
      <div className="pointer-events-none absolute -left-16 top-4 h-40 w-40 rounded-full bg-orange-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-44 w-44 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 py-4 md:py-5">
        <div className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-700 tricolor-pill">
          {badge}
        </div>

        <div className="mt-2 flex items-center gap-3 md:gap-4">
          <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-900 shadow-sm md:h-10 md:w-10">
            <Icon kind={kind} />
          </div>

          <div className="min-w-0">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 md:text-2xl">{title}</h1>
            {subtitle ? (
              <p className="mt-1 max-w-4xl truncate text-sm text-slate-700 md:text-base">{subtitle}</p>
            ) : null}
          </div>
        </div>

        <div className="tricolor-rule mt-3 h-0.5 w-full rounded-full" />
      </div>
    </section>
  );
}
