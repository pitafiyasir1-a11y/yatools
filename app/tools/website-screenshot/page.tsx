import Link from "next/link";
import {
  SITE,
  pageMeta,
  toolBySlug,
  webAppJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
  type ToolDef,
} from "@/lib/site";
import ToolClient from "./ToolClient";
import { ToolIcon } from "@/components/tool-icons";

function getTool() {
  const t = toolBySlug("website-screenshot");
  if (!t) throw new Error("Tool not found in registry: website-screenshot");
  return t;
}
const tool = getTool();

function softwareAppJsonLd(t: ToolDef) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${t.name} — ${SITE.name}`,
    url: `${SITE.url}/tools/${t.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: t.description,
  };
}

export const metadata = pageMeta({
  title: "Website Screenshot Tool - Capture Any URL Free Online",
  description:
    "Capture a full-page website screenshot free online — paste any URL, preview, and download the PNG. File-info lookup and capture history included. Try now!",
  path: "/tools/website-screenshot",
  keywords: [
    "website screenshot tool",
    "capture website screenshot",
    "URL screenshot online",
    "full page screenshot",
    "website screen grabber",
  ],
});

const STEPS = [
  {
    title: "Paste the page URL",
    text: "Copy any public link — with or without https:// — and paste it into the box above. The file-info lookup shows the expected content type and size before you spend time on the render.",
  },
  {
    title: "Click Capture",
    text: "The page loads in a real browser — the YATools engine first, with Microlink, mShots, and thum.io as automatic fallbacks — and renders the full page, top to bottom.",
  },
  {
    title: "Download the PNG",
    text: "Preview the screenshot, check the provider badge to see which engine rendered it, then download it as a PNG or open the full-size image in a new tab. The URL joins your last-10 history in this browser for one-click re-runs.",
  },
];

const LIMITS: [string, string][] = [
  ["Input", "Any public http:// or https:// URL — no login, no upload"],
  ["Output", "PNG image of the full page, top to bottom, desktop viewport"],
  ["Render providers", "YATools engine first; Microlink, mShots, and thum.io as automatic fallbacks — the result shows which one rendered it"],
  ["File-info check", "Expected content type and size shown before you capture"],
  ["History", "Your last 10 captures, saved in this browser only (localStorage) — one-click re-runs, cleared when you clear site data"],
  ["Render time", "Usually a few seconds; heavy, script-laden pages can take ~20 seconds"],
  ["Not supported", "Pages behind a login, paywalls, and sites that block automated browsers"],
];

const USE_CASES = [
  {
    title: "Client progress reports",
    text: "A freelance web designer captures a client's homepage every Friday and drops the PNG into the weekly progress email, so the client sees what changed without opening a staging link.",
  },
  {
    title: "Design QA before launch",
    text: "A QA tester captures the staging homepage and the live homepage, then compares the two PNGs side by side to catch a missing banner or a shifted layout before the release goes out.",
  },
  {
    title: "Archiving a page before a redesign",
    text: "A content manager saves a full-page capture of the pricing page the day before a redesign ships, keeping a visual record of the old copy and layout.",
  },
  {
    title: "Bug reports developers can act on",
    text: "A support agent pastes the URL of a broken checkout page, downloads the capture, and attaches it to the ticket — the developer sees the exact broken layout instead of a paraphrased description.",
  },
];

const FAQS = [
  {
    q: "Why did my URL fail to capture?",
    a: "Three usual causes: the page needs a login, the site blocks automated browsers, or the address is mistyped. If the URL loads in your own browser without signing in, try again here; if it needs an account, no screenshot tool of this kind can capture it.",
  },
  {
    q: "What does the provider badge on my screenshot mean?",
    a: "Your capture shows which render engine produced it: the YATools engine, Microlink, mShots, or thum.io. If the first engine can't render a page, the next one tries automatically.",
  },
  {
    q: "What is the file-info check for?",
    a: "Before capturing, the tool looks up the URL and shows the expected content type and size. If it reports something unexpected, you find out before waiting for a render.",
  },
  {
    q: "Is the screenshot the full page or just what's on screen?",
    a: "The full page, top to bottom, in a desktop viewport. Long articles and landing pages come out as one tall PNG, so you don't need to stitch several screenshots together.",
  },
  {
    q: "Where is my capture history stored?",
    a: "In your own browser (localStorage), not on our servers — your last 10 captures, for one-click re-runs. It disappears if you clear site data, and nobody else can see it.",
  },
  {
    q: "Can I capture a page that needs a login?",
    a: "No. The render engines load the page as an anonymous visitor, so anything behind a sign-in, a paywall, or a bot check comes back blank or fails. For your own logged-in pages, use your browser's built-in screenshot instead.",
  },
  {
    q: "Do you store the screenshots or the URLs I capture?",
    a: "No. Each capture is generated on request and never stored on our servers.",
  },
];

const RELATED_SLUGS: string[] = ["wikipedia-to-pdf", "text-to-pdf", "image-to-pdf"];

