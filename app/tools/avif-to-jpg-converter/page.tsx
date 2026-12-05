import ToolClient from "./ToolClient";
import ConvPage, { convPageMeta, type ConvPageSpec } from "../_imgconv/ConvPage";
import { JsonLd } from "../tool-parts";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const spec: ConvPageSpec = {
  tool: {
    slug: "avif-to-jpg-converter",
    name: "AVIF to JPG Converter",
    tagline: "A free AVIF to JPG converter: turn next-gen AVIF images into JPGs that open everywhere — no upload.",
    description:
      "Free AVIF to JPG converter: change AVIF images into universally supported JPGs using your browser's own decoder. No uploads, no sign-up.",
    category: "Everyday Utilities",
    keyword: "avif to jpg converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["webp-to-jpg-converter", "png-to-jpg-converter", "image-converter"],
  },
  heroTitle: (
    <>
      Free AVIF to <em>JPG Converter</em> Online
    </>
  ),
  tagline: "A free AVIF to JPG converter: turn next-gen AVIF images into JPGs that open everywhere — no upload.",
  metaTitle: "AVIF to JPG Converter - Change AVIF to JPEG Free Online",
  metaDescription:
    "AVIF to JPG converter, free online: turn next-gen AVIF images into JPGs that open everywhere. Runs in your browser, no uploads. Try it now — it’s free!",
  keywords: [
    "AVIF to JPG",
    "AVIF to JPG converter",
    "convert AVIF to JPG",
    "AVIF to JPEG",
    "AVIF converter",

  ],
  formats: [
    {
      t: "AVIF input",
      d: "Still .avif images — the cutting-edge format (based on the AV1 video codec) that compresses even better than WebP. Decoded with your browser's own createImageBitmap engine, no plugins.",
    },
    {
      t: "JPG output",
      d: "Universal JPEG with a quality slider from 10–100% (defaults to 90%). Around 85–92% is the sweet spot for photos. The result opens in literally everything, no decoder required.",
    },
    {
      t: "Browser requirement",
      d: "AVIF decoding needs a modern browser — recent Chrome, Edge, Firefox, or Safari. If decoding fails, the tool tells you plainly instead of hanging. Files up to 100 MB are accepted.",
    },
    {
      t: "Size trade-off",
      d: "AVIF is the most efficient still-image format around, so the JPG will be noticeably larger — often two to three times the size at matched quality. That's the price of universal compatibility.",
    },
  ],
  steps: [
    {
      title: "Drop your AVIF",
      text: "Drag the .avif file in or click to browse. Your browser's own decoder reads it — no plugins, no uploads.",
    },
    {
      title: "Set quality & background",
      text: "Quality defaults to 90%; pick a background colour (white by default) in case the AVIF has transparency, because JPG can't keep it.",
    },
    {
      title: "Download the JPG",
      text: "Hit “Convert to JPG” and use the result anywhere — editors, documents, uploads, sharing.",
    },
  ],
  useCases: [
    {
      t: "An image saved from a modern website",
      d: "A reader right-clicks an image on a cutting-edge site and saves an .avif their phone gallery can't open. One conversion later it is a JPG that opens in every app on the phone.",
    },
    {
      t: "Deliverables a client can actually open",
      d: "A freelancer is about to send proofs to a client. Sending AVIF risks a “can't open this” reply and a lost day; JPGs never generate that email, so the proofs go out as JPG.",
    },
    {
      t: "Getting AVIF into a desktop editor",
      d: "Most photo editors haven't caught up to AVIF yet. A photographer converts the downloaded AVIF to JPG before importing it into their usual editing workflow — no new software, no workflow change.",
    },
    {
      t: "A marketplace upload that rejects AVIF",
      d: "A seller's product-photo upload is rejected because the form's allow-list has no AVIF on it. A quick conversion gets the photos listed instead of another afternoon fighting the form.",
    },
    {
      t: "Archiving in a safe format",
      d: "AVIF is the future, but futures are uncertain. A family archivist keeps JPG copies of downloaded AVIF photos so they open on any device, in any decade, whatever happens to the format.",
    },
    {
      t: "When NOT to use this",
      d: "If the AVIF has transparency or you need a lossless master, JPG throws both away — transparent areas get filled with your chosen background colour. Convert to PNG with the Image Converter instead, and keep this tool for sharing, uploading, and compatibility.",
    },
  ],
  faqs: [
    {
      q: "What is AVIF?",
      a: "AVIF is an image format based on the AV1 video codec — it compresses photos roughly 50% better than JPG at the same visual quality. It's technically superb but still poorly supported outside browsers, which is exactly why this converter exists.",
    },
    {
      q: "Why can't my apps open AVIF files?",
      a: "Format adoption is slow: operating systems, editors, and office suites add new formats years after browsers do. JPG, by contrast, has been universally supported since the 1990s. Conversion bridges that gap.",
    },
    {
      q: "Will the JPG be bigger than the AVIF?",
      a: "Yes, noticeably — often two to three times larger at matched quality. AVIF is the most efficient still-image format in existence; JPG is from 1992. You're trading file size for the ability to open the image anywhere.",
    },
    {
      q: "My AVIF won't decode. What's wrong?",
      a: "AVIF decoding is done by your browser, so you need a recent version of Chrome, Edge, Firefox, or Safari — the tool's own error message says so plainly. Update your browser and retry. Very old devices may also lack the horsepower for large AVIFs.",
    },
    {
      q: "Does it handle animated AVIF?",
      a: "Only the first frame — this is a still-image converter. Animated AVIF is rare in the wild; if you have one, a video tool is the right choice, not an image converter.",
    },
    {
      q: "Is my image uploaded anywhere?",
      a: "No. Your browser decodes the AVIF and re-encodes the JPG locally. The file never leaves your device.",
    },
  ],
  privacyNote:
    "AVIF decoding and JPG encoding both run 100% in your browser. Your images are never uploaded to any server.",
};

export const metadata = convPageMeta(spec);

export default function AvifToJpgPage() {
  return (
    <>
      <JsonLd data={softwareAppJsonLd(spec.tool, "UtilitiesApplication")} />
      <ConvPage spec={spec}>
        <ToolClient />
      </ConvPage>
    </>
  );
}
