import TiffToJpgClient from "./ToolClient";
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
  slug: "tiff-to-jpg-converter",
  name: "TIFF to JPG Converter",
  tagline: "A free TIFF to JPG converter: turn TIFF scans and photos — even multi-page — into shareable JPGs.",
  description:
    "Free online TIFF to JPG converter: turn .tif/.tiff scans (even multi-page) into shareable JPGs in your browser. No upload, no sign-up.",
  category: "Everyday Utilities",
  keyword: "tiff to jpg",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "jpg-to-png-converter",
    "png-to-jpg-converter",
    "image-converter"
],
};

export const metadata = pageMeta({
  title: "TIFF to JPG Converter - Convert TIFF Scans Free Online",
  description:
    "TIFF to JPG converter, free online: turn TIFF scans and photos — even multi-page files — into shareable JPGs in your browser. No watermarks, ever. Try it now!",
  path: "/tools/tiff-to-jpg-converter",
  keywords: [
    "TIFF to JPG",
    "TIFF to JPG converter",
    "convert TIFF to JPG",
    "TIF to JPEG",
    "TIFF to JPG high quality",
  ],
});

const faqs = [
  {
    q: "What is a TIFF file, and why convert it?",
    a: "TIFF is a high-quality, often uncompressed image format used by scanners, cameras, and print shops. The files are huge and many apps cannot open them — browsers have no built-in TIFF decoder at all, which is why this tool bundles the UTIF.js decoding engine. JPG is universally supported and far smaller, perfect for sharing, emailing, or uploading.",
  },
  {
    q: "My TIFF has multiple pages. How does that work?",
    a: "Scanners often pack every scanned page into one multi-page TIFF. This tool decodes the file, lists every page with its dimensions, and lets you pick the page you want from the selector. Each page converts to its own JPG, one at a time — the download is named scan-p2.jpg for page 2, and so on.",
  },
  {
    q: "Will I lose quality converting TIFF to JPG?",
    a: "A little — JPG is a lossy format, and this tool encodes at a quality you control with a slider from 10% to 100% (92% is the default sweet spot for scans). At 92% the difference is invisible for scans and photos, while the file typically shrinks 5–20×. If you need pixel-perfect archival copies, keep the original TIFF.",
  },
  {
    q: "One of my pages won't convert. Why?",
    a: "TIFF has dozens of compression flavors, and a few rare proprietary ones cannot be decoded in a browser — the tool will say so for that page. Try another page, or open the file in a desktop app and re-export it as an uncompressed TIFF, then try again. A page over 120 megapixels is also refused, since no browser tab can hold it in memory.",
  },
  {
    q: "What happens to transparent areas?",
    a: "JPG has no alpha channel, so any see-through areas are composited onto white before encoding — the standard practice, and exactly what the preview shows. If you need transparency kept, JPG is the wrong format: keep the TIFF or convert to PNG instead.",
  },
  {
    q: "Is my TIFF uploaded anywhere?",
    a: "No. The UTIF decoding engine loads on first use and runs entirely in your browser. Your scans never leave your device — which matters, since scans are often sensitive documents like IDs, contracts, or medical records.",
  },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to convert a TIFF to JPG",
  description: "Turn a TIFF scan into a shareable JPG with YATools' free converter.",
  step: [
    {
      "@type": "HowToStep",
      name: "Upload your TIFF",
      text: "Drop a .tif or .tiff file (up to 100 MB) onto the tool. It stays in your browser — nothing is uploaded.",
    },
    {
      "@type": "HowToStep",
      name: "Pick a page and quality",
      text: "For multi-page TIFFs, choose the page to convert from the selector, and set the JPG quality (92% is the sweet spot).",
    },
    {
      "@type": "HowToStep",
      name: "Convert and download",
      text: "Hit Convert, preview the result, then download the JPG — usually dramatically smaller than the original TIFF.",
    },
  ],
};

