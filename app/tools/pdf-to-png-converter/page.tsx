import ToolClient from "./ToolClient";
import ConvPage, { convPageMeta, type ConvPageSpec } from "../_imgconv/ConvPage";
import { JsonLd } from "../tool-parts";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const spec: ConvPageSpec = {
  tool: {
    slug: "pdf-to-png-converter",
    name: "PDF to PNG Converter",
    tagline: "A free PDF to PNG converter: export every PDF page as a sharp, high-quality PNG — no sign-up, no watermark.",
    description:
      "Free PDF to PNG converter: render each PDF page as a PNG image at up to 300 DPI. Everything happens in your browser — no uploads.",
    category: "Screenshots & PDF",
    keyword: "pdf to png converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["pdf-to-jpg", "pdf-to-word-converter", "png-to-jpg-converter"],
  },
  heroTitle: (
    <>
      Free PDF to <em>PNG Converter</em> Online
    </>
  ),
  tagline: "A free PDF to PNG converter: export every PDF page as a sharp, high-quality PNG — no sign-up, no watermark.",
  metaTitle: "PDF to PNG Converter - Export Pages to PNG Free Online",
  metaDescription:
    "PDF to PNG converter, free online: export every page of your PDF as a sharp, high-resolution PNG image in your browser. No sign-up needed. Try it now!",
  keywords: [
    "PDF to PNG",
    "PDF to PNG converter",
    "pdf to png converter free no sign up",
    "pdf to png free online no sign up",
    "PDF to PNG images",
    "convert PDF to PNG",
    "PDF pages to PNG",

  ],
  formats: [
    {
      t: "PDF input, up to 100 MB",
      d: "Any standard .pdf — reports, slides, ebooks, scans. The file is checked on the spot: password-protected or corrupted files fail with a clear message, not a hang.",
    },
    {
      t: "One lossless PNG per page",
      d: "Each page is rasterized into its own PNG, named document-page-1.png, document-page-2.png, and so on. PNG is lossless, so small text, lines, and diagrams stay crisp — and every page keeps its exact dimensions, shown beside its file size before you download.",
    },
    {
      t: "Resolution you choose: 72, 150, 300 DPI",
      d: "The pdf.js engine renders each page onto a canvas at a scale of DPI ÷ 72 — 72 DPI for quick previews, 150 DPI for screens and slides, 300 DPI for print. An A4 page at 300 DPI comes out about 2480 × 3508 px. Higher DPI means sharper images and bigger files.",
    },
    {
      t: "Download your way",
      d: "Download pages individually, or grab them all at once — the tool staggers the downloads slightly, since browsers may block many simultaneous saves. Very long PDFs at 300 DPI can take a while and use significant memory; drop to 150 DPI if your tab struggles.",
    },
  ],
  steps: [
    {
      title: "Drop your PDF",
      text: "Drag the document in or click to browse. The tool counts its pages instantly — nothing is uploaded.",
    },
    {
      title: "Pick a resolution",
      text: "Choose 72, 150, or 300 DPI (150 DPI is the default) depending on whether the images are for screen, sharing, or print.",
    },
    {
      title: "Render & download",
      text: "Hit render, watch the progress bar climb page by page, then download pages individually or all at once with one click.",
    },
  ],
  useCases: [
    {
      t: "Lecture slides as images",
      d: "A teacher turns a 20-slide lecture PDF into PNGs at 150 DPI and drops them straight into the course page, where each slide displays as an image students can view without opening a PDF.",
    },
    {
      t: "Diagrams for a presentation",
      d: "A designer needs one chart from a 40-page report. Render the PDF, download just that page as a PNG, and paste it into the deck — the lines and labels stay sharp because PNG is lossless.",
    },
    {
      t: "Catalogue pages for social media",
      d: "A shop owner renders a product catalogue PDF at 150 DPI and posts single pages as images on Instagram and WhatsApp, instead of asking customers to download a whole catalogue.",
    },
    {
      t: "One page to share in chat",
      d: "Need to send just page 3 of a report in a group chat? Render the PDF and share that one PNG instead of the whole document.",
    },
    {
      t: "Worked example: a 10-page A4 report",
      d: "A 10-page A4 report rendered at 150 DPI produces 10 PNGs, each 1240 × 1754 px — sharp enough to read on screen and small enough to attach. Re-render the same report at 300 DPI and each page becomes 2480 × 3508 px, ready for print.",
    },
  ],
  faqs: [
    {
      q: "Is this PDF to PNG converter really free with no sign-up?",
      a: "Yes. There is no account, no sign-up, no watermark and no page cap from us — drop a PDF (up to 100 MB), pick 72, 150 or 300 DPI, and download a PNG for every page. Rendering happens in your browser, so the file is never uploaded.",
    },
    {
      q: "Should I use PNG or JPG for PDF pages?",
      a: "PNG for text, diagrams, and slides — it is lossless, so small text stays crisp and lines never smudge. JPG for photo-heavy pages where file size matters more. This page outputs PNG only, never JPG; our PDF to JPG tool does the JPEG version.",
    },
    {
      q: "What DPI should I choose?",
      a: "72 DPI for quick on-screen previews, 150 DPI for general sharing and slides (the best balance — it is the default), 300 DPI when the images will be printed or zoomed into. An A4 page at 300 DPI is about 2480 × 3508 px; at 150 DPI it is about 1240 × 1754 px.",
    },
    {
      q: "Can I convert only specific pages?",
      a: "This tool renders every page, then lets you download just the ones you want individually — there is no page-range picker. If you need a page subset as a new PDF instead, use our split PDF tool first.",
    },
    {
      q: "Why did my PDF fail to load?",
      a: "The two common reasons: the PDF is password-protected (we cannot and will not crack passwords), or the file is corrupted. Try opening it in your regular PDF reader — if it fails there too, the file itself is the problem. Files over 100 MB are also rejected.",
    },
    {
      q: "Will the PNGs contain selectable text?",
      a: "No — each page becomes a flat raster image, exactly like a screenshot. Text cannot be selected or copied from the PNG. If you need the text, copy it from the original PDF or use our PDF to Word converter.",
    },
    {
      q: "Is my document uploaded anywhere?",
      a: "No. The pdf.js engine renders every page inside your browser tab — it is loaded only when you pick a file. Your document never leaves your device, which makes this safe for sensitive files.",
    },
    {
      q: "Why are the PNG files so large?",
      a: "PNG is lossless: nothing is thrown away, so a detailed page at 300 DPI can be several megabytes. That is the price of pixel-perfect text and diagrams. If file size matters more than sharpness, render at 150 DPI, or use JPG for photo-heavy pages.",
    },
  ],
  privacyNote:
    "PDF rendering runs 100% in your browser with the pdf.js engine. Your documents are never uploaded to any server.",
};

export const metadata = convPageMeta(spec);

export default function PdfToPngPage() {
  return (
    <>
      <JsonLd data={softwareAppJsonLd(spec.tool, "UtilitiesApplication")} />
      <ConvPage spec={spec}>
        <ToolClient />
      </ConvPage>
      <div className="wrap" style={{ paddingBottom: 8 }}>
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>When NOT to use this tool</h3>
          <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>
            If your pages are mostly photographs and you need small files, use our{" "}
            <a href="/tools/pdf-to-jpg">PDF to JPG converter</a> instead — JPG compresses
            photos far smaller than lossless PNG. If you need the words themselves, editable
            and searchable, convert to Word rather than to an image. And if you only need a
            few pages as a new PDF, split the document first instead of rendering all of it.
          </p>
        </div>
      </div>
    </>
  );
}
