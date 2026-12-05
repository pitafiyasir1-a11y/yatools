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
  type ToolDef,
} from "@/lib/site";
import { softwareAppJsonLd } from "../_conv-shared/seo";

import Mp4ToMp3Client from "./ToolClient";

const tool: ToolDef = {
  slug: "mp4-to-mp3-converter",
  name: "MP4 to MP3",
  tagline: "A free MP4 to MP3 converter: pull the audio out of any video as an MP3 — 128, 192, or 320 kbps.",
  description:
    "Convert MP4 to MP3 online free: extract audio from video in your browser with ffmpeg. Choose 128–320 kbps quality. No uploads, fully private.",
  category: "Everyday Utilities",
  keyword: "mp4 to mp3 converter online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "video-to-gif-converter",
    "audio-to-text",
    "video-converter"
],
};

export const metadata = pageMeta({
  title: "MP4 to MP3 Converter - Extract Video Audio Free Online",
  description:
    "MP4 to MP3 converter, free online: extract audio from any video at 128, 192, or 320 kbps in your browser. No uploads, no sign-up. Try it now — it’s free!",
  path: "/tools/mp4-to-mp3-converter",
  keywords: [
    "MP4 to MP3",
    "MP4 to MP3 converter",
    "video to audio",
    "extract audio from MP4",
    "MP4 to MP3 free",
  ],
});

const faqs = [
  {
    q: "How do I extract audio from a video?",
    a: "Drop in your video, pick a quality (128, 192, or 320 kbps), and press “Extract MP3”. The audio track is pulled out with ffmpeg running in your browser — the command drops the video stream (-vn) and re-encodes the audio with libmp3lame — then preview it in the built-in player and download the MP3.",
  },
  {
    q: "Which video formats can I drop in?",
    a: "Any file your browser reports as a video: MP4, WebM, MOV, MKV and similar containers. The tool checks that the file's type starts with “video/” before it starts — an audio file such as an MP3 or WAV is rejected here, because there is no video track to extract from.",
  },
  {
    q: "What quality should I choose?",
    a: "128 kbps is plenty for speech — lectures, interviews, podcasts. 192 kbps is the sweet spot for music. 320 kbps is near-CD quality for archiving, with a bigger file. The size follows the bitrate exactly: at 192 kbps one minute of MP3 is about 1.4 MB, so a 60-minute lecture is roughly 86 MB at 192 kbps, 58 MB at 128 kbps, and 144 MB at 320 kbps. You can't gain quality beyond the video's original audio, though — upscaling a thin phone-mic track to 320 kbps only makes a bigger file.",
  },
  {
    q: "Is there a file size limit?",
    a: "Yes — videos up to ~100 MB. The conversion happens in your browser's memory, so very large files can slow down or strain low-end phones. Trim long videos first if needed. The first run also downloads the ~30 MB ffmpeg engine once per visit; after that, conversions start immediately.",
  },
  {
    q: "My video has no sound / the extraction failed. Why?",
    a: "Some videos (screen recordings, animations) have no audio track — there's nothing to extract, and the tool says so plainly instead of handing you a silent file. If the format is unusual, convert the video to MP4 first with our Video Converter and try again.",
  },
  {
    q: "Is my video uploaded anywhere?",
    a: "No. The video is processed locally by ffmpeg.wasm (@ffmpeg/core 0.12.9) inside your browser tab. The engine code itself is fetched from a CDN once, but your video file never leaves your device — it is never uploaded, stored, or seen by anyone. That's why the tool is free and private.",
  },
  {
    q: "Why MP3 and not another format?",
    a: "MP3 plays on literally everything — phones, cars, old stereos, every app. If you need lossless quality for editing, extract at 320 kbps; for archiving masters, keep the original video file too. And if your starting point is already an audio file, not a video, this is the wrong tool — use the Audio to MP3 converter instead.",
  },
];

