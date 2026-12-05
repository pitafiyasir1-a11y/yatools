import PngToSvgClient from "./ToolClient";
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
  slug: "png-to-svg-converter",
  name: "PNG to SVG Converter",
  tagline: "A free PNG to SVG converter: vectorize logos and icons into clean, scalable SVGs — best for simple graphics, not photos.",
  description:
    "Free online PNG to SVG converter: trace logos, icons and line art into scalable vectors in your browser. No upload, no sign-up. Not for photos.",
  category: "Everyday Utilities",
  keyword: "png to svg",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "svg-to-png-converter",
    "png-to-jpg-converter",
    "image-converter"
],
};

export const metadata = pageMeta({
  title: "PNG to SVG Converter - Vectorize Logos Free Online",
  description:
    "PNG to SVG converter, free online: vectorize logos and simple graphics into clean, scalable SVGs. Best for icons, not photos. No watermarks, ever. Try it now!",
  path: "/tools/png-to-svg-converter",
  keywords: [
    "PNG to SVG",
    "PNG to SVG converter",
    "convert PNG to SVG",
    "raster to vector",
    "PNG to SVG tracer",
  ],
});

const faqs = [
  {
    q: "What does 'tracing' a PNG actually do?",
    a: "Jimp reads your PNG's pixels; Potrace finds the edges between dark and light and redraws them as smooth bezier vector paths. The result is a genuine SVG — shapes, not pixels — that scales to any size without blurring. Worked example: a one-colour 1200×800 logo traces to a handful of clean paths, sharp at 16px favicon size and at poster size alike.",
  },
  {
    q: "Why shouldn't I use this on photos?",
    a: "Because it traces in a single flat colour: a photo comes out as a posterized stencil, and the file gets huge, since every little shape becomes a path — a 12-megapixel phone photo can trace to an SVG bigger than the PNG it came from. Photos belong in PNG or JPG; tracing is for logos, icons and line art with flat colours.",
  },
  {
    q: "Can it trace multi-color logos?",
    a: "Honestly, no — one colour only. A red-and-blue logo comes out as a single-colour silhouette in your chosen trace colour. True multi-color vectorization needs a paid tool; for a one-color version (a stamp, a stencil, a laser-cut file), this is exactly right.",
  },
  {
    q: "Why is my SVG bigger than the PNG?",
    a: "PNGs store pixels efficiently; SVGs store shapes as text. A bold graphic traces small, but a detailed trace with thousands of paths can easily outweigh the PNG — simplify the source or raise the speck filter to drop noise paths.",
  },
  {
    q: "What do the threshold and speck filter do?",
    a: "The threshold is the black/white cutoff: darker pixels become the trace, lighter ones the background. Auto picks it; manual runs 1–254 (default 128), lower keeping only the darkest pixels — useful when faint lines vanish or the background gets traced. The speck filter ignores specks smaller than your setting (default 2px, up to 20px): higher cleans more noise, but too high erases small details like the dot on an “i”.",
  },
  {
    q: "Is my image uploaded anywhere?",
    a: "No. The Jimp and Potrace engines load and run entirely in your browser — the tracer downloads once on first use, then your PNG is traced locally, never uploaded, stored, or seen by anyone but you.",
  },
  {
    q: "Is this the reverse of SVG to PNG?",
    a: "No — opposite directions. SVG to PNG rasterizes vector shapes into pixels at a chosen size; this tool traces pixels back into vector paths. If you already have an SVG and need a PNG, use the SVG to PNG converter instead; if you have a PNG logo and need a scalable vector, you are in the right place.",
  },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to convert a PNG to SVG",
  description: "Vectorize a PNG logo or icon into SVG with YATools' free tracer.",
  step: [
    {
      "@type": "HowToStep",
      name: "Upload your PNG",
      text: "Drop a PNG logo, icon or line-art file (up to 25 MB) onto the tool. It stays in your browser — nothing is uploaded.",
    },
    {
      "@type": "HowToStep",
      name: "Tune the trace",
      text: "Keep the auto threshold, or switch to manual, set the speck filter, and pick a trace colour and background.",
    },
    {
      "@type": "HowToStep",
      name: "Trace and download",
      text: "Preview the vector, then download the .svg — sharp at favicon size and billboard size alike.",
    },
  ],
};

