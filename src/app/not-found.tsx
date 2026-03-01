import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";

export default function NotFound() {
  return (
    <>
      <PageTitle
        title="Page not found"
        subtitle="The page you are looking for does not exist or may have been moved."
        badge="404 Error"
      />

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-700">
            Please use the navigation menu or return to the homepage.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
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
        </div>
      </main>
    </>
  );
}
