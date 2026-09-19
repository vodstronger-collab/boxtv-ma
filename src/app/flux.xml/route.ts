import { SITE_NAME, CONTACT_EMAIL } from "@/lib/constants";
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
  const channelLink = absolutePublicUrl(PATHS.blog);
  const items = blogPosts
    .map((post) => {
      const link = absolutePublicUrl(blogPostPath(post.slug));
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category)}</category>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_NAME} — Guides IPTV`)}</title>
    <link>${escapeXml(channelLink)}</link>
    <description>${escapeXml(
      "Guides et actualités IPTV Maroc — abonnement, installation, 4K et support Boxtv.ma.",
    )}</description>
    <language>fr-MA</language>
    <lastBuildDate>${new Date(SITE_CONTENT_LASTMOD).toUTCString()}</lastBuildDate>
    <managingEditor>${escapeXml(CONTACT_EMAIL)} (${escapeXml(SITE_NAME)})</managingEditor>
    <atom:link href="${escapeXml(absolutePublicUrl(PATHS.fluxRss))}" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
