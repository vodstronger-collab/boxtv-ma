import Image from "next/image";
import Link from "next/link";
import { whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { Logo } from "@/components/layout/Logo";
import { fr } from "@/lib/i18n/dictionaries";

/** Server-rendered hero — 2 columns (texte + image), pas plein écran. */
export function Hero() {
  const t = fr;

  return (
    <section className="relative overflow-hidden border-b border-[rgba(0,155,58,0.18)] bg-[#07110c]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(0,155,58,0.12),transparent_45%),radial-gradient(ellipse_at_90%_60%,rgba(232,163,23,0.08),transparent_40%)]"
      />

      <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-12 lg:py-20">
        <div className="space-y-5">
          <Logo size="md" priority />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {t.hero.eyebrow}
          </p>
          <h1 className="text-3xl font-bold leading-[1.12] tracking-tight text-white md:text-4xl lg:text-[2.65rem]">
            {t.hero.h1}
          </h1>
          <p className="text-lg font-semibold text-[#e8a317] md:text-xl">{t.hero.sub}</p>
          <p className="max-w-xl text-base leading-relaxed text-[var(--text-muted)]">{t.hero.lead}</p>

          <div className="flex flex-wrap gap-2 pt-1">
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] transition hover:brightness-105"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.5 3.5A11 11 0 0 0 2.1 17.3L1 23l5.9-1.5A11 11 0 1 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.9.9-3.4-.2-.3A9 9 0 1 1 12 20.5zm5.2-6.7c-.3-.1-1.6-.8-1.8-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3s-1 1-1 2.4 1 2.8 1.2 3 .2.3 2 3.1c2.1 2.3 2.8 2.1 3.3 2.3.4.1.7.1 1-.1.3-.2 1.2-1.1 1.4-1.4.2-.3.2-.5.1-.6l-1.1-.5z" />
              </svg>
              {t.hero.waCta}
            </a>
            <Link
              href={PATHS.abonnement}
              className="inline-flex items-center justify-center rounded-full bg-[#e8a317] px-5 py-3 text-sm font-bold text-[#1a1200] shadow-[0_10px_28px_rgba(232,163,23,0.3)] transition hover:brightness-105"
            >
              {t.common.start}
            </Link>
            <Link
              href={`${PATHS.home}#pricing`}
              className="inline-flex items-center justify-center rounded-full border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/60 hover:bg-white/5"
            >
              {t.common.seePlans}
            </Link>
          </div>

          <p className="text-sm text-[var(--text-muted)]">
            {t.common.guarantee.split("—")[0].trim()} · {t.hero.fromPrice}
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle,rgba(0,155,58,0.22),transparent_65%)] blur-2xl"
          />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
            <Image
              src="/hero-iptv-maroc.jpg"
              alt="Salon moderne avec TV 4K — streaming IPTV Maroc Boxtv.ma"
              width={960}
              height={600}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
