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
          ? "border-white/35 shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_24px_60px_rgba(0,0,0,0.55)]"
          : ""
      }`}
    >
      {badge ? (
        <span className="absolute -top-3 right-4 bg-gradient-to-r from-zinc-200 to-white px-3 py-1 text-xs font-bold tracking-widest text-black">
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
            <span className="text-zinc-300">✓</span>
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
