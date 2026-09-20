import { SITE_URL } from "./constants";
import { legalPages } from "./legal";
import { blogPostPath, blogPosts } from "./blog";
import { LOCALE_PREFIX, withLocale } from "./locale";

/**
 * Canonical French URL slugs — single source of truth for SEO, nav, sitemap.
 * All public pages are under `/fr` by default (no redirect required).
 * No trailing slash (matches next.config trailingSlash: false).
 */
export const PATHS = {
  home: LOCALE_PREFIX,
  abonnement: withLocale("/abonnement-iptv"),
  fonctionnalites: withLocale("/fonctionnalites"),
  guide: withLocale("/guide"),
  faq: withLocale("/faq"),
  blog: withLocale("/blog"),
  contact: withLocale("/contact"),
  planDuSite: withLocale("/sitemap-html"),
  fluxRss: "/flux.xml",
  fluxAtom: "/atom.xml",
  sitemapXml: "/sitemap.xml",
  robotsTxt: "/robots.txt",
  llms: "/llms.txt",
} as const;

export type PathKey = keyof typeof PATHS;
export type AppPath = (typeof PATHS)[PathKey];

export type PublicRoute = {
  path: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  /** ISO date used as sitemap lastmod (content freshness). */
  lastmod: string;
};

/** Bump when marketing content ships — drives sitemap lastmod. */
export const SITE_CONTENT_LASTMOD = "2026-09-19";

/** Public indexable routes with `/fr` French slugs. */
export const publicRoutes: PublicRoute[] = [
  { path: PATHS.home, changeFrequency: "daily", priority: 1, lastmod: SITE_CONTENT_LASTMOD },
  {
    path: PATHS.abonnement,
    changeFrequency: "weekly",
    priority: 0.9,
    lastmod: SITE_CONTENT_LASTMOD,
  },
  {
    path: PATHS.fonctionnalites,
    changeFrequency: "weekly",
    priority: 0.8,
    lastmod: SITE_CONTENT_LASTMOD,
  },
  { path: PATHS.guide, changeFrequency: "weekly", priority: 0.8, lastmod: SITE_CONTENT_LASTMOD },
  { path: PATHS.faq, changeFrequency: "monthly", priority: 0.7, lastmod: SITE_CONTENT_LASTMOD },
  { path: PATHS.blog, changeFrequency: "weekly", priority: 0.75, lastmod: SITE_CONTENT_LASTMOD },
  {
    path: PATHS.contact,
    changeFrequency: "monthly",
    priority: 0.7,
    lastmod: SITE_CONTENT_LASTMOD,
  },
  {
    path: PATHS.planDuSite,
    changeFrequency: "monthly",
    priority: 0.7,
    lastmod: SITE_CONTENT_LASTMOD,
  },
  ...blogPosts.map((post) => ({
    path: blogPostPath(post.slug),
    changeFrequency: "monthly" as const,
    priority: 0.65,
    lastmod: post.date,
  })),
  ...legalPages.map((page) => ({
    path: withLocale(`/legal/${page.path}`),
    changeFrequency: "yearly" as const,
    priority: 0.3,
    lastmod: SITE_CONTENT_LASTMOD,
  })),
];

export function absolutePublicUrl(path: string): string {
  if (!path || path === "/") return `${SITE_URL}${LOCALE_PREFIX}`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Legacy / English slugs → French `/fr` destinations (301). */
export const legacyRedirects: { source: string; destination: string }[] = [
  { source: "/guide-installation", destination: PATHS.guide },
  { source: "/pricing", destination: PATHS.abonnement },
  { source: "/prices", destination: PATHS.abonnement },
  { source: "/tarifs", destination: PATHS.abonnement },
  { source: "/subscription", destination: PATHS.abonnement },
  { source: "/features", destination: PATHS.fonctionnalites },
  { source: "/install", destination: PATHS.guide },
  { source: "/installation", destination: PATHS.guide },
  { source: "/about", destination: PATHS.home },
  { source: "/home", destination: PATHS.home },
  { source: "/iptv", destination: PATHS.abonnement },
  { source: "/iptv-maroc", destination: PATHS.abonnement },
  { source: "/rss", destination: PATHS.fluxRss },
  { source: "/rss.xml", destination: PATHS.fluxRss },
  { source: "/feed", destination: PATHS.fluxRss },
  { source: "/feed.xml", destination: PATHS.fluxRss },
  { source: "/atom", destination: PATHS.fluxAtom },
];
