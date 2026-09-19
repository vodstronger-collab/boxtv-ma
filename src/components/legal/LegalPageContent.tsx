"use client";

import { PageHero } from "@/components/layout/PageHero";
import type { LegalPage } from "@/lib/legal";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function LegalPageContent({ page }: { page: LegalPage }) {
  const { t } = useI18n();

  return (
    <>
      <PageHero title={page.title} label={t.pages.legalLabel} />
      <section className="section">
        <div className="container-page max-w-3xl space-y-10">
          {page.sections.map((section) => (
            <article key={section.heading}>
              <h2 className="font-display mb-3 text-2xl font-semibold">{section.heading}</h2>
              <div className="space-y-3 text-[var(--text-muted)] leading-relaxed">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
