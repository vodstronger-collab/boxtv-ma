"use client";

import { localCities } from "@/lib/seo-content";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function LocalSeo() {
  const { t } = useI18n();

  return (
    <section className="section border-t border-[var(--border)]">
      <div className="container-page">
        <h2 className="section-title">{t.local.title}</h2>
        <p className="section-lead">{t.local.lead}</p>
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.local.countries.map((c) => (
            <article key={c.name} className="panel p-4">
              <h3 className="font-semibold text-zinc-300">{c.name}</h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{c.detail}</p>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {localCities.map((city) => (
            <span
              key={city}
              className="rounded-full border border-[var(--border)] bg-white/[0.02] px-3 py-1.5 text-sm text-[var(--text-muted)]"
            >
              IPTV {city}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
