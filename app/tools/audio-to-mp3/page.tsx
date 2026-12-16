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

import AudioToMp3Client from "./ToolClient";

const tool: ToolDef = {
  slug: "audio-to-mp3",
  name: "Audio to MP3",
  tagline: "Free OGG to MP3 converter online: turn OGG (plus WAV, FLAC, M4A) into MP3 — in your browser.",
  description:
    "OGG to MP3 converter free online: convert OGG to MP3 with the LAME encoder — WAV, FLAC, and M4A work too. Choose 96–320 kbps. Runs in your browser, fully private.",
  category: "Audio & Speech",
  keyword: "ogg to mp3 converter",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "mp4-to-mp3-converter",
    "audio-to-text",
    "text-to-speech"
],
};

export const metadata = pageMeta({
  title: "WAV to MP3 Converter Free Online — OGG, FLAC, M4A",
  description:
    "OGG to MP3 converter, free online: turn OGG into universal MP3 in your browser — WAV, FLAC, and M4A work too. No uploads, no sign-up. No watermarks, ever. Try it now!",
  path: "/tools/audio-to-mp3",
  keywords: [
    "ogg to mp3 converter",
    "ogg to mp3",
    "audio to mp3 converter online",
    "convert audio to mp3",
    "wav to mp3 converter",
    "wav to mp3 online",
    "audio converter",
    "mp3 converter online",
  ],
});

const faqs = [
  {
    q: "How do I convert an OGG file to MP3?",
    a: "Drop your .ogg file onto the page, pick a bitrate (192 kbps is the everyday sweet spot), and press “Convert to MP3”. Your file is decoded with your browser's own audio engine and re-encoded in your browser with the LAME encoder — nothing is uploaded — then preview it and download the MP3.",
  },
  {
    q: "Which audio formats can I convert to MP3?",
    a: "WAV, FLAC, M4A/AAC, OGG, and Opus — anything your browser can decode. The file is decoded with your browser's own audio engine, then re-encoded to MP3 with LAME, the gold-standard MP3 encoder.",
  },
  {
    q: "What bitrate should I choose?",
    a: "96 kbps for the smallest files (fine for speech), 128 kbps as a middle ground, 192 kbps as the everyday sweet spot for music, 320 kbps for the best quality MP3 can offer. Converting a low-quality source to 320 kbps won't improve it — match the bitrate to your source.",
  },
  {
    q: "My M4A file won't convert in Firefox. Why?",
    a: "Honest browser quirk: Firefox can't decode M4A/AAC audio in its Web Audio engine, so there's nothing to convert. Open the tool in Chrome or Edge instead — they decode M4A fine. WAV, FLAC, and OGG work in all browsers.",
  },
  {
    q: "Will converting FLAC to MP3 lose quality?",
    a: "MP3 is a lossy format, so technically yes — but at 192–320 kbps the difference from the original is inaudible to nearly everyone. If you need bit-perfect archiving, keep the FLAC; for listening and sharing, MP3 is the practical choice.",
  },
  {
    q: "Does the MP3 keep the original's channels and sample rate?",
    a: "Yes. The encoder reads the decoded audio's own channel count and sample rate — mono stays mono, stereo stays stereo — and the result line shows exactly what you got: mono or stereo, sample rate in Hz, bitrate, and duration.",
  },
  {
    q: "Is there a file size limit?",
    a: "Yes — files up to ~50 MB. Decoding and encoding happen in your browser's memory, so very long high-resolution files are best converted in a desktop browser.",
  },
  {
    q: "I was looking for the WAV to MP3 converter — is this the same tool?",
    a: "Yes. The standalone WAV to MP3, FLAC to MP3, and M4A to MP3 pages now point here, because one converter already handles all three: drop the file in, pick a bitrate, download the MP3. Nothing about the conversion changed — same LAME encoder, same in-browser privacy, same ~50 MB limit.",
  },
  {
    q: "Is my audio uploaded anywhere?",
    a: "No. The LAME encoder (~150 KB) loads once into your tab, and your file is decoded and encoded locally. Nothing ever leaves your device.",
  },
];

