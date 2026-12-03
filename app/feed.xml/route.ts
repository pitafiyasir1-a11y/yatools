import { SITE, TOOLS } from "@/lib/site";
import { POSTS } from "@/app/blog/posts";
import { getAdminPosts } from "@/lib/admin-posts";
import {
  TIER1_TOOL_SLUGS,
  TIER1_POST_SLUGS,
  TOOL_EDIT_DATES,
} from "@/lib/indexing-tiers";

// RSS 2.0 feed of the most recently updated Tier-1 pages (indexing recovery,
// Dec 2026). Google accepts RSS 2.0 as a sitemap format, so this is submitted
// as a sitemap in Search Console alongside the three XML sitemaps — it is a
// freshness/discovery signal, not an indexing guarantee. Only Tier-1 pages
// with a real, honest date are listed; undated Tier-1 tools are omitted
// rather than given a fake date. The feed refreshes on every deploy.

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function GET() {
  const items: { title: string; link: string; description: string; date: string }[] = [];

  for (const t of TOOLS) {
    if (!TIER1_TOOL_SLUGS.has(t.slug)) continue;
    const d = TOOL_EDIT_DATES[t.slug];
    if (!d) continue;
    items.push({
      title: t.name,
      link: `${SITE.url}/tools/${t.slug}`,
      description: t.description,
      date: d,
    });
  }
  for (const p of POSTS) {
    if (!TIER1_POST_SLUGS.has(p.slug)) continue;
    items.push({
      title: p.title,
      link: `${SITE.url}/blog/${p.slug}`,
      description: p.excerpt,
      date: p.date,
    });
  }
  for (const p of getAdminPosts(true)) {
    if (!TIER1_POST_SLUGS.has(p.slug)) continue;
    items.push({
      title: p.title,
      link: `${SITE.url}/blog/${p.slug}`,
      description: p.excerpt,
      date: p.updatedAt ?? p.date,
    });
  }

  items.sort((a, b) => (a.date < b.date ? 1 : -1));
  const top = items.slice(0, 20);

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0">\n<channel>\n` +
    `<title>${esc(`${SITE.name} — Latest Tools & Guides`)}</title>\n` +
    `<link>${SITE.url}</link>\n` +
    `<description>${esc(SITE.description)}</description>\n` +
    `<language>en</language>\n` +
    top
      .map(
        (it) =>
          `<item>\n<title>${esc(it.title)}</title>\n<link>${it.link}</link>\n` +
          `<description>${esc(it.description)}</description>\n` +
          `<pubDate>${new Date(it.date + "T00:00:00Z").toUTCString()}</pubDate>\n` +
          `<guid>${it.link}</guid>\n</item>`
      )
      .join("\n") +
    `\n</channel>\n</rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
