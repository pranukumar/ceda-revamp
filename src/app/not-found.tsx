import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm font-semibold tracking-widest text-slate-600">404</p>
      <h1 className="mt-3 text-3xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-4 max-w-2xl text-slate-700">
        The page you are looking for doesn’t exist or may have been moved. Please use the navigation menu or return
        to the homepage.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Go to Homepage
        </Link>
        <Link
          href="/contact"
          className="rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-white"
        >
          Contact
        </Link>
      </div>
    </main>
  );
}