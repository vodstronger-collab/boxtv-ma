import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/routes";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: "FAQ Best IPTV | IPTV Subscription UK & Service Providers - Boxtv.ma",
  description:
    "FAQ on best IPTV services, UK subscription, providers, garantie 45 jours, débit 4K et multi-appareils Boxtv.ma.",
  path: PATHS.faq,
  keywords: [
    "IPTV subscription UK",
    "best IPTV services",
    "IPTV service providers",
    "best IPTV",
  ],
});

export default function FaqPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          faqPageSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: PATHS.home },
            { name: "FAQ", path: PATHS.faq },
          ]),
        ]}
      />
      <LocalizedPageHero page="faq" />
      <FAQ compact />
      <section className="section !pt-0">
        <div className="container-page flex flex-wrap gap-4 text-sm text-zinc-300">
          <Link href={PATHS.contact} className="hover:underline">
            Contact
          </Link>
          <Link href={PATHS.blog} className="hover:underline">
            Blog
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
