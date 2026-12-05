import PdfToJpgClient from "./ToolClient";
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
  SITE,
} from "@/lib/site";

const tool: ToolDef = {
  slug: "pdf-to-jpg",
  name: "PDF to JPG",
  tagline: "Turn every PDF page into a high-quality JPG image.",
  description:
    "Convert PDF pages to JPG images in your browser. Preview every page, download individually or all at once — free, no uploads.",
  category: "Screenshots & PDF",
  keyword: "pdf to jpg converter",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["image-to-pdf", "pdf-to-png-converter", "image-converter"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "PDF to JPG — YATools",
    url: `${SITE.url}/tools/pdf-to-jpg`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "PDF to JPG converter — convert PDF pages to JPG free online. Preview every page, download individually or all at once. High quality, private, no sign-up needed.",
  };
}

export const metadata = pageMeta({
  title: "PDF to JPG Converter - Turn PDF Pages into JPG Free",
  description:
    "Convert PDF pages to JPG free online — preview every page, download individually or all at once. High quality, private, no sign-up needed. Try it free now!",
  path: "/tools/pdf-to-jpg",
  keywords: [
    "pdf to jpg converter",
    "pdf to jpg online",
    "PDF to JPG",
    "convert PDF to JPG",
    "PDF to image",
    "PDF pages to JPG",
  ],
});

const faqs = [
  {
    q: "How do I convert a PDF to JPG?",
    a: "Upload the PDF, choose image quality (standard 1×, high 2×, or extra 3×), and hit render. Every page becomes a JPG preview you can download one by one — or grab them all with the “Download all pages” button.",
  },
  {
    q: "What quality will the JPGs be?",
    a: "Pages render as white-background JPEGs at 92% quality. The 2× setting renders each page at double resolution, which stays crisp for presentations and prints. 3× is overkill for screens but useful if the image will be zoomed or printed large.",
  },
  {
    q: "Why JPG instead of PNG?",
    a: "JPG is the smaller, share-friendlier choice: at 92% quality a page photo compresses far smaller than a lossless PNG, so it uploads faster to chats, listings, and slides. The trade-off is that JPG is lossy and has no transparency — white backgrounds are baked in. If you need transparency or pixel-perfect quality, use PDF to PNG instead.",
  },
  {
    q: "Can I download all pages at once?",
    a: "Yes — the “Download all pages” button saves each page as its own JPG, one after another. Your browser may ask for permission when many downloads start; that's normal. (There's no ZIP option here, so each page is a separate file.)",
  },
  {
    q: "Will text stay sharp?",
    a: "At 2× the pages look sharp on screens and in slides. Vector PDFs (exported from Word, PowerPoint, design tools) render crisply at any setting. Scanned PDFs can't exceed their original scan resolution — a blurry scan becomes a blurry JPG.",
  },
  {
    q: "Is it free, and is my PDF private?",
    a: "Completely free, no sign-up, no watermark. Rendering happens in your browser with pdf.js — your PDF never leaves your device.",
  },
  {
    q: "My PDF has 200 pages. Will this work?",
    a: "It will, but expect it to take a while — pages render one by one on your device's main thread. For very long documents, try the 1× quality setting first; you can always re-render at higher quality.",
  },

];

export default function PdfToJpgPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/pdf-to-jpg" },
          { name: "PDF to JPG", path: "/tools/pdf-to-jpg" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "PDF to JPG" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free PDF to <em>JPG</em> Online
            </>
          }
          tagline="A free PDF to JPG converter: turn each PDF page into a high-quality JPG — preview, download individually or all at once."
        />

        <PdfToJpgClient />
        <PrivacyNote>
          Pages are rendered on your device with pdf.js. Your PDF is never uploaded or stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>PDF to JPG</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Converting PDF to JPG turns every page of a document into a shareable image. Upload your PDF to this free online tool and each page renders as a high-quality JPG you can preview, download individually, or grab all at once with “Download all pages” — each file named yourfile-page-1.jpg, page-2.jpg, and so on. Designers extract pages for mockups, sellers turn catalog pages into listing images, students share single pages in chat apps, and anyone who needs a document page inside a presentation gets it without screenshots.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Quality is a choice you make before rendering: 1× for quick previews, 2× for crisp screens and slides (the default, and the recommended setting), or 3× for print-sized images — each page rendered at 92% JPEG quality on a white background. Higher settings mean bigger files and slower rendering, so a 200-page document is best tried at 1× first. Text stays sharp because pages render at high resolution rather than thumbnail quality, and vector PDFs from Word, PowerPoint, or design tools stay crisp at any setting — though a blurry scan can only ever become a blurry JPG. The conversion runs entirely in your browser with pdf.js, so contracts, statements, and personal documents are never uploaded to a server. JPGs are ideal for sharing and embedding; the format is lossy and bakes in a white background, which is exactly why the files stay small. Find it with the rest of our <a href="/pdf-tools">PDF tools</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you need transparency, or pixel-perfect lossless quality for print design work, JPG is the wrong format — <a href="/tools/pdf-to-png-converter">PDF to PNG</a> keeps every pixel exactly and preserves transparent areas. And if you need the whole document as one file rather than separate images, keep the PDF itself: converting a 200-page report into 200 pictures helps nobody.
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
              d: "Any .pdf your browser can load. Password-protected files are rejected — remove the password first, then convert.",
            },
            {
              t: "Output",
              d: "One JPG per page at 92% quality with a white background, named yourfile-page-1.jpg, page-2.jpg, and so on. No ZIP — each page downloads as its own file.",
            },
            {
              t: "Quality levels",
              d: "1× for quick previews, 2× for crisp screens and slides (recommended), 3× for print-sized images. Higher = bigger files and slower rendering.",
            },
            {
              t: "Big documents",
              d: "Pages render one at a time on your device. Long PDFs take a few minutes — that's the price of keeping everything private and free.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>page images</em></>} />
        <Steps
          steps={[
            {
              title: "Upload your PDF",
              text: "Choose the PDF you want to convert. The tool reads it locally and counts the pages for you.",
            },
            {
              title: "Pick quality & render",
              text: "Select 1×, 2×, or 3× rendering quality, then render. Each page appears as a JPG preview with its file size.",
            },
            {
              title: "Download your images",
              text: "Save individual pages with their download buttons, or use “Download all pages” to save every page one after another.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When PDF-to-JPG <em>helps</em></>}
          sub="Sometimes a picture beats a document."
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
              t: "Slides from PDFs",
              d: "A teacher drops one page of a textbook PDF into PowerPoint as an image — no screenshot cropping, exact page layout preserved, text still sharp at 2×.",
            },
            {
              t: "Share on social media",
              d: "A designer turns the cover page of a portfolio PDF into a JPG and posts it on Instagram — a format the feed actually accepts, unlike a PDF attachment.",
            },
            {
              t: "Embed in chat & docs",
              d: "A student needs one page of a past paper in a WhatsApp study group. A page-as-JPG pastes straight into the chat; the PDF would not preview at all.",
            },
            {
              t: "Quick previews",
              d: "An editor renders a 50-page manuscript's pages as images to skim thumbnails fast, then downloads only the three pages that need a second look.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>PDF to JPG <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-to-pdf", "pdf-to-png-converter", "image-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
