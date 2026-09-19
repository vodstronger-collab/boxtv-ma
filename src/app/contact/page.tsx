import { SiteShell } from "@/components/layout/SiteShell";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";
import { TrustBadge } from "@/components/TrustBadge";
import { TrialForm } from "@/components/TrialForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { breadcrumbSchema, contactPageSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: "Contact Boxtv.ma | Support WhatsApp 24/7 & Garantie 45 jours",
  description:
    "Contact WhatsApp/email Boxtv.ma, support 24/7, garantie 45 jours, activation guidée IPTV Maroc.",
  path: PATHS.contact,
  keywords: ["contact Boxtv.ma", "support WhatsApp IPTV", "garantie 45 jours"],
});

export default function ContactPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          contactPageSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: PATHS.home },
            { name: "Contact", path: PATHS.contact },
          ]),
        ]}
      />
      <LocalizedPageHero page="contact" />
      <section className="section !pb-0">
        <div className="container-page grid gap-4 md:grid-cols-3">
          <a
            href={whatsappUrl("Bonjour Boxtv.ma, contact support.")}
            target="_blank"
            rel="noopener noreferrer"
            className="panel p-6 transition hover:border-red-400/40"
          >
            <h2 className="text-lg font-semibold">WhatsApp</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{WHATSAPP_DISPLAY}</p>
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="panel p-6 transition hover:border-red-400/40"
          >
            <h2 className="text-lg font-semibold">E-mail</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">{CONTACT_EMAIL}</p>
          </a>
          <div className="panel flex items-center p-6">
            <TrustBadge />
          </div>
        </div>
      </section>
      <TrialForm />
    </SiteShell>
  );
}
