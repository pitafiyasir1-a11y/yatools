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

const tool = toolBySlug("n8n-workflow-search")!;

export const metadata = pageMeta({
  title: "n8n Workflow Search - Find Automation Templates Free",
  description:
    "Search free n8n workflow templates online — find automation workflows by keyword, preview complexity, and import the JSON into n8n in one click. Try now!",
  path: "/tools/n8n-workflow-search",
  keywords: [
    "n8n workflows",
    "n8n templates",
    "n8n automation",
    "workflow search",
    "n8n examples",
  ],
});

const FAQS = [
  {
    q: "What does the “snapshot” badge mean?",
    a: "The live workflow directory was temporarily unreachable, so results come from our weekly snapshot cache instead. The workflows are real templates — they may just lag brand-new additions by a few days. Keyword search always runs against the snapshot, because the upstream API has no keyword filter; the badge tells you where the data came from.",
  },
  {
    q: "How do I import a workflow into n8n?",
    a: "Download the template with “Get workflow”, then in n8n go to Workflows and choose Import from File. Select the downloaded JSON and the workflow appears in your editor, ready to configure with your own accounts.",
  },
  {
    q: "What do the complexity levels mean?",
    a: "Simple templates are connect-your-accounts-and-go; Medium ones may need API keys or expressions; Complex ones are multi-branch automations that assume you know your way around n8n — webhooks, code nodes, and error handling included.",
  },
  {
    q: "Do templates include credentials?",
    a: "No. Templates ship with the structure only — nodes, connections, and settings. You connect your own accounts and paste your own API keys after import. Never paste someone else's credentials into a workflow, and review every node before switching a workflow to Active.",
  },
  {
    q: "Why can't I find a workflow for my exact use case?",
    a: "Try broader keywords — “slack” instead of “notify my team channel when a form is submitted”. Most automations are combinations of common patterns, and a close template is faster to adapt than building from zero.",
  },
  {
    q: "Can I use these workflows for client or commercial work?",
    a: "Templates are community-shared starting points, so check the template's own notes and n8n's terms for your plan. Most are fine to adapt, but always review credentials and data handling before putting one into production.",
  },
];

const STEPS = [
  {
    title: "Search by keyword",
    text: "Type what you want to automate — “slack notifications”, “gmail to sheets”, “RSS to Twitter”. Keyword search runs against the weekly snapshot, so try broad words first: “slack” finds more than a full-sentence description.",
  },
  {
    title: "Narrow with filters",
    text: "Pick a category, a complexity level (Simple, Medium, or Complex), and a trigger type (Manual, Scheduled, Triggered, or Webhook) to find a template that fits your setup and skill level.",
  },
  {
    title: "Get the workflow",
    text: "Download the template JSON and import it into n8n via Workflows → Import from File, then connect your own accounts and credentials — templates never include anyone else's keys.",
  },
];

const PARAMS = [
  {
    name: "endpoint",
    type: "string",
    required: "Yes",
    desc: "\u201ccategories\u201d (list all categories) or \u201ctemplates\u201d (default).",
  },
  {
    name: "category",
    type: "string",
    required: "No",
    desc: "Category name or slug, e.g. ai-automation.",
  },
  {
    name: "complexity",
    type: "string",
    required: "No",
    desc: "Simple, Medium, or Complex.",
  },
  {
    name: "triggerType",
    type: "string",
    required: "No",
    desc: "Manual, Scheduled, Triggered, or Webhook.",
  },
  {
    name: "page",
    type: "number",
    required: "No",
    desc: "Page number, default 1.",
  },
  {
    name: "limit",
    type: "number",
    required: "No",
    desc: "Items per page, default 20.",
  },
  {
    name: "q",
    type: "string",
    required: "No",
    desc: "Keyword search over the weekly snapshot (name, description, tags, category). The upstream API has no keyword filter, so q is always served from the snapshot with fallbackUsed set.",
  },
  {
    name: "provider",
    type: "string",
    required: "\u2014",
    desc: "Returned in the envelope: \u201cyatools\u201d (live directory) or \u201ccache\u201d (weekly snapshot). fallbackUsed flags the snapshot.",
  },
  {
    name: "rate limit",
    type: "\u2014",
    required: "\u2014",
    desc: "100 searches per day per IP. Exceeding it returns HTTP 429 with a Retry-After header.",
  },
];

