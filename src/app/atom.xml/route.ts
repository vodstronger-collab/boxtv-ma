import { SITE_NAME, SITE_URL, CONTACT_EMAIL } from "@/lib/constants";
import { blogPostPath, blogPosts } from "@/lib/blog";
import { PATHS, SITE_CONTENT_LASTMOD, absolutePublicUrl } from "@/lib/routes";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const blogUrl = absolutePublicUrl(PATHS.blog);
  const entries = blogPosts
    .map((post) => {
      const link = absolutePublicUrl(blogPostPath(post.slug));
      return `  <entry>
    <title>${escapeXml(post.title)}</title>
    <link href="${escapeXml(link)}" rel="alternate"/>
    <id>${escapeXml(link)}</id>
    <updated>${new Date(post.date).toISOString()}</updated>
    <summary>${escapeXml(post.excerpt)}</summary>
    <category term="${escapeXml(post.category)}"/>
  </entry>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(`${SITE_NAME} — Guides IPTV`)}</title>
  <subtitle>${escapeXml("Guides et actualités IPTV Maroc — Boxtv.ma")}</subtitle>
  <link href="${escapeXml(absolutePublicUrl(PATHS.fluxAtom))}" rel="self"/>
  <link href="${escapeXml(SITE_URL)}" rel="alternate"/>
  <id>${escapeXml(blogUrl)}</id>
  <updated>${new Date(SITE_CONTENT_LASTMOD).toISOString()}</updated>
  <author>
    <name>${escapeXml(SITE_NAME)}</name>
    <email>${escapeXml(CONTACT_EMAIL)}</email>
  </author>
${entries}
</feed>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
