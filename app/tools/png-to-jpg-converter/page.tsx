import ToolClient from "./ToolClient";
import ConvPage, { convPageMeta, type ConvPageSpec } from "../_imgconv/ConvPage";
import { JsonLd } from "../tool-parts";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const spec: ConvPageSpec = {
  tool: {
    slug: "png-to-jpg-converter",
    name: "PNG to JPG Converter",
    tagline: "A free PNG to JPG converter: shrink PNG screenshots into lightweight JPGs — adjustable quality, no sign-up.",
    description:
      "Free PNG to JPG converter: turn PNG images into compact JPGs with a quality slider and background picker for transparency. All in your browser.",
    category: "Everyday Utilities",
    keyword: "png to jpg converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["jpg-to-png-converter", "heic-to-jpg-converter", "image-converter"],
  },
  heroTitle: (
    <>
      Free PNG to <em>JPG Converter</em> Online
    </>
  ),
  tagline: "A free PNG to JPG converter: shrink PNG screenshots into lightweight JPGs — adjustable quality, no sign-up.",
  metaTitle: "PNG to JPG Converter - Compress PNG to JPG Free Online",
  metaDescription:
    "PNG to JPG converter, free online: shrink PNG screenshots into lightweight JPGs with an adjustable quality slider. No sign-up needed. Try it now — it’s free!",
  keywords: [
    "PNG to JPG",
    "PNG to JPG converter",
    "convert PNG to JPG",
    "PNG to JPEG",
    "PNG to JPG with background",

  ],
  formats: [
    {
      t: "PNG input",
      d: "Any .png file — screenshots, logos, graphics and design-tool exports. Files are checked by extension and image/png type, and converted one at a time, up to 100 MB each.",
    },
    {
      t: "JPG output",
      d: "A real JPEG (image/jpeg) at the same pixel dimensions, encoded in your browser with the canvas engine. The quality slider runs 10–100% and defaults to 90% — the setting where screenshots look identical and shrink the most.",
    },
    {
      t: "Transparency → background",
      d: "JPG has no alpha channel, so transparent pixels cannot stay see-through. Before encoding, the tool paints your chosen background colour behind the image — white (#ffffff) by default — so a transparent logo comes out on solid white, never on a surprise black fill.",
    },
    {
      t: "Why JPG is smaller",
      d: "PNG stores every pixel losslessly; JPEG uses lossy compression that discards fine detail your eye barely notices. Flat-colour screenshots compress best — typically 60–80% smaller. A 4.2 MB PNG screenshot at 90% quality typically becomes a JPG of about 0.9 MB.",
    },
  ],
  steps: [
    {
      title: "Drop your PNG",
      text: "Drag a .png file in, or click to browse. You will see a preview with its pixel dimensions and file size before anything is converted.",
    },
    {
      title: "Tune quality & background",
      text: "Set the quality slider — 90% is a great default — and pick the fill colour for any transparent areas. White suits documents and forms; match a brand colour for logos.",
    },
    {
      title: "Download the JPG",
      text: "Hit “Convert to JPG”. The result shows its size next to the original, including how many percent smaller it is when the JPG wins — which, for screenshots, it almost always does.",
    },
  ],
  useCases: [
    {
      t: "Screenshots for email & chat",
      d: "A PNG screenshot is often several megabytes, past the attachment limits of email and workplace chat. The JPG version sends in seconds and arrives looking the same.",
    },
    {
      t: "Blog and CMS uploads",
      d: "WordPress, Ghost and most CMS platforms recompress uploads to JPG anyway — and charge you the PNG's weight in page-load time first. Send a lean 90%-quality JPG and your pages load faster for readers.",
    },
    {
      t: "Forms with file-size caps",
      d: "Job portals, university applications and government forms that cap uploads at 1–2 MB reject PNG screenshots constantly. Convert first, upload without the rejection loop.",
    },
    {
      t: "Support tickets & bug reports",
      d: "A bug report is only useful if the screenshot actually attaches. Support desks that cap attachments at a few megabytes accept a JPG screenshot every time — and the text in it stays readable at 90% quality.",
    },
  ],
  faqs: [
    {
      q: "What happens to transparency in my PNG?",
      a: "JPG has no alpha channel, so transparent pixels must become a solid colour. This tool paints the background colour you pick behind the image before encoding — white by default. If your logo needs to stay see-through so it can sit on any background, do not convert it: keep it as PNG.",
    },
    {
      q: "What quality setting should I use?",
      a: "90% is the sweet spot for screenshots and graphics: dramatically smaller than PNG with no visible change. For photos saved as PNG, 85% is fine. Below 75% you will start seeing blocky artifacts around text and sharp edges, so do not go there for anything with words in it.",
    },
    {
      q: "How much smaller will the JPG be?",
      a: "A typical worked example: a 4.2 MB PNG screenshot converted at 90% quality comes out at about 0.9 MB — roughly 79% smaller, with no visible difference on screen. Flat-colour screenshots usually shrink 60–80%; detailed photos saved as PNG may only shrink 30–50%. The tool shows you the exact before-and-after sizes, so you can judge for yourself.",
    },
    {
      q: "Will text in my screenshots stay readable?",
      a: "Yes, at 85% quality and above. JPG artifacts show up first around sharp, high-contrast edges — exactly what text is. Keep quality at 90% or higher for text-heavy screenshots and they stay crisp; drop below 80% and small text starts to smudge.",
    },
    {
      q: "Can I convert multiple PNGs at once?",
      a: "This page converts one file at a time, so each image gets your full attention on quality and background colour. For one-click batch work, the all-in-one image converter covers the same PNG to JPG path.",
    },
    {
      q: "Is my image uploaded to a server?",
      a: "No. Decoding and re-encoding happen inside your browser tab with the canvas engine — the file is read from your device, drawn to a canvas, and encoded to JPEG locally. Nothing is transmitted, stored, or logged anywhere.",
    },
    {
      q: "When should I NOT convert a PNG to JPG?",
      a: "Three cases: the PNG's transparency matters (a logo or watermark that must sit on different backgrounds), the image will be edited again (every JPG save loses a little more detail), or it is line art for print (JPEG artifacts blur razor edges). In those cases keep the PNG — or shrink it losslessly with an image compressor instead.",
    },
  ],
  privacyNote:
    "Conversion runs 100% in your browser with the canvas engine. Your images are never uploaded to any server.",
};

export const metadata = convPageMeta(spec);

export default function PngToJpgPage() {
  return (
    <>
      <JsonLd data={softwareAppJsonLd(spec.tool, "UtilitiesApplication")} />
      <ConvPage spec={spec}>
        <ToolClient />
      </ConvPage>
      <div className="wrap">
        <div className="notice" style={{ marginTop: 24 }}>
          <strong>When NOT to use this converter.</strong> If your PNG’s transparency is the
          point — a logo to overlay on photos, a watermark, an icon on a coloured background —
          do not convert it to JPG: the see-through areas become solid white (or your chosen
          colour) and the transparency cannot be recovered. Keep the PNG. And if you need the
          reverse trip, a JPG that must become a PNG, use our{" "}
          <a href="/tools/jpg-to-png-converter">JPG to PNG converter</a> instead.
        </div>
      </div>
    </>
  );
}
