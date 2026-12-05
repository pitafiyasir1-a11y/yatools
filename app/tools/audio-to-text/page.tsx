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
  const t = toolBySlug("audio-to-text");
  if (!t) throw new Error("Tool not found in registry: audio-to-text");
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
  title: "Audio to Text Free Online — Transcribe Audio to Text Converter",
  description:
    "Transcribe YouTube videos to text free online — paste a link and get a transcript with timestamps. Mic dictation works in your browser too. File upload is currently unavailable. No sign-up. Try it now!",
  path: "/tools/audio-to-text",
  keywords: [
    "audio to text",
    "audio to text free online",
    "audio to text converter free online",
    "speech to text online free",
    "voice note to text free",
    "transcribe audio",
    "speech to text",
    "MP3 to text",
    "audio transcription",
  ],
});

const STEPS = [
  {
    title: "Paste a YouTube link",
    text: "Use the YouTube link tab — paste a youtube.com or youtu.be URL and the video's audio is fetched and transcribed. This is the working path right now.",
  },
  {
    title: "Pick language & model",
    text: "Leave language on auto-detect, or set it yourself. Turbo is fastest, Accurate is more careful, English is tuned for English audio. You can also translate any transcript to English.",
  },
  {
    title: "Get your transcript",
    text: "Copy the text, download it as .txt, or grab the .srt file when you enable timestamps.",
  },
];

const LIMITS: [string, string][] = [
  ["YouTube (works now)", "Paste a youtube.com or youtu.be link — the audio is fetched and transcribed"],
  ["File upload", "Currently unavailable — the upstream service rejects uploads. Use the YouTube link or mic dictation instead."],
  ["Accepted files", "MP3, WAV, M4A, OGG, FLAC — when upload returns, max 25 MB per file"],
  ["Max file size", "25 MB per upload"],
  ["Models", "Turbo (fast) · Accurate (more careful) · English (tuned for English)"],
  ["Languages", "Auto-detect, English, Urdu, Arabic, Hindi, Spanish, French"],
  ["Timestamps", "Optional SRT subtitle file"],
  ["Translate", "Optional one-step translation of any transcript to English"],
  ["Mic dictation", "Browser speech recognition (Chrome/Edge) — nothing is uploaded"],
  [
    "Processing",
    "About a minute max. Very long audio can time out; split it into shorter clips",
  ],
];

const USE_CASES = [
  {
    title: "Lecture notes from YouTube",
    text: "A student finds a two-hour physics lecture on YouTube the night before an exam. She pastes the link and searches the transcript for 'thermodynamics' instead of scrubbing through the video.",
  },
  {
    title: "Interview quotes for an article",
    text: "A campus journalist records a 20-minute interview, uploads the video to YouTube as unlisted, and transcribes it here — then lifts exact quotes instead of replaying the recording five times.",
  },
  {
    title: "Podcast show notes",
    text: "A podcaster publishes each episode as a video, transcribes it with timestamps, and turns the SRT output into captions and a written summary for listeners who prefer reading.",
  },
  {
    title: "Voice notes, dictated live",
    text: "A field researcher with no audio file to upload opens the dictation tab and speaks her observations straight into the microphone — the browser transcribes as she talks, and she copies the text into her report.",
  },
];

const FAQS = [
  {
    q: "Why does file upload fail right now?",
    a: "File upload is currently broken: the upstream service rejects uploads, so the tool returns an error instead of a transcript — this has been the case since November 2026. Use the YouTube link tab, which works, or the microphone dictation tab.",
  },
  {
    q: "Can I transcribe a YouTube video to text for free?",
    a: "Yes — this is the reliable way to use the tool right now. Paste the video URL in the YouTube link tab and the audio is fetched and transcribed automatically. Only transcribe videos you have the right to use.",
  },
  {
    q: "Which languages are supported?",
    a: "Auto-detect plus English, Urdu, Arabic, Hindi, Spanish and French. Pick a language for better accuracy, or leave it on auto-detect. You can also translate any transcript to English in one step.",
  },
  {
    q: "What is the difference between Turbo, Accurate, and English?",
    a: "Turbo returns your transcript faster. Accurate spends more time for a more careful result, which helps with difficult or noisy audio. English is tuned specifically for English-language audio.",
  },
  {
    q: "My transcription timed out — what now?",
    a: "Very long recordings can exceed the processing window. Split the audio into shorter clips and transcribe each one separately — or, for a YouTube video, try a shorter video.",
  },
  {
    q: "Can I dictate with my microphone instead?",
    a: "Yes — switch to the dictation tab. It uses your browser's built-in speech recognition, so it works in Chrome and Edge (not Firefox), and nothing is uploaded. It transcribes as you speak — the best fallback while file upload is down.",
  },
  {
    q: "Can I get captions for my video?",
    a: "Yes. Enable timestamps before transcribing and download the result as an .srt subtitle file, which you can attach to the video on YouTube or in an editor.",
  },

];

const RELATED_SLUGS: string[] = ["text-to-speech", "whatsapp-voice-note-to-text", "image-to-text"];

export default function AudioToTextPage() {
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
          Free Audio to <em>Text</em> Online
        </h1>
        <p className="sec-sub mx-auto mt-4">A free audio to text converter: paste a YouTube link to transcribe a video&apos;s audio, or dictate live with your mic — get accurate transcripts in minutes. File upload is currently unavailable.</p>
      </header>

      <section className="card p-5 sm:p-8 md:p-10" aria-label="Transcription tool">
        <ToolClient />
      </section>
      <p
        className="font-mono2 text-xs mt-3 text-center"
        style={{ color: "var(--muted)" }}
      >
        Files are transcribed in real time by YATools&apos; secure processing
        engine and never stored.
      </p>

            <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>Audio to Text</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            An audio to text converter turns spoken words into written text you can edit, search, and share — and the way to use this one right now is the YouTube link tab. Paste a youtube.com or youtu.be link and the video&apos;s audio is fetched and transcribed automatically, with three models: Turbo for speed, Accurate for difficult audio, and English, tuned for English speech. Students transcribe lectures, journalists turn interviews into quotable copy, and podcasters generate show notes and SRT captions — all without installing software or creating an account. Browse the rest of the audio workflow on the <Link href="/audio-tools">audio tools hub</Link>.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            One honest limitation: file upload is currently broken — the upstream transcription service rejects uploads, so an MP3 or WAV dropped into the upload tab returns an error instead of a transcript. Until that path is fixed, don&apos;t plan a workflow around it: use the YouTube tab for published videos, or the microphone dictation tab, which runs on your browser&apos;s built-in speech recognition in Chrome and Edge and uploads nothing at all. Seven languages are supported — auto-detect plus English, Urdu, Arabic, Hindi, Spanish, and French — with optional one-step translation to English. Long recordings can time out, so split a two-hour recording into parts; your audio is never kept or shared.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When NOT to use this: if you need a word-perfect transcript of a noisy, multi-speaker recording for legal or medical records, no automatic transcriber is the right tool — get a human transcriptionist. And if what you actually need is the reverse direction, spoken audio from written text, use the <Link href="/tools/text-to-speech">Text to Speech</Link> tool instead.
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
            Use the <em>Transcription API</em> in your own app
          </h2>
          <p className="sec-sub mt-2">
            The same engine behind this tool is available as a simple API —
            send audio, get text (and SRT) back.
          </p>
        </div>
        <a
          className="btn btn-primary shrink-0"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(
            "API access: Audio to Text"
          )}`}
        >
          Request API access
        </a>
      </section>
    </main>
  );
}
