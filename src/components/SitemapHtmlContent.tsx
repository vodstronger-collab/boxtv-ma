"use client";

import Link from "next/link";
import { legalNav, mainNav } from "@/lib/navigation";
import { PATHS } from "@/lib/routes";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";

export function SitemapHtmlContent() {
  const { t } = useI18n();

  const sections = [
    {
      title: t.pages.sitemap.main,
      links: mainNav.slice(0, 4).map((item) => ({
        href: item.href,
        label: item.seoKey ? t.navSeo[item.seoKey] : t.nav[item.key],
      })),
    },
    {
      title: t.pages.sitemap.resources,
      links: [
        ...mainNav.slice(4).map((item) => ({
          href: item.href,
          label: item.seoKey ? t.navSeo[item.seoKey] : t.nav[item.key],
        })),
        { href: PATHS.fluxRss, label: "Flux RSS" },
        { href: PATHS.fluxAtom, label: "Flux Atom" },
      ],
    },
    {
      title: t.pages.sitemap.legalInfo,
      links: legalNav.map((item) => ({
        href: item.href,
        label: t.legal[item.key],
      })),
    },
  ];

  return (
    <>
      <LocalizedPageHero page="sitemap" />
      <section className="section">
        <div className="container-page space-y-10">
          <div className="panel space-y-2 p-5 text-sm text-[var(--text-muted)]">
            <p>
              {t.pages.sitemap.xml}{" "}
              <Link href={PATHS.sitemapXml} className="text-zinc-300 hover:underline">
                {PATHS.sitemapXml}
              </Link>
            </p>
            <p>
              RSS{" "}
              <Link href={PATHS.fluxRss} className="text-zinc-300 hover:underline">
                {PATHS.fluxRss}
              </Link>
              {" · "}
              Atom{" "}
              <Link href={PATHS.fluxAtom} className="text-zinc-300 hover:underline">
                {PATHS.fluxAtom}
              </Link>
            </p>
          </div>
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-display mb-4 text-2xl font-semibold">{section.title}</h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="panel block px-4 py-3 text-sm text-[var(--text-muted)] transition hover:border-white/40 hover:text-zinc-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
