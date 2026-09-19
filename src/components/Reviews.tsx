"use client";

import { reviews } from "@/lib/reviews";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Reviews() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-page">
        <h2 className="section-title">{t.reviews.title}</h2>
        <p className="section-lead">{t.reviews.lead}</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="panel p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.city}</p>
                </div>
                <p className="text-amber-300" aria-label={`${r.rating} / 5`}>
                  {"★".repeat(r.rating)}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
