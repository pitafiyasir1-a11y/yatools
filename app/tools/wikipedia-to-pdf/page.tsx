import Link from "next/link";
import {
  SITE,
  pageMeta,
  toolBySlug,
  breadcrumbJsonLd,
  faqJsonLd,
  type ToolDef,
} from "@/lib/site";
import ToolClient from "./ToolClient";
import { ToolIcon } from "@/components/tool-icons";

const tool = toolBySlug("wikipedia-to-pdf")!;

export const metadata = pageMeta({
  title: "Wikipedia to PDF Converter - Download Articles Free Online",
  description:
    "Convert any Wikipedia article to PDF free online. Paste the article link, get a clean, readable PDF with images and links — no sign-up, no watermark. Try now!",
  path: "/tools/wikipedia-to-pdf",
  keywords: [
    "Wikipedia to PDF",
    "download Wikipedia PDF",
    "Wikipedia article PDF",
    "save Wikipedia page",
    "Wikipedia converter",
  ],
});

const FAQS = [
  {
    q: "What is the 20-per-day limit?",
    a: "Fair use: 20 conversions per day per IP address, so the free converter stays fast for everyone. Past that, the API answers HTTP 429 with a Retry-After header. Converting a handful of articles for study is well inside the limit.",
  },
  {
    q: "What happens if the PDF service is down?",
    a: "The page switches to fallback mode automatically: it loads the article directly from Wikipedia's public API into a print-styled view marked “Rendered from Wikipedia (fallback)”, and you use Print / Save as PDF in your browser to create the file yourself. The fallback covers English Wikipedia directly; the print approach works with any language's article.",
  },
  {
    q: "Does the PDF keep links, images, and formatting?",
    a: "Yes. The PDF has selectable text, headings, images, and working links — much cleaner than printing the article page from your browser, which keeps the sidebar, the search box, and the site chrome.",
  },
  {
    q: "Do I type the title or paste the link?",
    a: "The tool asks for the article title — enter it exactly as it appears on Wikipedia, for example “Albert Einstein”. If you have the article open, the title is the last part of its web address (after /wiki/). Partial titles work too; the converter matches the closest article.",
  },
  {
    q: "Is saving Wikipedia articles as PDFs legal?",
    a: "Article text is published under the Creative Commons Attribution-ShareAlike (CC BY-SA) license, so you can save, print, and share it with attribution — the fallback view keeps the attribution line under every article. Respect the license terms if you republish the material, and check the date on anything you cite, because articles keep changing.",
  },
  {
    q: "Do you store the articles I convert?",
    a: "No. Each conversion is generated per request and is not tied to an account. In fallback mode your browser talks to Wikipedia directly, so the request doesn't even pass through our converter.",
  },
];

const STEPS = [
  {
    title: "Enter the article title",
    text: "Type or paste the Wikipedia article title — for example, “Artificial intelligence”. The title is the last part of the article's web address, so you can copy it from there.",
  },
  {
    title: "Generate the PDF",
    text: "Click Generate PDF. The article is fetched and converted into a clean PDF with selectable text, headings, images, and working links.",
  },
  {
    title: "Download or print",
    text: "Download your PDF. If the converter is busy or down, fallback mode loads the article straight from Wikipedia's public API into a print-styled view, and you use Print / Save as PDF in your browser instead.",
  },
];

const PARAMS = [
  {
    name: "query",
    type: "string",
    required: "Yes",
    desc: "Wikipedia article title (spaces are auto-converted). Max 200 characters.",
  },
  {
    name: "response",
    type: "PDF stream",
    required: "\u2014",
    desc: "On success the endpoint returns an application/pdf stream — save it straight to disk.",
  },
  {
    name: "errors",
    type: "JSON",
    required: "\u2014",
    desc: "{ ok:false, error:{ code, message } }. Codes: MISSING_QUERY, QUERY_TOO_LONG, ARTICLE_NOT_FOUND, WIKIPDF_DOWN, RATE_LIMITED.",
  },
  {
    name: "rate limit",
    type: "\u2014",
    required: "\u2014",
    desc: "20 conversions per day per IP. Exceeding it returns HTTP 429 with a Retry-After header.",
  },
];

