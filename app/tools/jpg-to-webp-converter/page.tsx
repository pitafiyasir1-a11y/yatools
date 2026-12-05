import ToolClient from "./ToolClient";
import ConvPage, { convPageMeta, type ConvPageSpec } from "../_imgconv/ConvPage";
import { JsonLd } from "../tool-parts";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const spec: ConvPageSpec = {
  tool: {
    slug: "jpg-to-webp-converter",
    name: "JPG to WebP Converter",
    tagline: "A free JPG to WebP converter: make JPGs up to 30% smaller as modern WebP files — fast and private.",
    description:
      "Free JPG to WebP converter: shrink JPG photos into smaller, faster-loading WebP images with a quality slider. Private, in-browser, no sign-up.",
    category: "Everyday Utilities",
    keyword: "jpg to webp converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["webp-to-jpg-converter", "image-compressor", "image-converter"],
  },
  heroTitle: (
    <>
      Free JPG to <em>WebP Converter</em> Online
    </>
  ),
  tagline: "A free JPG to WebP converter: make JPGs up to 30% smaller as modern WebP files — fast and private.",
  metaTitle: "JPG to WebP Converter - Optimize to WebP Free Online",
  metaDescription:
    "JPG to WebP converter, free online: make your JPGs up to 30% smaller as modern WebP files. Fast, private, in-browser. No sign-up. Try it now — it’s free!",
  keywords: [
    "JPG to WebP",
    "JPG to WebP converter",
    "convert JPG to WebP",
    "JPEG to WebP",
    "optimize JPG to WebP",

  ],
  formats: [
    {
      t: "JPG / JPEG input",
      d: "Any .jpg or .jpeg — phone photos, camera exports, stock images. Only JPG files are accepted; the tool reads the pixels, so the original compression doesn't matter.",
    },
    {
      t: "WebP output",
      d: "Modern WebP with a quality slider (defaults to 85%). Typically 25–35% smaller than an equivalent-quality JPG — that is the whole reason to convert in this direction.",
    },
    {
      t: "Universal browser support",
      d: "Every current browser — Chrome, Edge, Firefox, Safari — displays WebP natively. The compatibility worries of 2019 are over; WebP is a safe web-delivery format now.",
    },
    {
      t: "When NOT to use this",
      d: "If the file is headed for old desktop software, a strict corporate CMS, or a print workflow, stay with JPG — those still expect it. And if you have the opposite problem, a WebP file nothing will open, use our WebP to JPG Converter (/tools/webp-to-jpg-converter) to go back the other way.",
    },
  ],
  steps: [
    {
      title: "Drop your JPG",
      text: "Drag the photo in or click to browse. Preview shows instantly with dimensions and file size.",
    },
    {
      title: "Set the quality",
      text: "85% is the web sweet spot — much smaller than JPG, visually identical. Nudge higher for hero images, lower for thumbnails.",
    },
    {
      title: "Download the WebP",
      text: "Hit “Convert to WebP” and compare sizes. Then use it on your site, in your app, or wherever modern formats shine.",
    },
  ],
  useCases: [
    {
      t: "A blogger's heavy hero images",
      d: "A travel blogger's homepage hero is a 2MB JPG that drags the whole page down. She converts her post photos to WebP at 85% and the same images load a third lighter, with no visible difference.",
    },
    {
      t: "A developer slimming app assets",
      d: "A solo app developer bundling JPG photos into an Android app converts the whole asset folder to WebP, cutting the download size for users on slow mobile connections.",
    },
    {
      t: "A shop owner's faster product pages",
      d: "An online store owner converts product photos from JPG to WebP so category pages render faster — shoppers on cheap phones stop bouncing before the images even appear.",
    },
    {
      t: "A photographer serving galleries",
      d: "A wedding photographer keeps her JPG masters untouched but serves WebP versions on her portfolio site, so galleries open quickly on mobile data while the originals stay safely archived.",
    },
  ],
  faqs: [
    {
      q: "How much smaller is WebP than JPG really?",
      a: "For photos at matched visual quality, WebP is typically 25–35% smaller than JPG. At the default 85% quality setting here, most people can't tell the WebP and the original JPG apart side by side.",
    },
    {
      q: "Will WebP work in all browsers?",
      a: "Yes, in every browser released in the last several years — Chrome, Edge, Firefox, Safari, and mobile browsers all render WebP natively. Unless your audience is on truly ancient software, you're safe.",
    },
    {
      q: "What quality should I pick?",
      a: "85% for general web use, 90%+ for large hero images where every detail counts, 75–80% for thumbnails. Below 70% you'll start seeing the smooth-gradient banding that plagues all lossy formats.",
    },
    {
      q: "Does converting JPG to WebP lose quality?",
      a: "Technically yes — it's one more lossy encode on top of the JPG's own compression. Practically, at 85%+ the difference is invisible in normal viewing. Don't convert back and forth repeatedly, though; each generation costs a little.",
    },
    {
      q: "When should I NOT use WebP?",
      a: "When the destination is old desktop software, a strict corporate CMS, or a print workflow — those still expect JPG/PNG/TIFF. WebP is a web-delivery format first, and converting for print buys you nothing.",
    },
    {
      q: "Can I convert a PNG to WebP with this tool?",
      a: "No — this tool takes JPG files only. For a PNG, use our all-in-one Image Converter (/tools/image-converter), which converts PNG to WebP along with JPG and WebP in any direction.",
    },
    {
      q: "Are my photos uploaded anywhere?",
      a: "No. The conversion runs entirely in your browser tab using the canvas encoder. Your images never touch a server.",
    },
  ],
  privacyNote:
    "Conversion runs 100% in your browser with the canvas engine. Your images are never uploaded to any server.",
};

export const metadata = convPageMeta(spec);

export default function JpgToWebpPage() {
  return (
    <>
      <JsonLd data={softwareAppJsonLd(spec.tool, "UtilitiesApplication")} />
      <ConvPage spec={spec}>
        <ToolClient />
      </ConvPage>
    </>
  );
}
