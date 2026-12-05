import AudioCutterClient from "./ToolClient";
import {
  Breadcrumbs,
  ToolHero,
  Steps,
  FaqList,
  RelatedTools,
  PrivacyNote,
  SectionHead,
  ApiCta,
  JsonLd,
} from "../tool-parts";
import {
  pageMeta,
  faqJsonLd,
  webAppJsonLd,
  breadcrumbJsonLd,
  toolBySlug,
} from "@/lib/site";

const tool = toolBySlug("audio-cutter")!;

export const metadata = pageMeta({
  title: "Trim Audio Online Free No Sign Up — Free Audio Trimmer & MP3 Cutter",
  description:
    "Trim audio online free, no sign up: upload an MP3, WAV, M4A or FLAC file, pick start and end points, and export the trimmed clip as MP3. Runs in your browser, no account needed.",
  path: "/tools/audio-cutter",
  keywords: [
    "trim audio online free no sign up",
    "audio trimmer online free",
    "audio trimmer online free no sign up",
    "trim mp3 online free",
    "audio cutter online free",
    "audio cutter online",
    "cut mp3 online free",
    "mp3 cutter online",
    "trim audio online",
    "audio trimmer free",
  ],
});

const faqs = [
  {
    q: "How do I cut an audio file?",
    a: "Upload your audio, listen to find your cut points, and either type the start and end times in seconds or press “Use current ▶ start/end” at the playback position. Then press “Cut & export MP3”, preview the result, and download it.",
  },
  {
    q: "What formats can I cut?",
    a: "MP3, WAV, M4A, FLAC, OGG, Opus, and AAC — up to about 100 MB. The output is always MP3 at 192 kbps, which plays on every phone, browser, and editor.",
  },
  {
    q: "Will cutting reduce the quality?",
    a: "The clip is re-encoded to MP3 at 192 kbps with libmp3lame, which sounds the same as the original for normal listening — and re-encoding is what makes the cuts sample-accurate instead of landing a fraction of a second off.",
  },
  {
    q: "Can I cut the middle out?",
    a: "Not in one pass. This tool exports one continuous clip between your start and end points, so it cannot delete a middle section and join the two sides. Export the two halves separately and join them in any free audio editor — most do it in seconds.",
  },
  {
    q: "Is there a length or size limit?",
    a: "Files up to about 100 MB. Cutting happens in browser memory, so short and medium clips are quick; very long recordings take a while. The first run also loads the ffmpeg.wasm audio engine (about 30 MB) once — after that, cuts start instantly.",
  },
  {
    q: "Is this the same as an audio trimmer?",
    a: "Yes — trimming is exactly what this tool does: pick a start and end point and export just that part. “Cutter” and “trimmer” are two names for the same job, and this one trims MP3, WAV, M4A, FLAC, OGG, Opus and AAC files for free, with no sign-up.",
  },
  {
    q: "Is my audio uploaded anywhere?",
    a: "No. Cutting runs locally with ffmpeg.wasm in your browser tab. Your audio never touches a server, so voice notes, interviews, and unreleased recordings stay on your device.",
  },
];

export default function AudioCutterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Audio Cutter", path: "/tools/audio-cutter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Audio Cutter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Audio Trimmer</em> Online
            </>
          }
          tagline="Trim audio online free, no sign up: pick the part you want and export it as a new MP3 — no upload, no account."
        />

        <AudioCutterClient />
        <PrivacyNote>
          Cutting runs 100% in your browser with ffmpeg.wasm. Your audio is never uploaded, stored,
          or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>audio trimmer</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Most audio jobs are not editing — they are trimming. A podcast intro runs 40 seconds too
            long, a voice note has two minutes of silence at the end, a song needs just the chorus
            for a ringtone. This free audio trimmer does that one job properly: upload an MP3, WAV,
            M4A, FLAC, OGG, Opus, or AAC file, listen to find the exact moment, and export the part
            you want as a fresh MP3. You can type the start and end times in seconds to a tenth of a
            second, or pause the playback right where you want the cut and press “Use current ▶
            start/end” — the tool reads the player position for you. The full guide is on the blog:{" "}
            <a href="/blog/audio-cutter-online-free">Audio Cutter Online Free: Trim MP3 Clips in Seconds</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The cut runs on ffmpeg.wasm, a real audio engine that loads into your browser tab — the
            first run downloads about 30 MB of engine, once, and after that cuts start instantly.
            Your file is re-encoded to MP3 at 192 kbps with libmp3lame, which keeps the sound
            identical for normal listening and makes the cut sample-accurate instead of snapping to
            the nearest frame. Nothing is uploaded: the whole job happens on your device, so
            interviews, voice notes, and unreleased recordings never leave your computer. Find more
            audio tools on the <a href="/audio-tools">audio tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the sound you want to cut is inside a video, trim the video
            itself with the <a href="/tools/video-trimmer">Video Trimmer</a> instead — pulling the
            audio out, cutting it, and putting it back is extra work for the same result. And if
            you only need the file in a different format, not shorter, use the{" "}
            <a href="/tools/audio-to-mp3">Audio to MP3 converter</a> instead of cutting it.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>trim</em></>}
          sub="Straightforward limits, stated plainly."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Input formats",
              d: "MP3, WAV, M4A, FLAC, OGG, Opus, and AAC. Files up to about 100 MB. Anything that is not an audio file is rejected with a plain message.",
            },
            {
              t: "Output",
              d: "One MP3 at 192 kbps, re-encoded with libmp3lame. The file is named after your original with “-cut” added, and you can preview it before downloading.",
            },
            {
              t: "Cut precision",
              d: "Start and end times in seconds, to a tenth of a second. Because the clip is re-encoded, cuts are sample-accurate — no clicks or half-second drift.",
            },
            {
              t: "One clip only",
              d: "Each export is a single continuous clip between your start and end. No middle-section removal, no multi-cut, no fade in or out — trimming only.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your clip</em></>} />
        <Steps
          steps={[
            {
              title: "Drop in an audio file",
              text: "Choose any audio file up to ~100MB. Listen to find where your clip starts and ends.",
            },
            {
              title: "Set cut points",
              text: "Type start/end times in seconds, or pause at the right moment and press “Use current ▶ start/end”.",
            },
            {
              title: "Export the MP3",
              text: "Press “Cut & export MP3”, preview the result, and download your clip.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When trimming <em>helps</em></>}
          sub="One clip, exactly the part you need."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Podcast cold open",
              d: "A podcaster records a 45-minute interview with 30 seconds of mic checks at the top. She trims the first 30 seconds off and exports a clean MP3 that starts on her first sentence.",
            },
            {
              t: "Lecture highlight",
              d: "A teacher records a full-hour lecture but only the two-minute worked example matters for revision. He cuts that span out and shares one short MP3 with his class instead of the whole hour.",
            },
            {
              t: "Ringtone from a song",
              d: "A listener wants the 20-second chorus of a favourite song as a ringtone. She sets the start and end around the chorus and downloads a small MP3 that plays on any phone.",
            },
            {
              t: "Language practice clip",
              d: "A language learner saves one tricky sentence from a dialogue recording, trims it to a five-second loop, and replays it until the pronunciation sticks.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Audio trimmer <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["audio-to-mp3", "video-trimmer", "mp4-to-mp3-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
