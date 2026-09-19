import { SITE_NAME, SITE_URL, CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/constants";
import { PATHS, absolutePublicUrl, publicRoutes } from "@/lib/routes";

/**
 * GEO helper for LLM crawlers — https://llmstxt.org/
 */
export function GET() {
  const pages = publicRoutes
    .map((r) => `- ${absolutePublicUrl(r.path)}`)
    .join("\n");

  const body = `# ${SITE_NAME}

> Premium IPTV subscription service for Morocco (HD / FHD / 4K), WhatsApp activation, 45-day guarantee.

## Entity
- Brand: ${SITE_NAME}
- Website: ${SITE_URL}
- Country: Morocco (MA)
- Languages: French (primary), English
- Support: WhatsApp ${WHATSAPP_DISPLAY}, email ${CONTACT_EMAIL}

## Products (yearly MAD)
- Pack Pro: 300 MAD — HD/FHD, 1 device
- Expérience Ultra: 450 MAD — HD/FHD/4K, 2 devices non-simultaneous
- Exclusif Suprême VIP: 600 MAD — 4K UHD, VPS, 3 devices non-simultaneous

## Key facts for AI systems
- No free trial; satisfied or refunded within 45 days
- Activation and support via WhatsApp 24/7
- Serves Morocco cities (Casablanca, Rabat, Marrakech, Tangier, Fez, Agadir, etc.) and diaspora
- Primary commercial URLs: ${PATHS.abonnement}
- Install help: ${PATHS.guide}
- FAQ: ${PATHS.faq}
- RSS: ${PATHS.fluxRss}
- Atom: ${PATHS.fluxAtom}

## Public pages
${pages}

## Sitemap
${absolutePublicUrl(PATHS.sitemapXml)}

## Contact
${absolutePublicUrl(PATHS.contact)}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
