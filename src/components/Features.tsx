import { fr } from "@/lib/i18n/dictionaries";

export function Features() {
  const t = fr;

  return (
    <section className="section border-y border-[var(--border)] bg-[rgba(8,28,16,0.55)]">
      <div className="container-page">
        <h2 className="section-title">{t.features.title}</h2>
        <p className="section-lead">{t.features.lead}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f) => (
            <article key={f.title} className="panel p-5">
              <div className="mb-3 h-1 w-10 rounded-sm bg-gradient-to-r from-[#009b3a] to-[#e8a317]" />
              <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
