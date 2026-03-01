import Link from "next/link";
import clsx from "clsx";

export default function Card({
  title,
  desc,
  href,
  variant = "light",
}: {
  title: string;
  desc: string;
  href?: string;
  variant?: "light" | "dark";
}) {
  const base = clsx(
    "rounded-2xl border p-6 transition-transform",
    variant === "dark"
      ? "border-slate-800 bg-slate-900"
      : "border-slate-200 bg-white shadow-sm",
    href ? "hover:-translate-y-0.5" : ""
  );

  const titleClass = variant === "dark" ? "text-white" : "text-slate-900";
  const descClass = variant === "dark" ? "text-slate-200" : "text-slate-700";
  const linkClass = variant === "dark" ? "text-white" : "text-slate-900";

  const inner = (
    <div className={base}>
      <h3 className={clsx("text-base font-semibold", titleClass)}>{title}</h3>
      <p className={clsx("mt-2 text-sm leading-relaxed", descClass)}>{desc}</p>
      {href ? <div className={clsx("mt-4 text-sm font-semibold", linkClass)}>View →</div> : null}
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