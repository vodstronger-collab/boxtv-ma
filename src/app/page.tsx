import { SiteShell } from "@/components/layout/SiteShell";
import { Hero } from "@/components/Hero";
import { Benefits } from "@/components/Benefits";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { WhyChooseIptv } from "@/components/WhyChooseIptv";
import { TrialForm } from "@/components/TrialForm";
import { Reviews } from "@/components/Reviews";
import { InstallationGuide } from "@/components/InstallationGuide";
import { Support } from "@/components/Support";
import { FAQ } from "@/components/FAQ";
import { LocalSeo } from "@/components/LocalSeo";
import { JsonLd } from "@/components/seo/JsonLd";
import { productOffersSchema } from "@/lib/schema";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  createMetadata,
} from "@/lib/metadata";
import { PATHS } from "@/lib/routes";

export const metadata = createMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: PATHS.home,
  keywords: DEFAULT_KEYWORDS,
});

export default function HomePage() {
  return (
    <SiteShell>
      <JsonLd data={productOffersSchema()} />
      <Hero />
      <Benefits />
      <Features />
      <Pricing />
      <WhyChooseIptv />
      <TrialForm />
      <Reviews />
      <InstallationGuide />
      <Support />
      <FAQ />
      <LocalSeo />
    </SiteShell>
  );
}
