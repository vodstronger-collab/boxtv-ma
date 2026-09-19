export function SeoContentBlock({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <div className="panel p-6 md:p-8">
      <h2 className="font-display mb-4 text-2xl font-semibold">{title}</h2>
      <div className="space-y-3 text-[var(--text-muted)] leading-relaxed">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
    </div>
  );
}
