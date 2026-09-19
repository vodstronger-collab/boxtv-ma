"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";

export function WhyChooseIptv() {
  const { t } = useI18n();

  return (
    <section className="section">
      <div className="container-page max-w-3xl">
        <h2 className="section-title">{t.why.title}</h2>
        <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
          {t.why.paragraphs.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
