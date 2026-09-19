import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, CONTACT_EMAIL } from "./constants";
import { PATHS, absolutePublicUrl } from "./routes";

export { SITE_URL };

export const DEFAULT_TITLE =
  "IPTV Maroc Premium 2026 | +45 000 Chaînes HD/4K - Boxtv.ma";

export const DEFAULT_DESCRIPTION =
  "Découvrez Boxtv.ma, le leader de l'abonnement IPTV Maroc Premium. Profitez d'un accès 4K ultra-stable, anti-freeze et d'un support 24/7 sur tous vos écrans.";

export const DEFAULT_KEYWORDS = [
  "IPTV Maroc",
  "abonnement IPTV Maroc",
  "meilleur IPTV Maroc",
  "fournisseur IPTV Maroc",
  "acheter IPTV Maroc",
  "recharge IPTV Maroc",
  "IPTV 4K Maroc",
  "IPTV HD Maroc",
];

export const OG_IMAGE = "/opengraph-image";

/** Always emit absolute HTTPS URLs without trailing slash. */
export function absoluteUrl(path = ""): string {
  return absolutePublicUrl(path || "/");
}

/** Public pages are always indexable — never emit noindex. */
export const PUBLIC_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  nocache: false,
  noarchive: false,
  nosnippet: false,
  noimageindex: false,
  googleBot: {
    index: true,
    follow: true,
    noimageindex: false,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

type CreateMetadataInput = {
  title: string;
  description: string;
  /** French path starting with `/`, or `/` for home. */
  path: string;
  keywords?: string[];
  type?: "website" | "article";
};

export function createMetadata({
  title,
  description,
  path,
  keywords,
  type = "website",
}: CreateMetadataInput): Metadata {
  const canonical = absoluteUrl(path);

  return {
    title: {
      absolute: title,
    },
    description,
    keywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "Entertainment",
    applicationName: SITE_NAME,
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: PUBLIC_ROBOTS,
    alternates: {
      canonical,
      languages: {
        "fr-MA": canonical,
        "x-default": canonical,
      },
      types: {
        "application/rss+xml": absoluteUrl(PATHS.fluxRss),
        "application/atom+xml": absoluteUrl(PATHS.fluxAtom),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "fr_MA",
      alternateLocale: ["en_US", "en_GB"],
      type,
      images: [
        {
          url: absoluteUrl(OG_IMAGE),
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — IPTV Maroc Premium`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(OG_IMAGE)],
    },
    other: {
      "contact:email": CONTACT_EMAIL,
      "geo.region": "MA",
      "geo.placename": "Morocco",
    },
  };
}
