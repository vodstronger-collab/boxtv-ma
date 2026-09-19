export function PageHero({
  label,
  title,
  description,
}: {
  label?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="border-b border-[var(--border)] pb-10 pt-14">
      <div className="container-page animate-rise">
        {label ? <span className="pill mb-4">{label}</span> : null}
        <h1 className="font-display max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="section-lead mt-4 !mb-0">{description}</p>
        ) : null}
      </div>
    </section>
  );
}
