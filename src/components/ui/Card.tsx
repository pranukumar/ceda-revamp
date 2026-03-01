import Link from "next/link";
import clsx from "clsx";

export default function Card({
  title,
  desc,
  href,
  icon,
  variant = "light",
}: {
  title: string;
  desc: string;
  href?: string;
  icon?: React.ReactNode;
  variant?: "light" | "dark";
}) {
  const base = clsx(
    "relative overflow-hidden rounded-2xl border p-6 transition-all duration-200",
    variant === "dark"
      ? "border-slate-800 bg-slate-900 hover:border-slate-700"
      : "border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:shadow-md",
    href ? "hover:-translate-y-0.5" : ""
  );

  const titleClass = variant === "dark" ? "text-white" : "text-slate-900";
  const descClass = variant === "dark" ? "text-slate-200" : "text-slate-700";
  const linkClass = variant === "dark" ? "text-white" : "text-slate-900";

  const inner = (
    <div className={base}>
      <div
        className={clsx(
          "pointer-events-none absolute -right-7 -top-7 h-20 w-20 rounded-full blur-2xl",
          variant === "dark" ? "bg-cyan-400/15" : "bg-blue-500/10"
        )}
      />
      {icon ? (
        <div
          className={clsx(
            "mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border",
            variant === "dark" ? "border-slate-700 bg-slate-800 text-white" : "border-slate-200 bg-slate-50 text-slate-900"
          )}
        >
          {icon}
        </div>
      ) : null}
      <h3 className={clsx("text-base font-semibold", titleClass)}>{title}</h3>
      <p className={clsx("mt-2 text-sm leading-relaxed", descClass)}>{desc}</p>
      {href ? <div className={clsx("mt-4 text-sm font-semibold", linkClass)}>View -&gt;</div> : null}
    </div>
  );

  return href ? (
    <Link href={href} className="block">
      {inner}
    </Link>
  ) : (
    inner
  );
}
