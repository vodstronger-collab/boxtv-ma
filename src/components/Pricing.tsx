"use client";

import { TrustBadge } from "./TrustBadge";
import { PricingCard } from "./PricingCard";
import { pricingPlans } from "@/lib/pricing";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Pricing({
  showHeader = true,
  id = "pricing",
}: {
  showHeader?: boolean;
  id?: string;
}) {
  const { t } = useI18n();

  return (
    <section id={id} className="section scroll-mt-24">
      <div className="container-page">
        {showHeader ? (
          <>
            <h2 className="section-title">{t.pricing.title}</h2>
            <p className="section-lead">{t.pricing.lead}</p>
            <TrustBadge className="mb-8" />
          </>
        ) : null}
        <div className="grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
        <div className="mt-10 overflow-x-auto">
          <h3 className="mb-4 text-lg font-semibold">{t.pricing.compare}</h3>
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-left text-[var(--text-muted)]">
                <th className="py-3 pr-4 font-medium">{t.pricing.criterion}</th>
                <th className="py-3 pr-4 font-medium">Pro</th>
                <th className="py-3 pr-4 font-medium">Ultra</th>
                <th className="py-3 font-medium">VIP</th>
              </tr>
            </thead>
            <tbody>
              {t.pricing.compareRows.map((row) => (
                <tr key={row.label} className="border-b border-[var(--border)]">
                  <td className="py-3 pr-4 text-[var(--text-muted)]">{row.label}</td>
                  <td className="py-3 pr-4">{row.pro}</td>
                  <td className="py-3 pr-4">{row.ultra}</td>
                  <td className="py-3">{row.vip}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-xs text-[var(--text-muted)]">{t.pricing.note}</p>
        </div>
      </div>
    </section>
  );
}
