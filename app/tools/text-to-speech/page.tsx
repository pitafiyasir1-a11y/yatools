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
  const t = toolBySlug("text-to-speech");
  if (!t) throw new Error("Tool not found in registry: text-to-speech");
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
  title: "AI Text to Speech Free — Convert Text to Audio Online",
  description:
    "AI text to speech free — paste up to 12,000 characters, pick a natural AI voice, and download the MP3. No sign-up, no login. Try now!",
  path: "/tools/text-to-speech",
  keywords: [
    "text to speech ai voice generator free",
    "free text to speech no sign up",
    "text to speech mp3 download",
    "text to speech ai voice generator",
    "text to speech generator free",
    "text to speech online free unlimited",
    "ai text to speech free",
    "ai text to speech",
    "text to speech free online",
    "text to speech",
    "TTS tool",
    "text to audio",
    "speech generator",
    "voice synthesizer",
  ],
});

const STEPS = [
  {
    title: "Type or paste your text",
    text: "Up to 12,000 characters — long text is split at sentence boundaries into ~900-character chunks automatically and merged into a single MP3.",
  },
  {
    title: "Choose a voice",
    text: "Browse voices grouped by language — including Urdu — and pick the one that fits your script before you generate.",
  },
  {
    title: "Tune, generate & download",
    text: "Adjust pitch and speed from −100 to +100, hit Generate, listen in the browser, then download the MP3.",
  },
];

const LIMITS: [string, string][] = [
  ["Text length", "Up to 12,000 characters per run — auto-split into ~900-char chunks, merged into one MP3"],
  ["Daily limit", "30 generations per day per IP; long text uses one generation per ~900-character chunk, so a full 12,000-character document can use up most of a day's allowance"],
  ["Output", "MP3 audio, downloaded to your device"],
  ["Pitch & rate", "−100 to +100 each"],
  ["Voices", "Multiple AI voices, grouped by language, including Urdu"],
  [
    "Browser voice (offline fallback)",
    "If generation fails, your browser can read the text aloud instead (no download in that mode)",
  ],
  [
    "Usage terms",
    "Free for personal, non-commercial use",
  ],
];

const USE_CASES = [
  {
    title: "YouTube narration without a mic",
    text: "A faceless-channel creator pastes her video script, picks an English voice, and downloads the MP3 to lay under her footage — a full voiceover with no microphone, no recording room, and no retakes.",
  },
  {
    title: "Urdu voiceovers for local audiences",
    text: "A Pakistani creator writes his script in Urdu, generates the narration in a Urdu voice, and drops it into a TikTok explainer aimed at viewers back home — no need to hire a voice artist for a 60-second clip.",
  },
  {
    title: "Listening to long reads on the go",
    text: "A student pastes a 10-page article the night before an exam, downloads the MP3, and listens to it on the bus the next morning — turning dead travel time into revision.",
  },
  {
    title: "Hearing pronunciation while learning",
    text: "An English learner types out sentences she keeps mispronouncing, generates them in a native-sounding voice, and replays them until the rhythm sticks — faster than guessing from a dictionary.",
  },
];

const FAQS = [
  {
    q: "Is text-to-speech free?",
    a: "Yes — no sign-up, no login, no payment. But it is not unlimited: the free voice service allows 30 generations per day per IP, and long text uses one generation per ~900-character chunk. A full 12,000-character document can use up most of a day's allowance, and the counter resets the next day.",
  },
  {
    q: "How much text can I convert at once?",
    a: "Up to 12,000 characters in one go. The tool splits long text at sentence boundaries into ~900-character chunks, generates them in parallel, and merges them into a single MP3 download — so a full article or script comes back as one file, not a dozen pieces.",
  },
  {
    q: "What happens if I hit the daily limit?",
    a: "Generation stops with a limit message until the counter resets the next day. If you still need audio right away, the browser-voice fallback on the same page can read your text aloud using the voices built into your device — it just can't download an MP3.",
  },
  {
    q: "What is browser voice (offline fallback)?",
    a: "If the voice service can't generate your audio — the daily limit is reached or the service is down — the tool falls back to your browser's built-in speech. It reads the text aloud right on the page and works offline on most devices, but there is no MP3 download in that mode and the voice choice is smaller.",
  },
  {
    q: "Can I use the MP3 in my videos?",
    a: "Yes — the audio downloads to your device and you can use it in your own videos and projects. The terms are free for personal, non-commercial use, so commercial client work is outside what this free service covers.",
  },
  {
    q: "Which languages and voices are available?",
    a: "Voices are grouped by language and include Urdu alongside English and others. The exact list depends on what the voice service returns when the page loads — if voices fail to load, the browser-voice fallback offers whatever voices your device has installed.",
  },
  {
    q: "Can I download the AI voice as an MP3 for free, with no sign-up?",
    a: "Yes. This free text to speech AI voice generator needs no sign-up and no login: paste your text, generate, listen in the browser, then download the MP3 to your device. The honest limits still apply - up to 12,000 characters per run and 30 generations per day per IP (long text uses one generation per ~900-character chunk), and the audio is free for personal, non-commercial use.",
  },
  {
    q: "Does text to speech work offline?",
    a: "Only the fallback does. The AI voices need the online voice service; if it is unavailable, the tool switches to your browser's built-in voices, which work offline on most devices — the voice selection is smaller but it keeps you going.",
  },

];

const RELATED_SLUGS: string[] = ["audio-to-text", "audio-cutter", "word-counter"];

export default function TextToSpeechPage() {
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
          AI Text to <em>Speech</em> Free Online
        </h1>
        <p className="sec-sub mx-auto mt-4">A free AI text to speech tool: paste up to 12,000 characters, pick a natural voice, listen instantly, and download the MP3 — no sign-up, no login.</p>
      </header>

      <section className="card p-5 sm:p-8 md:p-10" aria-label="Text to speech tool">
        <ToolClient />
      </section>
      <p
        className="font-mono2 text-xs mt-3 text-center"
        style={{ color: "var(--muted)" }}
      >
        Audio is generated in real time by YATools&apos; secure processing
        engine and never stored.
      </p>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>Text to Speech</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            A text to speech tool reads your words aloud with AI-generated, natural-sounding voices — and this free online TTS converter handles up to 12,000 characters in one go by automatically splitting long text at sentence boundaries into ~900-character chunks, generating them in parallel, and stitching the audio back into a single MP3. Paste an article, a script, or study notes, choose a voice grouped by language — including Urdu — tune the pitch and speed, and listen instantly in the browser or download the result for later. Creators voice their videos without a microphone, language learners hear correct pronunciation, busy readers turn long articles into audio, and accessibility users get any text read aloud.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            The honest limit: the free voice service behind this tool allows 30 generations a day per IP, and each ~900-character chunk counts as one generation — so a short paragraph costs almost nothing, while a full 12,000-character document can use up most of a day&apos;s allowance. If the service is unreachable or the limit is reached, an offline browser-voice fallback speaks your text using your device's built-in voices — just without an MP3 download. Your text is sent only to generate the audio and is never stored. Browse the full set of voice tools in the <a href="/audio-tools">audio tools hub</a>.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When NOT to use this: if you need hours of narration every day, a real-time conversation voice, or a singing voice, a free daily-capped service is the wrong fit — a paid TTS service with a proper plan is. And if you already have audio and need the words back, that is the reverse job: use <a href="/tools/audio-to-text">Audio to Text</a> instead.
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
            Use the <em>Speech API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            The same engine behind this tool is available as a simple API —
            send text, get MP3 back.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: Text to Speech"
          )}`}
        >
          Request API access
        </a>
      </section>
    </main>
  );
}
