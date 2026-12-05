import ImageToPdfClient from "./ToolClient";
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
  slug: "image-to-pdf",
  name: "Image to PDF",
  tagline: "Turn JPG, PNG, and WebP images into a single PDF.",
  description:
    "Scan multiple pages into one PDF: photograph pages with your phone, upload the scans, and combine them into a single PDF. Page size, orientation, and margins included — free, in your browser.",
  category: "Screenshots & PDF",
  keyword: "jpg to pdf online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["text-to-pdf", "pdf-to-jpg", "merge-pdf"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Image to PDF — YATools",
    url: `${SITE.url}/tools/image-to-pdf`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Scan multiple pages into one PDF free online — photograph pages with your phone and combine JPG, PNG, and WebP images into one PDF with custom page size, orientation, and margins.",
  };
}

export const metadata = pageMeta({
  title: "JPG to PDF Converter - Combine Images to PDF Free Online",
  description:
    "Scan multiple pages into one PDF free online — photograph pages with your phone, upload the images, and combine them into a single PDF with custom page size, orientation, and margins. No sign-up.",
  path: "/tools/image-to-pdf",
  keywords: [
    "jpg to pdf online",
    "scan multiple pages into one pdf",
    "scan to pdf",
    "image to PDF",
    "convert images to PDF",
    "photos to PDF",
    "PNG to PDF",
  ],
});

const faqs = [
  {
    q: "How do I convert JPG to PDF?",
    a: "Add your images, drag or use the arrows to order them (one image per page), pick a page size and margins, then download. The whole thing runs in your browser — nothing is uploaded.",
  },
  {
    q: "Can I change the order of the images?",
    a: "Yes. Thumbnails appear in the order they'll land in the PDF. Use the arrow buttons on each thumbnail to move images earlier or later before building the file.",
  },
  {
    q: "What page sizes are supported?",
    a: "A4 and US Letter, with portrait, landscape, or auto orientation (auto matches each image's shape). “Fit to image” makes every page exactly the size of its image — handy for documents that shouldn't be cropped or scaled.",
  },
  {
    q: "Will my photos lose quality?",
    a: "JPEG photos are embedded at high quality (92%), and PNG/WebP images are kept as PNG — sharp, no extra compression. Pages are never upscaled beyond the image's own pixels, so nothing looks worse than the original.",
  },
  {
    q: "Is it free, and do my photos stay private?",
    a: "Completely free — no sign-up, no watermark, no limits on images. And yes, everything runs locally in your browser tab; your photos never leave your device.",
  },
  {
    q: "Can I convert WebP images to PDF?",
    a: "Yes. WebP files are accepted alongside JPG and PNG. They're converted to PNG internally before being placed in the PDF, so transparency and quality are preserved.",
  },
  {
    q: "Can I scan multiple pages into one PDF?",
    a: "Yes. Scan each page with your phone camera — on iPhone use the Notes app, tap the camera icon and choose Scan Documents; on Android use Google Drive's Scan option or your camera app's scan mode — save the scans as images, upload them here in order, and download one combined PDF. No app install or sign-up needed.",
  },

];

export default function ImageToPdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/image-to-pdf" },
          { name: "Image to PDF", path: "/tools/image-to-pdf" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Image to PDF" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Image to <em>PDF</em> Online
            </>
          }
          tagline="A free image to PDF converter: turn JPG, PNG, and WebP images into a single PDF — custom page size, orientation, and margins."
        />

        <ImageToPdfClient />
        <PrivacyNote>
          Images are converted with jsPDF on your device. Nothing is uploaded, stored, or seen by anyone but you.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Image to PDF</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An image to PDF converter bundles your photos into a single, properly paginated document — one image per page, in the order you choose. Upload JPG, PNG, or WebP images to this free online tool, arrange them with the arrow buttons, choose the page size, orientation, and margins, and download one clean PDF. It is also the simplest way to scan multiple pages into one PDF: photograph each page with your phone, upload the scans, and download a single document — handy for receipts, forms, notes, and job or visa applications. Students compile scanned assignment pages, professionals assemble photo documentation, travellers merge boarding passes and bookings, and artists build simple portfolios — all without desktop software.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Each image is scaled to fit its page without distortion and never upscaled beyond its own pixels, so the output looks no worse than the original photo. JPEGs embed at 92% quality while PNG and WebP stay lossless as PNG, and “fit to image” makes every page exactly the size of its photo for scans that must not be cropped or scaled. Orientation can be portrait, landscape, or auto — auto matches each image's own shape — and margins come in none, small, and large. The preview shows exactly how the final PDF will look, so margins and orientation are never a surprise. Because the PDF is assembled entirely in your browser with jsPDF, your photos are never uploaded to a server — handy for IDs, receipts, and anything personal. The output is a standard PDF that opens everywhere, alongside the rest of our <a href="/pdf-tools">PDF tools</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you already have a PDF and need the pages back out as images, this tool runs the wrong way — <a href="/tools/pdf-to-jpg">PDF to JPG</a> turns each page into a picture instead. And if your source is typed text rather than photos, <a href="/tools/text-to-pdf">Text to PDF</a> builds a proper typeset document with headings and page numbers instead of one photo per page.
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
              d: "JPG, JPEG, PNG, and WebP. One image becomes one page; add as many as you like — the PDF grows page by page.",
            },
            {
              t: "Output",
              d: "A standard .pdf: A4 or Letter pages, or “fit to image” for pages that match each photo exactly. Orientation is portrait, landscape, or auto per image.",
            },
            {
              t: "Quality",
              d: "JPEGs embed at 92% quality; PNG/WebP stay lossless. Images are scaled down to fit, never upscaled beyond their pixels.",
            },
            {
              t: "Limits",
              d: "No file count cap, no watermark, no sign-up. Very large photos are resized by the browser before embedding, which keeps memory in check.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your PDF</em></>} />
        <Steps
          steps={[
            {
              title: "Add your images",
              text: "Upload JPG, PNG, or WebP files. Thumbnails appear in the order they'll become pages — rearrange them if needed.",
            },
            {
              title: "Choose layout",
              text: "Pick A4, Letter, or fit-to-image page size, set orientation, and add margins. Fit-to-image keeps scans at their exact size.",
            },
            {
              title: "Download the PDF",
              text: "Hit the download button. Your browser builds the PDF locally and saves it — one image per page, in your order.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When images-to-PDF <em>helps</em></>}
          sub="A PDF is easier to send, print, and archive."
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
              t: "Visa application packet",
              d: "An applicant photographs her passport, bank statement, and invitation letter, uploads the scans in order, and downloads one PDF to attach to the visa portal — no scanner, no app.",
            },
            {
              t: "Assignment pages from a notebook",
              d: "A student photographs six handwritten assignment pages, orders the thumbnails, picks A4 portrait, and submits a single PDF instead of six loose photos.",
            },
            {
              t: "Signed paperwork, filed same day",
              d: "A shop owner photographs each signed page of a supplier contract, exports one PDF with fit-to-image pages, and emails it to the other party within minutes.",
            },
            {
              t: "Photo album anyone can open",
              d: "A family turns event photos into a shareable PDF album — one photo per page — that grandparents can open on any phone without a photo app.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Image to PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["text-to-pdf", "pdf-to-jpg", "merge-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
