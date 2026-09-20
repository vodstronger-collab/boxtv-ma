import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { LegalPageContent } from "@/components/legal/LegalPageContent";
import { createMetadata } from "@/lib/metadata";
import { getLegalPage, legalPages } from "@/lib/legal";
import { withLocale } from "@/lib/locale";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.path }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) return {};
  return createMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: withLocale(`/legal/${page.path}`),
  });
}

export default async function LegalSlugPage({ params }: Props) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <SiteShell showFab={false}>
      <LegalPageContent page={page} />
    </SiteShell>
  );
}
