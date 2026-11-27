"use client";

import type { PricingPlan } from "@/lib/pricing";
import { whatsappUrl } from "@/lib/constants";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function PricingCard({ plan }: { plan: PricingPlan }) {
  const { t } = useI18n();
  const localized = t.pricing.plans[plan.id as keyof typeof t.pricing.plans];
  const badge = "badge" in localized ? localized.badge : undefined;

  return (
    <article
      className={`panel relative flex h-full flex-col p-6 ${
        plan.featured
          ? "border-[rgba(232,163,23,0.55)] ring-1 ring-[rgba(0,155,58,0.35)]"
          : ""
      }`}
    >
      {badge ? (
        <span className="absolute -top-3 right-4 bg-gradient-to-r from-[#e8a317] to-[#f0c14a] px-3 py-1 text-xs font-bold tracking-widest text-[#1a1200]">
          {badge}
        </span>
      ) : null}
      <h3 className="font-display text-2xl tracking-wide text-white">{localized.name}</h3>
      <p className="mt-4 flex items-end gap-1">
        <span className="font-display text-5xl text-white">{plan.price}</span>
        <span className="pb-1 text-sm text-[var(--text-muted)]">
          {plan.currency}
          {plan.period}
        </span>
      </p>
      <ul className="mt-6 flex-1 space-y-2.5 text-sm text-[var(--text-muted)]">
        {localized.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-[var(--accent)]">✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href={whatsappUrl(localized.wa)}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn mt-8 w-full ${plan.featured ? "btn-primary" : "btn-secondary"}`}
      >
        {t.common.order}
      </a>
    </article>
  );
}
