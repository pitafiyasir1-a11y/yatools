import VideoCompressorClient from "./ToolClient";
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

const tool: ToolDef = {
  slug: "video-compressor",
  name: "Video Compressor",
  tagline: "MP4 compressor for Discord: reduce video size online free and shrink MP4, WebM, and MOV clips to fit Discord's 10 MB upload limit — in your browser, no watermark.",
  description:
    "MP4 compressor for Discord — reduce video size online free in your browser and shrink a video under Discord's 10 MB free upload limit. MP4, WebM, MOV in; smaller H.264 MP4 out. No sign-up, no watermark.",
  category: "Everyday Utilities",
  keyword: "mp4 compressor for discord",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "video-converter",
    "video-trimmer",
    "video-to-gif-converter"
],
};

export const metadata = pageMeta({
  title: "MP4 Compressor for Discord — Reduce Video Size Online Free",
  description:
    "MP4 compressor for Discord: reduce video size online free in your browser and shrink clips under Discord's 10 MB upload limit. MP4, WebM, MOV — no upload, no sign-up, no watermark.",
  path: "/tools/video-compressor",
  keywords: [
    "mp4 compressor for discord",
    "reduce video size online free",
    "video compressor for discord",
    "video compressor to 10mb",
    "compress video for discord",
    "compress video online free",
    "video compressor",
    "compress video",
    "video size reducer",
    "compress MP4",
    "shrink video",
  ],
});

const faqs = [
  {
    q: "How do I reduce video size online free for Discord?",
    a: "Use this MP4 compressor for Discord: drop your clip in, pick 720p or 480p with CRF 30-34, and compress in your browser until the result reads under Discord's 10 MB free upload limit. It is free, with no sign-up and no watermark.",
  },
  {
    q: "How do I compress a video for Discord?",
    a: "Discord caps free uploads at 10 MB. Drop your clip in, pick a lower resolution (720p or 480p) and a higher CRF (30–34), then compress — the tool shows the exact before/after size, so re-run with stronger settings until it reads under 10 MB. Nitro members get 50–500 MB, so less squeezing is needed.",
  },
  {
    q: "Which resolution and CRF should I pick to get under 10 MB?",
    a: "Start with 720p and CRF 30. If the result is still over 10 MB, try 480p with CRF 32–34, or switch the speed preset from Medium to Slow. Short clips usually pass first try; a minute of 4K may need two passes.",
  },
  {
    q: "Will compression reduce my video quality?",
    a: "Some, yes — that's how compression works. The CRF slider controls the trade-off: 18 is near-lossless, 26 is the balanced default, and 34 gives maximum shrinkage. Try a higher CRF before dropping resolution — downscaling costs more visible detail.",
  },
  {
    q: "Why does encoding take so long?",
    a: "Encoding is heavy math, and your browser does all of it on your device. Large videos with the 'slow' preset can take several minutes. Keep the tab open and let it finish; the progress bar shows exactly how far it's got.",
  },
  {
    q: "Is my video uploaded anywhere?",
    a: "No. The entire video engine runs inside your browser with ffmpeg.wasm. Your video never leaves your device, which is exactly why the first load downloads a ~30 MB engine file — after that it's instant.",
  },
  {
    q: "What if the compressed file is still too big — or bigger than the original?",
    a: "Re-run it with a higher CRF and a lower resolution. A file can come out bigger when the source was already tightly compressed — re-encoding it near CRF 18 with the Ultrafast preset adds overhead without removing anything, so for an already-small file use CRF 30 or higher.",
  },
  {
    q: "Does the compressed video keep its sound?",
    a: "Yes. The output is an H.264 MP4 with AAC audio, so the soundtrack comes along at the same length as the picture. If you only want the sound, extract it with the MP4 to MP3 converter.",
  },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to compress a video for Discord",
  description:
    "Shrink a video under Discord's 10 MB upload limit in your browser with YATools' free video compressor.",
  step: [
    {
      "@type": "HowToStep",
      name: "Upload your video",
      text: "Drop an MP4, WebM or MOV file (up to ~100 MB) onto the tool. Nothing is uploaded — it stays in your browser.",
    },
    {
      "@type": "HowToStep",
      name: "Choose your settings",
      text: "Pick a compression level (CRF), a speed preset, and an output resolution. For Discord's 10 MB limit, try 720p or 480p with CRF 30–34.",
    },
    {
      "@type": "HowToStep",
      name: "Compress and download",
      text: "Hit Compress video, keep the tab open while it encodes, then download your smaller MP4 with the before/after sizes shown.",
    },
  ],
};

