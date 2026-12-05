import MkvToMp4ToolClient from "./ToolClient";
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
  slug: "mkv-to-mp4-converter",
  name: "MKV to MP4 Converter",
  tagline: "A free MKV to MP4 converter: turn MKV video into universal MP4 — remux or re-encode, in your browser.",
  description:
    "MKV to MP4 converter online free: remux MKV to MP4 instantly when possible, re-encode to H.264 + AAC when needed. Runs 100% in your browser — no uploads.",
  category: "Everyday Utilities",
  keyword: "mkv to mp4 converter online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "mov-to-mp4-converter",
    "video-compressor",
    "video-converter"
],
};

export const metadata = pageMeta({
  title: "Convert MKV to MP4 Free - MKV to MP4 Converter Online",
  description:
    "Convert MKV to MP4 free: remux or re-encode MKV video into universal MP4 in your browser. No uploads, no sign-up. No watermarks, ever. Try it now!",
  path: "/tools/mkv-to-mp4-converter",
  keywords: [
    "convert mkv to mp4 free",
    "MKV to MP4",
    "MKV to MP4 converter",
    "convert MKV to MP4",
    "MKV to MP4 free",
    "MKV converter",
  ],
});

const faqs = [
  {
    q: "Will I lose quality converting MKV to MP4?",
    a: "Usually not at all. The tool first tries a remux — repackaging your video and audio streams into an MP4 container without touching the data, so quality and size stay identical. Only if your MKV's codecs cannot live in MP4 does it re-encode to H.264 + AAC at high quality (CRF 23), and it tells you which path was taken.",
  },
  {
    q: "Why did my file get re-encoded instead of remuxed?",
    a: "MP4 is pickier than MKV about which codecs it allows. Streams like VP9 video or Opus audio cannot go into an MP4 as-is, so the tool re-encodes them to H.264 + AAC — the pair every player understands. The re-encode uses libx264 at CRF 23 with the veryfast preset and 128 kbps AAC audio, so the difference is effectively invisible.",
  },
  {
    q: "What happens to subtitles and extra audio tracks?",
    a: "A remux keeps the streams that fit in MP4; the re-encode path converts the main video and audio tracks. Soft subtitle tracks do not always survive the trip into MP4 — if you need subtitles, hardcode (burn) them into the video before converting, or keep the original MKV.",
  },
  {
    q: "How big can my MKV file be?",
    a: "Up to about 50 MB. The ffmpeg.wasm engine runs in your browser's memory, so very large movies are best converted with desktop software. Clips, episodes, and recordings under the cap convert fine.",
  },
  {
    q: "Why is this separate from the MOV to MP4 converter?",
    a: "MKV and MOV are different containers: MKV (Matroska) is the open format used for downloads, rips, and OBS recordings, while MOV is Apple's QuickTime format from iPhones and cameras. Each page only accepts its own format — drop a .mov here and it is rejected. Use the MOV to MP4 converter for QuickTime files.",
  },
  {
    q: "Is my video uploaded anywhere?",
    a: "No. The ffmpeg.wasm engine (~30 MB) loads once into your tab from a CDN, and your MKV is converted locally. Your video never leaves your device — no server, no account, no watermark.",
  },
];

const steps = [
  {
    title: "Drop in an MKV file",
    text: "Choose a .mkv file up to ~50MB. A muted preview appears on the page, and the file never leaves your device.",
  },
  {
    title: "Convert to MP4",
    text: "Press “Convert to MP4”. The tool tries the instant lossless remux first, and re-encodes to H.264 + AAC only if your MKV's codecs demand it.",
  },
  {
    title: "Preview and download",
    text: "Watch the finished MP4 on the page, check whether it was remuxed or re-encoded, then download it. It plays on every phone, TV, and computer.",
  },
];

export default function MkvToMp4Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd data={howToJsonLd(tool, steps)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/mkv-to-mp4-converter" },
          { name: "MKV to MP4 Converter", path: "/tools/mkv-to-mp4-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "MKV to MP4 Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free MKV to MP4 <em>Converter</em> Online
            </>
          }
          tagline="A free MKV to MP4 converter: turn MKV video into universal MP4 — remux or re-encode, in your browser."
        />

        <MkvToMp4ToolClient />
        <PrivacyNote>
          Conversion runs 100% in your browser with ffmpeg.wasm. Your MKV is never uploaded, stored, or seen by anyone.
        </PrivacyNote>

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
              t: "MKV in, MP4 out",
              d: "This page takes .mkv files only — Matroska, the open container used for downloaded films, TV episodes, and OBS screen recordings. Anything else, including .mov, is rejected with a clear error. The output is always a standard .mp4, named after your original file.",
            },
            {
              t: "Remux first: instant and lossless",
              d: "When your MKV already holds H.264 video and AAC audio, the tool runs ffmpeg's -c copy remux: the same streams are repackaged into an MP4 container without touching a single pixel. It takes seconds, the file comes out the same size, and quality is bit-for-bit identical. The MP4 also gets +faststart, so web players can start before the whole file downloads.",
            },
            {
              t: "Re-encode when MP4 says no",
              d: "MP4 is pickier than MKV about codecs. If your file uses VP9 video, Opus audio, or another stream MP4 cannot hold, the tool re-encodes to H.264 video (libx264, CRF 23, veryfast preset) and AAC audio at 128 kbps — the pair every player understands. The result banner tells you which path was taken.",
            },
            {
              t: "~50 MB file cap",
              d: "The ffmpeg.wasm engine runs in your browser's memory, so files are capped at about 50 MB. Short clips, episodes, and recordings under the cap convert fine; a full-length film belongs in desktop software such as HandBrake or ffmpeg itself.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your MP4</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When conversion <em>helps</em></>}
          sub="MKV is flexible; MP4 is universal."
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
              t: "OBS recordings, ready to edit",
              d: "OBS Studio saves recordings as MKV by default, and plenty of editors and upload forms would rather have MP4. Remux the recording here and it drops straight into your editor or upload box — same footage, no re-encode, no quality lost.",
            },
            {
              t: "Play downloads on any TV or phone",
              d: "Smart TVs, iPhones, and consoles often refuse MKV files. Convert once and the same film plays from a USB stick, a media server, or your camera roll — no extra app to install on the TV.",
            },
            {
              t: "Send a video that actually opens",
              d: "An MKV attachment confuses half the apps out there. An MP4 opens on the recipient's phone with zero explanation and no “what app do I need?” messages back.",
            },
            {
              t: "Share lecture and course recordings",
              d: "A downloaded lecture in MKV will not upload to most learning platforms or class drives. Convert it to MP4 first and the upload just works, at the same quality your students expect.",
            },
            {
              t: "Worked example: a 38 MB OBS clip",
              d: "A 38 MB MKV recorded in OBS with H.264 video and AAC audio remuxes in seconds and downloads as a 38 MB MP4 — same size, same quality, new container. With VP9 and Opus inside, the same file would re-encode instead.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>MKV converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>When NOT to use this tool</h3>
          <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>
            If your file is a .mov, use our{" "}
            <a href="/tools/mov-to-mp4-converter">MOV to MP4 converter</a> instead — this
            page only accepts .mkv. If your file is over ~50 MB, or you want to shrink it
            or change its resolution, use desktop ffmpeg or HandBrake, or our video
            compressor. And if all you need is a smaller file, converting will not help —
            a remux keeps the size identical.
          </p>
        </div>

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
