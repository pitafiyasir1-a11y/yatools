import Mp3ToWavToolClient from "./ToolClient";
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
  breadcrumbJsonLd,
  type ToolDef,
} from "@/lib/site";
import { softwareAppJsonLd, howToJsonLd } from "../_conv-shared/seo";

const tool: ToolDef = {
  slug: "mp3-to-wav-converter",
  name: "MP3 to WAV Converter",
  tagline: "A free MP3 to WAV converter: turn MP3 audio into uncompressed 16-bit WAV — in your browser.",
  description:
    "MP3 to WAV converter free online: convert MP3 to uncompressed WAV (16-bit PCM) for editing, sampling, and CD burning. Runs 100% in your browser — no uploads, no sign-up.",
  category: "Audio & Speech",
  keyword: "mp3 to wav converter free",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "audio-cutter",
    "mp4-to-mp3-converter",
    "audio-to-mp3"
],
};

export const metadata = pageMeta({
  title: "MP3 to WAV Converter Free Online — Convert MP3 to WAV, No Sign-Up",
  description:
    "MP3 to WAV converter, free online: convert MP3 to uncompressed 16-bit WAV for editing, sampling, and CD burning. Runs 100% in your browser, no uploads. Try it now — free!",
  path: "/tools/mp3-to-wav-converter",
  keywords: [
    "MP3 to WAV",
    "MP3 to WAV converter",
    "mp3 to wav converter free",
    "convert MP3 to WAV",
    "MP3 to WAV free",
    "audio converter",
  ],
});

const faqs = [
  {
    q: "Will converting MP3 to WAV improve the sound quality?",
    a: "No — and any tool that promises that is misleading you. MP3 already removed some audio data, and WAV can't put it back. What WAV does is preserve exactly what's left in your MP3, with zero further loss — so every edit you make afterwards starts from the best copy possible.",
  },
  {
    q: "Why convert MP3 to WAV at all?",
    a: "Three reasons: editing, sampling, and compatibility. Audio editors, DAWs, and samplers prefer WAV because it's uncompressed — every cut and effect works on the real samples. Some CD-burning software and older hardware only accept WAV. And if you edit the same file many times, WAV never degrades the way re-saving MP3 does.",
  },
  {
    q: "How big will the WAV file be?",
    a: "Roughly 10 times the MP3. A 4 MB MP3 becomes about a 40 MB WAV — that's normal, it's the price of uncompressed audio (about 10 MB per minute at CD quality). MP3 files are capped at ~10 MB here so the WAV stays inside what the browser engine can hold.",
  },
  {
    q: "What sample rate should I choose?",
    a: "\"Keep original\" is the honest default — it preserves the MP3's own rate. Pick 44.1 kHz for CD burning, or 48 kHz if your video or studio project uses it. Upsampling doesn't add quality; it just matches a project's spec.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. This MP3 to WAV converter runs entirely in your browser — on phones, tablets, and desktops. The conversion engine (~30 MB) loads once per visit, and conversions after that are fast.",
  },
  {
    q: "Is my audio uploaded anywhere?",
    a: "No. Your MP3 is decoded and re-encoded locally in your tab. The file never leaves your device — there is no server receiving it, no account, and no watermark added to your WAV.",
  },
];

const steps = [
  {
    title: "Drop in an MP3 file",
    text: "Choose a .mp3 file up to ~10MB. It stays on your device — the page never uploads it anywhere.",
  },
  {
    title: "Pick a sample rate",
    text: "Keep the original rate, or choose 44.1 kHz for CD or 48 kHz for video and studio work. Then press “Convert to WAV”.",
  },
  {
    title: "Preview and download",
    text: "Listen to the WAV right on the page to check it, then download it. It's plain 16-bit PCM WAV — it opens in every editor, DAW, and media player.",
  },
];

