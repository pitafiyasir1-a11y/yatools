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

import ImageUpscalerClient from "./ToolClient";

const tool: ToolDef = {
  slug: "image-upscaler",
  name: "AI Image Upscaler",
  tagline: "Upscale image online free — enlarge photos 2x with AI, sharper and cleaner, right in your browser. First run downloads the AI model once, then it is cached.",
  description:
    "Upscale image online free: enlarge photos 2x with the ESRGAN neural network. Free, private, runs entirely in your browser — no uploads, no sign-up, no watermark.",
  category: "AI Tools",
  keyword: "upscale image online free",
  badge: "AI",
  badgeColor: "purple",
  api: null,
  related: [
    "image-compressor",
    "image-converter",
    "background-remover"
],
};

export const metadata = pageMeta({
  title: "Upscale Image Online Free — AI Photo Upscaler 2x",
  description:
    "Upscale image online free: enlarge photos 2x with AI — sharper and cleaner, right in your browser. No sign-up, no uploads, no watermark. Try it now!",
  path: "/tools/image-upscaler",
  keywords: [
    "upscale image online free",
    "upscale image free",
    "upscale photo online free",
    "image upscaler",
    "AI image upscaler",
    "upscale image AI",
    "image enhancer AI",
    "photo upscaler",
  ],
});

const faqs = [
  {
    q: "Can I upscale an image online for free?",
    a: "Yes — upload a JPG, PNG or WebP and get a 2x AI enlargement free, with no sign-up, no uploads and no watermark. The ESRGAN-Slim model runs entirely in your browser, so there is no per-image cost; the ~0.9 MB model downloads once and is then cached in your browser.",
  },
  {
    q: "How does the AI image upscaler work?",
    a: "It runs the ESRGAN-Slim neural network (via TensorFlow.js and the @upscalerjs/esrgan-slim model) directly in your browser. The model studies your image's textures and edges, then reconstructs it at double resolution — much sharper than simple stretching. On a full-size photo it works tile by tile in 512px pieces, processing the whole photo at full resolution.",
  },
  {
    q: "What image sizes work best?",
    a: "Any size up to ~10MB. The tool upscales your full photo at its original resolution, tile by tile — a 4032×3024 phone photo comes out at a genuine 8064×6048, verified on a real phone photo. Big photos take a few minutes; small photos are fastest and show the most visible improvement.",
  },
  {
    q: "Will it fix a very blurry or pixelated photo?",
    a: "It improves sharpness and cleans up compression artifacts noticeably, but be realistic: no upscaler can invent detail that was never there. A slightly soft or small photo improves a lot; an extremely blurry one improves a little.",
  },
  {
    q: "What if my device can't handle the full-resolution upscale?",
    a: "If the full-resolution pass fails on a weak device, it falls back to a fast 1024px pass and says so — you still get a 2x result, just from a smaller starting image.",
  },
  {
    q: "Is my photo uploaded anywhere?",
    a: "No. The AI model and your image never leave your device — everything happens locally in your browser tab. That's also why it's free and unlimited.",
  },
  {
    q: "What format is the upscaled image?",
    a: "PNG, at exactly double the width and height of the processed image. PNG keeps every pixel the AI generated, with no extra compression loss.",
  },
];

export default function ImageUpscalerPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/image-upscaler" },
          { name: "AI Image Upscaler", path: "/tools/image-upscaler" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "AI Image Upscaler" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Upscale Image Online <em>Free</em>
            </>
          }
          tagline="Upscale image online free — enlarge photos 2x with AI, sharper and cleaner, right in your browser. First run downloads the AI model once, then it is cached."
        />

        <ImageUpscalerClient />
        <PrivacyNote>
          The ESRGAN model runs 100% on your device with TensorFlow.js. Your photos are never uploaded, stored, or seen by anyone.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>AI Image Upscaler</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An AI image upscaler enlarges a photo while rebuilding its detail, instead of just stretching the same pixels bigger. This one runs the ESRGAN-Slim neural network (via TensorFlow.js) entirely in your browser: it studies the textures and edges in your image and reconstructs it at exactly double the width and height. And this is a genuine full-resolution upscale, not a thumbnail trick — the model works through your whole photo tile by tile in 512px pieces, so a 4032×3024 phone photo comes out at a real 8064×6048, verified on a real phone photo. The ~0.9 MB model downloads once and is cached, so later upscales start straight away.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Be realistic about what 2x AI enlargement can and cannot do. A slightly soft photo, a small logo, or a compressed marketplace image improves a lot — edges get cleaner and the result holds up at larger sizes. An extremely blurry photo improves only a little, because no upscaler can invent detail that was never in the file. Big photos take a few minutes, and on a weak device the tool falls back to a fast 1024px pass and tells you so, rather than silently giving you less. The output is always a PNG at 2x, so nothing the AI generated is lost to recompression. Browse the <a href="/image-tools">image tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if your image is already big and only the file size is the problem, upscaling doubles it — use the <a href="/tools/image-compressor">Image Compressor</a> to shrink it instead. And if the background is what bothers you, remove it first with the <a href="/tools/background-remover">Background Remover</a>, then upscale the cutout if it needs to be bigger.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>upscale</em></>}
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
              t: "2x AI enlargement",
              d: "ESRGAN-Slim neural network doubles width and height with genuinely reconstructed detail — not bicubic stretching.",
            },
            {
              t: "JPG, PNG, WebP in",
              d: "Any common image format up to ~10MB. Output is always PNG at 2x, so no generation of quality is lost to recompression.",
            },
            {
              t: "Full-resolution 2x",
              d: "No downscaling: the AI runs on your whole photo at full resolution, tile by tile in 512px pieces. A 4032×3024 phone photo comes out at 8064×6048. Big photos take a few minutes — on a weak device it falls back to a fast 1024px pass and tells you.",
            },
            {
              t: "Private by design",
              d: "Model downloads once (~0.9 MB), then lives in your browser cache. No accounts, no uploads, no watermarks on the output.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>2x sharper</em></>} />
        <Steps
          steps={[
            {
              title: "Drop in a photo",
              text: "Choose a JPG, PNG, or WebP image up to ~10MB. It stays on your device — nothing is uploaded.",
            },
            {
              title: "Let the AI work",
              text: "Press “Upscale 2x”. First run downloads the ~0.9 MB model once and warms it up; the neural net then rebuilds your image at double resolution.",
            },
            {
              title: "Compare and download",
              text: "Drag the before/after slider to inspect the result, then download the 2x PNG. Run it again on another photo — the model is already cached.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When upscaling <em>helps</em></>}
          sub="Small images, big difference."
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
              t: "An old family photo, revived",
              d: "A daughter finds a 2008 phone photo of her late grandfather — small, soft, and the only copy. A 2x AI pass sharpens it enough to print small and frame, where a plain stretch would just look mushy.",
            },
            {
              t: "A supplier's tiny product image",
              d: "An Etsy seller gets a supplier product photo at 400px wide, far too small for her shop listing. Upscaling 2x first means the listing image holds up instead of falling apart at full size.",
            },
            {
              t: "A logo that must go big",
              d: "A startup founder has only a small PNG of the company logo and needs it on a presentation slide. A 2x pass keeps the edges clean at projector size, where the original would pixelate.",
            },
            {
              t: "Screenshots for a training manual",
              d: "A trainer writing a how-to manual embeds small UI screenshots that turn to mush when the PDF is zoomed. Upscaling 2x keeps the text legible.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Upscaler <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-compressor", "image-converter", "background-remover"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
