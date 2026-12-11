import type { Metadata } from "next";
import Link from "next/link";
import {
  SITE,
  TOOLS,
  USE_CASES,
  pageMeta,
  orgJsonLd,
  faqJsonLd,
  breadcrumbJsonLd,
} from "@/lib/site";
import SectionHead from "@/components/SectionHead";
import ToolsExplorer from "@/components/ToolsExplorer";
import Faq from "@/components/Faq";
import { ToolIcon } from "@/components/tool-icons";

const meta = pageMeta({
  title: "YATools — 89 Free Online Tools: PDF, Image, Audio & More",
  description: SITE.description,
  path: "/",
  keywords: [
    "yatools",
    "yatools free tools",
    "free online tools",
    "pdf to word converter free",
    "heic to jpg converter",
    "word to pdf converter free",
    "merge pdf online free",
    "compress pdf online free",
    "image to text online",
    "remove background from image online free",
    "qr code generator free",
    "video to gif converter online free",
    "text to speech online free",
    "website screenshot online",
    "audio to text online",
    "free ai image generator",
    "qr code generator",
    "json formatter online",
    "urdu tools",
    "free developer api",
  ],
});

export const metadata: Metadata = {
  ...meta,
};

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  inLanguage: "en",
};

const FAQS = [
  {
    q: "Are the tools really free?",
    a: "Yes — all 89 tools are free to use, with no trials, paywalls, or accounts. API-powered tools run on a fair daily allowance so the service stays free for everyone; the 77 in-browser tools have no limits at all.",
  },
  {
    q: "Do I need an account or signup?",
    a: "No. There are zero signups, logins, or card details required. Open a tool, paste your input, and get your result.",
  },
  {
    q: "What happens to the files I upload?",
    a: "Your files are used only to produce your result — they are never published, sold, or shared. API-powered tools process them temporarily and discard them afterwards. See the Privacy page for the full details.",
  },
  {
    q: "Is there an API I can build on?",
    a: "Yes. Twelve tools expose simple HTTP endpoints under /api/v1/ — no API key required, with a free daily allowance per endpoint. The developer docs walk through every parameter with examples.",
  },
  {
    q: "Can I use the results commercially?",
    a: "Mostly yes — the screenshots, PDFs, AI images, transcriptions, and QR codes you generate are yours to use, including for commercial work. The one exception is Text-to-Speech audio, which is free for personal, non-commercial use under the voice provider's terms. See the Terms page for the full details.",
  },
  {
    q: "What if I hit the daily limit on an API tool?",
    a: "Allowances reset the next day, so you can simply try again tomorrow. In-browser tools never hit limits, so where one fits — like the QR generator or word counter — you can keep working without waiting.",
  },
];

const TRUST = [
  "No signup required",
  "Free daily allowance",
  "No card required",
  "Developer API included",
];

const STEPS = [
  {
    title: "Pick a tool",
    text: "Open any of the 89 tools below — nothing to install, nothing to sign up for.",
  },
  {
    title: "Paste your input",
    text: "Drop in a URL, upload a file, or type your text. In-browser tools never send anything to a server.",
  },
  {
    title: "Get your result",
    text: "Download, copy, or share your result instantly. Everything you make is yours to keep.",
  },
];

const WHY_FREE = [
  {
    title: "Built on free infrastructure",
    text: "YATools runs on free tiers and open services, so the cost of keeping it online is close to zero — and that saving is passed straight to you.",
  },
  {
    title: "Fair-use allowances",
    text: "API-powered tools get a free daily allowance per user. It keeps one person's heavy day from spoiling the service for everyone else.",
  },
  {
    title: "Most tools cost nothing to run",
    text: "77 of the 89 tools — QR generator, word counter, JSON formatter, PDF tools and more — run entirely in your browser. Zero server cost, zero limits, and your files never leave your device.",
  },
];

const API_BULLETS = [
  "No API key — call /api/v1/* endpoints directly",
  "Free daily allowance on every endpoint",
  "JSON responses with clear error messages",
  "Full parameter reference at /developers",
];

