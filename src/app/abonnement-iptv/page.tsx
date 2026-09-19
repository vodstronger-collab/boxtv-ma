import { SiteShell } from "@/components/layout/SiteShell";
import { AbonnementContent } from "@/components/AbonnementContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/routes";
import { breadcrumbSchema, productOffersSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: "Abonnement IPTV Maroc Premium | Tarifs & Formules 2026 - Boxtv.ma",
  description:
    "Tarifs IPTV Maroc 2026 : Pack Pro 300 dhs, Expérience Ultra 450 dhs, VIP 600 dhs/an. Acheter IPTV Maroc avec serveurs VPS OTT, garantie 45 jours et activation WhatsApp 24/7.",
  path: PATHS.abonnement,
  keywords: [
    "abonnement IPTV Maroc",
    "tarifs IPTV Maroc",
    "acheter IPTV Maroc",
    "prix IPTV",
    "IPTV 4K Maroc",
  ],
});

export default function AbonnementPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          productOffersSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: PATHS.home },
            { name: "Abonnement IPTV Maroc", path: PATHS.abonnement },
          ]),
        ]}
      />
      <AbonnementContent />
    </SiteShell>
  );
}
