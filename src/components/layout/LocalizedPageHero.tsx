"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type PageKey = keyof Dictionary["pages"];

export function LocalizedPageHero({
  page,
  extraLabel,
}: {
  page: PageKey;
  extraLabel?: string;
}) {
  const { t } = useI18n();
  const content = t.pages[page] as {
    label?: string;
    h1: string;
    lead?: string;
  };

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] pb-10 pt-14">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(0,155,58,0.2),transparent_50%)]"
      />
      <div className="container-page relative">
        {(extraLabel || content.label) && (
          <span className="pill mb-4">{extraLabel ?? content.label}</span>
        )}
        <h1 className="font-display max-w-3xl text-4xl font-bold leading-tight text-white md:text-5xl">
          {content.h1}
        </h1>
        {content.lead ? <p className="section-lead mt-4 !mb-0">{content.lead}</p> : null}
      </div>
    </section>
  );
}
