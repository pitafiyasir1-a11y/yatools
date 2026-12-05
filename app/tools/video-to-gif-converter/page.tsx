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

import VideoToGifClient from "./ToolClient";

const tool: ToolDef = {
  slug: "video-to-gif-converter",
  name: "Video to GIF",
  tagline: "Video to GIF converter free no sign up: turn any clip into a looping GIF — set frame rate, size, and trim.",
  description:
    "Video to GIF converter online free: make GIFs from MP4, WebM, or MOV in your browser. Choose start time, length, fps, and size. No uploads, fully private.",
  category: "Everyday Utilities",
  keyword: "video to gif converter online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "gif-to-mp4-converter",
    "video-trimmer",
    "video-converter"
],
};

export const metadata = pageMeta({
  title: "Video to GIF Converter Free No Sign Up — Turn Clips into GIFs Online",
  description:
    "Video to GIF converter free no sign up: turn any clip into a looping GIF with frame-rate, size, and trim controls. No watermark, no account needed — also a video to GIF converter online free. Try it now!",
  path: "/tools/video-to-gif-converter",
  keywords: [
    "video to gif converter free no sign up",
    "video to gif no sign up",
    "video to gif converter online free",
    "video to GIF",
    "video to GIF converter",
    "MP4 to GIF",
    "create GIF from video",
    "video to GIF maker",
  ],
});

const faqs = [
  {
    q: "How do I make a GIF from a video?",
    a: "Upload your video, scrub the preview to find the moment, set the start time and length (up to 10 seconds), choose smoothness and width, and press “Make GIF”. The GIF is rendered in your browser with a two-pass palette for clean colours, and you can preview the loop before downloading it.",
  },
  {
    q: "Why are GIFs capped at 10 seconds?",
    a: "GIF is an old, inefficient format — every frame is a full image, and it can only hold 256 colours per frame. A 10-second GIF at decent quality is already several megabytes. Longer clips would produce enormous files that are painful to share and slow to load in chats. For longer moments, trim the video itself instead.",
  },
  {
    q: "How do I get the best-looking GIF?",
    a: "Pick a short moment (2–4 seconds), 15 fps for smoothness, and 480 px width for sharpness. The tool uses a two-pass palette (palettegen with max 256 colours, then paletteuse) with Lanczos scaling, which looks far better than naive conversion — no dithering mush.",
  },
  {
    q: "Why is my GIF file so big?",
    a: "Size comes from three things: length, frame rate, and width. A 10-second GIF at 15 fps and 480 px is several times larger than a 3-second one at 10 fps and 320 px. To shrink it, shorten the clip, then drop to 10 fps and 320 px.",
  },
  {
    q: "Can I add text or captions to the GIF?",
    a: "Not in this tool — it converts a clean clip. If you need captions, add them in any free video editor first, then convert the captioned clip here. The GIF will keep whatever is burned into the video frames.",
  },
  {
    q: "Do GIFs loop automatically?",
    a: "Yes — GIFs loop by nature wherever they're displayed: chats, social posts, and docs all replay them automatically. There is no loop setting to turn on; the format itself repeats.",
  },
  {
    q: "Is this video to GIF converter free with no sign-up?",
    a: "Yes — completely free, with no sign-up, no account, and no watermark. The conversion runs locally with ffmpeg.wasm in your browser tab. Your video never touches a server.",
  },
];

export default function VideoToGifPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/video-to-gif-converter" },
          { name: "Video to GIF", path: "/tools/video-to-gif-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Video to GIF" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Video to <em>GIF Converter</em> Online
            </>
          }
          tagline="Video to GIF converter free no sign up: turn any clip into a looping GIF — set frame rate, size, and trim."
        />

        <VideoToGifClient />
        <PrivacyNote>
          Conversion runs 100% in your browser with ffmpeg.wasm. Your video is never uploaded, stored, or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Video to GIF Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A GIF is the one moving image that plays everywhere without a player: paste it into a chat, a GitHub issue, a slide, or a forum post and it just loops. This tool turns a short slice of any video into one. Drop in an MP4, WebM, MOV, or MKV up to about 100 MB, scrub the preview to the exact moment, and set a start time and length — up to 10 seconds. The conversion runs on ffmpeg.wasm inside your browser, and the first run loads the roughly 30 MB video engine once; after that, making another GIF is fast. Read our step-by-step guide in the <a href="/blog/video-to-gif-converter-online-free">video to GIF converter guide</a> if you want the full walkthrough.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The 10-second cap is deliberate, not a paywall — GIF stores every frame as a full image, so a longer clip would balloon into a file nobody can send. Short is the point: the best GIFs are two to four seconds, one moment, looping forever.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> if the moment you want is longer than 10 seconds, don't force it into a GIF — cut the clip down first with the <a href="/tools/video-trimmer">Video Trimmer</a> and convert the trimmed piece, or keep it as a video and convert it to MP4 with the <a href="/tools/video-converter">Video Converter</a> instead. And if the video won't convert at all, convert it to MP4 first — the tool itself suggests exactly that when a conversion fails.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>make</em></>}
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
              t: "Up to 10 seconds",
              d: "GIFs are capped at 10 seconds per clip — longer ones become enormous files. Pick the best moment, not the whole video. The length defaults to 3 seconds.",
            },
            {
              t: "Quality controls",
              d: "10 fps for a smaller file or 15 fps for smoother motion; 320 px wide for sharing or 480 px for sharpness. Two-pass palette conversion (256 colours, Lanczos scaling) for clean colours instead of naive dithering.",
            },
            {
              t: "Any video in",
              d: "MP4, WebM, MOV, MKV up to ~100 MB. Scrub the preview to find your moment, then set start and length in seconds — the tool clamps the length so it never runs past the end of the video.",
            },
            {
              t: "Private by design",
              d: "First run loads the ~30 MB video engine once. No accounts, no uploads, no watermarks — and no sound, because GIF has no audio track.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your GIF</em></>} />
        <Steps
          steps={[
            {
              title: "Drop in a video",
              text: "Choose any video up to ~100MB. Scrub the preview to find the exact moment you want — the page shows the video's total length so you know where you are.",
            },
            {
              title: "Set the clip",
              text: "Enter the start time and length (max 10s), then pick smoothness (10 or 15 fps) and width (320 or 480 px) for quality vs. file size.",
            },
            {
              title: "Make and download",
              text: "Press “Make GIF”, preview the loop on the page, and download it — saved under your video's name with a .gif extension, ready for chats, posts, and docs.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a GIF <em>helps</em></>}
          sub="Some moments deserve to loop."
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
              t: "Bug reports that show, not tell",
              d: "A developer files an issue saying “the menu flickers” — nobody can reproduce it. A 3-second GIF of the flicker, pasted straight into the issue, shows the exact glitch with no video player needed.",
            },
            {
              t: "Reactions for chats",
              d: "That perfect 3-second reaction from a video beats any emoji pack — and it's yours, not a stock GIF. Keep it at 320 px and 10 fps so it sends fast on slow connections.",
            },
            {
              t: "Quick how-tos in docs",
              d: "A support article that says “click here, then here” is weaker than a looping GIF of the clicks themselves. Readers watch the loop twice and get it — no video hosting, no play button.",
            },
            {
              t: "Social posts that move",
              d: "Short looping clips catch the eye in feeds far better than a static thumbnail. Keep them under 5 seconds for punch — a sports highlight or a funny moment, trimmed to its best seconds.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>GIF maker <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["gif-to-mp4-converter", "video-trimmer", "video-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
