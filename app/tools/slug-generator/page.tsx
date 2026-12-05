import SlugClient from "./ToolClient";
import {
  Breadcrumbs,
  ToolHero,
  Steps,
  FaqList,
  RelatedTools,
  PrivacyNote,
  SectionHead,
  ApiCta,
  JsonLd,
} from "../tool-parts";
import {
  pageMeta,
  faqJsonLd,
  webAppJsonLd,
  breadcrumbJsonLd,
  type ToolDef,
} from "@/lib/site";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const tool: ToolDef = {
  slug: "slug-generator",
  name: "URL Slug Generator",
  tagline: "A free slug generator: turn any headline into a clean, SEO-friendly URL slug — live as you type.",
  description:
    "Free URL slug generator: paste a title and get a clean hyphenated slug as you type — with underscore option and length limit, instant in your browser.",
  category: "Developer Tools",
  keyword: "url slug generator",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "url-encoder-decoder",
    "word-counter",
    "case-converter"
],
};

export const metadata = pageMeta({
  title: "Slug Generator - Turn Titles into URL Slugs Free Online",
  description:
    "Slug generator, free online: turn any headline into a clean, SEO-friendly slug in one click. Accent transliteration included. No watermarks, ever. Try it now!",
  path: "/tools/slug-generator",
  keywords: [
    "slug generator",
    "URL slug generator",
    "create slug",
    "text to slug",
    "SEO slug generator",
  ],
});

const faqs = [
  {
    q: "What is a URL slug?",
    a: "The readable tail of a URL — the my-blog-post part of example.com/blog/my-blog-post. Good slugs are short, lowercase, and hyphenated so both people and search engines can guess the page's topic from the link alone.",
  },
  {
    q: "Why hyphens instead of spaces or underscores?",
    a: "Spaces break URLs and must be encoded as %20. Google treats hyphens as word separators but joins underscore_words together, so hyphens are the SEO-safe default. Underscores are offered here only because some older systems require them.",
  },
  {
    q: "How are accents and special characters handled?",
    a: "Accented letters are transliterated (é → e, ü → u) using Unicode NFD normalization, and everything that isn't a letter or number becomes the separator. Repeated separators collapse into one, and leading or trailing separators are stripped — the result is pure ASCII, safe in every browser and server.",
  },
  {
    q: "Should I limit the slug length?",
    a: "Short slugs rank and share better. Set a max length (around 50–60 characters) to cut long headlines down to their core keywords automatically. Trimming cuts at the limit and strips any trailing separator, so you never get a slug ending in a stray hyphen.",
  },
  {
    q: "Is my headline uploaded anywhere?",
    a: "No. Slug generation is a small string function running in your browser. Your titles never leave your device.",
  },
  {
    q: "Can I generate slugs in bulk?",
    a: "This tool converts one headline at a time, live as you type. For hundreds of titles, generate each slug and paste it into your spreadsheet or CMS — it takes seconds per title, and the formatting stays consistent because the same rules apply every time.",
  },
  {
    q: "Do slugs affect Google rankings?",
    a: "A clean, keyword-rich slug is a small positive signal and, more importantly, improves click-through — people trust readable URLs. Content quality and links still matter far more.",
  },

];

const steps = [
  {
    title: "Paste your title",
    text: "Drop in a blog headline, product name, or any phrase. The slug updates live with every keystroke.",
  },
  {
    title: "Tune the options",
    text: "Choose hyphens or underscores as the separator, and set a max length to trim long titles automatically.",
  },
  {
    title: "Copy the slug",
    text: "One click copies the clean slug — paste it into your CMS, router, or link and you're done.",
  },
];

export default function SlugPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to generate a URL slug",
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.text,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/slug-generator" },
          { name: "URL Slug Generator", path: "/tools/slug-generator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "URL Slug Generator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Slug <em>Generator</em> Online
            </>
          }
          tagline="A free slug generator: turn any headline into a clean, SEO-friendly URL slug — live as you type."
        />

        <SlugClient />
        <PrivacyNote>
          Slug generation is a tiny string function in your browser. Your headlines are never uploaded or stored.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Slug Generator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A URL slug is the readable tail of a link — the part after the last slash that tells a human what the page is about before they click. This free slug generator turns any headline into that tail, live as you type: it lowercases everything, transliterates accented letters to plain ASCII (é becomes e, ü becomes u), swaps anything that is not a letter or number for your chosen separator, collapses repeated separators into one, and strips any separator left hanging at the start or end. Paste “10 Best Biryani Spots in Karachi!” and you get 10-best-biryani-spots-in-karachi — no %20-encoded spaces, no stray punctuation, nothing a server will choke on.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Hyphens are the default for a reason: Google reads them as word separators, while underscores join words together, so a hyphenated slug keeps your keywords visible to search engines and readable to people sharing the link in a chat. The optional length cap trims long headlines down to their core keywords — set it around 50–60 characters and the tool cuts at the limit, then tidies any trailing hyphen away. Everything runs as a small string function in your browser, so unpublished headlines, product names, and draft titles never leave your device.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you need to keep a full URL working — its query strings, reserved characters, and percent-encoding intact — a slug generator is the wrong tool, because it strips those characters instead of encoding them. Use the <a href="/tools/url-encoder-decoder">URL encoder</a> for that. And if you are building a whole site&apos;s URL structure rather than slugging one title, decide your pattern (dates, categories, or plain slugs) first — this tool formats one headline at a time, it does not plan your information architecture.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this tool <em>handles</em></>}
          sub="Straightforward limits, stated plainly."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Live as-you-type",
              d: "No generate button needed — the slug updates on every keystroke, so you can tweak the title and watch the slug follow.",
            },
            {
              t: "Accent transliteration",
              d: "é becomes e, ü becomes u: Unicode NFD normalization strips diacritics, so the slug is pure ASCII and works on every server.",
            },
            {
              t: "Two separators",
              d: "Hyphens are the SEO default; switch to underscores if your system requires them. Duplicates collapse automatically and leading or trailing separators are stripped.",
            },
            {
              t: "Optional length cap",
              d: "Set a max length to auto-trim long headlines. Trimming cuts at the limit and strips any trailing separator, so the slug never ends in a hyphen.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>slugged</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a slug generator <em>helps</em></>}
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Food blogger publishing weekly",
              d: "A Karachi food blogger pastes “10 Best Biryani Spots in Karachi (2026 Edition!)” and gets a clean permalink in seconds — no hand-editing the URL in WordPress for every post.",
            },
            {
              t: "Online store adding products",
              d: "A seller lists “Men's Leather Wallet — Brown (Large)” and needs a store URL that survives sharing. The slug drops the apostrophe, the dash, and the brackets into one tidy hyphenated path.",
            },
            {
              t: "Docs writer naming pages",
              d: "Writing API reference pages, a developer generates predictable slugs from section headings so deep links stay short, stable, and easy to paste into support replies.",
            },
            {
              t: "Podcaster sharing episodes",
              d: "An episode titled “Ep. 42: Starting a Business in Pakistan ft. Ayesha Khan” becomes a short slug for the show-notes page — easy to say on air and easy to remember.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Slug <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["url-encoder-decoder", "word-counter", "case-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