export default function WebsiteScreenshotPage() {
  return (
    <main className="wrap pt-10 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd(tool)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd(tool)) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Tools", path: "/tools" },
              { name: tool.name, path: `/tools/${tool.slug}` },
            ])
          ),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="font-mono2 text-xs mb-8 flex items-center gap-2"
        style={{ color: "var(--muted)" }}
      >
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/#tools" className="hover:underline">Tools</Link>
        <span>/</span>
        <span style={{ color: "var(--text)" }}>{tool.name}</span>
      </nav>

      <header className="text-center max-w-2xl mx-auto mb-10">
        <span aria-hidden="true" className="tool-icon tool-icon-lg" style={{ margin: "0 auto 16px" }}>
          <ToolIcon slug={tool.slug} />
        </span>
                <span className="eyebrow">
          <span className="dot" />
          Free tool
        </span>
        <h1 className="hero-title mt-4">
          Free Website Screenshot <em>Tool</em> Online
        </h1>
        <p className="sec-sub mx-auto mt-4">A free website screenshot tool: paste any public URL, capture the full page, and download a crisp PNG — no sign-up, no watermark.</p>
      </header>

      <section className="card p-5 sm:p-8 md:p-10" aria-label="Screenshot tool">
        <ToolClient />
      </section>
      <p
        className="font-mono2 text-xs mt-3 text-center"
        style={{ color: "var(--muted)" }}
      >
        Files are processed in real time and never stored.
      </p>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>Website Screenshot Tool</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            A website screenshot tool should do one thing perfectly: turn any public URL into a clean, full-page image in seconds. Paste a link and this free tool loads the page in a real browser, renders it top to bottom in a desktop viewport, and hands you a PNG you can download, preview full-size, or open in a new tab. A freelance designer attaches the capture to a client's weekly progress report, a QA tester compares staging against production before a release, and a support agent puts the exact broken page into a bug ticket.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            Two extras set it apart. The file-info lookup tells you the expected content type and size before you capture, so a mistyped URL or an error page shows up before you wait for a render. And your last ten captures are kept as a history right in your browser, making one-click re-runs of the same URLs effortless. Captures usually finish in a few seconds, though very heavy pages can take around twenty, and if the first render engine can't load a page, Microlink, mShots, or thum.io tries next. Nothing you capture is stored on any server — and if a page you own keeps rendering slowly, our guide to <a href="/blog/website-image-optimization">website image optimization</a> explains the heavy images that usually cause it.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When not to use this: if you need selectable text, working links, or a file you can print cleanly, a screenshot is the wrong format — a PNG is a picture, not a document. For Wikipedia articles, use the <a href="/tools/wikipedia-to-pdf">Wikipedia to PDF</a> tool instead; for text you typed yourself, use <a href="/tools/text-to-pdf">Text to PDF</a>.
          </p>
        </div>
      </section>

<section className="mt-14">
        <p className="sec-label">Supported formats &amp; limits</p>
        <h2 className="sec-title">
          What it <em>handles</em>
        </h2>
        <div className="card p-2 sm:p-4 mt-6 overflow-x-auto">
          <table className="param-table">
            <thead>
              <tr>
                <th>Detail</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {LIMITS.map(([k, v]) => (
                <tr key={k}>
                  <td>
                    <strong>{k}</strong>
                  </td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">How it works</p>
        <h2 className="sec-title">
          Three steps to <em>done</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {STEPS.map((s, i) => (
            <div key={s.title} className="card p-6">
              <div className="font-display text-4xl" style={{ color: "var(--red)" }}>
                {i + 1}
              </div>
              <h3 className="font-bold mt-2">{s.title}</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Use cases</p>
        <h2 className="sec-title">
          Made for <em>real work</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {USE_CASES.map((u) => (
            <div key={u.title} className="card p-6">
              <h3 className="font-bold">{u.title}</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                {u.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">FAQ</p>
        <h2 className="sec-title">
          Questions, <em>answered</em>
        </h2>
        <div className="mt-4">
          {FAQS.map((f) => (
            <div key={f.q} className="faq-item">
              <h3 className="faq-q" style={{ cursor: "default" }}>
                {f.q}
              </h3>
              <p className="faq-a">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Related tools</p>
        <h2 className="sec-title">
          Keep <em>going</em>
        </h2>
        <div className="tool-grid mt-6">
          {RELATED_SLUGS.map((slug) => {
            const t = toolBySlug(slug);
            if (!t) return null;
            return (
              <Link
                key={slug}
                href={`/tools/${slug}`}
                className="card card-hover p-5 block"
              >
                <span className={`badge badge-${t.badgeColor}`}>
                  {t.badge}
                </span>
                <h3 className="font-display text-2xl mt-3">{t.name}</h3>
                <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                  {t.tagline}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="card p-6 md:p-8 mt-14 flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <div>
          <p className="sec-label">For developers</p>
          <h2 className="sec-title">
            Use the <em>Screenshot API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            The same engine behind this tool is available as a simple API —
            pass a URL, get a PNG back.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: Website Screenshot"
          )}`}
        >
          Request API access
        </a>
      </section>
    </main>
  );
}