const JS_EXAMPLE = `// Search n8n workflow templates by category
const params = new URLSearchParams({
  endpoint: "templates",
  category: "ai-automation",
  complexity: "Complex",
  page: "1",
  limit: "12",
});
const res = await fetch(\`/api/v1/n8n?\${params}\`);
const { data, provider, fallbackUsed } = await res.json();
console.log(data.templates, data.pagination);
// provider is "yatools" (live) or "cache" (weekly snapshot fallback)`;

const CURL_EXAMPLE = `# List every workflow category with its template count
curl "https://yatools-tan.vercel.app/api/v1/n8n?endpoint=categories" | head -c 600`;

const USE_CASES = [
  {
    title: "A freelancer's lead pipeline",
    text: "A freelance marketer imports a form-submission → CRM → Slack notification workflow for a client, connects the client's accounts, and has a working lead pipeline in an afternoon instead of wiring nodes for a day.",
  },
  {
    title: "A newsletter that writes itself",
    text: "A blogger imports an RSS → AI summary → social post template, so every new article is summarised and queued for posting without her opening the dashboard.",
  },
  {
    title: "An on-call alert that actually wakes someone",
    text: "A solo developer imports an uptime-monitor → Discord alert workflow, points it at his API, and gets pinged the moment the service goes down instead of finding out from users.",
  },
  {
    title: "A shop's order flow",
    text: "A small store owner imports a new-order → invoice → fulfilment-steps workflow, so each sale moves from payment to packing list without anyone copying order details between apps.",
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

const RELATED_SLUGS: string[] = ["json-formatter", "regex-tester", "ai-code-generator"];

export default function N8nWorkflowSearchPage() {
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
          Free n8n Workflow <em>Search</em> Online
        </h1>
        <p className="sec-sub mx-auto mt-4">Search free n8n workflows and automation templates by keyword — check complexity and import the JSON into n8n.</p>
      </header>

      <section aria-label="n8n workflow search tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          Free for normal use — 100 searches per day. If the live directory is
          down, results come from a weekly snapshot so search keeps working.
        </p>
      </section>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>n8n Workflow Search</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            n8n workflow search is how automation builders stop starting from a blank canvas. Instead of wiring nodes by hand, type what you want to automate — syncing form responses to a spreadsheet, posting RSS items to Slack, alerting Discord when a site goes down — and this free search tool surfaces ready-made n8n workflow templates you can import as JSON in one click. Each result shows a complexity rating and a trigger type, so beginners can start with simple two-node flows while advanced users jump straight into multi-branch automations with webhooks, code nodes, and error handling.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            The directory is searched through a free API with a fair-use limit of 100 searches a day per IP. Keyword search runs against a weekly snapshot of the template library, because the upstream directory has no keyword filter of its own — so brand-new templates can lag a few days behind, while the category, complexity, and trigger filters query the live directory. Every template is free to inspect and adapt, and importing is just a matter of downloading the JSON and choosing Import from File in n8n. Freelancers reuse proven patterns across client projects, teams standardise on tested templates, and learners study real workflows to understand how nodes connect.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When not to use this: if your automation is genuinely unusual — a niche internal tool, a custom API no template mentions — no search will find it, and adapting a distant template costs more than building from scratch. Sketch the flow yourself in n8n, and use the <a href="/tools/ai-code-generator">AI Code Generator</a> to write the code for any Code node the workflow needs.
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
            <h3 className="font-bold">Search</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Keyword search over the weekly snapshot — name, description, tags, and category; 100 searches per day per IP
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Filters</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Category, complexity (Simple / Medium / Complex), and trigger type (Manual, Scheduled, Triggered, Webhook) query the live directory
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Results</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Each template shows its complexity and trigger type, so you can judge the skill it needs before importing
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Import</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Template JSON imports into n8n via Workflows → Import from File — connect your own accounts after import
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
          The same directory behind this tool is available as{" "}
          <code className="font-mono2 text-sm">GET /api/v1/n8n</code>.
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
        <CodeBlock label="JavaScript — search templates" code={JS_EXAMPLE} />
        <CodeBlock label="cURL — list categories" code={CURL_EXAMPLE} />
      </section>

      <section className="mt-14">
        <p className="sec-label">Use cases</p>
        <h2 className="sec-title">
          Automations to <em>steal</em>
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
            Use the <em>n8n Directory API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            Search community n8n templates programmatically — categories,
            complexity, and trigger filters included.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: n8n Workflow Search"
          )}`}
        >
          Request API access
        </a>
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Search queries pass through our
        proxy to the workflow directory. We don&apos;t log what you search
        for or build a profile.
      </div>
    </main>
  );
}
