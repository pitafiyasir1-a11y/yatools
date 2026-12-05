import ToolClient from "./ToolClient";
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
  slug: "svg-to-png-converter",
  name: "SVG to PNG Converter",
  tagline: "A free SVG to PNG converter: rasterize vectors into crisp PNGs at any size you choose — no sign-up.",
  description:
    "Free SVG to PNG converter: turn vector SVG files into sharp PNG images at sizes up to 4096 px. Transparency preserved, runs in your browser.",
  category: "Everyday Utilities",
  keyword: "svg to png converter",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["png-to-svg-converter", "image-converter", "jpg-to-png-converter"],
};

export const metadata = pageMeta({
  title: "SVG to PNG Converter - Convert SVG Vectors Free Online",
  description:
    "SVG to PNG converter, free online: rasterize vector graphics into crisp PNGs at any size you choose. No sign-up, no watermark. Try it now — it’s free!",
  path: "/tools/svg-to-png-converter",
  keywords: [
    "SVG to PNG",
    "SVG to PNG converter",
    "convert SVG to PNG",
    "vector to PNG",
    "SVG to PNG high resolution",
  ],
});

const faqs = [
  {
    q: "What's the difference between SVG and PNG?",
    a: "SVG is vector: mathematical shapes that scale infinitely. PNG is raster: a fixed grid of pixels. You convert when the destination needs pixels — Word documents, slide decks, app uploads, and anywhere that refuses vector files — and you pick the pixel size so the result is sharp enough.",
  },
  {
    q: "What output size should I choose?",
    a: "Match the use: 512 px for icons and avatars, 1024 px for web graphics and slides, 2048 px for a logo that has to survive a document or a large screen, 4096 px for print. Since the source is vector, larger never means blurrier — only a bigger file. There is no quality setting to tune because a vector has no pixels to lose.",
  },
  {
    q: "Will transparency be preserved?",
    a: "Yes. PNG supports an alpha channel, so transparent areas of your SVG stay transparent in the output. That is the main reason to choose PNG over JPG here: a logo with a transparent background stays usable on any coloured background, while JPG would fill the empty areas with a solid colour.",
  },
  {
    q: "Why does text in my SVG look wrong after conversion?",
    a: "SVG text renders with the fonts installed on the device doing the conversion — your computer. If the designer used a font you don't have, the browser substitutes something else and the lettering changes shape or spacing. For pixel-perfect results, ask for the SVG with its text converted to outlines (paths) before you convert it.",
  },
  {
    q: "Can I convert a PNG back to SVG with this tool?",
    a: "No — this tool goes vector to raster only. Turning pixels back into shapes needs vector tracing, a different and much harder problem. If that is what you need, use our <a href=\"/tools/png-to-svg-converter\">PNG to SVG converter</a> instead.",
  },
  {
    q: "Is there a file size limit?",
    a: "No stated limit. The SVG is parsed and rasterized inside your browser tab via the canvas engine, so the practical limit is your device's memory — a normal logo or icon converts instantly, and even a detailed illustration is usually fine.",
  },
  {
    q: "Is my file uploaded anywhere?",
    a: "No. The SVG is parsed and rasterized inside your browser tab via the canvas engine. Nothing leaves your device, so client logos and unreleased brand artwork stay private.",
  },
];

const steps = [
  {
    title: "Drop your SVG",
    text: "Drag the .svg file in or click to browse. The tool detects its natural size and shows a preview.",
  },
  {
    title: "Pick an output size",
    text: "Choose 512 px for icons, 1024–2048 px for web use, or 4096 px for print. Bigger is always sharp — it's a vector.",
  },
  {
    title: "Download the PNG",
    text: "Hit “Convert to PNG”. The file keeps its name with a .png extension, ready for anywhere raster images go.",
  },
];

export default function SvgToPngPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to use the SVG to PNG Converter",
          description: tool.description,
          totalTime: "PT1M",
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.text,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "SVG to PNG Converter", path: "/tools/svg-to-png-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "SVG to PNG Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free SVG to <em>PNG Converter</em> Online
            </>
          }
          tagline="A free SVG to PNG converter: rasterize vectors into crisp PNGs at any size you choose — no sign-up."
        />

        <ToolClient />
        <PrivacyNote>
          SVG parsing and PNG rasterization run 100% in your browser. Your files are never uploaded to any server.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>SVG to PNG Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An SVG is a set of drawing instructions, not a picture — and most of the places you actually need a logo refuse to accept one. Word, PowerPoint, email clients, app stores, and social platforms all want pixels. This converter draws your vector file onto a canvas in your browser and saves the result as a lossless PNG at exactly the width you pick: 512, 1024, 2048, or 4096 px. Because the source is a vector, the 4096 px export is genuinely sharp rather than an upscale — every curve is re-drawn at full resolution.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Transparency survives the trip, which is the whole point of choosing PNG over JPG for a logo or icon: the empty areas stay empty instead of being filled white. The one honest caveat is text. SVG text is rendered with the fonts on your own device, so if the designer used a typeface you don't have installed, the browser substitutes another font and the lettering shifts. When the wording has to be pixel-perfect, convert the text to outlines in your design tool first. Everything runs locally — your files are never uploaded — so unreleased brand artwork stays private.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> if your starting point is already a raster image — a JPG or PNG — this tool can't help, because there is no vector to rasterize. To change one raster format into another, use the <a href="/tools/image-converter">Image Converter</a>. And if you need the reverse trip, pixels back into a vector, use the <a href="/tools/png-to-svg-converter">PNG to SVG converter</a> instead.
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
              t: "SVG input",
              d: "Any valid .svg vector file — logos, icons, illustrations. The tool reads its intrinsic size or viewBox to get the aspect ratio right, and rejects files that aren't really SVGs (like an HTML page saved with the wrong extension).",
            },
            {
              t: "PNG output",
              d: "Lossless PNG rasterized at your chosen width: 512, 1024, 2048, or 4096 px. Vectors scale perfectly, so 4096 px is genuinely sharp — not an upscale.",
            },
            {
              t: "Transparency preserved",
              d: "Unlike JPG conversions, SVG → PNG keeps transparent backgrounds transparent. No fill colour needed, nothing flattened.",
            },
            {
              t: "Font caveat",
              d: "Text inside SVGs renders with fonts installed on YOUR device. If the SVG uses a font you don't have, text may look different — convert text to outlines first if it matters.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your PNG</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When converting <em>helps</em></>}
          sub="Vectors are for designing. Pixels are for everywhere else."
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
              t: "Logos for documents",
              d: "Word, PowerPoint, and PDFs handle PNGs far better than SVGs. Export your logo at 2048 px and it stays crisp in print — and the transparent background sits cleanly on any slide colour.",
            },
            {
              t: "App icons & favicons",
              d: "Design in vector, export raster: generate the exact PNG sizes your app manifest or favicon set needs, starting at 512 px and working down.",
            },
            {
              t: "Social media graphics",
              d: "Platforms want PNG or JPG uploads, not SVGs. Rasterize your vector artwork at 1024 or 2048 px so a profile picture or banner uploads without a format error.",
            },
            {
              t: "Email signatures",
              d: "Mail clients are notoriously bad with SVG — many strip it entirely. A PNG version of your logo renders correctly in every inbox, including Outlook.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>SVG converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["png-to-svg-converter", "image-converter", "jpg-to-png-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