export default function Mp3ToWavPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd data={howToJsonLd(tool, steps)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/mp3-to-wav-converter" },
          { name: "MP3 to WAV Converter", path: "/tools/mp3-to-wav-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "MP3 to WAV Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free MP3 to WAV <em>Converter</em> Online
            </>
          }
          tagline="A free MP3 to WAV converter: turn MP3 audio into uncompressed 16-bit WAV — in your browser."
        />

        <Mp3ToWavToolClient />
        <PrivacyNote>
          Decoding and encoding run 100% in your browser. Your MP3 is never uploaded, stored, or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>MP3 to WAV Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            MP3 is a delivery format: it throws away audio data to make files small, which is perfect for streaming and terrible for editing. WAV is the opposite — plain 16-bit PCM, every sample stored exactly, no compression, no further loss. This converter decodes your MP3 and re-encodes it as uncompressed WAV with ffmpeg.wasm, entirely in your browser, so the file never leaves your device. The conversion engine (~30 MB) loads once per visit, and afterwards you can listen to the WAV right on the page before downloading it. Expect the output to be roughly ten times the MP3 — about 10 MB per minute at CD quality — which is why MP3 files are capped at ~10 MB here, roughly ten minutes of music. Most songs fit comfortably: a 3-minute track at 192 kbps is about 4 MB in and about 40 MB out. If you want the full walkthrough, our <a href="/blog/mp3-to-wav-converter-free">MP3 to WAV guide</a> covers the same steps with examples.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The honest part first: converting cannot improve sound quality. MP3 already removed some audio data, and WAV cannot put it back — what it does is preserve exactly what is left, so every edit afterwards starts from the best copy possible. That is why editors, DAWs, and samplers prefer WAV: every cut and effect works on real samples, and re-exporting never degrades the way re-saving MP3 does. Keep the original sample rate unless a project demands otherwise — 44.1 kHz for CD burning, 48 kHz for video and studio work. Upsampling adds no quality; it only matches a spec.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if your goal is a smaller file, you have the direction backwards — use the <a href="/tools/audio-to-mp3">Audio to MP3 converter</a> instead, which turns WAV, FLAC, and other audio files into MP3. If your MP3 is over ~10 MB, trim it first with the <a href="/tools/audio-cutter">Audio Cutter</a> and convert the part you need. And if your audio is trapped inside a video file, the <a href="/tools/mp4-to-mp3-converter">MP4 to MP3 converter</a> extracts it first — this tool only accepts .mp3 files.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>convert</em></>}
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
              t: "MP3 in, WAV out",
              d: "This page converts MP3 (.mp3) files only — the compressed format behind music downloads and streaming. The output is plain 16-bit PCM WAV, the uncompressed format every audio editor speaks.",
            },
            {
              t: "Uncompressed, not upscaled",
              d: "WAV stores every sample exactly — no compression, no further loss. But it can't restore what MP3 already removed. The honest result: a perfect copy of what's in your MP3, ready for editing.",
            },
            {
              t: "~10 MB file cap",
              d: "WAV is about 10x the size of the MP3 it comes from, so files are capped at about 10 MB — roughly 10 minutes of music. A 3-minute song at 192 kbps is about 4 MB, so most songs fit comfortably.",
            },
            {
              t: "Private by design",
              d: "The ~30 MB engine loads once per visit, and your audio never leaves your device — it never touches a server. No accounts, no uploads, no watermarks on your WAV.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your WAV</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When conversion <em>helps</em></>}
          sub="WAV: the format editors and samplers want."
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
              t: "Music production and sampling",
              d: "DAWs and samplers work best with WAV — uncompressed samples, no decoding quirks. Convert your MP3 loops and stems to WAV and they drop straight into any project.",
            },
            {
              t: "Podcast and video editing",
              d: "Editors cut, stretch, and process audio all day. Starting from WAV means every edit works on real samples, and the audio never degrades through repeated exports.",
            },
            {
              t: "Burning audio CDs",
              d: "Audio CDs are 44.1 kHz 16-bit PCM — exactly what this tool outputs. Convert your MP3s to WAV at 44.1 kHz and they're ready for any CD-burning app.",
            },
            {
              t: "Ringtones and soundboards",
              d: "Some phones, apps, and hardware only accept WAV for custom sounds. Convert once and the file works everywhere, with no quality lost in the transfer.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>MP3 converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={tool.related} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
