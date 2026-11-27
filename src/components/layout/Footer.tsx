"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { legalNav, mainNav } from "@/lib/navigation";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-8 border-t border-[rgba(0,155,58,0.2)] bg-[#0a1610]">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
            {t.common.footerBlurb}
          </p>
          <p className="text-xs text-zinc-400">{t.common.guarantee}</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-300">
            {t.common.navigation}
          </h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.seoKey ? t.navSeo[item.seoKey] : t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={PATHS.planDuSite} className="hover:text-white">
                {t.nav.sitemap}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-300">
            {t.common.legalSection}
          </h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            {legalNav.slice(0, 4).map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {t.legal[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-300">
            {t.common.contactSection}
          </h3>
          <ul className="space-y-2 text-sm text-[var(--text-muted)]">
            <li>
              <a
                href={whatsappUrl(t.common.waInfo)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[rgba(0,155,58,0.15)] bg-[#07110c]">
        <div className="container-page flex flex-col gap-3 py-5 text-xs text-[var(--text-muted)] md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} Boxtv.ma. {t.common.rights}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {legalNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {t.legal[item.key]}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