const JS_EXAMPLE = `// Convert a Wikipedia article to PDF and download it
const title = "Albert Einstein";
const res = await fetch(
  \`/api/v1/wikipdf?query=\${encodeURIComponent(title)}\`
);
const ct = res.headers.get("content-type") || "";
if (ct.includes("application/pdf")) {
  const blob = await res.blob();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = \`Wikster-\${title.replace(/\\s+/g, "_")}.pdf\`;
  a.click();
} else {
  const { error } = await res.json();
  throw new Error(error.message); // ARTICLE_NOT_FOUND, WIKIPDF_DOWN, …
}`;

const CURL_EXAMPLE = `# The response is a PDF file, not JSON — save it straight to disk
curl -o wikster.pdf \\
  "https://yatools-tan.vercel.app/api/v1/wikipdf?query=Albert%20Einstein"`;

const USE_CASES = [
  {
    title: "A revision pack for exams",
    text: "A medical student converts the Wikipedia articles on her syllabus — anatomy, pharmacology, pathology — into PDFs, then bundles them into one offline revision pack she can read on the bus without internet.",
  },
  {
    title: "Sources for a research paper",
    text: "A university researcher saves the exact version of the articles he cites, so his references still match even if the live pages are edited before his paper is submitted.",
  },
  {
    title: "Handouts for a classroom",
    text: "A history teacher downloads a clean, ad-free PDF of the article on the Indus Valley Civilisation and prints thirty copies as a handout — no site chrome, no sidebar, no distractions.",
  },
  {
    title: "Reading for a long flight",
    text: "A traveller saves the destination guides for three cities before a flight with no Wi-Fi, and reads them offline from his phone on the plane.",
  },
];

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Tools", path: "/tools" },
  { name: tool.name, path: `/tools/${tool.slug}` },
];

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

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className="code-window mt-4">
      <div className="code-bar">
        <span className="code-dot" style={{ background: "#ff5f57" }} />
        <span className="code-dot" style={{ background: "#febc2e" }} />
        <span className="code-dot" style={{ background: "#28c840" }} />
        <span
          className="font-mono2 text-xs ml-2"
          style={{ color: "#a9a7a0" }}
        >
          {label}
        </span>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="card p-2 sm:p-4 mt-6">
      {faqs.map((f) => (
        <details key={f.q} className="faq-item">
          <summary className="faq-q">
            {f.q}
            <span aria-hidden="true">+</span>
          </summary>
          <p className="faq-a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function RelatedGrid({ related }: { related: ToolDef[] }) {
  return (
    <div className="tool-grid mt-6">
      {related.map((t) => (
        <Link
          key={t.slug}
          href={`/tools/${t.slug}`}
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
      ))}
    </div>
  );
}

const RELATED_SLUGS: string[] = ["merge-pdf", "website-screenshot", "text-to-pdf"];

export default function WikipediaToPdfPage() {
  const related = RELATED_SLUGS
    .map((s) => toolBySlug(s))
    .filter((t): t is ToolDef => Boolean(t));

  return (
    <main className="wrap py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppJsonLd(tool)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs)),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="font-mono2 text-xs mb-8 flex items-center gap-2"
        style={{ color: "var(--muted)" }}
      >
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/#tools" className="hover:underline">
          Tools
        </Link>
        <span>/</span>
        <span style={{ color: "var(--text)" }}>{tool.name}</span>
      </nav>

      <header className="text-center max-w-3xl mx-auto mb-10">
        <span aria-hidden="true" className="tool-icon tool-icon-lg" style={{ margin: "0 auto 16px" }}>
          <ToolIcon slug={tool.slug} />
        </span>
                <span className="eyebrow">
          <span className="dot" />
          Free tool
        </span>
        <h1 className="hero-title mt-5">
          Free Wikipedia to <em>PDF</em> Online
        </h1>
        <p className="sec-sub mx-auto mt-4">A free Wikipedia to PDF converter: paste any article link and download a clean, readable PDF — no sign-up, no watermark.</p>
      </header>

      <section aria-label="Wikipedia to PDF tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          Content from{" "}
          <a
            href="https://www.wikipedia.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-semibold"
          >
            Wikipedia
          </a>
          , CC BY-SA. Conversions are limited to 20 per day per user.
        </p>
      </section>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>Wikipedia to PDF</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            A Wikipedia to PDF converter saves any Wikipedia article as a clean, portable document you can read offline, print, or file away. Paste the article title into this free online tool and get a properly formatted PDF that keeps the article's structure, images, and links intact — far more readable than a raw browser printout, which drags in the sidebar, the search box, and the site chrome. Students build offline study packs, researchers archive the exact version of a source before it changes, teachers prepare handouts in seconds, and travellers save destination guides for trips without connectivity.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            The PDFs carry no watermark and there is no account or payment step anywhere in the flow — just a fair-use limit of 20 conversions a day so the free service stays fast. If the primary PDF service is ever down, a fallback loads the article straight from Wikipedia's public API into a print-styled view, so your download still goes through with one extra step. Saving Wikipedia articles for personal, offline reading is fine — Wikipedia's content is freely licensed — but remember that articles evolve, so check the date on anything you cite. Nothing you convert is stored on any server.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When not to use this: if the page you want isn't on Wikipedia, this converter has nothing to fetch — a company homepage, a news article, or a blog post needs a different tool. Use the <a href="/tools/website-screenshot">Website Screenshot</a> tool to capture any public page as a full-page PNG instead. And if you convert several articles for one study pack, bundle the PDFs with <a href="/tools/merge-pdf">Merge PDF</a> into a single file.
          </p>
        </div>
      </section>

<section className="mt-14">
        <p className="sec-label">Formats &amp; limits</p>
        <h2 className="sec-title">
          What it <em>handles</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="card p-6">
            <h3 className="font-bold">Input</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Any Wikipedia article title — up to 200 characters; spaces are converted automatically
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Output</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              A clean PDF with selectable text, headings, images, and working links
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Fair-use limit</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              20 conversions per day per IP — past that, the API answers HTTP 429 with a Retry-After header
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Fallback</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              If the PDF service is down, the article loads from Wikipedia's public API into a print-styled view marked “Rendered from Wikipedia (fallback)”
            </p>
          </div>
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
              <div
                className="font-display text-4xl"
                style={{ color: "var(--red)" }}
              >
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
        <p className="sec-label">API parameters</p>
        <h2 className="sec-title">
          The <em>endpoint</em>
        </h2>
        <p className="sec-sub mt-2">
          The same converter behind this tool is available as{" "}
          <code className="font-mono2 text-sm">GET /api/v1/wikipdf</code>.
        </p>
        <div className="card p-2 sm:p-4 mt-6 overflow-x-auto">
          <table className="param-table">
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Type</th>
                <th>Required</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {PARAMS.map((r) => (
                <tr key={r.name}>
                  <td>
                    <code>{r.name}</code>
                  </td>
                  <td>
                    <code>{r.type}</code>
                  </td>
                  <td>{r.required}</td>
                  <td>{r.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Examples</p>
        <h2 className="sec-title">
          Try it in <em>code</em>
        </h2>
        <CodeBlock label="JavaScript — download the PDF" code={JS_EXAMPLE} />
        <CodeBlock label="cURL — save straight to disk" code={CURL_EXAMPLE} />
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
        <FaqList faqs={FAQS} />
      </section>

      <section className="mt-14">
        <p className="sec-label">Related tools</p>
        <h2 className="sec-title">
          Keep <em>going</em>
        </h2>
        <RelatedGrid related={related} />
      </section>

      <section className="card p-6 md:p-8 mt-14 flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <div>
          <p className="sec-label">For developers</p>
          <h2 className="sec-title">
            Use the <em>Wikipedia PDF API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            One GET request returns a clean PDF of any Wikipedia article —
            free for reasonable use.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: Wikipedia to PDF"
          )}`}
        >
          Request API access
        </a>
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Your article title is sent to our
        converter only to fetch the article. We don&apos;t store your
        requests, and nothing is tied to an account.
      </div>
    </main>
  );
}