export default function TiffToJpgPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={howToJsonLd} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/tiff-to-jpg-converter" },
          { name: "TIFF to JPG Converter", path: "/tools/tiff-to-jpg-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "TIFF to JPG Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free TIFF to <em>JPG Converter</em> Online
            </>
          }
          tagline="A free TIFF to JPG converter: turn TIFF scans and photos — even multi-page — into shareable JPGs."
        />

        <TiffToJpgClient />
        <PrivacyNote>
          Decoding runs 100% in your browser with the UTIF engine. Your scans are never uploaded, stored, or seen by anyone but you.
        </PrivacyNote>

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
              t: "Inputs: .tif / .tiff up to 100 MB",
              d: "Single or multi-page TIFFs from scanners, cameras, or design apps. Your browser cannot decode TIFF on its own, so the page loads UTIF.js — a JavaScript TIFF decoder — on first use and does the work locally.",
            },
            {
              t: "Multi-page support",
              d: "Every page in the TIFF is decoded and listed with its pixel dimensions. Pick the page you need from the selector and convert it to its own JPG — one page at a time, no desktop software required.",
            },
            {
              t: "Output: JPG at your quality",
              d: "Standard JPG with an adjustable quality slider from 10% to 100% (default 92%). Transparent areas become white, because JPG has no alpha channel. The result shows exact dimensions and the before-and-after file sizes.",
            },
            {
              t: "Honest limits",
              d: "A few rare proprietary TIFF compressions cannot be decoded in any browser, and a single page over 120 megapixels is refused — no tab can hold it in memory. If a page fails, re-export it as an uncompressed TIFF and retry.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>shareable</em> JPG</>} />
        <Steps
          steps={[
            {
              title: "Drop in your TIFF",
              text: "Choose a .tif or .tiff file up to 100 MB. It never leaves your browser — the UTIF engine decodes it on your device.",
            },
            {
              title: "Pick a page & quality",
              text: "For multi-page TIFFs, select the page to convert. Set JPG quality — 92% is the sweet spot for scans.",
            },
            {
              title: "Convert & download",
              text: "Hit Convert, check the preview, then download the JPG with exact dimensions and before-and-after file sizes shown.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When JPG beats <em>TIFF</em></>}
          sub="TIFF is for archiving. JPG is for everything else."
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
              t: "Email a scanned contract",
              d: "A solicitor's 40 MB scanned contract becomes a ~2 MB JPG at 92% quality — small enough to attach to an email or a court filing form that caps uploads.",
            },
            {
              t: "Split a multi-page scan",
              d: "An archivist with a 30-page scanned register converts each page to its own JPG, named scan-p1.jpg through scan-p30.jpg, for a catalogue that wants one image per page.",
            },
            {
              t: "Upload scans to a portal",
              d: "Most upload forms, property portals, and government sites do not accept TIFF. An estate agent converts floor plans and ID scans once and uploads them anywhere.",
            },
            {
              t: "Share old documents with family",
              d: "A scanned birth certificate or land record in TIFF will not open in most phone galleries. As a JPG it opens everywhere, so relatives can view it on any device.",
            },
            {
              t: "Send a client a quick proof",
              d: "A photographer sends a client a fast proof of a TIFF master: a 92% JPG shows the shot at a tenth of the size, and the master stays untouched.",
            },
            {
              t: "Private by default",
              d: "Scans are often sensitive — IDs, contracts, medical records. Converting locally with UTIF.js means they never touch a server.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>TIFF to JPG <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>When NOT to use this tool</h3>
          <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>
            If the TIFF is your archival master, keep it — JPG throws away detail, so never convert your only copy. If you need transparency preserved,
            use a PNG workflow instead of JPG. And if you need the JPG in another format
            afterwards, our{" "}
            <a href="/tools/jpg-to-png-converter">JPG to PNG converter</a> takes it from
            there.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["jpg-to-png-converter", "png-to-jpg-converter", "image-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
