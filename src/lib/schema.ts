import {
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from "@/lib/constants";
import { absoluteUrl } from "@/lib/metadata";
import { pricingPlans } from "@/lib/pricing";
import { faqItems } from "@/lib/faq";
import { PATHS, absolutePublicUrl, publicRoutes } from "@/lib/routes";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/opengraph-image"),
    email: CONTACT_EMAIL,
    telephone: WHATSAPP_DISPLAY,
    sameAs: [whatsappUrl()],
    areaServed: {
      "@type": "Country",
      name: "Morocco",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: ["French", "English", "Arabic"],
        telephone: WHATSAPP_DISPLAY,
        url: whatsappUrl(),
        areaServed: "MA",
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: absolutePublicUrl(PATHS.home),
    description:
      "Abonnement IPTV Maroc Premium — streaming HD/4K stable, Anti-freeze, activation WhatsApp 24/7.",
    inLanguage: ["fr-MA", "en"],
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absolutePublicUrl(PATHS.planDuSite),
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function productOffersSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absolutePublicUrl(PATHS.abonnement)}#product`,
    name: "Abonnement IPTV Maroc Premium — Boxtv.ma",
    description:
      "Formules IPTV Maroc 2026 : Pack Pro 300 dhs, Expérience Ultra 450 dhs, VIP 600 dhs/an. HD/FHD/4K, Anti-freeze, garantie 45 jours.",
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    url: absolutePublicUrl(PATHS.abonnement),
    image: absoluteUrl("/logo.png"),
    category: "IPTV Subscription",
    offers: pricingPlans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: String(plan.price),
      priceCurrency: "MAD",
      availability: "https://schema.org/InStock",
      url: absolutePublicUrl(PATHS.abonnement),
      priceValidUntil: `${new Date().getFullYear()}-12-31`,
      seller: { "@id": `${SITE_URL}/#organization` },
    })),
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${absolutePublicUrl(PATHS.faq)}#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function howToSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${absolutePublicUrl(PATHS.guide)}#howto`,
    name: "Guide d'installation IPTV Boxtv.ma — Tous appareils",
    description:
      "Installer Boxtv.ma sur Smart TV, Android, Firestick, Smarters et MAG.",
    inLanguage: "fr-MA",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Choisir un forfait",
        text: "Sélectionnez Pack Pro, Ultra ou VIP selon appareils et qualité.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Commander via WhatsApp",
        text: "Contactez Boxtv.ma sur WhatsApp pour activation guidée 24/7.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Installer le player",
        text: "Configurez Nino Player, Smarters ou l'app adaptée à votre appareil.",
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Profiter du streaming",
        text: "Lancez chaînes live et VOD en HD/4K.",
      },
    ],
  };
}

export function contactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${absolutePublicUrl(PATHS.contact)}#contact`,
    name: "Support & contact Boxtv.ma",
    url: absolutePublicUrl(PATHS.contact),
    mainEntity: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/#sitemap`,
    name: "Pages publiques Boxtv.ma",
    numberOfItems: publicRoutes.length,
    itemListElement: publicRoutes.map((route, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absolutePublicUrl(route.path),
    })),
  };
}