export default function PngToSvgPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={howToJsonLd} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/png-to-svg-converter" },
          { name: "PNG to SVG Converter", path: "/tools/png-to-svg-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "PNG to SVG Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free PNG to <em>SVG Converter</em> Online
            </>
          }
          tagline="A free PNG to SVG converter: vectorize logos and icons into clean, scalable SVGs — best for simple graphics, not photos."
        />

        <PngToSvgClient />
        <PrivacyNote>
          Tracing runs 100% in your browser with the potrace engine. Your image is never uploaded, stored, or seen by anyone but you.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>trace</em></>}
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
              d: "PNG files only (.png, image/png), up to 25 MB. Oversized images are downscaled to a 3000px longest edge on a canvas before tracing.",
            },
            {
              t: "Output",
              d: "A real, editable SVG file (image/svg+xml) named after your PNG: one flat trace colour on a transparent or white background, drawn as smooth bezier curves. Editable in Figma, Illustrator or Inkscape.",
            },
            {
              t: "Single color, honestly",
              d: "This is Potrace tracing: the Jimp engine reads your pixels, Potrace finds the edges between dark and light and redraws them as vector paths. One flat colour only — gradients, photos and multi-colour logos do not trace faithfully.",
            },
            {
              t: "Tunable",
              d: "Auto threshold picks the black/white cutoff, or go manual (1–254, default 128 — lower keeps only the darkest pixels). The speck filter (default 2px, up to 20px) deletes dust and noise; you choose the trace colour and background.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>vector</em></>} />
        <Steps
          steps={[
            {
              title: "Drop in your PNG",
              text: "Choose a PNG logo, icon or line-art file up to 25 MB. It never leaves your browser — the tracer loads on first use and runs locally.",
            },
            {
              title: "Tune the trace",
              text: "Keep the auto threshold, or switch to manual and set the cutoff yourself; raise the speck filter to clean noise, then pick a trace colour and background.",
            },
            {
              title: "Trace & download",
              text: "Preview the vector, then download the .svg — sharp at favicon size and billboard size alike. If the SVG comes out bigger than the PNG, that is normal for detailed traces.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a vector <em>wins</em></>}
          sub="Pixels blur. Vectors don't."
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
              t: "Logo files for print",
              d: "A client sent their logo as a PNG? Trace it to SVG and hand the printer one file that works at business-card and banner size — no re-drawing.",
            },
            {
              t: "Crisp website icons",
              d: "Favicons and UI icons as SVG stay razor-sharp on retina screens and weigh almost nothing — one file serves every screen density.",
            },
            {
              t: "Cutting & engraving",
              d: "Laser cutters, vinyl cutters and CNC machines want vector paths, not pixels — a traced single-color SVG is the starting file their software expects.",
            },
            {
              t: "Stamps & stencils",
              d: "One-color traced graphics are perfect for rubber stamps, screen printing and spray-paint stencils, where every shape must be a clean cut line.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>PNG to SVG <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <div className="notice" style={{ margin: "32px 0" }}>
          <strong>When NOT to use this tracer.</strong> Do not trace photos, gradients, or
          multi-colour artwork — you will get a posterized stencil, not a faithful vector. And
          if you already have an SVG and need a PNG image, this is the wrong direction entirely:
          our <a href="/tools/svg-to-png-converter">SVG to PNG converter</a> rasterizes vectors
          into pixels at the size you choose. This page is only for turning a flat-colour PNG
          into a scalable vector.
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["svg-to-png-converter", "png-to-jpg-converter", "image-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
