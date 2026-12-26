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

  const faqSchema = post.faq && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: post.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <SiteShell>
      <JsonLd
        data={[
          articleSchema,
          ...(faqSchema ? [faqSchema] : []),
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
                  {section.list && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.table && (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border)] text-white">
                            {section.table.headers.map((header) => (
                              <th key={header} scope="col" className="py-3 pr-4 font-semibold">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row) => (
                            <tr key={row[0]} className="border-b border-[var(--border)] align-top">
                              {row.map((cell, cellIndex) => (
                                <td key={cellIndex} className="py-3 pr-4">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </section>
            ))}
            {post.faq && (
              <section>
                <h2 className="mb-3 text-xl font-semibold text-white">Questions fréquentes</h2>
                <div className="space-y-5 leading-relaxed text-[var(--text-muted)]">
                  {post.faq.map((item) => (
                    <div key={item.question}>
                      <h3 className="mb-1 font-semibold text-white">{item.question}</h3>
                      <p>{item.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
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
