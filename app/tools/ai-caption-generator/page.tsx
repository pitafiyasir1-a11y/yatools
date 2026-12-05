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
    "q": "What happens when the free AI service hits its daily limit?",
    "a": "This generator runs on the free Pollinations text API, which has a daily quota per IP address. When it is spent, the page shows an error saying the limit is hit and resets at midnight UTC. There is no account to create and no way to pay for more."
  },
  {
    "q": "How long can my post description be?",
    "a": "500 characters at most — the box shows a character count as you type, and anything past 500 is cut off. One or two sentences is enough: say what is in the photo or video and what the post is for. The generator never sees your photo, so the caption is only as specific as the words you type."
  },
  {
    "q": "Can it write a caption from my photo?",
    "a": "No. This tool only reads the description you type — it never sees your image. Describe the photo clearly: who is in it, where it was taken, and the mood. If you want AI to actually look at a photo and describe what is in it, use the AI Vision Chat instead."
  },
  {
    "q": "Why 3 or 5 captions, and why 1–2 sentences each?",
    "a": "Those are the tool’s only options: 3 or 5 captions per run, each 1–2 sentences followed by 3–5 relevant hashtags. If none fits, press “New captions, same post” for a fresh set, or change the tone."
  },
  {
    "q": "Which tone should I pick?",
    "a": "Funny for casual and personal posts; professional and polished for business posts and LinkedIn; inspirational for milestones and announcements; short & punchy — under 25 words each — for TikTok and X, where long captions get skipped. Read the result in your own voice before posting: a caption that sounds like you outperforms one that sounds like a template."
  },
  {
    "q": "Should I trust the hashtags it picks?",
    "a": "Check them before posting. The AI usually picks relevant tags, but it sometimes chooses a hashtag that means something different from what you intended — or one dominated by unrelated content. A quick tap on the tag before you post saves an embarrassing mismatch."
  },
  {
    "q": "How do captions change between platforms?",
    "a": "The wording and hashtag style change with the platform you pick — short and punchy for TikTok, more polished for LinkedIn, conversational for Facebook and Instagram. Generate for the platform you are actually posting to."
  }
];

const STEPS = [
  {
    "title": "Describe your post",
    "text": "A sentence is enough — what is in the photo or video, and what is it for? “Sunset photo from our Clifton beach picnic, celebrating our first 100 orders” beats “beach photo” every time."
  },
  {
    "title": "Pick platform and tone",
    "text": "Instagram, Facebook, TikTok, X, or LinkedIn; funny, professional, inspirational, or short and punchy (under 25 words each). The same description reads differently on LinkedIn than on TikTok — pick the platform you are actually posting to."
  },
  {
    "title": "Copy your favourite",
    "text": "Each caption has its own copy button, so you take exactly the one you like — or copy them all, or download them as a .txt file. Press “New captions, same post” for a fresh set without retyping."
  }
];

const USE_CASES = [
  {
    "title": "A home baker’s launch post",
    "text": "A baker posts a photo of her Eid cupcake boxes on Instagram and needs a caption that sounds like her, not a template. She describes the photo, picks funny, and chooses the one caption of the three that mentions the pistachio topping."
  },
  {
    "title": "A fitness coach’s client win",
    "text": "A coach posts a client’s transformation photo (with permission) on Facebook and wants an inspirational caption that celebrates the client without sounding like an ad. He generates five and picks the one that names the 12-week programme."
  },
  {
    "title": "A clothing shop’s week of posts",
    "text": "A social media manager for a small clothing shop has five product photos to schedule. She generates 5 captions per photo in one sitting and pastes one per scheduled post all week."
  },
  {
    "title": "A graduation photo, five minutes",
    "text": "A student posting graduation photos on TikTok wants something short and punchy, not a paragraph. She picks the short tone, copies the under-25-word caption she likes, and posts before the moment passes."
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
  "fancy-text-generator",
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
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>You describe the post — this free AI caption generator writes the caption. Pick your platform — Instagram, Facebook, TikTok, X, or LinkedIn — and a tone — funny, professional, inspirational, or short and punchy — and get 3 or 5 captions with hashtags in seconds, with no sign-up. Creators skip the blank-box stare, and social media managers can draft a week of content in one sitting.</p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>Every caption is 1–2 sentences followed by 3–5 hashtags, and every one has its own copy button, so you take exactly the one you like — or copy them all, or download them as a .txt file. The captions are written by a free text-AI service (Pollinations), which has a daily quota per IP address: when it is spent, the generator pauses until midnight UTC. It never sees your photo, so name the details that matter in your description.</p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>When NOT to use this: if you need more than a caption — a full post, a product description, or a blog intro — use the <Link href="/tools/ai-writer">AI Writer</Link> instead. And if you want AI to look at the photo itself and tell you what is in it, that is the <Link href="/tools/ai-vision-chat">AI Vision Chat</Link>, not this tool.</p>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Formats &amp; limits</p>
        <h2 className="sec-title">
          Formats &amp; <em>limits</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="card p-6">
              <h3 className="font-bold">Your description</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                Up to 500 characters, counted live. Say what is in the photo or video and what the post is for — the tool never sees the image, so vague input gives vague captions.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Platforms</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                Instagram, Facebook, TikTok, X (Twitter), and LinkedIn. Wording and hashtag style change per platform — short and punchy for TikTok, more polished for LinkedIn.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Tones</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                Funny, professional, inspirational, or short & punchy. Short captions stay under 25 words each — built for TikTok and X, where long captions get skipped.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Output & daily limit</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                3 or 5 captions per run, each 1–2 sentences plus 3–5 hashtags. Copy one, copy all, or download a .txt file. The free AI service has a daily per-IP quota that resets at midnight UTC.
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
