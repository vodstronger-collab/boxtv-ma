/** Default public locale prefix — all crawlable page links use this. */
export const LOCALE_PREFIX = "/fr" as const;

/** Prefix a site path with `/fr` (idempotent). Technical roots like `/sitemap.xml` stay unprefixed. */
export function withLocale(path: string): string {
  if (!path || path === "/") return LOCALE_PREFIX;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === LOCALE_PREFIX || normalized.startsWith(`${LOCALE_PREFIX}/`)) {
    return normalized;
  }
  return `${LOCALE_PREFIX}${normalized}`;
}
