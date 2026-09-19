"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Benefits() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-page">
        <h2 className="section-title">{t.benefits.title}</h2>
        <p className="section-lead">{t.benefits.lead}</p>
        <div className="mb-12 grid gap-4 md:grid-cols-3">
          {t.benefits.items.map((b) => (
            <article key={b.title} className="panel p-6">
              <h3 className="mb-2 text-xl font-semibold text-zinc-300">{b.title}</h3>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{b.text}</p>
            </article>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {t.benefits.steps.map((s) => (
            <div key={s.title} className="rounded-2xl border border-dashed border-white/20 p-5">
              <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
