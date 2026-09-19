import { SiteShell } from "@/components/layout/SiteShell";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";
import { createMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/routes";
import { fonctionnalitesIntro, techPillars } from "@/lib/fonctionnalites";
import { FeaturesPageCtas } from "@/components/FeaturesPageCtas";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";

export const metadata = createMetadata({
  title: "Fonctionnalités IPTV | Meilleur IPTV Maroc, Serveur Stable & 4K - Boxtv.ma",
  description:
    "Infrastructure Boxtv.ma : serveurs VPS dédiés, codec H.265 4K, Anti-freeze 2.2, EPG dynamique et routage Smart-OTT pour un IPTV Maroc stable.",
  path: PATHS.fonctionnalites,
  keywords: [
    "Meilleur IPTV Maroc",
    "Serveur IPTV stable",
    "IPTV 4K Maroc",
    "Anti-freeze 2.2",
    "abonnement IPTV Maroc",
  ],
});

export default function FonctionnalitesPage() {
  return (
    <SiteShell>
      <LocalizedPageHero page="features" />
      <section className="section">
        <div className="container-page space-y-10">
          <SeoContentBlock
            title={fonctionnalitesIntro.title}
            paragraphs={fonctionnalitesIntro.paragraphs}
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {techPillars.map((p) => (
              <article key={p.title} className="panel p-6">
                <h3 className="mb-2 text-xl font-semibold text-zinc-300">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">{p.description}</p>
              </article>
            ))}
          </div>
          <FeaturesPageCtas />
        </div>
      </section>
    </SiteShell>
  );
}
