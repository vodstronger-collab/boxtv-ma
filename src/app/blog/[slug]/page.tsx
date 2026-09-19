import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { createMetadata, absoluteUrl } from "@/lib/metadata";
import { blogPostPath, blogPosts, getPostBySlug } from "@/lib/blog";
import { PATHS } from "@/lib/routes";
import { SITE_NAME } from "@/lib/constants";
import { breadcrumbSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return createMetadata({
    title: `${post.title} | ${SITE_NAME}`,
    description: post.metaDescription,
    path: blogPostPath(post.slug),
    keywords: post.keywords,
    type: "article",
  });
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const url = absoluteUrl(blogPostPath(post.slug));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "fr-MA",
    keywords: post.keywords.join(", "),
    articleSection: post.category,
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
    mainEntityOfPage: url,
    url,
  };

  return (
    <SiteShell>
      <JsonLd
        data={[
          articleSchema,
          breadcrumbSchema([
            { name: "Accueil", path: PATHS.home },
            { name: "Blog", path: PATHS.blog },
            { name: post.title, path: blogPostPath(post.slug) },
          ]),
        ]}
      />
      <article className="section" itemScope itemType="https://schema.org/Article">
        <div className="container-page max-w-3xl">
          <p className="mb-4 text-sm text-[var(--text-muted)]">
            <Link href={PATHS.blog} className="text-zinc-300 hover:underline">
              ← Blog
            </Link>
          </p>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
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
          <h1 className="font-display text-3xl font-semibold leading-tight md:text-4xl" itemProp="headline">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-[var(--text-muted)]" itemProp="description">
            {post.excerpt}
          </p>

          <div className="prose-article mt-10 space-y-10" itemProp="articleBody">
            {post.sections.map((section, sectionIndex) => (
              <section key={section.heading}>
                <h2 className="mb-3 text-xl font-semibold text-white">{section.heading}</h2>
                <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
                  {section.paragraphs.map((p, pIndex) => (
                    <p key={`${section.heading}-${pIndex}`}>
                      {p}
                      {sectionIndex === 1 &&
                        pIndex === section.paragraphs.length - 1 &&
                        post.externalLinks[0] && (
                          <>
                            {" "}
                            <a
                              href={post.externalLinks[0].href}
                              className="font-medium text-zinc-300 underline-offset-2 hover:underline"
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              {post.externalLinks[0].anchor}
                            </a>
                            .
                          </>
                        )}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {post.externalLinks.length > 0 && (
            <aside className="panel mt-10 space-y-3 p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Ressource partenaire
              </h2>
              <ul className="space-y-2 text-sm">
                {post.externalLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-medium text-zinc-300 underline-offset-4 hover:underline"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {link.anchor}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {post.relatedInternal && post.relatedInternal.length > 0 && (
            <nav className="mt-8 flex flex-wrap gap-4 text-sm text-zinc-300" aria-label="Liens internes">
              {post.relatedInternal.map((link) => (
                <Link key={link.href} href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </article>
    </SiteShell>
  );
}
