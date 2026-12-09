import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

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
    ],
    sitemap: [
      `${SITE.url}/sitemap-index.xml`,
      `${SITE.url}/sitemap/priority.xml`,
      `${SITE.url}/sitemap/tools.xml`,
      `${SITE.url}/sitemap/guides.xml`,
    ],
  };
}
