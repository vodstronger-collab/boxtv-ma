"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Features() {
  const { t } = useI18n();

  return (
    <section className="section border-y border-[var(--border)] bg-[rgba(10,16,40,0.45)]">
      <div className="container-page">
        <h2 className="section-title">{t.features.title}</h2>
        <p className="section-lead">{t.features.lead}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f) => (
            <article key={f.title} className="panel p-5">
              <div className="mb-3 h-1 w-10 rounded-full bg-gradient-to-r from-[#e11d2e] to-[#3b82f6]" />
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