export default function AudioToMp3Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "MultimediaApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/audio-to-mp3" },
          { name: "Audio to MP3", path: "/tools/audio-to-mp3" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Audio to MP3" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free OGG to <em>MP3 Converter</em> Online
            </>
          }
          tagline="Free OGG to MP3 converter online: turn OGG (plus WAV, FLAC, M4A) into MP3 — in your browser."
        />

        <AudioToMp3Client />
        <PrivacyNote>
          Decoding and encoding run 100% in your browser. Your audio is never uploaded, stored, or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Audio to MP3 Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            MP3 is the one audio format everything speaks — every phone, car stereo, podcast host, and messaging app opens it without thinking. But recordings rarely arrive as MP3: a voice memo is M4A, a game sound is OGG, an edited master is WAV or FLAC. This tool converts those files to MP3 entirely in your browser. Your file is decoded with your browser's own audio engine, then re-encoded with LAME — the reference MP3 encoder — at the bitrate you choose: 96, 128, 192, or 320 kbps. The encoder itself is a small (~150 KB) script that loads once per visit. Our <a href="/blog/audio-to-mp3-converter-online-free">audio to MP3 converter guide</a> covers the same steps with examples.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The bitrate choice is the only decision that matters, and it's a size-versus-quality trade, not a magic quality dial. 96 kbps makes the smallest files and is fine for spoken word; 192 kbps is the everyday sweet spot for music; 320 kbps is the best MP3 can offer — but it cannot rescue a low-quality source, so match the bitrate to what you started with. Mono stays mono and stereo stays stereo. The honest limits: files are capped at about 50 MB because everything happens in browser memory, and Firefox can't decode M4A/AAC at all, so those files need Chrome or Edge.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            If you arrived looking for the WAV to MP3, FLAC to MP3, or M4A to MP3 converter, you are in the right place: all three conversions happen on this page, because one converter already handles them all — drop in a .wav, .flac, or .m4a file and it becomes an MP3 the same way. WAV files shrink dramatically (a 3-minute WAV is roughly 30 MB; the same audio at 192 kbps MP3 is about 4 MB) because WAV stores every sample uncompressed. FLAC converts cleanly but remember MP3 is lossy, so keep the FLAC original for archiving and convert a copy for listening. M4A files convert directly, with the one Firefox exception above.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> this tool converts audio files to MP3 — it cannot pull the soundtrack out of a video. If your audio is trapped inside an MP4, use the <a href="/tools/mp4-to-mp3-converter">MP4 to MP3 converter</a> instead. And if you want the opposite direction — MP3 into lossless WAV for editing — use the <a href="/tools/mp3-to-wav-converter">MP3 to WAV converter</a>. Keep your FLAC originals for archiving; MP3 is for listening and sharing, not for bit-perfect storage.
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
              t: "WAV, FLAC, M4A, OGG in",
              d: "Anything your browser can decode, including Opus. Note: Firefox can't decode M4A/AAC — use Chrome or Edge for those.",
            },
            {
              t: "LAME MP3 out",
              d: "The reference MP3 encoder, at 96, 128, 192, or 320 kbps. Mono and stereo both handled correctly, at the source's own sample rate.",
            },
            {
              t: "~50 MB file cap",
              d: "Everything happens in browser memory. Long high-res files convert best in a desktop browser.",
            },
            {
              t: "Private by design",
              d: "The ~150 KB encoder loads once per visit. No accounts, no uploads, no watermarks — and you can preview the MP3 before downloading it.",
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
              title: "Drop in an audio file",
              text: "Choose a WAV, FLAC, M4A, OGG, or Opus file up to ~50MB. It stays on your device — nothing is uploaded.",
            },
            {
              title: "Pick a quality",
              text: "96 kbps for smallest files, 192 for everyday music, 320 for best quality. Press “Convert to MP3” and the LAME encoder does the work in your tab.",
            },
            {
              title: "Preview and download",
              text: "Listen to the MP3 right on the page, check the channels, sample rate, and duration shown, then download it — plays on every device ever made.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When conversion <em>helps</em></>}
          sub="MP3: the format everything speaks."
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
              t: "Huge WAVs → small MP3s",
              d: "A 3-minute WAV is ~30 MB; as a 192 kbps MP3 it's ~4 MB. Same listening experience, one-seventh the size — small enough to attach to an email.",
            },
            {
              t: "FLAC for the car",
              d: "A driver copies a FLAC album to a USB stick and the car stereo shows “unsupported format”. Converted to MP3, the same songs play on literally everything with wheels or speakers.",
            },
            {
              t: "Voice memos to share",
              d: "An M4A voice memo from an iPhone doesn't open on a colleague's Android or old laptop. Convert to MP3 and anyone can play the recording.",
            },
            {
              t: "Podcast-ready files",
              d: "Podcast hosts and directories expect MP3. Convert your edited WAV or FLAC master to a 128–192 kbps MP3 for upload — small enough to stream, good enough to listen to.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Audio converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["mp4-to-mp3-converter", "audio-to-text", "text-to-speech"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
