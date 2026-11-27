import type { Metadata, Viewport } from "next";
import { Outfit, Syne } from "next/font/google";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  OG_IMAGE,
  PUBLIC_ROBOTS,
  SITE_URL,
  absoluteUrl,
} from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  itemListSiteSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "optional",
  weight: ["600", "700"],
  preload: true,
  adjustFontFallback: true,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "optional",
  preload: true,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07110c" },
    { media: "(prefers-color-scheme: light)", color: "#07110c" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  applicationName: SITE_NAME,
  category: "Entertainment",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [{ url: "/icon", type: "image/png", sizes: "32x32" }],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
  },
  robots: PUBLIC_ROBOTS,
  alternates: {
    canonical: absoluteUrl(PATHS.home),
    languages: {
      "fr-MA": absoluteUrl(PATHS.home),
      "x-default": absoluteUrl(PATHS.home),
    },
    types: {
      "application/rss+xml": absoluteUrl(PATHS.fluxRss),
      "application/atom+xml": absoluteUrl(PATHS.fluxAtom),
    },
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: absoluteUrl(PATHS.home),
    siteName: SITE_NAME,
    locale: "fr_MA",
    alternateLocale: ["en_US", "en_GB"],
    type: "website",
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
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [absoluteUrl(OG_IMAGE)],
  },
  other: {
    "geo.region": "MA",
    "geo.placename": "Morocco",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${syne.variable} ${outfit.variable}`}>
      <head>
        <JsonLd data={[organizationSchema(), websiteSchema(), itemListSiteSchema()]} />
      </head>
      <body className="antialiased">
        <div itemScope itemType="https://schema.org/WebPage">
          {children}
        </div>
      </body>
    </html>
  );
}
