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

const tool = toolBySlug("movie-tv-search")!;

export const metadata = pageMeta({
  title: "Movie & TV Search - Find Films and Shows Free Online",
  description:
    "Search movies and TV shows free online — ratings, cast, posters, and plot summaries in one place, plus a Watch direct button for streaming. Try it now!",
  path: "/tools/movie-tv-search",
  keywords: [
    "movie search",
    "TV show search",
    "find movies",
    "movie database",
    "film search tool",
  ],
});

const FAQS = [
  {
    "q": "Where does the movie and TV data come from?",
    "a": "Results come from a movie and TV database index, reached through YATools’ own proxy. When that index is unreachable, the tool falls back to TVMaze data (© TVMaze, licensed CC BY-SA) — in that case results are TV shows only, and the page tells you so."
  },
  {
    "q": "Why do I sometimes only see TV shows?",
    "a": "That is fallback mode: the main index was temporarily down, so results are served TV-only from TVMaze. Movie results return automatically once the main index is back — no action needed. The page shows a notice explaining the switch."
  },
  {
    "q": "What exactly does each result show?",
    "a": "Where the source provides them: title, type (movie or TV), release year, a rating out of 10, a poster image, cast, a link to the title’s page, an IMDb link, and a Watch direct button. Some titles have gaps where the source database has no poster or rating."
  },
  {
    "q": "What is the 50-search daily limit?",
    "a": "50 searches per day per IP address. Exceeding it returns HTTP 429 with a Retry-After header, and the page tells you to come back tomorrow. Normal browsing never hits it."
  },
  {
    "q": "How long can my search be?",
    "a": "100 characters at most, and partial titles work — “Dune” is enough, and so is “Breaking”. If a title has several versions, compare the year and type to pick the right one."
  },
  {
    "q": "Are the ratings accurate?",
    "a": "Ratings come from the source databases and shift over time as more people vote. Treat them as a useful guide for picking what to watch — not as a final verdict on quality. A 7.2 you love beats an 8.5 you abandon after twenty minutes."
  },
  {
    "q": "What do the Watch direct and View details buttons do?",
    "a": "Watch direct takes you toward streaming and watch options for that title, so you go from deciding to watching without hunting across sites. View details (and the IMDb link, where present) opens the title’s page on the source database for the full cast, synopsis, and more. Nothing streams on YATools itself — this is a search and discovery tool."
  }
];

const STEPS = [
  {
    "title": "Type a title",
    "text": "Enter a movie or show name — partial titles work, so “Dune” is enough. The query can be up to 100 characters."
  },
  {
    "title": "Browse the results",
    "text": "Compare posters, release years, types, and ratings to make sure you found the right title — especially when a name has a remake or a same-name show."
  },
  {
    "title": "Open details",
    "text": "Follow “View details” for the full cast, synopsis, and more on the source page, use the IMDb link where present, or hit “▶ Watch direct” to head toward streaming options."
  }
];

const PARAMS = [
  {
    name: "q",
    type: "string",
    required: "Yes",
    desc: "Movie or TV show title; partial titles work. Max 100 characters.",
  },
  {
    name: "response",
    type: "JSON",
    required: "\u2014",
    desc: "{ ok:true, provider, fallbackUsed, data:{ results:[{ title, type, year, rating, image, url, imdbUrl, watchUrl, cast }], tvOnly? } }.",
  },
  {
    name: "provider",
    type: "string",
    required: "\u2014",
    desc: "\u201cyatools\u201d (movies + TV) or \u201ctvmaze\u201d (TV-only fallback). tvOnly:true marks fallback results.",
  },
  {
    name: "data credit",
    type: "\u2014",
    required: "\u2014",
    desc: "Fallback data is © TVMaze, licensed CC BY-SA — link back when reusing it.",
  },
  {
    name: "rate limit",
    type: "\u2014",
    required: "\u2014",
    desc: "50 searches per day per IP. Exceeding it returns HTTP 429 with a Retry-After header.",
  },
];

const JS_EXAMPLE = `// Search movies and TV shows
const res = await fetch(
  \`/api/v1/msearch?q=\${encodeURIComponent("Dune")}\`
);
const { data, provider } = await res.json();
for (const r of data.results) {
  console.log(r.title, r.year, r.type, r.rating);
}
// provider "tvmaze" → data.tvOnly is true: TV shows only (fallback mode)`;

