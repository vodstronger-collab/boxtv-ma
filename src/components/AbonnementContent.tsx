"use client";

import Link from "next/link";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";
import { Pricing } from "@/components/Pricing";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";
import { whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { localCities, seoBlocks } from "@/lib/seo-content";
import { abonnementSeoEn, abonnementSeoFr } from "@/lib/abonnement-seo";

export function AbonnementContent() {
  const { locale, t } = useI18n();
  const intro =
    locale === "en"
      ? {
          title: "Transparent IPTV Morocco pricing",
          paragraphs: [
            "Three yearly plans: Pro Pack at 300 MAD, Ultra Experience at 450 MAD and Exclusive Supreme VIP at 600 MAD. Each pack states quality, devices (non-simultaneous on Ultra and VIP) and VOD access.",
            "Buying IPTV Morocco with Boxtv.ma also means WhatsApp activation 24/7 and a satisfied-or-refunded guarantee within 45 days — no misleading free trial.",
          ],
        }
      : seoBlocks.abonnement;

  const longSeo = locale === "en" ? abonnementSeoEn : abonnementSeoFr;

  return (
    <>
      <LocalizedPageHero page="pricing" />
      <section className="section !pb-0">
        <div className="container-page">
          <SeoContentBlock title={intro.title} paragraphs={intro.paragraphs} />
        </div>
      </section>
      <Pricing showHeader={false} />
      <section className="section !pt-0">
        <div className="container-page max-w-3xl space-y-4 text-[var(--text-muted)] leading-relaxed">
          <p>{t.pages.pricing.p1}</p>
          <p>{t.pages.pricing.p2}</p>
        </div>
        <div className="container-page mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappUrl(t.common.waOrder)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            {t.pages.pricing.orderWa}
          </a>
          <Link href={`${PATHS.home}#commander`} className="btn btn-secondary">
            {t.pages.pricing.orderForm}
          </Link>
        </div>
      </section>

      <section
        id="guide-tarifs-iptv-maroc"
        className="section border-t border-[var(--border)] bg-[rgba(10,16,40,0.35)]"
      >
        <div className="container-page max-w-3xl">
          <h2 className="section-title">{longSeo.title}</h2>
          <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
            {longSeo.paragraphs.map((p) => (
              <p key={p.slice(0, 56)}>{p}</p>
            ))}
          </div>
          <h3 className="mt-10 mb-4 text-lg font-semibold text-white">{longSeo.citiesLabel}</h3>
          <div className="flex flex-wrap gap-2">
            {localCities.map((city) => (
              <span
                key={city}
                className="rounded-full border border-[var(--border)] px-3 py-1.5 text-sm text-[var(--text-muted)]"
              >
                IPTV {city}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-zinc-300">
            <Link href={PATHS.guide} className="hover:underline">
              {t.nav.guide}
            </Link>
            <Link href={PATHS.fonctionnalites} className="hover:underline">
              {t.nav.features}
            </Link>
            <Link href={PATHS.home} className="hover:underline">
              {t.pages.pricing.homeLink}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
