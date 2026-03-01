"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { NAV, SITE } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = useMemo(() => NAV, []);

  useEffect(() => {
    // Close drawer on route change
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    // ESC closes drawer
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="border-b bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded bg-black px-3 py-2 text-white"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex flex-col leading-tight">
          <span className="text-xs font-semibold tracking-widest text-slate-600">{SITE.coeLabel}</span>
          <Link href="/" className="text-lg font-bold text-slate-900">
            {SITE.title}
          </Link>
          <span className="text-xs text-slate-600">{SITE.org}</span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 text-sm md:flex">
          {navItems.filter(n => n.href !== "/contact").map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={clsx(
                "text-slate-700 hover:text-slate-950",
                pathname === n.href && "font-semibold text-slate-950"
              )}
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Request Support
          </Link>
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm font-semibold text-slate-900 md:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={clsx(
          "fixed inset-0 z-50 md:hidden",
          open ? "pointer-events-auto" : "pointer-events-none"
        )}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <button
          type="button"
          className={clsx(
            "absolute inset-0 bg-black/40 transition-opacity",
            open ? "opacity-100" : "opacity-0"
          )}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <div
          className={clsx(
            "absolute right-0 top-0 h-full w-[86%] max-w-sm bg-white shadow-xl transition-transform",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between border-b px-6 py-4">
            <div className="text-sm font-semibold text-slate-900">Menu</div>
            <button
              type="button"
              className="rounded-md border px-3 py-2 text-sm font-semibold"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <nav className="px-6 py-4">
            <div className="grid gap-2">
              {navItems.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={clsx(
                    "rounded-lg px-3 py-3 text-sm text-slate-800 hover:bg-slate-50",
                    pathname === n.href && "bg-slate-50 font-semibold"
                  )}
                >
                  {n.label}
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-xl border bg-slate-50 p-4 text-xs text-slate-700">
              <div className="font-semibold">Official Contact</div>
              <div className="mt-2">{SITE.contactSafe}</div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}