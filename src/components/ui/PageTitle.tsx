export default function PageTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-3 text-base text-slate-700 md:text-lg">{subtitle}</p>
      ) : null}
      <div className="mt-6 border-b border-slate-200" />
    </div>
  );
}