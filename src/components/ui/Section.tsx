import clsx from "clsx";

export default function Section({
  title,
  subtitle,
  children,
  variant = "white",
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  variant?: "white" | "muted" | "dark";
}) {
  const wrapClass =
    variant === "dark"
      ? "surface-dark"
      : variant === "muted"
      ? "surface-muted"
      : "bg-white";

  const titleClass = variant === "dark" ? "text-white" : "text-slate-900";
  const subClass = variant === "dark" ? "text-slate-200" : "text-slate-700";

  return (
    <section className={wrapClass}>
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        {title ? (
          <div className="max-w-3xl">
            <h2 className={clsx("text-2xl font-semibold tracking-tight md:text-3xl", titleClass)}>
              {title}
            </h2>
            {subtitle ? <p className={clsx("mt-3 text-base md:text-lg", subClass)}>{subtitle}</p> : null}
            <div
              className={clsx(
                "mt-4 h-1.5 w-20 rounded-full",
                variant === "dark" ? "bg-cyan-400/70" : "bg-blue-600/70"
              )}
            />
          </div>
        ) : null}

        <div className={title ? "mt-8" : ""}>{children}</div>
      </div>
    </section>
  );
}