const CURL_EXAMPLE = `curl "https://yatools-tan.vercel.app/api/v1/msearch?q=Breaking%20Bad"`;

const USE_CASES = [
  {
    "title": "Friday movie night, two hours on the line",
    "text": "A couple has one evening free and three films on their list. They search each title, compare the ratings and years, and pick the 8.1 over the 6.4 — then hit Watch direct instead of opening five streaming apps to find it."
  },
  {
    "title": "A film-studies essay",
    "text": "A student writing about 1970s cinema needs the exact release year and lead cast of a film she half-remembers. One partial-title search gives her the year, the cast list, and the source page to cite."
  },
  {
    "title": "A reviewer’s script notes",
    "text": "A YouTuber scripting a review pulls the poster, release year, rating, and cast for six films in one sitting, so every fact in the script matches the database instead of a half-remembered trailer."
  },
  {
    "title": "Settling the trivia argument",
    "text": "At a family dinner, two cousins argue over which year a show first aired. One search ends it: the year is right there in the result, along with the cast list that proves who starred in it."
  }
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

const RELATED_SLUGS: string[] = [
  "video-converter",
  "video-to-gif-converter",
  "universal-downloader",
];

export default function MovieTvSearchPage() {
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
          Free Movie &amp; <em>TV Search</em> Online
        </h1>
        <p className="sec-sub mx-auto mt-4">A free movie and TV search engine: ratings, cast, posters, and summaries in one place — with a Watch direct button.</p>
      </header>

      <section aria-label="Movie and TV search tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          Free for normal use — 50 searches per day. Poster, year, and rating
          shown where the source provides them.
        </p>
      </section>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>Movie &amp; TV Search</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>A movie and TV search tool answers the only question that matters on movie night: what should we watch? Type a title into this free search and get the essentials in one view — the poster, the plot summary, the rating out of 10, and the cast list — so you can judge a film before committing two hours to it. It covers both movies and TV series in one search, which means one query settles whether that show your friend recommended is worth the binge.</p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>Each result also carries a Watch direct button that heads straight toward streaming options, plus links to the title’s page on the source database and to IMDb where available — cutting out the usual tab-hopping between databases. The data comes from a movie and TV database index, with a TV-focused fallback (TVMaze, CC BY-SA) keeping results flowing when the primary source is slow. Searches are free with no account, up to 50 per day per IP address, and YATools does not store your searches.</p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>When NOT to use this: if you have already found something to watch and want to keep it — a clip, a trailer, or a full video — search finds titles, it does not save video. Use the <Link href="/tools/universal-downloader">Universal Downloader</Link> for that. And if a title is missing entirely, check the spelling and the year: the index only knows what its source databases list.</p>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Formats &amp; limits</p>
        <h2 className="sec-title">
          Formats &amp; <em>limits</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="card p-6">
              <h3 className="font-bold">Your search</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                One title per search, up to 100 characters. Partial titles work — “Dune” or “Breaking” is enough — and one search covers both movies and TV shows.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">What each result shows</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                Title, type, year, rating out of 10, poster, cast, and links — View details, IMDb, and Watch direct — wherever the source provides them. Gaps mean the source has no data for that title.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Daily limit</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                50 searches per day per IP address. Go over it and the API answers HTTP 429 with a Retry-After header — normal use never comes close.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Fallback mode</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                If the main index is down, results come from TVMaze instead — TV shows only, marked tvOnly. Movie results return automatically once the main index is back.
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
          The same search behind this tool is available as{" "}
          <code className="font-mono2 text-sm">GET /api/v1/msearch</code>.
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
        <CodeBlock label="JavaScript — search titles" code={JS_EXAMPLE} />
        <CodeBlock label="cURL — one-liner" code={CURL_EXAMPLE} />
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
            Use the <em>Movie &amp; TV API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            One GET request returns posters, years, types, and ratings for
            any title — free for reasonable use.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: Movie & TV Search"
          )}`}
        >
          Request API access
        </a>
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Search queries go through our
        proxy to the title index. We don&apos;t store your searches or build
        a watch history.
      </div>
    </main>
  );
}
