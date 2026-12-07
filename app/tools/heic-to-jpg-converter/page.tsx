import ToolClient from "./ToolClient";
import ConvPage, { convPageMeta, type ConvPageSpec } from "../_imgconv/ConvPage";
import { JsonLd } from "../tool-parts";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const spec: ConvPageSpec = {
  tool: {
    slug: "heic-to-jpg-converter",
    name: "HEIC to JPG Converter",
    tagline: "A free HEIC to JPG converter: turn iPhone HEIC photos into JPGs that open anywhere — no upload, no sign-up.",
    description:
      "Free HEIC to JPG converter: turn iPhone and iPad HEIC photos into JPGs that open on any device — works on Mac too, right in your browser. Runs entirely in your browser — no uploads, no sign-up.",
    category: "Everyday Utilities",
    keyword: "heic to jpg converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["heic-to-png-converter", "jpg-to-png-converter", "image-converter"],
  },
  heroTitle: (
    <>
      Free HEIC to <em>JPG Converter</em> Online
    </>
  ),
  tagline:
    "A free HEIC to JPG converter: turn iPhone HEIC photos into JPGs that open anywhere — on Mac, Windows, or your phone — no upload, no sign-up.",
  metaTitle: "HEIC to JPG Converter Free - Convert HEIC to JPG on Mac & iPhone",
  metaDescription:
    "HEIC to JPG converter free: convert HEIC to JPG on Mac or iPhone in your browser - no app, no upload, no sign-up. Photos become JPGs that open anywhere.",
  keywords: [
    "HEIC to JPG",
    "HEIC to JPG converter",
    "convert HEIC to JPG",
    "iPhone HEIC to JPG",
    "HEIC converter",
    "heic to jpg on mac",
    "convert heic to jpg on mac",
    "heic to jpg mac",

  ],
  formats: [
    {
      t: "HEIC / HEIF input",
      d: "Photos saved by iPhones and iPads (.heic, .heif) since iOS 11, plus HEIC files from some Android phones. Just drop the file in — the tool accepts both extensions.",
    },
    {
      t: "JPG output",
      d: "Universally supported JPEG with a quality slider from 10–100% (defaults to 92%). Around 85–92% is the sweet spot for photos: visually identical to the original at a fraction of the size. The file keeps its name — photo.heic becomes photo.jpg.",
    },
    {
      t: "Honest limits",
      d: "Files up to 100 MB — a typical iPhone HEIC photo is only 1–4 MB, so the cap is generous. A few HEIC variants (10-bit, some encoders) can't be decoded in a browser; if yours fails, export it as JPG from your Photos app first.",
    },
    {
      t: "Private by design",
      d: "Decoding runs on your device with the heic2any engine, loaded only when a HEIC file arrives. Your photos are never uploaded, stored, or seen by anyone but you.",
    },
  ],
  steps: [
    {
      title: "Drop your HEIC file",
      text: "Drag a .heic photo onto the converter, or click to browse your phone or computer. It starts reading immediately — no app to install.",
    },
    {
      title: "Pick a quality",
      text: "The slider defaults to 92% — visually identical to the original at a fraction of the size. Lower it only if you need a tiny file.",
    },
    {
      title: "Download the JPG",
      text: "Hit “Convert to JPG” and save the result. It opens everywhere: Mac, Windows, Android, old software, web uploads.",
    },
  ],
  useCases: [
    {
      t: "Sharing with non-iPhone friends",
      d: "You text a HEIC to a friend on Android and they reply “can't open this”. Convert once, resend as JPG, and the photo just opens — no app for them to install either.",
    },
    {
      t: "A job portal that rejects HEIC",
      d: "A job application form accepts only JPG or PNG for the profile photo. The applicant converts the iPhone portrait here and uploads it without the form throwing an error.",
    },
    {
      t: "Printing at a shop that only takes JPG",
      d: "A print shop's kiosk lists JPG and PNG and nothing else. Holiday photos convert in seconds at the counter, and the prints come out exactly as they looked on the phone.",
    },
    {
      t: "Email attachments everyone can open",
      d: "A parent emails school photos to grandparents whose old tablet has never heard of HEIC. JPG attachments open in every mail app ever made — no “what is this file?” phone call afterwards.",
    },
    {
      t: "Converting iPhone photos on your Mac",
      d: "Your iPhone photos sync to your Mac as HEIC files, and the app or site you need only takes JPG. Drop the files into this converter in Safari or Chrome, download the JPGs, and upload them — no extra app to install, no Terminal command, no exporting one by one from Preview.",
    },
    {
      t: "Future-proof archiving",
      d: "HEIC is efficient but young. Keeping JPG copies of the important family photos means they'll open on whatever device you own in ten years, even if Apple moves on.",
    },
    {
      t: "When NOT to use this",
      d: "If you need transparency or a lossless master, JPG is the wrong destination — it has no alpha channel and every save re-compresses. Convert to PNG with the HEIC to PNG Converter instead, and keep this tool for sharing and uploading.",
    },
  ],
  faqs: [
    {
      q: "What is a HEIC file?",
      a: "HEIC (High Efficiency Image Container) is Apple's photo format, default on iPhones since iOS 11. It stores better quality in smaller files than JPG, but many Windows apps, websites, and older devices can't open it — which is why converting to JPG is so common.",
    },
    {
      q: "Will converting to JPG reduce quality?",
      a: "Barely. HEIC to JPG is a re-encode, but at the default 92% quality the result is visually identical to the original for normal viewing and printing. You'd need to pixel-peep at 200% zoom to spot any difference — and the slider lets you go up to 100% if you want.",
    },
    {
      q: "Why did my HEIC file fail to convert?",
      a: "A few HEIC variants — 10-bit photos, files from certain third-party encoders, and multi-image HEIC sequences — can't be decoded inside a browser, because the heic2any engine can't read them there. The fix is easy: open the photo in your phone's Photos app, use Share → Save/Export as JPG, and upload that instead.",
    },
    {
      q: "Is there a file size limit?",
      a: "Yes — 100 MB per file, which is generous: a typical iPhone HEIC photo is 1–4 MB. The limit exists because decoding happens in your browser's memory, not on a server.",
    },
    {
      q: "Are my photos uploaded anywhere?",
      a: "No. The heic2any decoding engine runs entirely on your device. Your photos never leave your browser, are never stored on a server, and can't be seen by anyone else.",
    },
    {
      q: "How do I convert HEIC to JPG on iPhone?",
      a: "Open this converter in Safari on your iPhone, pick the HEIC photo, and download the JPG - no app to install, nothing uploaded, and the conversion runs entirely in your browser.",
    },
    {
      q: "How do I convert HEIC to JPG on Mac?",
      a: "Open this converter in Safari or Chrome on your Mac, drop in the HEIC photo from Finder or your Photos library, and download the JPG — no app to install, nothing uploaded, and the conversion runs entirely in your browser. It works in any modern browser, so there is nothing to download from the App Store.",
    },
    {
      q: "Can I convert HEIC to PNG instead?",
      a: "Yes — the HEIC to PNG Converter does exactly that, and the all-in-one Image Converter handles HEIC → PNG, WebP, and JPG in one place, if you need a lossless format instead.",
    },
  ],
  privacyNote:
    "HEIC decoding runs 100% in your browser with the heic2any engine. Your photos are never uploaded to any server.",
};

export const metadata = convPageMeta(spec);

export default function HeicToJpgPage() {
  return (
    <>
      <JsonLd data={softwareAppJsonLd(spec.tool, "UtilitiesApplication")} />
      <ConvPage spec={spec}>
        <ToolClient />
      </ConvPage>
    </>
  );
}
