import { PATHS } from "@/lib/routes";

export type NavKey =
  | "home"
  | "pricing"
  | "features"
  | "guide"
  | "faq"
  | "blog"
  | "contact";

export type NavSeoKey = "home" | "pricing" | "features" | "guide";

export type NavItem = {
  key: NavKey;
  href: string;
  seoKey?: NavSeoKey;
};

/** Main nav — French slugs only (crawlable internal graph). */
export const mainNav: NavItem[] = [
  { key: "home", href: PATHS.home, seoKey: "home" },
  { key: "pricing", href: PATHS.abonnement, seoKey: "pricing" },
  { key: "features", href: PATHS.fonctionnalites, seoKey: "features" },
  { key: "guide", href: PATHS.guide, seoKey: "guide" },
  { key: "faq", href: PATHS.faq },
  { key: "blog", href: PATHS.blog },
  { key: "contact", href: PATHS.contact },
];

export type LegalKey =
  | "mentions"
  | "terms"
  | "aup"
  | "rgpd"
  | "dmca"
  | "privacy"
  | "refund";

export const legalNav: { key: LegalKey; href: string }[] = [
  { key: "mentions", href: "/legal/mentions-legales" },
  { key: "terms", href: "/legal/conditions-utilisation" },
  { key: "aup", href: "/legal/politique-utilisation-acceptable" },
  { key: "rgpd", href: "/legal/conformite-rgpd" },
  { key: "dmca", href: "/legal/politique-dmca" },
  { key: "privacy", href: "/legal/politique-confidentialite" },
  { key: "refund", href: "/legal/remboursement-et-retour" },
];
