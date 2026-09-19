"use client";

import Image from "next/image";
import { Accordion } from "./ui/Accordion";
import {
  NINO_PLAY_STORE_URL,
  deviceGuides,
  recommendedApps,
  universalSteps,
} from "@/lib/installation";
import { useI18n } from "@/lib/i18n/LanguageProvider";

function GooglePlayBadge({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block transition hover:opacity-90 hover:brightness-110 ${className}`}
      aria-label="Disponible sur Google Play — Nino Player"
    >
      <Image
        src="/google-play-badge.png"
        alt="Disponible sur Google Play"
        width={180}
        height={54}
        className="h-12 w-auto"
      />
    </a>
  );
}

export function RecommendedApps() {
  return (
    <div className="mb-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {recommendedApps.map((app) => (
        <article key={app.name} className="panel flex flex-col gap-3 p-4">
          <div className="flex items-start gap-3">
            {"logo" in app && app.logo ? (
              <Image
                src={app.logo}
                alt={app.name}
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-white/15"
              />
            ) : (
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-xs font-semibold text-zinc-300 ring-1 ring-white/15">
                {app.name.slice(0, 2)}
              </span>
            )}
            <div>
              <h3 className="mb-1 font-semibold">{app.name}</h3>
              <p className="text-sm text-[var(--text-muted)]">{app.description}</p>
            </div>
          </div>
          {"storeUrl" in app && app.storeUrl ? (
            <GooglePlayBadge href={app.storeUrl} />
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function NinoPlayerQuickGuide() {
  const { t } = useI18n();

  return (
    <div className="panel mb-10 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Image
          src="/nino-player.png"
          alt="Nino Player"
          width={72}
          height={72}
          className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover shadow-[0_8px_24px_rgba(225,29,46,0.35)] ring-1 ring-white/20"
        />
        <div>
          <h3 className="text-lg font-semibold">{t.install.ninoTitle}</h3>
          <p className="text-sm text-[var(--text-muted)]">{t.install.ninoText}</p>
        </div>
      </div>
      <GooglePlayBadge href={NINO_PLAY_STORE_URL} className="shrink-0 self-start sm:self-center" />
    </div>
  );
}

export function InstallationGuide() {
  const { t } = useI18n();

  const deviceItems = deviceGuides.map((g) => ({
    title: g.device,
    content: (
      <ol className="list-decimal space-y-2 pl-4">
        {g.steps.map((s) => (
          <li key={s.title}>
            <strong className="text-[var(--text)]">{s.title}.</strong> {s.content}
          </li>
        ))}
      </ol>
    ),
  }));

  const universalItems = universalSteps.map((s) => ({
    title: s.title,
    content: <p>{s.content}</p>,
  }));

  return (
    <section className="section border-y border-[var(--border)]">
      <div className="container-page">
        <h2 className="section-title">{t.install.title}</h2>
        <p className="section-lead">{t.install.lead}</p>
        <RecommendedApps />
        <NinoPlayerQuickGuide />
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-3 text-lg font-semibold">{t.install.byDevice}</h3>
            <Accordion items={deviceItems} />
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">{t.install.universal}</h3>
            <Accordion items={universalItems} />
          </div>
        </div>
      </div>
    </section>
  );
}
