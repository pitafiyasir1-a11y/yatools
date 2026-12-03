import Link from "next/link";
import { TOOLS } from "@/lib/site";
import FooterLogo from "./FooterLogo";

const RESOURCES = [
  { label: "Developer API", href: "/developers" },
  { label: "Rate Limits", href: "/developers/rate-limits" },
  { label: "Error Codes", href: "/developers/errors" },
  { label: "Changelog", href: "/developers/changelog" },
  { label: "Guides", href: "/#use-cases" },
];

const LEGAL = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

// Popular searches: real links with the exact phrases people search for.
// Kept as genuine navigation (one link per tool, natural anchor text) —
// Google's spam policies penalise bare keyword dumps, so this stays a link
// list, not a comma-separated keyword block. Also helps Google discover and
// crawl the linked tool pages.
const POPULAR_SEARCHES = [
  { label: "pdf to word converter free", href: "/tools/pdf-to-word-converter" },
  { label: "heic to jpg converter", href: "/tools/heic-to-jpg-converter" },
  { label: "word to pdf converter free", href: "/tools/word-to-pdf-converter" },
  { label: "merge pdf online free", href: "/tools/merge-pdf" },
  { label: "compress pdf online free", href: "/tools/compress-pdf" },
  { label: "image to text online", href: "/tools/image-to-text" },
  { label: "remove background from image online free", href: "/tools/background-remover" },
  { label: "qr code generator free", href: "/tools/qr-code-generator" },
  { label: "video to gif converter online free", href: "/tools/video-to-gif-converter" },
  { label: "text to speech online free", href: "/tools/text-to-speech" },
  { label: "fancy text generator copy and paste", href: "/tools/fancy-text-generator" },
  { label: "age calculator by date of birth", href: "/tools/age-calculator" },
];

// Indexing recovery (Dec 2026): the sitewide footer used to link all 92 tools
// on every page, which told Google every tool matters equally. Now it links
// the 5 category hubs + the 12 Tier-1 tools only. The full list still lives
// on the homepage toolbox grid.
const CATEGORIES = [
  { label: "PDF Tools", href: "/pdf-tools" },
  { label: "Image Tools", href: "/image-tools" },
  { label: "Video Tools", href: "/video-tools" },
  { label: "Audio Tools", href: "/audio-tools" },
  { label: "Developer Tools", href: "/developer-tools" },
];

const FOOTER_TIER1 = new Set([
  "merge-pdf",
  "compress-pdf",
  "qr-code-generator",
  "image-compressor",
  "text-to-speech",
  "pdf-to-word-converter",
  "image-to-text",
  "background-remover",
  "word-counter",
  "video-trimmer",
  "excel-to-pdf-converter",
  "webp-to-jpg-converter",
]);

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="font-mono2 mb-4 text-xs font-medium uppercase"
      style={{ color: "var(--muted)", letterSpacing: "0.08em" }}
    >
      {children}
    </h3>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm no-underline hover:underline"
        style={{ color: "var(--text2)" }}
      >
        {label}
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--line)",
      }}
    >
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <FooterLogo />
          <p className="text-sm leading-relaxed" style={{ color: "var(--text2)" }}>
            A collection of free online tools for screenshots, audio, documents, Urdu
            content, and developers. No signups, no cards — just tools that work.
          </p>
          <p className="mt-3 text-sm" style={{ color: "var(--text2)" }}>
            Built by Yasir Abbas.
          </p>
        </div>

        <nav aria-label="Tools">
          <FooterHeading>Tools</FooterHeading>
          <ul className="m-0 flex flex-col gap-2.5 p-0" style={{ listStyle: "none" }}>
            {CATEGORIES.map((c) => (
              <FooterLink key={c.href} href={c.href} label={c.label} />
            ))}
            {TOOLS.filter((t) => FOOTER_TIER1.has(t.slug)).map((t) => (
              <FooterLink key={t.slug} href={`/tools/${t.slug}`} label={t.name} />
            ))}
          </ul>
        </nav>

        <nav aria-label="Resources">
          <FooterHeading>Resources</FooterHeading>
          <ul className="m-0 flex flex-col gap-2.5 p-0" style={{ listStyle: "none" }}>
            {RESOURCES.map((r) => (
              <FooterLink key={r.href + r.label} href={r.href} label={r.label} />
            ))}
          </ul>
        </nav>

        <nav aria-label="Legal">
          <FooterHeading>Legal</FooterHeading>
          <ul className="m-0 flex flex-col gap-2.5 p-0" style={{ listStyle: "none" }}>
            {LEGAL.map((c) => (
              <FooterLink key={c.href + c.label} href={c.href} label={c.label} />
            ))}
          </ul>
        </nav>
      </div>

      <div style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap py-6">
          <p className="m-0 mb-3 text-xs font-medium uppercase" style={{ color: "var(--muted)", letterSpacing: "0.08em" }}>
            Popular searches
          </p>
          <p className="m-0 text-sm leading-loose" style={{ color: "var(--text2)" }}>
            {POPULAR_SEARCHES.map((s, i) => (
              <span key={s.href}>
                {i > 0 && <span style={{ color: "var(--muted)" }}> &middot; </span>}
                <Link href={s.href} className="no-underline hover:underline" style={{ color: "var(--text2)" }}>
                  {s.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>

      <div style={{ borderTop: "1px solid var(--line)" }}>
        <div className="wrap flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>
            &copy; 2026 YATools &middot; Free tools, no strings attached.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm no-underline hover:underline" style={{ color: "var(--muted)" }}>
              Privacy
            </Link>
            <Link href="/terms" className="text-sm no-underline hover:underline" style={{ color: "var(--muted)" }}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
