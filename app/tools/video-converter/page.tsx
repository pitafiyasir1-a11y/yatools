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

import VideoConverterClient from "./ToolClient";

const tool: ToolDef = {
  slug: "video-converter",
  name: "Video Converter",
  tagline: "A free video converter online: turn MOV, MKV, and WebM into MP4 that plays everywhere.",
  description:
    "Video converter online free: convert MOV, MKV, WebM, and AVI to MP4 (H.264 + AAC) in your browser. Fast remux when possible, re-encode fallback. No uploads.",
  category: "Everyday Utilities",
  keyword: "video converter online free",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "video-trimmer",
    "mp4-to-mp3-converter",
    "video-to-gif-converter"
],
};

export const metadata = pageMeta({
  title: "Free Video Converter - Convert Videos to MP4 Online",
  description:
    "Video converter online, free: turn MOV, MKV, and WebM into MP4 that plays everywhere. Runs in your browser, no uploads. No watermarks, ever. Try it now!",
  path: "/tools/video-converter",
  keywords: [
    "video converter online free",
    "convert video online",
    "mov to mp4 online",
    "mkv to mp4 online",
    "free video converter",
  ],
});

const faqs = [
  {
    q: "Which formats can I convert to MP4?",
    a: "MOV (iPhone/Mac), MKV, WebM, and AVI — anything your browser's file picker hands over. The output is always MP4 with H.264 video and AAC audio, the combination that plays on virtually every device. Files that are already MP4 are rejected politely — there is nothing to convert.",
  },
  {
    q: "How fast is the conversion?",
    a: "Often seconds. The tool first tries a remux — repackaging the existing video and audio streams into MP4 without touching them, which is instant and loses zero quality. Only if the codecs can't live in MP4 (like VP9, VP8, AV1, or Vorbis) does it fall back to a full re-encode with libx264 (veryfast preset) and AAC, which takes longer. The result screen tells you which path was used.",
  },
  {
    q: "Will I lose quality?",
    a: "Not with a remux — streams are copied bit-for-bit, so the picture is identical to the original. With a re-encode there is a small, usually invisible quality cost from compressing the video again. Either way the tool reports exactly what it did.",
  },
  {
    q: "Do subtitles survive the conversion?",
    a: "No — only the first video stream and the audio stream are carried over (the tool maps 0:v:0 and 0:a); subtitle tracks are dropped. If you need burned-in subtitles, add them in a video editor first, then convert.",
  },
  {
    q: "My iPhone video won't play on Windows. Will this fix it?",
    a: "Usually, yes. iPhone videos are MOV files that some Windows players and older devices choke on. Converting to MP4 (H.264 + AAC) fixes playback in the vast majority of cases — and the output uses faststart, so it starts streaming before it finishes downloading. Our <a href=\"/blog/convert-mov-to-mp4-free\">MOV to MP4 guide</a> walks through the same fix step by step.",
  },
  {
    q: "What if my video uses a codec the tool can't decode?",
    a: "The conversion fails with an error message. That usually means the file is corrupted or uses a codec this browser build of FFmpeg can't decode. Try a different source file, or re-export the video from the app that made it.",
  },
  {
    q: "Is my video uploaded anywhere?",
    a: "No. The conversion runs locally with ffmpeg.wasm in your browser tab — your file never touches a server, which is also why there are no queues or watermarks.",
  },
];

export default function VideoConverterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/video-converter" },
          { name: "Video Converter", path: "/tools/video-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Video Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Video <em>Converter</em> Online
            </>
          }
          tagline="A free video converter online: turn MOV, MKV, and WebM into MP4 that plays everywhere."
        />

        <VideoConverterClient />
        <PrivacyNote>
          Conversion runs 100% in your browser with ffmpeg.wasm. Your video is never uploaded, stored, or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Video Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The file is fine — the container is the problem. A video that plays perfectly on your iPhone can refuse to open on a Windows laptop, a smart TV, or a course platform, because the MOV or MKV wrapper around it isn't one that player understands. This converter repackages the video as MP4 with H.264 video and AAC audio, the most widely supported combination in existence, so it plays on virtually every device, editor, and upload form. See the <a href="/blog/video-converter-online-free">video converter guide</a> for the full walkthrough. The conversion runs entirely in your browser on ffmpeg.wasm — the roughly 30 MB engine loads once on first use — and your file is never uploaded.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The clever part is that it tries the fast path first. A remux copies the existing video and audio streams untouched into the MP4 container — no re-compression, zero quality loss, done in seconds — and it works whenever the codecs are already MP4-compatible, such as H.264/AAC inside a MOV or MKV. Only when the codecs can't live in MP4 (VP8, VP9, AV1, or Vorbis) does it fall back to a full re-encode with libx264 and AAC. The result screen tells you which path was used.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> if you only want the sound from a video, don't convert the whole picture — pull the audio out with the <a href="/tools/mp4-to-mp3-converter">MP4 to MP3 converter</a> instead. If the file is already MP4, there is nothing to convert; if it's too large to send, use the <a href="/tools/video-compressor">Video Compressor</a>. And if you want a looping clip rather than a video file, the <a href="/tools/video-to-gif-converter">Video to GIF converter</a> is the right tool.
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
              t: "MOV, MKV, WebM, AVI in",
              d: "Any common container up to ~100 MB. Already-MP4 files are rejected politely — there's nothing to convert.",
            },
            {
              t: "MP4 (H.264 + AAC) out",
              d: "The most compatible combination in existence, with faststart so it streams before fully downloading.",
            },
            {
              t: "Remux first, re-encode fallback",
              d: "Compatible codecs are repackaged instantly with zero quality loss; incompatible ones (VP8/VP9, AV1, Vorbis) are re-encoded with libx264 + AAC. You're told which happened.",
            },
            {
              t: "What doesn't survive",
              d: "Subtitle tracks are dropped, and only the first video stream plus audio are carried over. The ~30 MB video engine loads once on first run; no accounts, no uploads, no watermarks.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>MP4</em></>} />
        <Steps
          steps={[
            {
              title: "Drop in a video",
              text: "Choose a MOV, MKV, WebM, or AVI file up to ~100MB. It stays on your device — nothing is uploaded.",
            },
            {
              title: "Convert",
              text: "Press “Convert to MP4”. The tool tries an instant remux first, and re-encodes only if the codecs demand it.",
            },
            {
              title: "Preview and download",
              text: "Watch the converted MP4 right on the page, see how it was converted (remuxed or re-encoded), then download it.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When converting <em>helps</em></>}
          sub="One format to play them all."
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
              t: "iPhone videos on Windows",
              d: "A teacher records a lesson on her iPhone and the school's Windows PC refuses the MOV file. Converted to MP4, it plays in any player on the staff-room computer.",
            },
            {
              t: "MKV for sharing",
              d: "MKV is a great archive format but a poor sharing one — many phones and chat apps won't open it. Convert to MP4 before sending a recording to anyone.",
            },
            {
              t: "WebM for editors",
              d: "A screen recording saved as WebM stutters or won't import in a desktop editor. An MP4 intermediate edits smoothly everywhere, and the remux path keeps the quality identical.",
            },
            {
              t: "Uploads that demand MP4",
              d: "Plenty of sites, forms, and course platforms only accept MP4. Convert once, upload anywhere — instead of re-recording or hunting for a desktop converter.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["video-trimmer", "mp4-to-mp3-converter", "video-to-gif-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
