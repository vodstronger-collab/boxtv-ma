import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/metadata";
import { PATHS } from "@/lib/routes";

/** Major AI search / training crawlers — explicitly allowed for GEO. */
const AI_USER_AGENTS = [
  "GPTBot",
  "ChatGPT-User",
  "OpenAI-SearchBot",
  "OAI-SearchBot",
  "OpenAIbot",
  "Google-Extended",
  "Googlebot",
  "GoogleOther",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "meta-externalagent",
  "FacebookBot",
  "Amazonbot",
  "cohere-ai",
  "Diffbot",
  "YouBot",
] as const;

const SENSITIVE_DISALLOW = [
  "/api/",
  "/admin/",
  "/private/",
  "/_next/data/",
];

export default function robots(): MetadataRoute.Robots {
  const aiRules: MetadataRoute.Robots["rules"] = AI_USER_AGENTS.map(
    (userAgent) => ({
      userAgent,
      allow: "/",
      disallow: SENSITIVE_DISALLOW,
    }),
  );

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: SENSITIVE_DISALLOW,
      },
      ...aiRules,
    ],
    sitemap: `${SITE_URL}${PATHS.sitemapXml}`,
    host: SITE_URL,
  };
}
