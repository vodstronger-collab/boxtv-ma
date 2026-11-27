"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { mainNav } from "@/lib/navigation";
import { whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { type Locale, localeLabels, locales } from "@/lib/i18n/dictionaries";

export function Header() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useI18n();

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(0,155,58,0.2)] bg-[#07110c]/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo priority />

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.mainAria}>
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2.5 py-1.5 text-sm text-[var(--text-muted)] transition hover:bg-[rgba(0,155,58,0.12)] hover:text-white"
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <div className="flex rounded-md border border-[rgba(0,155,58,0.3)] p-0.5 text-xs font-semibold">
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`rounded px-2.5 py-1 transition ${
                  locale === code
                    ? "bg-[#009b3a] text-white"
                    : "text-[var(--text-muted)]"
                }`}
                aria-pressed={locale === code}
                aria-label={code === "fr" ? "Français" : "English"}
              >
                {localeLabels[code as Locale]}
              </button>
            ))}
          </div>
          <a
            href={whatsappUrl(t.common.waInfo)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost !px-3 !py-2 text-sm"
          >
            {t.common.whatsapp}
          </a>
          <Link href={PATHS.abonnement} className="btn btn-primary !px-4 !py-2 text-sm">
            {t.common.start}
          </Link>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-[rgba(0,155,58,0.3)] bg-[#07110c] lg:hidden"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-[rgba(0,155,58,0.2)] bg-[#0a1610] lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label={t.nav.mobileAria}>
            <div className="mb-2 flex gap-2 px-1">
              {locales.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  className={`rounded-md px-3 py-1 text-xs font-semibold ${
                    locale === code
                      ? "bg-[#009b3a] text-white"
                      : "border border-[rgba(0,155,58,0.3)] text-[var(--text-muted)]"
                  }`}
                >
                  {localeLabels[code]}
                </button>
              ))}
            </div>
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-[var(--text)] hover:bg-[rgba(0,155,58,0.12)]"
                onClick={() => setOpen(false)}
              >
                {t.nav[item.key]}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[var(--border)] pt-3">
              <a
                href={whatsappUrl(t.common.waInfo)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {t.common.whatsapp}
              </a>
              <Link
                href={PATHS.abonnement}
                className="btn btn-primary"
                onClick={() => setOpen(false)}
              >
                {t.common.start}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
