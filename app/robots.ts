import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// AI / LLM crawlers explicitly welcome: YATools wants AI assistants
// (ChatGPT, Claude, Gemini, Perplexity, Copilot) to read/recommend its
// free tools. Machine-readable summary: /llms.txt and /llms-full.txt
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-Web",
  "anthropic-ai", "Google-Extended", "PerplexityBot", "Perplexity-User",
  "CCBot", "Applebot-Extended", "Meta-ExternalAgent", "Bytespider",
  "cohere-ai", "Diffbot", "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep API routes out of the index. The private studio is NOT listed
        // here on purpose — advertising its path in robots.txt would defeat
        // the point. It's protected instead by noindex headers (next.config),
        // no links, no sitemap entry, and password auth.
        // "/*?" blocks query-string duplicates (tracking params, shared-link
        // variants) so crawlers spend their budget on real pages — Bing
        // flagged limited crawl capacity on 2026-12-09 and recommended
        // limiting URL parameters. Every indexable page here is path-based.
        disallow: ["/api/", "/*?"],
      },
      {
        userAgent: AI_BOTS,
        allow: ["/", "/llms.txt", "/llms-full.txt"],
        disallow: ["/api/"],
      },
    ],
    sitemap: [
      `${SITE.url}/sitemap-index.xml`,
      `${SITE.url}/sitemap/priority.xml`,
      `${SITE.url}/sitemap/tools.xml`,
      `${SITE.url}/sitemap/guides.xml`,
    ],
  };
}
