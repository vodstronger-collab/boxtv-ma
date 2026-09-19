import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { LocalizedPageHero } from "@/components/layout/LocalizedPageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata, absoluteUrl } from "@/lib/metadata";
import { blogPostPath, blogPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";
import { PATHS } from "@/lib/routes";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata = createMetadata({
  title: "Blog IPTV Maroc 2026 | Guides, avis & abonnement - Boxtv.ma",
  description:
    "Blog IPTV Maroc : guides abonnement IPTV, meilleurs fournisseurs, installation Firestick/Samsung et analyses Ondima, Yasto, Kode.",
  path: PATHS.blog,
  keywords: [
    "blog IPTV Maroc",
    "abonnement IPTV Maroc",
    "meilleur IPTV Maroc",
    "fournisseur IPTV Maroc",
  ],
  type: "article",
});

function blogCollectionSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/blog#collection`,
    name: "Guides & actualités IPTV — Boxtv.ma",
    url: absoluteUrl(PATHS.blog),
    hasPart: blogPosts.map((post) => ({
      "@type": "Article",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      articleSection: post.category,
      author: { "@type": "Organization", name: "Boxtv.ma" },
      url: absoluteUrl(blogPostPath(post.slug)),
    })),
  };
}

export default function BlogPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          blogCollectionSchema(),
          breadcrumbSchema([
            { name: "Accueil", path: PATHS.home },
            { name: "Blog", path: PATHS.blog },
          ]),
        ]}
      />
      <LocalizedPageHero page="blog" />
      <section className="section">
        <div className="container-page grid gap-4 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="panel p-6"
              itemScope
              itemType="https://schema.org/Article"
            >
              <div className="mb-3 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
                <span
                  className="rounded-full border border-[var(--border)] px-2 py-0.5 text-zinc-300"
                  itemProp="articleSection"
                >
                  {post.category}
                </span>
                <time dateTime={post.date} itemProp="datePublished">
                  {post.date}
                </time>
              </div>
              <h2 className="text-xl font-semibold" itemProp="headline">
                <Link
                  href={blogPostPath(post.slug)}
                  className="hover:text-zinc-300"
                >
                  {post.title}
                </Link>
              </h2>
              <p
                className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]"
                itemProp="description"
              >
                {post.excerpt}
              </p>
              <Link
                href={blogPostPath(post.slug)}
                className="mt-4 inline-block text-sm font-medium text-zinc-300 hover:underline"
              >
                Lire l’article →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