export default function Mp4ToMp3Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/mp4-to-mp3-converter" },
          { name: "MP4 to MP3", path: "/tools/mp4-to-mp3-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "MP4 to MP3" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free MP4 to <em>MP3 Converter</em> Online
            </>
          }
          tagline="A free MP4 to MP3 converter: pull the audio out of any video as an MP3 — 128, 192, or 320 kbps."
        />

        <Mp4ToMp3Client />
        <PrivacyNote>
          Conversion runs 100% in your browser with ffmpeg.wasm. Your video is never uploaded, stored, or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>MP4 to MP3 Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            This tool does exactly one job: it takes a <strong>video file</strong> and pulls the audio track out of it as an MP3. It does not convert audio files, it does not edit video, and it does not touch the picture at all — the video stream is discarded with ffmpeg's -vn flag and only the sound survives, re-encoded with libmp3lame, the reference MP3 encoder. The work happens in your browser with ffmpeg.wasm (@ffmpeg/core 0.12.9): you drop in an MP4, WebM, MOV, or MKV, choose 128, 192, or 320 kbps, press “Extract MP3”, and download a file named after your video with a .mp3 ending — lecture.mp4 becomes lecture.mp3. You can listen to the result in the player on the page before you download it.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The bitrate is the only real decision, and it is a straight size-versus-quality trade. A worked example: a 60-minute recorded lecture extracted at 192 kbps comes out at roughly 86 MB — about 1.4 MB per minute — while the same lecture at 128 kbps is about 58 MB and at 320 kbps about 144 MB. For spoken word, 128 kbps sounds the same as 320 kbps to almost everyone and saves nearly half the space; for music, 192 kbps is the everyday sweet spot and 320 kbps is worth it only when you are archiving a performance. One honest limit: the bitrate can never improve on the source. If the video's own audio is a thin phone-mic recording, extracting at 320 kbps just makes a bigger file of the same thin sound.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The limits are stated in the tool itself, not hidden. Videos are capped at about 100 MB because everything runs in browser memory, so a long 4K recording should be trimmed first. The first run downloads the ~30 MB ffmpeg engine once per visit — after that, extractions start immediately. And if your video has no audio track at all, the tool tells you so instead of failing silently: screen recordings and animations often carry no sound, and no converter can extract audio that was never recorded.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> this tool only accepts video files — drop in an MP3, WAV, FLAC, or M4A and it will refuse it, because there is no video track to extract from. If your starting point is already an audio file, use the <a href="/tools/audio-to-mp3">Audio to MP3 converter</a> instead — it takes audio files up to ~50 MB and converts them with the same LAME encoder at 96–320 kbps. Likewise, if you want to keep the video itself — to trim it, change its format, or turn a clip into a GIF — use the Video Trimmer, Video Converter, or Video to GIF converter. And if you need a written transcript of the audio, extract the MP3 here first, then run it through the Audio to Text tool.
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
              t: "Video in, audio out",
              d: "MP4, WebM, MOV, MKV — any file your browser reports as video. The video stream is discarded (-vn) and only the audio track is kept.",
            },
            {
              t: "MP3 out, 3 qualities",
              d: "128 kbps for speech, 192 kbps for music, 320 kbps for best quality. Encoded with libmp3lame inside ffmpeg.wasm — about 1.4 MB per minute at 192 kbps.",
            },
            {
              t: "~100 MB file cap",
              d: "Processing happens in browser memory, so very large videos can strain phones. Trim first if your file is huge.",
            },
            {
              t: "Private by design",
              d: "First run loads the ~30 MB ffmpeg engine (@ffmpeg/core 0.12.9) once. Your video never leaves your device — no accounts, no uploads, no watermarks.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your MP3</em></>} />
        <Steps
          steps={[
            {
              title: "Drop in a video",
              text: "Choose any video file up to ~100MB — MP4, WebM, MOV, or MKV. It stays on your device; nothing is uploaded. Audio files are rejected here on purpose.",
            },
            {
              title: "Pick a quality",
              text: "128 kbps for speech, 192 for music, 320 for the best quality. Press “Extract MP3” and ffmpeg drops the video stream and re-encodes the audio with libmp3lame.",
            },
            {
              title: "Preview and download",
              text: "Listen to the result right on the page, then download the MP3 — named after your video, with a .mp3 ending — with one click.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When extraction <em>helps</em></>}
          sub="Keep the sound, skip the video."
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
              t: "Lectures on the go",
              d: "A student turns a 60-minute recorded class into an ~86 MB MP3 at 192 kbps and listens on the bus like a podcast — a fraction of the video's size, and it plays with the screen off.",
            },
            {
              t: "Podcasters repurposing video",
              d: "A creator records a video episode, extracts the audio track, and publishes the same episode as a podcast MP3 — one recording, two audiences, no re-recording.",
            },
            {
              t: "Interviews ready to transcribe",
              d: "A journalist's video interview becomes a plain MP3 that transcription tools and editors accept directly — far easier to quote, search, and archive than the full video file.",
            },
            {
              t: "Live music, offline",
              d: "A fan saves the audio of a concert clip or live performance at 320 kbps for offline listening — the sound is the whole point, and the video would only eat storage and battery.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>MP3 extraction <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["video-to-gif-converter", "audio-to-text", "video-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
