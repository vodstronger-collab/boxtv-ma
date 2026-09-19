"use client";

import Link from "next/link";
import { whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { DiamondIcon, Logo } from "@/components/layout/Logo";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#050505]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(ellipse_at_10%_90%,rgba(255,255,255,0.05),transparent_50%),linear-gradient(180deg,#050505_0%,#0a0a0c_100%)]"
      />
      <div aria-hidden className="marvel-halftone pointer-events-none absolute inset-0 opacity-80" />
      <div aria-hidden className="marvel-slash pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="animate-glint pointer-events-none absolute inset-y-[20%] left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      <div className="container-page relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-rise space-y-6">
          <Logo size="lg" priority />
          <h1 className="font-display text-4xl leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
            {t.hero.h1}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-[var(--text-muted)]">{t.hero.lead}</p>
          <div className="flex flex-wrap gap-2">
            {t.hero.pills.map((pill) => (
              <span key={pill} className="pill">
                {pill}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={whatsappUrl(t.common.waStart)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {t.common.whatsapp}
            </a>
            <Link href={PATHS.abonnement} className="btn btn-secondary">
              {t.common.start}
            </Link>
            <Link href={`${PATHS.home}#pricing`} className="btn btn-ghost">
              {t.common.seePlans}
            </Link>
          </div>
          <p className="text-sm text-zinc-400">{t.common.guarantee}</p>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

export function HeroVisual() {
  const { t } = useI18n();

  return (
    <div className="animate-rise relative" style={{ animationDelay: "120ms" }}>
      <div className="absolute -inset-6 rounded-xl bg-[radial-gradient(circle,rgba(255,255,255,0.14),transparent_60%)] blur-2xl" />
      <div className="panel relative overflow-hidden p-2 border-white/15 shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
        <div
          className="relative aspect-[16/10] overflow-hidden"
          role="img"
          aria-label={t.hero.h1}
          style={{
            clipPath: "polygon(6% 0, 100% 0, 100% 86%, 94% 100%, 0 100%, 0 14%)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.18),transparent_45%),linear-gradient(155deg,#111_0%,#050505_50%,#18181b_100%)]" />
          <div className="marvel-halftone absolute inset-0 opacity-70" />
          <div className="animate-glint absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/50 to-transparent" />
          <div className="absolute left-5 top-5 right-5 flex items-center justify-between gap-3 border border-white/15 bg-black/55 p-3 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <DiamondIcon size={32} />
              <span className="font-display text-sm font-semibold tracking-tight text-white">
                Boxtv.ma
              </span>
            </div>
            <span className="border border-white/30 bg-white/10 px-2.5 py-0.5 text-xs font-bold tracking-widest text-white">
              4K
            </span>
          </div>
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
            <p className="text-sm font-medium text-zinc-400">{t.hero.liveVod}</p>
            <span className="bg-gradient-to-r from-zinc-200 to-white px-3 py-1 text-xs font-bold tracking-wider text-black shadow-[0_0_24px_rgba(255,255,255,0.25)]">
              {t.common.liveBadge}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
