import type { MetadataRoute } from "next";
import { SITE, TOOLS, USE_CASES } from "@/lib/site";
import { POSTS } from "@/app/blog/posts";
import { getAdminPosts } from "@/lib/admin-posts";
import {
  TIER1_TOOL_SLUGS,
  TIER1_POST_SLUGS,
  TIER3_TOOL_SLUGS,
  TIER3_POST_SLUGS,
  TOOL_EDIT_DATES,
} from "@/lib/indexing-tiers";

type Freq = "weekly";

const DEVELOPER_SUBPAGES = ["rate-limits", "errors", "changelog"];

// NOTE (2026-10-22 indexing fix): previously EVERY route used
// `lastModified: new Date()` — the build time. That made all <lastmod> values
// identical and reset them on every deploy, which teaches Google to ignore
// our lastmod entirely. Now only pages with a real content date (blog posts
// + edited tools) carry a lastmod; static routes omit it, which is valid and
// honest. Do not reintroduce a blanket `now`.
// TOOL_EDIT_DATES now lives in lib/indexing-tiers.ts (shared with the RSS
// feed). Its values are the queued retarget dates through 2026-12-03.

// Indexing recovery (2026-12-03): three sitemaps instead of one flat list.
// Google was shown 158 URLs all apparently equal and crawled almost none of
// them (120 "Discovered - currently not indexed"). Now:
//   /sitemap/priority.xml — Tier 1 only (~36 URLs): homepage, 5 hubs, 20 best
//     tools, 10 best guides. The sitemap to watch in GSC, and the one to
//     filter Validate Fix by.
//   /sitemap/tools.xml — remaining Tier-2 tools (61).
//   /sitemap/guides.xml — remaining Tier-2 posts + static pages (48).
// Tier-3 URLs are in NO sitemap — they stay live and linked, we just stop
// asking Google to spend a crawl on them now. After P3 (2026-12-03) Tier 3
// is only the merged-away pages (3 tools + 3 posts, now 301 redirects);
// the other 9 tools + 5 posts were rewritten back into the sitemaps.
// Full lists + reasoning: hidden_files/indexing-20261203/tiers.md
export async function generateSitemaps() {
  return [{ id: "priority" }, { id: "tools" }, { id: "guides" }];
}

type Route = { path: string; priority: number; lastModified?: Date };

function toolRoute(slug: string): Route {
  return {
    path: `/tools/${slug}`,
    priority: 0.9,
    ...(TOOL_EDIT_DATES[slug]
      ? { lastModified: new Date(TOOL_EDIT_DATES[slug]) }
      : {}),
  };
}

function postRoute(slug: string, date: string): Route {
  return { path: `/blog/${slug}`, priority: 0.7, lastModified: new Date(date) };
}

export default function sitemap({ id }: { id: string }): MetadataRoute.Sitemap {
  const allPosts = [
    ...POSTS.map((p) => ({ slug: p.slug, date: p.date })),
    // Exclude republications whose canonical points off-site: listing
    // them asks Google to index a URL we tell it is not canonical.
    ...getAdminPosts(true)
      .filter((p) => !p.canonicalUrl || p.canonicalUrl.startsWith(SITE.url))
      .map((p) => ({ slug: p.slug, date: p.updatedAt ?? p.date })),
  ];

  let routes: Route[];
  if (id === "priority") {
    routes = [
      { path: "/", priority: 1.0, lastModified: new Date("2026-12-13") },
      ...["/tools", "/pdf-tools", "/image-tools", "/video-tools", "/audio-tools", "/developer-tools"].map(
        (path) => ({ path, priority: 0.8, lastModified: new Date("2026-12-13") })
      ),
      ...["ai-assistant","student-gpt","business-gpt","ethical-hacker-gpt","coding-gpt","marketing-seo-gpt","writing-gpt","data-excel-gpt","career-interview-gpt","teacher-gpt"].map((slug) => ({ path: `/ai/${slug}`, priority: 0.9, lastModified: new Date("2026-12-14") })),
      ...[...TIER1_TOOL_SLUGS].map(toolRoute),
      ...allPosts
        .filter((p) => TIER1_POST_SLUGS.has(p.slug))
        .map((p) => postRoute(p.slug, p.date)),
    ];
  } else if (id === "tools") {
    routes = TOOLS.filter(
      (t) => !TIER1_TOOL_SLUGS.has(t.slug) && !TIER3_TOOL_SLUGS.has(t.slug)
    ).map((t) => toolRoute(t.slug));
  } else {
    // guides: Tier-2 posts + static pages
    routes = [
      ...allPosts
        .filter((p) => !TIER1_POST_SLUGS.has(p.slug) && !TIER3_POST_SLUGS.has(p.slug))
        .map((p) => postRoute(p.slug, p.date)),
      { path: "/blog", priority: 0.8, lastModified: new Date("2026-12-13") },
      ...USE_CASES.map((u) => ({ path: `/use-cases/${u.slug}`, priority: 0.7 })),
      { path: "/use-cases", priority: 0.7 },
      { path: "/developers", priority: 0.7 },
      ...DEVELOPER_SUBPAGES.map((s) => ({ path: `/developers/${s}`, priority: 0.7 })),
      { path: "/about", priority: 0.7 },
      { path: "/contact", priority: 0.7 },
      { path: "/privacy", priority: 0.7 },
      { path: "/terms", priority: 0.7 },
    ];
  }

  return routes.map((r) => ({
    url: `${SITE.url}${r.path}`,
    ...(r.lastModified ? { lastModified: r.lastModified } : {}),
    changeFrequency: "weekly" as Freq,
    priority: r.priority,
  }));
}
