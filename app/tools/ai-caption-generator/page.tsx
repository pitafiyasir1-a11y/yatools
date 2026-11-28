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

const tool = toolBySlug("ai-caption-generator")!;

export const metadata = pageMeta({
  title: "AI Caption Generator Free — Instagram, TikTok & Facebook Captions",
  description:
    "Generate captions free with AI — describe your post, pick a platform and tone, and get ready-to-post captions with hashtags in seconds. No sign-up. Try it now!",
  path: "/tools/ai-caption-generator",
  keywords: [
  "ai caption generator",
  "ai caption generator free",
  "instagram caption generator",
  "caption generator for instagram",
  "tiktok caption generator",
  "free caption generator"
],
});

const FAQS = [
  {
    "q": "Is this AI caption generator really free?",
    "a": "Yes — free with no sign-up. Describe your post, pick a platform and a tone, and get 3 or 5 captions back in seconds."
  },
  {
    "q": "Which platforms does it write for?",
    "a": "Instagram, Facebook, TikTok, X (Twitter), and LinkedIn. The wording and hashtag style change per platform — short and punchy for TikTok, more polished for LinkedIn."
  },
  {
    "q": "Do the captions include hashtags?",
    "a": "Yes — every caption comes with 3–5 relevant hashtags. Check them before posting: AI sometimes picks a hashtag that means something different from what you intended."
  },
  {
    "q": "Can I use the captions for my business?",
    "a": "Yes. Copy the one you like and post it. Read it in your own voice first — a caption that sounds like you always performs better than one that sounds like a template."
  },
  {
    "q": "How do I get more caption ideas?",
    "a": "Press “New captions, same post” for a fresh set, or change the tone — the same photo can be funny, professional, or inspirational, and each angle gives a different caption."
  }
];

const STEPS = [
  {
    "title": "Describe your post",
    "text": "A sentence is enough — what is in the photo or video, and what is it for?"
  },
  {
    "title": "Pick platform and tone",
    "text": "Instagram, Facebook, TikTok, X, or LinkedIn; funny, professional, inspirational, or short and punchy."
  },
  {
    "title": "Copy your favourite",
    "text": "Each caption has its own copy button — or copy them all, or download them as a .txt file."
  }
];

const USE_CASES = [
  {
    "title": "Creators and influencers",
    "text": "A caption for every post, in your tone, without staring at a blank box for twenty minutes."
  },
  {
    "title": "Small businesses",
    "text": "Launch posts, product photos, and offers with captions that actually sound finished."
  },
  {
    "title": "Social media managers",
    "text": "Five options per post means you can schedule a week of content in one sitting."
  },
  {
    "title": "Anyone stuck for words",
    "text": "Birthdays, travel photos, gym posts — describe it once, pick the one that feels right."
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
  "ai-writer",
  "ai-chatbot",
  "ai-logo-generator"
];

const CODE_EXAMPLE = `// Call the free AI text API from JavaScript
const res = await fetch("https://text.pollinations.ai/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Hello! What can you do?" }],
  }),
});
const reply = await res.text(); // plain text, no key needed`;

export default function AiCaptionGeneratorPage() {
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
          AI Caption Generator <em>Free</em>
        </h1>
        <p className="sec-sub mx-auto mt-4">A free AI caption generator: describe your post, pick a platform and a tone, and get ready-to-post captions with hashtags — no sign-up.</p>
      </header>

      <section aria-label="AI Caption Generator tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          AI captions are a first draft — read them in your own voice and check the hashtags before posting.
        </p>
      </section>

      <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>AI Caption Generator</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            You describe the post — this free AI caption generator writes the caption. Pick your platform (Instagram, Facebook, TikTok, X, or LinkedIn) and a tone (funny, professional, inspirational, or short and punchy), and get 3 or 5 captions with hashtags in seconds, with no sign-up. Creators skip the blank-box stare, small businesses get finished-sounding launch posts, and social media managers can draft a week of content in one sitting.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            Every caption has its own copy button, so you take exactly the one you like — or copy them all, or download them as a .txt file. One honest limit: AI captions are a first draft. Read each one in your own voice and check the hashtags before it goes live, because a caption that sounds like you always performs better than one that sounds like a template.
          </p>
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
        <p className="sec-label">Use cases</p>
        <h2 className="sec-title">
          What it is <em>for</em>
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

      <section className="mt-14">
        <p className="sec-label">For developers</p>
        <h2 className="sec-title">
          Use the <em>free API</em> in your own app
        </h2>
        <p className="sec-sub mt-2">
          The same free text model behind this tool is available as a public API — one POST request, no key.
        </p>
        <CodeBlock label="JavaScript — generate text with the free AI text API" code={CODE_EXAMPLE} />
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Your post description is sent to the free AI service only to generate the captions. Nothing is stored in an account — avoid pasting passwords, keys, or private information.
      </div>
    </main>
  );
}
