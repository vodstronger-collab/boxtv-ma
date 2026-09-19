import { SiteShell } from "@/components/layout/SiteShell";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";
import { SeoContentBlock } from "@/components/seo/SeoContentBlock";
import {
  NinoPlayerQuickGuide,
  RecommendedApps,
} from "@/components/InstallationGuide";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/routes";
import { seoBlocks } from "@/lib/seo-content";
import { deviceGuides, universalSteps } from "@/lib/installation";
import { GuidePageAssist } from "@/components/GuidePageAssist";
import { breadcrumbSchema, howToSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: "Guide IPTV Maroc | Smart TV, Android, Firestick & Smarters - Boxtv.ma",
  description:
    "Tutoriels Smart TV (NetIPTV/SetIPTV), Android, Firestick, Smarters, MAG — guide d'installation IPTV Boxtv.ma.",
  path: PATHS.guide,
  keywords: [
    "IPTV Smart TV Maroc",
    "IPTV Android Maroc",
    "IPTV Firestick Maroc",
    "IPTV Smarters Maroc",
    "guide installation IPTV",
  ],
});

export default function GuidePage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          howToSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: PATHS.home },
            { name: "Guide d'installation", path: PATHS.guide },
          ]),
        ]}
      />
      <LocalizedPageHero page="guide" />
      <section className="section !pb-0">
        <div className="container-page space-y-8">
          <SeoContentBlock title={seoBlocks.guide.title} paragraphs={seoBlocks.guide.paragraphs} />
          <RecommendedApps />
          <NinoPlayerQuickGuide />
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-2xl font-semibold">Smart TV / Android / Firestick / MAG</h2>
              <Accordion
                items={deviceGuides.map((g) => ({
                  title: g.device,
                  content: (
                    <ol className="list-decimal space-y-2 pl-4">
                      {g.steps.map((s) => (
                        <li key={s.title}>
                          <strong className="text-[var(--text)]">{s.title}.</strong> {s.content}
                        </li>
                      ))}
                    </ol>
                  ),
                }))}
              />
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-semibold">Boxtv.ma</h2>
              <Accordion
                items={universalSteps.map((s) => ({
                  title: s.title,
                  content: <p>{s.content}</p>,
                }))}
              />
            </div>
          </div>
          <GuidePageAssist />
        </div>
      </section>
    </SiteShell>
  );
}
