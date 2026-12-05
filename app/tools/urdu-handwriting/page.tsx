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
  const t = toolBySlug("urdu-handwriting");
  if (!t) throw new Error("Tool not found in registry: urdu-handwriting");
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
  title: "Urdu Text to Handwriting Converter — Free Online, No Sign-Up",
  description:
    "Urdu text to handwriting converter online free: type Urdu or English, pick from 14 handwriting styles, ink and paper, and download realistic handwritten pages for assignments, notes and study material. No sign-up — try it now!",
  path: "/tools/urdu-handwriting",
  keywords: [
    "urdu text to handwriting converter",
    "urdu text to handwriting converter online free",
    "text to handwriting converter",
    "text to handwriting generator",
    "text to handwriting assignment",
    "Urdu handwriting",
    "handwritten Urdu notes",
    "Urdu handwriting generator",
  ],
});

const STEPS = [
  {
    title: "Type your text",
    text: "English, Urdu, or a mix — up to 4,000 characters per render. The counter under the box shows how much room is left.",
  },
  {
    title: "Pick a handwriting style",
    text: "14 fonts including 4 Urdu right-to-left styles — Nastaliq, Gulzar, Naskh, and Lateef — plus 7 ink colors or any custom hex color, sizes from 16 to 80 px, and ruled or plain paper.",
  },
  {
    title: "Download the pages",
    text: "Long text flows onto multiple A4-proportioned pages automatically — download each page as a PNG.",
  },
];

const LIMITS: [string, string][] = [
  ["Input", "Typed or pasted Urdu, English, or mixed text — up to 4,000 characters per render"],
  ["Fonts", "14 handwriting fonts: 10 Latin styles (Patrick Hand, Caveat variants, Kalam) and 4 Urdu right-to-left styles (Nastaliq, Gulzar, Naskh, Lateef)"],
  ["Ink & size", "7 pen colors plus any custom hex color; handwriting size 16–80 px"],
  ["Paper", "Ruled notebook paper with a margin line, or a plain sheet — A4 proportions"],
  ["Output", "PNG image per page — no built-in PDF download; print the PNG to PDF from your browser instead"],
  ["Rendering", "Primary mode draws on a canvas in your browser — nothing is uploaded; “Render via API instead” uses the /api/v1/hand server render with the same options"],
];

const USE_CASES = [
  {
    title: "An assignment due tomorrow",
    text: "A university student types her Urdu essay, picks Nastaliq in blue ink on ruled paper, and downloads the PNG pages to attach to her assignment file — handwritten look, without rewriting three pages by hand.",
  },
  {
    title: "Revision notes that stick",
    text: "A CSS exam candidate converts typed summaries of Pakistan Studies into Lateef-style notes, prints them, and revises from paper — handwriting-style notes are easier to scan than plain typed text.",
  },
  {
    title: "A teacher's worksheet",
    text: "A schoolteacher in Lahore types ten Urdu sentences, renders them in Naskh at a large size on plain paper, and prints the pages as a handwriting-practice worksheet for her class.",
  },
  {
    title: "A quote for a greeting card",
    text: "A shop owner types a short Urdu couplet, chooses Gulzar in dark red on plain paper, and downloads the PNG to print on an Eid card for customers.",
  },
];

const FAQS = [
  {
    q: "Which Urdu font should I pick for an assignment?",
    a: "Nastaliq is the classic, flowing Urdu script most teachers expect on handwritten work. Naskh is plainer and easier to read at small sizes, so use it for dense notes. Gulzar is decorative — good for quotes and cards, less so for long assignments.",
  },
  {
    q: "Can I mix Urdu and English on one page?",
    a: "Yes. Type both and the tool renders each part in its own script — Urdu flows right-to-left in the Urdu font you picked, English left-to-right in the same handwriting style.",
  },
  {
    q: "What happens past 4,000 characters?",
    a: "The box stops at 4,000 characters per render. Split a long essay into parts, render each, and download the pages in order.",
  },
  {
    q: "How do I get a PDF instead of PNG images?",
    a: "The tool downloads PNG pages — there is no built-in PDF export. Open a downloaded PNG in your browser, press Ctrl+P (or Cmd+P), and choose “Save as PDF” for a printable PDF.",
  },
  {
    q: "What is “Render via API instead”?",
    a: "An alternative server-side render of the same text with the same font, color, and paper options, through /api/v1/hand. Use it if the browser preview doesn't load a font correctly.",
  },
  {
    q: "Why does Nastaliq text look taller than the other fonts?",
    a: "Nastaliq stacks its letters diagonally with deep descenders, so a line of Nastaliq needs more vertical space than Naskh or Lateef, and long Nastaliq text simply flows onto more pages. If pages feel too tall, switch to Naskh or reduce the size.",
  },
  {
    q: "Is my text uploaded or stored anywhere?",
    a: "No — in the primary mode everything is drawn on a canvas in your browser, so your text never leaves your device. Only the optional API render sends your text to the server to draw the image, and nothing is stored from either mode.",
  },
];

const RELATED_SLUGS: string[] = ["word-counter", "text-to-pdf", "text-to-speech"];

export default function UrduHandwritingPage() {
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
          Free Urdu <em>Handwriting</em> Online
        </h1>
        <p className="sec-sub mx-auto mt-4">A free Urdu handwriting generator: type Urdu text and get realistic handwritten notes on styled paper — download each page as a PNG.</p>
      </header>

      <section className="card p-5 sm:p-8 md:p-10" aria-label="Handwriting tool">
        <ToolClient />
      </section>
      <p
        className="font-mono2 text-xs mt-3 text-center"
        style={{ color: "var(--muted)" }}
      >
        Rendered in your browser — nothing is uploaded or stored.
      </p>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>Urdu Handwriting</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            An Urdu handwriting generator turns typed Urdu text into realistic handwritten notes — the kind of pages students hand in for assignments and teachers print as worksheets. Type or paste your Urdu — or a mix of Urdu and English — choose from 14 handwriting styles including four Urdu right-to-left fonts, and watch your words render in flowing Urdu script on ruled or plain paper. Our full guide, <a href="/blog/urdu-text-to-handwriting-converter-online-free">Urdu text to handwriting converter online free</a>, walks through the same steps with examples. The interface is in simple English so anyone can use it, and the main engine draws on a canvas in your browser, which means your text never has to leave your device.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            The details are what sell the handwriting look: ink colors from classic blue to pencil grey or any custom hex, sizes from 16 to 80 px, and ruled paper with a margin line that makes long notes look like they came from a real notebook. Long text flows onto extra A4-proportioned pages automatically, up to 4,000 characters per render, and each page downloads as a PNG. Rendering in your browser makes generation instant and private.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When not to use this: if you need a typed, searchable Urdu document — for a CV, a formal letter, or anything a computer must read — handwriting-style output is the wrong format. Use <a href="/tools/text-to-pdf">Text to PDF</a> for clean typed pages instead, and keep this tool for assignments, notes, and cards where the handwritten look is the point.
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
            Use the <em>Handwriting API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            The same engine behind this tool is available as a simple API —
            send text, get a handwriting image back.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: Urdu Handwriting"
          )}`}
        >
          Request API access
        </a>
      </section>
    </main>
  );
}
