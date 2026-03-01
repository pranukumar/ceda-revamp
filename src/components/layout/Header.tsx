"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { NAV } from "@/content/site";

const PRIMARY_HREFS = ["/", "/about", "/why-ceda", "/offerings", "/approach", "/ecosystem", "/service-models"];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function Icon({ href }: { href: string }) {
  if (href === "/") {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 11.5L12 4l9 7.5M6 10v9h12v-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return null;
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  const navMap = useMemo(() => new Map(NAV.map((item) => [item.href, item])), []);
  const primaryNav = useMemo(
    () => PRIMARY_HREFS.map((href) => navMap.get(href)).filter((item): item is (typeof NAV)[number] => Boolean(item)),
    [navMap]
  );
  const moreNav = useMemo(
    () => NAV.filter((item) => !PRIMARY_HREFS.includes(item.href) && item.href !== "/contact"),
    []
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (!moreRef.current) return;
      if (!moreRef.current.contains(event.target as Node)) setMoreOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded bg-slate-900 px-3 py-2 text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-600">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white">
              <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
            NICSI CENTRE OF EXCELLENCE
          </div>
          <div className="mt-2 truncate text-2xl font-bold text-slate-950 transition-colors group-hover:text-blue-800">
            CEDA
          </div>
          <div className="truncate text-xs text-slate-600">Centre of Excellence for Data Analytics</div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-medium transition-colors xl:text-[14px]",
                isActive(pathname, item.href)
                  ? "bg-blue-50 text-blue-900"
                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
              )}
            >
              {item.href === "/" ? <Icon href={item.href} /> : null}
              <span>{item.href === "/" ? "Home" : item.label}</span>
            </Link>
          ))}

          {moreNav.length > 0 ? (
            <div ref={moreRef} className="relative">
              <button
                type="button"
                className={clsx(
                  "inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-medium xl:text-[14px]",
                  moreNav.some((item) => isActive(pathname, item.href))
                    ? "bg-blue-50 text-blue-900"
                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                )}
                aria-haspopup="menu"
                aria-expanded={moreOpen}
                onClick={() => setMoreOpen((value) => !value)}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="5" cy="12" r="2" fill="currentColor" />
                  <circle cx="12" cy="12" r="2" fill="currentColor" />
                  <circle cx="19" cy="12" r="2" fill="currentColor" />
                </svg>
                More
              </button>

              <div
                className={clsx(
                  "absolute right-0 top-full mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl",
                  moreOpen ? "block" : "hidden"
                )}
                role="menu"
              >
                {moreNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className={clsx(
                      "block rounded-lg px-3 py-2 text-sm transition-colors",
                      isActive(pathname, item.href)
                        ? "bg-blue-50 font-semibold text-blue-900"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                    )}
                    role="menuitem"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <Link
            href="/contact"
            className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-md bg-slate-950 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-900"
          >
            Request Support
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-900 lg:hidden"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Menu
        </button>
      </div>

      <div
        className={clsx("fixed inset-0 z-[70] lg:hidden", mobileOpen ? "pointer-events-auto" : "pointer-events-none")}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          className={clsx("absolute inset-0 bg-slate-950/60 transition-opacity", mobileOpen ? "opacity-100" : "opacity-0")}
          aria-label="Close navigation menu"
          onClick={() => setMobileOpen(false)}
        />

        <aside
          className={clsx(
            "absolute right-0 top-0 h-dvh w-full overflow-y-auto bg-white shadow-xl transition-transform sm:w-[88%] sm:max-w-sm",
            mobileOpen ? "translate-x-0" : "translate-x-full"
          )}
          aria-label="Mobile navigation"
        >
          <div className="mesh-panel border-b border-slate-200 px-6 py-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-slate-900">Navigation</div>
                <div className="text-xs text-slate-600">Explore CEDA portal sections</div>
              </div>
              <button
                type="button"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-slate-300 bg-white"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          <nav className="px-6 py-4" aria-label="Mobile primary navigation">
            <div className="grid gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={clsx(
                    "inline-flex w-full items-center gap-2 rounded-lg px-3 py-3 text-[15px] transition-colors",
                    isActive(pathname, item.href)
                      ? "bg-blue-50 font-semibold text-blue-900"
                      : "text-slate-800 hover:bg-slate-50"
                  )}
                >
                  {item.href === "/" ? <Icon href={item.href} /> : null}
                  <span>{item.href === "/" ? "Home" : item.label}</span>
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
            >
              Request Support
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Link>
          </nav>
        </aside>
      </div>
    </header>
  );
}
