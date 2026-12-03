import { SITE } from "@/lib/site";

// Sitemap index (2026-12-03): Next.js generateSitemaps builds the three
// section sitemaps but generates NO index of its own — /sitemap.xml 404s by
// design once generateSitemaps exists. This route is the index: it lists the
// three live sitemaps. No <lastmod> here on purpose — the sub-sitemaps carry
// their own honest lastmod values; a hardcoded date here would go stale.
export async function GET() {
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ["priority", "tools", "guides"]
      .map(
        (id) =>
          `<sitemap>\n<loc>${SITE.url}/sitemap/${id}.xml</loc>\n</sitemap>`
      )
      .join("\n") +
    `\n</sitemapindex>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
