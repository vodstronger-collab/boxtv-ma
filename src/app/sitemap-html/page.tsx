import { SiteShell } from "@/components/layout/SiteShell";
import { SitemapHtmlContent } from "@/components/SitemapHtmlContent";
import { createMetadata } from "@/lib/metadata";
import { PATHS } from "@/lib/routes";

export const metadata = createMetadata({
  title: "Plan du site Boxtv.ma | Navigation complète 2026",
  description:
    "Plan du site HTML Boxtv.ma : pages principales, fonctionnalités IPTV, guide d'installation, FAQ, blog, contact et pages légales pour un maillage interne SEO optimal.",
  path: PATHS.planDuSite,
});

export default function SitemapHtmlPage() {
  return (
    <SiteShell showFab={false}>
      <SitemapHtmlContent />
    </SiteShell>
  );
}
