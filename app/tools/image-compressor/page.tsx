import ImageCompressorClient from "./ToolClient";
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
  SITE,
} from "@/lib/site";

const tool = toolBySlug("image-compressor")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Image Compressor — YATools",
    url: `${SITE.url}/tools/image-compressor`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Image compressor to 20KB: shrink JPG, PNG, and WebP photos down to 20KB for passport photos and job-portal uploads — free, in your browser, no sign-up.",
  };
}

export const metadata = pageMeta({
  title: "Image Compressor to 20KB Free — Shrink JPG, PNG & WebP Online",
  description:
    "Image compressor to 20KB: shrink JPG, PNG, and WebP photos down to 20KB for passport photos and job-portal uploads — free, in your browser, no sign-up.",
  path: "/tools/image-compressor",
  keywords: [
    "compress image online free",
    "image compressor to 1mb",
    "image compressor without losing quality",
    "image compressor to 20kb",
    "image compressor to 200kb",
    "compress image to 100kb",
    "reduce image size to 20kb",
    "image compressor",
    "compress image",
    "image size reducer",
    "photo compressor",
    "shrink image",
  ],
});

const faqs = [
  {
    q: "How does image compression work here?",
    a: "Your image is re-encoded right in your browser using the canvas encoder. For JPEG and WebP the quality slider controls how aggressively detail is discarded; for PNG the encoder re-saves losslessly at full quality. You see the exact before/after sizes before you download.",
  },
  {
    q: "Does the quality slider affect PNG files?",
    a: "No — and any tool that claims otherwise isn't being straight with you. PNG is a lossless format, so there's no quality dial to turn: the slider is disabled for PNG output and the file always encodes at full quality. If you want a much smaller file, switch the output to JPEG or WebP and use the slider; stay with PNG when you need pixel-perfect quality or transparency.",
  },
  {
    q: "Can I compress an image to exactly 100KB (or 20KB)?",
    a: "There is no exact-size mode — instead, use the quality slider and watch the live before/after size, lowering quality until the output sits near 100KB, or near 20KB for passport photos and job-portal uploads. For PNG files, switch the output to JPG or WebP first, since PNG is lossless and the slider cannot shrink it.",
  },
  {
    q: "What quality setting should I use?",
    a: "For photos, 70–85% JPEG/WebP is the sweet spot — noticeably smaller files with no visible difference on screens. Below ~50% you'll start seeing blocky artifacts around edges and text. Try a few values; the preview updates live.",
  },
  {
    q: "Can compression ever make a file bigger?",
    a: "Yes — forcing a tiny already-optimized PNG to 100% JPEG can grow the file. This tool shows the percentage saved honestly, even when it goes negative, and if the compressed version would be bigger than the original it keeps your original file instead.",
  },
  {
    q: "Is there a file size limit?",
    a: "No stated limit — everything runs locally, so a 50MP photo compresses just as well as a thumbnail. Very large images may take a few seconds to re-encode on slower devices.",
  },
  {
    q: "Why did my PNG barely shrink at all?",
    a: "Because PNG is lossless: it preserves every pixel exactly, so the only savings come from the encoder packing the same pixels more efficiently. A PNG screenshot with flat colors may shrink a little; a PNG photo usually barely moves. If size matters, switch the output to JPG or WebP.",
  },

];

const useCases = [
  {
    t: "A blogger's slow photo post",
    d: "A food blogger's recipe post has six 4MB phone photos and loads slowly on mobile data. She compresses each to around 300KB at 80% JPEG — the page loads in a blink, and nobody can tell the photos changed.",
  },
  {
    t: "A graduate beating an upload limit",
    d: "A graduate applying for a bank job hits a portal that rejects files over a few MB. He compresses his scanned degree and photo to fit the limit instead of re-scanning at lower resolution.",
  },
  {
    t: "A Daraz seller's product photos",
    d: "A seller photographing handmade soaps compresses 40 product shots before listing them, so uploads finish quickly and the listing pages load fast for buyers.",
  },
  {
    t: "Emailing photos that bounce back",
    d: "A father emailing school-function photos keeps getting attachment-too-large errors. Compressing the batch first gets the whole set through in one email instead of five.",
  },
];

export default function ImageCompressorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/word-counter" },
          { name: "Image Compressor", path: "/tools/image-compressor" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Image Compressor" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Image <em>Compressor</em> Online
            </>
          }
          tagline="Image compressor to 20KB: shrink JPG, PNG, and WebP images with a live quality slider — right in your browser, free."
        />

        <ImageCompressorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your images are never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Image Compressor</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An image compressor shrinks your photo files so they load faster and upload easier — without visibly hurting quality. Drop a JPG, PNG, WebP, or GIF into this free online tool, drag the quality slider from 10 to 100% (it starts at 80%), and watch the exact before/after sizes and percentage saved update live. The re-encoding uses your browser's own canvas encoder, so nothing is ever uploaded.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Photos in JPG and WebP compress dramatically — a quality setting around 80 typically cuts the size by more than half with no visible difference on screen. PNGs are the honest exception: PNG is lossless, so the slider does nothing for PNG output and a PNG photo may barely shrink at all. If the compressed version would actually be bigger than the original, the tool keeps your original instead. Our guide to <a href="/blog/compress-image-to-1mb">compressing an image to 1MB</a> walks through hitting a target size, and <a href="/blog/compress-images-without-losing-quality">compressing without losing quality</a> explains the trade-off. Browse all the image tools in the <a href="/image-tools">image tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the problem is not size but format — a PNG that needs to become a WebP, or a WebP nothing will open — shrinking will not help. Use the <a href="/tools/image-converter">Image Converter</a> to change formats instead. And if your image is too small, compression only makes it smaller: enlarge it first with the <a href="/tools/image-upscaler">AI Image Upscaler</a>.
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
              t: "Input",
              d: "JPG, PNG, WebP, or GIF — any image your browser can open. No stated file-size limit: a 50MP photo compresses like a thumbnail, just slower on weak devices.",
            },
            {
              t: "Output",
              d: "JPEG, PNG, or WebP — you pick. JPEG and WebP follow your quality slider; PNG is lossless, so it always encodes at full quality and the slider is disabled for it.",
            },
            {
              t: "Quality slider",
              d: "10–100%, defaulting to 80%. Photos at 70–85% JPEG/WebP typically lose more than half their bytes with no visible difference; below ~50% edges and text start showing blocky artifacts.",
            },
            {
              t: "Honest size guard",
              d: "If the compressed file would be bigger than the original — common with tiny already-optimized images — the tool keeps your original instead, and shows the percentage saved honestly, even when it goes negative.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>smaller file</em></>} />
        <Steps
          steps={[
            {
              title: "Upload an image",
              text: "Choose any JPG, PNG, WebP, or GIF. It never leaves your device — compression happens locally with the browser's own encoder.",
            },
            {
              title: "Dial in the quality",
              text: "Drag the quality slider (10–100%) and pick an output format. The compressed preview, exact file sizes, and percentage saved update live.",
            },
            {
              title: "Download",
              text: "Happy with the trade-off? Download the compressed image instantly. PNG stays lossless; JPEG and WebP follow your slider.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>Where this <em>shines</em></>}
          sub="Four real reasons to shrink an image before you send or publish it."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {useCases.map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Image compressor <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-converter", "image-resizer", "jpg-to-webp-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
