import ImageConverterClient from "./ToolClient";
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

const tool = toolBySlug("image-converter")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PNG to WebP Converter — YATools",
    url: `${SITE.url}/tools/image-converter`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Convert PNG to WebP free online — fast, private, in-browser conversion with quality control. No sign-up, no watermark. Also converts JPG, WebP and PNG in any direction. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "PNG to WebP Converter — Free Online, No Sign-Up",
  description:
    "Convert PNG to WebP free online — fast, private, in-browser conversion with quality control. No sign-up, no watermark. Also JPG, WebP & PNG in any direction. Try it now!",
  path: "/tools/image-converter",
  keywords: [
    "png to webp converter",
    "convert png to webp",
    "png to webp converter free",
    "image converter",
    "convert image",
    "image format converter",
    "PNG to JPG",
    "JPG to PNG",
  ],
});

const faqs = [
  {
    q: "Which formats can I convert between?",
    a: "PNG, JPG (JPEG), and WebP — in any direction. Upload any common image (PNG, JPG, WebP, GIF, BMP) and pick your target format. Animated GIFs convert to a static first frame.",
  },
  {
    q: "Does the quality slider affect PNG files?",
    a: "No — and that's intentional. PNG is a lossless format, so it has no quality setting to adjust; every pixel is preserved exactly. The slider only applies to JPG and WebP, which are lossy: lower quality gives you a smaller file.",
  },
  {
    q: "Will converting change my image's dimensions?",
    a: "No. This converter keeps the original width and height in pixels — it only changes the encoding. If you also need to resize, use the Image Resizer after converting.",
  },
  {
    q: "What happens to transparency when converting to JPG?",
    a: "JPG doesn't support transparency, so transparent areas are flattened onto a white background. Convert to PNG or WebP instead if you need to keep transparency.",
  },
  {
    q: "Can I convert a HEIC photo from my iPhone here?",
    a: "No — HEIC files aren't accepted here; the accepted inputs are PNG, JPG, WebP, GIF, and BMP. For iPhone photos, use our HEIC to JPG Converter first, then convert the resulting JPG here if you need WebP or PNG.",
  },
  {
    q: "Are my images uploaded anywhere?",
    a: "Never. The conversion runs entirely in your browser using the HTML canvas API. Your files aren't sent to a server, stored, or tracked — safe for client work and personal photos.",
  },
  {
    q: "How do I convert PNG to WebP for free?",
    a: "Upload your PNG, choose WebP as the output, and download — the conversion happens instantly in your browser, with no sign-up and no watermark. WebP files are typically 25–35% smaller than the same image as a JPG.",
  },

];

const useCases = [
  {
    t: "A blogger's heavy PNG hero",
    d: "A photographer sends a blogger a multi-MB PNG hero image for a post. She converts it to WebP at 85% and the same image loads in a blink instead of a yawn — same look, a fraction of the bytes.",
  },
  {
    t: "A print shop that wants JPG",
    d: "A small business owner gets her flyer artwork approved as a WebP, but the printer's upload form only accepts JPG. She converts the WebP to JPG at 95% and the file goes through with zero quality surprises.",
  },
  {
    t: "A designer's transparent logo",
    d: "A freelance designer needs a client's transparent PNG logo in a format a website builder accepts. She converts it to WebP — the transparency survives, unlike a JPG conversion, and the file is smaller too.",
  },
  {
    t: "A student emailing screenshots",
    d: "A student emailing assignment screenshots finds the PNGs too big for one email. Converting them to JPG at 85% shrinks the whole set enough to send at once, and the text stays perfectly readable.",
  },
];

export default function ImageConverterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/image-converter" },
          { name: "Image Converter", path: "/tools/image-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Image Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free PNG to WebP <em>Converter</em> Online
            </>
          }
          tagline="Convert PNG to WebP free online: switch images between PNG, JPG, and WebP in seconds — right in your browser."
        />

        <ImageConverterClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your images are never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Image Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An image converter changes your photo from one file format to another — the right format for the right job. Drop a PNG, JPG, WebP, GIF, or BMP into this free online tool, pick the target format, and download the converted file in seconds. Its home turf is PNG to WebP: a PNG screenshot or graphic becomes a much smaller WebP with the quality slider (which starts at 85%) letting you trade a little quality for a lot fewer bytes. Your image dimensions stay exactly the same; only the encoding changes.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Two things are worth knowing before you convert. First, converting a JPG to PNG will not restore quality lost to JPG compression, and the PNG will usually be larger — format conversion cannot invent detail. Second, JPG does not support transparency, so transparent areas become a solid white background when you convert a PNG with transparency to JPG; pick WebP instead if you need transparency and small files together. Everything converts locally in your browser with the canvas API: no uploads, no queues, no accounts. Our <a href="/blog/jpg-to-png-converter-free-no-sign-up">JPG to PNG guide</a> covers the reverse direction, and <a href="/blog/website-image-optimization">website image optimization</a> explains when WebP is the right call. Browse all the image tools in the <a href="/image-tools">image tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the format is already right and only the file size is wrong, converting is a detour — use the <a href="/tools/image-compressor">Image Compressor</a> to shrink the same format instead. And if you only ever convert JPGs to WebP, the dedicated <a href="/tools/jpg-to-webp-converter">JPG to WebP Converter</a> does that one job with less to think about.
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
              t: "Input",
              d: "PNG, JPG, WebP, GIF, or BMP — any common image your browser can open. HEIC files are not accepted; convert those with the HEIC to JPG Converter first. Animated GIFs convert to a static first frame.",
            },
            {
              t: "Output",
              d: "PNG, JPG, or WebP. The quality slider (10–100%, default 85%) applies to JPG and WebP only — PNG is lossless and has no quality setting, so every pixel is preserved exactly.",
            },
            {
              t: "Transparency",
              d: "PNG and WebP keep transparency; JPG does not. Converting a transparent PNG to JPG flattens the see-through areas onto a white background — pick WebP when transparency and small files both matter.",
            },
            {
              t: "Dimensions & quality",
              d: "Width and height stay exactly the same — this tool never resizes. And converting toward a lossless format can't add detail: a JPG turned into a PNG keeps the JPG's artifacts and usually gets bigger, not better.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>new format</em></>} />
        <Steps
          steps={[
            {
              title: "Drop your image",
              text: "Upload any PNG, JPG, WebP, GIF, or BMP from your device — or drag it straight onto the page.",
            },
            {
              title: "Pick a format",
              text: "Choose PNG for lossless quality, JPG for photos, or WebP for the smallest modern file. Dial quality down for JPG and WebP to shrink the file further.",
            },
            {
              title: "Download the result",
              text: "See the original vs. converted file size side by side, then grab the new file — no watermark, no sign-up.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When converting <em>helps</em></>}
          sub="Four real situations where the right format is the whole fix."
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
        <SectionHead label="FAQ" title={<>Image converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-compressor", "jpg-to-webp-converter", "image-resizer"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