const JS_SNIPPET = `// Screenshot any public URL — no API key needed
const res = await fetch("https://yatools-tan.vercel.app/api/v1/websnap", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ url: "https://example.com" }),
});

const data = await res.json();
// See /developers for the exact response shape
console.log(data);`;

const PY_SNIPPET = `# Same endpoint, Python
import requests

r = requests.post(
    "https://yatools-tan.vercel.app/api/v1/websnap",
    json={"url": "https://example.com"},
)
# See /developers for the exact response shape
print(r.json())`;

const CURL_SNIPPET = `# Or straight from the terminal
curl -X POST https://yatools-tan.vercel.app/api/v1/websnap \\
  -H "Content-Type: application/json" \\
  -d '{"url":"https://example.com"}'`;

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display m-0 text-3xl" style={{ color: "var(--text)", lineHeight: 1 }}>
        {value}
      </p>
      <p className="font-mono2 m-0 mt-1.5 text-[0.7rem] uppercase" style={{ color: "var(--muted)", letterSpacing: "0.08em" }}>
        {label}
      </p>
    </div>
  );
}

function CodeWindow({ code, title }: { code: string; title: string }) {
  return (
    <div className="code-window">
      <div className="code-bar">
        <span className="code-dot" style={{ background: "#ff5f57" }} />
        <span className="code-dot" style={{ background: "#febc2e" }} />
        <span className="code-dot" style={{ background: "#28c840" }} />
        <span className="ml-2 text-xs" style={{ color: "#9b998f" }}>{title}</span>
      </div>
      <pre>{code}</pre>
    </div>
  );
}

// Most popular tools (indexing recovery, Dec 2026): the 12 Tier-1 tools, shown
// in body copy above the full grid so Google (and visitors) can tell which
// tools matter most. Names/taglines copied from lib/site.ts — keep in sync.
const FEATURED_TOOLS = [
  { slug: "merge-pdf", name: "Merge PDF", tagline: "Combine multiple PDFs into one, in your chosen order." },
  { slug: "compress-pdf", name: "Compress PDF", tagline: "Shrink PDF file size by cleaning up its structure." },
  { slug: "qr-code-generator", name: "QR Code Generator", tagline: "Create QR codes for links, text, and Wi-Fi." },
  { slug: "image-compressor", name: "Image Compressor", tagline: "Shrink image file sizes without visible loss." },
  { slug: "text-to-speech", name: "Text to Speech", tagline: "Convert any text into natural-sounding audio." },
  { slug: "pdf-to-word-converter", name: "PDF to Word Converter", tagline: "Extract editable text from any PDF into a real .docx file." },
  { slug: "image-to-text", name: "Image to Text OCR", tagline: "Extract editable text from any image." },
  { slug: "background-remover", name: "Background Remover", tagline: "Remove background from image free — right in your browser." },
  { slug: "word-counter", name: "Word Counter", tagline: "Count words, characters, and reading time." },
  { slug: "video-trimmer", name: "Video Trimmer", tagline: "Cut out the part you want — frame-accurate trims, exported as MP4." },
  { slug: "excel-to-pdf-converter", name: "Excel to PDF Converter", tagline: "Turn spreadsheet sheets into clean, printable PDFs." },
  { slug: "webp-to-jpg-converter", name: "WebP to JPG Converter", tagline: "Convert WebP images to JPG for maximum compatibility." },
];