export default function VideoCompressorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={howToJsonLd} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/video-compressor" },
          { name: "Video Compressor", path: "/tools/video-compressor" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Video Compressor" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Video <em>Compressor</em> for Discord
            </>
          }
          tagline="MP4 compressor for Discord: reduce video size online free — shrink MP4, WebM, and MOV clips to fit Discord's 10 MB upload limit, in your browser, no watermark."
        />

        <VideoCompressorClient />
        <PrivacyNote>
          Encoding runs 100% in your browser with ffmpeg.wasm. Your video is never uploaded, stored, or seen by anyone but you.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Video Compressor</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Discord&apos;s free upload cap is 10 MB, and a few seconds of phone footage blows straight past it. This free video compressor re-encodes your clip right in your browser with ffmpeg.wasm and hands back a smaller H.264 MP4 with AAC audio that plays everywhere. Three levers control the squeeze: the CRF slider (18 near-lossless to 34 maximum shrinkage), five speed presets from Ultrafast to Slow, and a downscale to 1080p, 720p, or 480p. The first run downloads the ~30 MB video engine once; after that it starts instantly, and every run shows exact before-and-after sizes. Our walkthrough is on the blog: <a href="/blog/video-compressor-online-free">how to compress a video for Discord</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Compression is a trade-off, and this tool is honest about it: an uncompressed screen recording can drop 70–90%, while a clip your phone already squeezed may only shrink 10–30% — the result panel tells you plainly instead of promising a fixed percentage. Encoding runs on your own CPU, so a long 4K video on Slow can take several minutes; keep the tab open and watch the real progress bar. Because nothing is ever uploaded, it is safe for private footage you would never send to a random upload site. See the full set of video tools on the <a href="/video-tools">video tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if your video is already small enough but too long, shrinking it further only costs quality — cut the unwanted start and end instead with the <a href="/tools/video-trimmer">Video Trimmer</a>. If you only need a different container, such as MOV to MP4, use the <a href="/tools/video-converter">Video Converter</a> instead of re-encoding.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>compress</em></>}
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
              t: "Inputs",
              d: "MP4, WebM, MOV, MKV, AVI, and M4V up to ~100 MB. Read straight from your device — nothing is uploaded first. Over the limit? Trim the clip first.",
            },
            {
              t: "Output",
              d: "Always H.264 MP4 (yuv420p) with AAC audio — the most compatible format there is; it plays everywhere.",
            },
            {
              t: "Controls",
              d: "CRF 18–34, five speed presets (Ultrafast, Very fast, Fast, Medium, Slow), and output resolutions of Original, 1080p, 720p, or 480p. Medium is the recommended balance.",
            },
            {
              t: "Honest speed",
              d: "Encoding runs on your CPU, in your browser. Small clips finish in seconds; big 4K videos can take several minutes. The progress bar is read from the encoder's own logs.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>smaller</em> video</>} />
        <Steps
          steps={[
            {
              title: "Drop in your video",
              text: "Choose an MP4, WebM or MOV file up to ~100 MB. It never leaves your browser — compression happens on your device.",
            },
            {
              title: "Pick quality & resolution",
              text: "Set the compression level (CRF 18–34), a speed preset, and optionally downscale to 1080p, 720p or 480p. Aiming for Discord? Try 720p with CRF 30–34.",
            },
            {
              title: "Compress & download",
              text: "Keep the tab open while the encoder works, then download your smaller MP4 with exact before/after sizes.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a smaller video <em>saves the day</em></>}
          sub="Big videos are a pain. Small ones just work."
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
              t: "Discord uploads",
              d: "A 45-second 4K gameplay clip comes off a phone at over 100 MB and Discord refuses it. Downscaled to 720p at CRF 32 it lands under 10 MB and sends first time, the action still clear.",
            },
            {
              t: "Free up phone storage",
              d: "A parent's phone is full of 4K birthday and school-play videos with no room for new photos. Re-encoding the old clips to 1080p reclaims gigabytes without losing anything noticeable on a phone screen.",
            },
            {
              t: "Course & tutorial videos",
              d: "An online tutor's 15-minute lesson demos take forever to upload on a slow connection. Compressed to 720p, each uploads in a fraction of the time and students stream without buffering.",
            },
            {
              t: "Portfolio & job applications",
              d: "A design graduate's 3-minute showreel is 300 MB, but the application portal caps attachments at 25 MB. A compressed MP4 under that limit attaches cleanly — no file-sharing link for the recruiter to chase.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Video compressor <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["video-converter", "video-trimmer", "video-to-gif-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