// Most-read guides (indexing recovery, Dec 2026): the 5 indexed blog posts,
// linked in body copy from the homepage so they pass strength to each other.
const POPULAR_GUIDES = [
  { slug: "how-to-convert-pdf-to-word-free", title: "How to Convert PDF to Word for Free (2026 Guide)", excerpt: "Convert PDF to Word free: our in-browser converter for digital PDFs, the OCR route for scans, and desktop fallbacks — real editable DOCX, no sign-up." },
  { slug: "merge-pdf-files-free", title: "How to Merge PDF Files for Free (3 Easy Methods)", excerpt: "Combine multiple PDFs into one file in seconds — with a free online merger, macOS Preview, or your iPhone. No sign-up, no watermarks." },
  { slug: "how-to-convert-mp4-to-mp3-free", title: "Convert MP4 to MP3 Free — Extract Audio From Video Online", excerpt: "Convert MP4 to MP3 free in your browser, with VLC, or on your phone — no sign-up, no watermark, your file never leaves your device. Bitrate guide and fixes included." },
  { slug: "how-to-convert-heic-to-jpg-on-windows", title: "How to Convert iPhone HEIC to JPG on Windows", excerpt: "Convert iPhone HEIC to JPG on Windows free: our in-browser converter, the HEIF extension + Photos route, and the iPhone setting that avoids it." },
  { slug: "powerpoint-to-pdf", title: "PowerPoint to PDF: Export PPTX Without Losing Formatting", excerpt: "Your apps already convert PowerPoint to PDF perfectly: the built-in Export settings for fonts, slide size, notes, and quality — no converter sites needed." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={orgJsonLd()} />
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }])} />
      <JsonLd data={faqJsonLd(FAQS)} />

      {/* ================= HERO ================= */}
      <section className="wrap pt-24 pb-10 md:pt-28 md:pb-12">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <span className="dot" aria-hidden="true" />
            Free online tools
          </span>
          <h1 className="hero-title mt-4 mb-4">
            Free <em>PDF, image, audio &amp; AI</em> tools — no sign-up.
          </h1>
          <p className="mb-8 max-w-xl text-lg leading-relaxed" style={{ color: "var(--text2)" }}>
            89 genuinely free tools — merge and compress PDFs, remove image
            backgrounds, make QR codes, turn text into speech, and more. No signup,
            no card, and twelve of them come with a free API for your own apps.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#tools" className="btn btn-primary no-underline">
              Explore tools
            </Link>
            <Link href="/developers" className="btn no-underline">
              View API docs
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Stat value="89" label="Free tools" />
            <Stat value="12" label="API-powered" />
            <Stat value="77" label="In-browser" />
            <Stat value="0" label="Signups" />
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <div className="wrap">
        <div className="trust-strip" role="list" aria-label="Why YATools is free to use">
          {TRUST.map((t) => (
            <span key={t} role="listitem" className="trust-item">
              <CheckIcon />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ================= MOST POPULAR (Tier-1 showcase) ================= */}
      <section className="wrap scroll-mt-20 pb-14">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="Most popular"
          title={
            <>
              Start with the <em>most-used</em> tools.
            </>
          }
          sub="The tools people open most — merge and compress PDFs, make QR codes, convert images, turn text into speech. Every one runs free, in your browser, with no signup."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TOOLS.map((t) => (
            <Link key={t.slug} href={`/tools/${t.slug}`} className="card card-hover no-underline p-6">
              <span aria-hidden="true" className="tool-icon mb-4">
                <ToolIcon slug={t.slug} />
              </span>
              <h3 className="mb-2 text-xl font-bold" style={{ color: "var(--text)" }}>
                {t.name}
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                {t.tagline}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold" style={{ color: "var(--red-dark)" }}>
                Open tool &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= TOOLS (filterable grid) ================= */}
      <section id="tools" className="wrap scroll-mt-20 py-14">
        <SectionHead
          eyebrow="The toolbox"
          title={
            <>
              All <em>89 tools</em>, one tab.
            </>
          }
          sub="Search by name or keyword — “insta downloader”, “pdf to word” — or filter by category. API tools run on a free daily allowance; in-browser tools have no limits at all."
        />
        <ToolsExplorer tools={TOOLS} />

        {/* Browse by category — SEO hub pages */}
        <div
          className="card"
          style={{
            marginTop: 26,
            padding: "18px 22px",
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            alignItems: "center",
          }}
        >
          <span
            className="font-mono2"
            style={{ fontSize: "0.72rem", color: "var(--muted)", marginRight: 6 }}
          >
            BROWSE BY CATEGORY
          </span>
          {[
            ["PDF Tools", "/pdf-tools"],
            ["Image Tools", "/image-tools"],
            ["Video Tools", "/video-tools"],
            ["Audio Tools", "/audio-tools"],
            ["Developer Tools", "/developer-tools"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="btn btn-sm">
              {label} →
            </Link>
          ))}
        </div>
      </section>

      {/* ================= POPULAR GUIDES ================= */}
      <section className="wrap scroll-mt-20 pb-14">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="Popular guides"
          title={
            <>
              Learn the <em>fast way</em>.
            </>
          }
          sub="Step-by-step guides for the jobs people search for most — each one uses the matching tool above."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {POPULAR_GUIDES.map((g) => (
            <Link key={g.slug} href={`/blog/${g.slug}`} className="card card-hover no-underline p-6">
              <p className="font-mono2 mb-2 text-xs uppercase" style={{ color: "var(--red-dark)", letterSpacing: "0.08em" }}>
                Guide
              </p>
              <h3 className="mb-2 text-xl font-bold" style={{ color: "var(--text)" }}>
                {g.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                {g.excerpt}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold" style={{ color: "var(--red-dark)" }}>
                Read the guide &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="wrap pb-14">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="How it works"
          title={
            <>
              Done in <em>three steps</em>.
            </>
          }
          sub="No accounts, no installs, no learning curve."
        />
        <ol className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card p-5">
              <span
                aria-hidden="true"
                className="font-display mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-base text-white"
                style={{ background: "var(--red)", lineHeight: 1 }}
              >
                {i + 1}
              </span>
              <h3 className="mb-1 text-base font-bold" style={{ color: "var(--text)" }}>
                {s.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* ================= WHY FREE ================= */}
      <section className="wrap pb-14">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="The model"
          title={
            <>
              Why it&apos;s <em>free</em>.
            </>
          }
          sub="No catch — here's the honest math behind keeping YATools free."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {WHY_FREE.map((w) => (
            <div key={w.title} className="card p-6">
              <h3 className="mb-2 text-lg font-bold" style={{ color: "var(--text)" }}>
                {w.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                {w.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= USE CASES ================= */}
      <section id="use-cases" className="wrap scroll-mt-20 pb-14">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="Workflows"
          title={
            <>
              Real jobs, <em>done faster</em>.
            </>
          }
          sub="Step-by-step guides for getting the most out of YATools."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {USE_CASES.map((u) => (
            <Link key={u.slug} href={`/use-cases/${u.slug}`} className="card card-hover no-underline p-6">
              <p className="font-mono2 mb-2 text-xs uppercase" style={{ color: "var(--red-dark)", letterSpacing: "0.08em" }}>
                Workflow
              </p>
              <h3 className="mb-2 text-xl font-bold" style={{ color: "var(--text)" }}>
                {u.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
                {u.description}
              </p>
              <span className="mt-4 inline-block text-sm font-semibold" style={{ color: "var(--red-dark)" }}>
                See the workflow &rarr;
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= API ================= */}
      <section id="api" className="wrap scroll-mt-20 pb-14">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="For developers"
          title={
            <>
              Every API tool, <em>one HTTP call</em> away.
            </>
          }
          sub="Twelve tools expose free endpoints under /api/v1/. No API key, no signup — just fetch."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <CodeWindow code={JS_SNIPPET} title="javascript" />
          <CodeWindow code={PY_SNIPPET} title="python" />
          <CodeWindow code={CURL_SNIPPET} title="curl" />
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          {API_BULLETS.map((b) => (
            <span key={b} className="trust-item flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text)" }}>
              <span style={{ color: "var(--green)" }}>
                <CheckIcon />
              </span>
              {b}
            </span>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/developers" className="btn btn-primary no-underline">
            Read the API docs
          </Link>
          <Link href="/tools/website-screenshot" className="btn no-underline">
            Try a live tool
          </Link>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="wrap scroll-mt-20 pb-20">
        <hr className="sec-rule mb-10" />
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              Questions, <em>answered</em>.
            </>
          }
          sub="The short version of everything people ask before using YATools."
        />
        <Faq faqs={FAQS} />
        <div className="mt-10 text-center">
          <Link href="/#tools" className="btn btn-primary no-underline">
            Try a tool now
          </Link>
        </div>
      </section>
    </>
  );
}
