import PdfToWordClient from "./ToolClient";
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
  slug: "pdf-to-word-converter",
  name: "PDF to Word Converter",
  tagline: "A free PDF to Word converter: turn any text-based PDF into a real, editable .docx — in your browser, no sign-up.",
  description:
    "Convert PDF to Word online for free: extract editable text into a genuine .docx document right in your browser. Private, fast, no sign-up.",
  category: "Screenshots & PDF",
  keyword: "pdf to word converter online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "word-to-pdf-converter",
    "text-to-pdf",
    "pdf-to-jpg"
],
};

export const metadata = pageMeta({
  title: "PDF to Word Converter - Convert PDFs to DOCX Free Online",
  description:
    "PDF to Word converter, free online: extract editable text from any text-based PDF into a real .docx in your browser. No uploads, no sign-up. Try it now!",
  path: "/tools/pdf-to-word-converter",
  keywords: [
    "PDF to Word",
    "PDF to Word converter",
    "convert PDF to Word",
    "PDF to DOCX",
    "PDF converter",
  ],
});

const faqs = [
  {
    q: "Is this a real Word file or just a renamed PDF?",
    a: "It's a real, editable .docx file built with the industry-standard docx library. You can open it in Microsoft Word, Google Docs, or LibreOffice and edit every word — and the tool shows you the file's size in KB before you download it.",
  },
  {
    q: "How is the Word file organized?",
    a: "Page by page: the text is extracted line by line from every page, and each page starts with a “Page N” heading, so you can tell where one PDF page ended and the next began. A progress bar tracks the extraction, and you get a preview of the first page's text before downloading.",
  },
  {
    q: "Will my document look exactly like the PDF?",
    a: "No — this is a text-based conversion, not a layout clone. Text, page order, and basic structure are preserved, but complex layouts, columns, tables, images, and exact fonts will not transfer pixel-perfectly. If the look matters more than the words, a desktop office suite is still the better tool.",
  },
  {
    q: "What happens with a scanned page inside my PDF?",
    a: "That page gets a clear note in the Word file instead of invented words: “(No extractable text on this page — it is probably a scanned image. Scanned pages need OCR, which this tool does not do.)” The rest of the document still converts normally.",
  },
  {
    q: "What is the downloaded file called?",
    a: "It keeps your PDF's name with a .docx ending — converting report.pdf gives you report.docx. The tool also tells you how many pages were converted, so you can confirm the whole document came through.",
  },
  {
    q: "Is there a file size limit?",
    a: "No server-side limit because there is no server involved — everything runs in your browser. Very large PDFs (hundreds of pages) may take a minute and use more memory, so keep other tabs light for the biggest files. Password-protected or corrupted PDFs cannot be opened at all.",
  },
  {
    q: "Is my PDF uploaded anywhere?",
    a: "Never. The PDF is read and converted entirely inside your browser with pdf.js and the docx library. Close the tab and nothing remains on any server.",
  },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to convert PDF to Word online",
  description:
    "Extract editable text from a PDF and save it as a genuine .docx Word document, free and private.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your PDF",
      text: "Drop your PDF onto the upload area or click to choose it from your device.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Extract the text",
      text: "The tool reads every page in your browser and pulls out the text, page by page.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download the Word file",
      text: "Download the generated .docx file and open it in Word, Google Docs, or LibreOffice to edit it.",
    },
  ],
};

export default function PdfToWordPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd data={howTo} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/pdf-to-word-converter" },
          { name: "PDF to Word Converter", path: "/tools/pdf-to-word-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "PDF to Word Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free PDF to <em>Word Converter</em> Online
            </>
          }
          tagline="A free PDF to Word converter: turn any text-based PDF into a real, editable .docx — in your browser, no sign-up."
        />

        <PdfToWordClient />
        <PrivacyNote>
          Text extraction and DOCX generation run 100% in your browser with pdf.js and the docx
          library. Your files never leave your device.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>PDF to Word Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A PDF locks its words inside a fixed layout; this converter unlocks them. Drop a text-based PDF into this free online tool and pdf.js reads it page by page, line by line, right in your browser — then the docx library builds a genuine, editable .docx from that text. Each page starts with a “Page N” heading so you can trace every paragraph back to the page it came from, and before you download you see a preview of the first page&apos;s text plus the page count and the size of the Word file. The download keeps your PDF&apos;s name — report.pdf becomes report.docx — and opens in Word, Google Docs, or LibreOffice.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Be clear about what you get: editable text, not a pixel-perfect clone. Paragraphs, page order, and basic structure survive; multi-column layouts, tables, images, and exact fonts do not. Pages that are really photographs of text are flagged with an explicit note instead of guessed words, so nothing is silently invented. Nothing is ever uploaded — the whole conversion runs on your device. Our guide on <a href="/blog/how-to-convert-pdf-to-word-free">how to convert PDF to Word free</a> shows the same flow step by step, and the rest of the set is in the <a href="/pdf-tools">PDF tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When not to use this tool:</strong> if your PDF is a scan — every page a photograph — this converter will hand you a document full of “no extractable text” notes, because scanned pages need OCR. Use <a href="/tools/pdf-to-word-ocr">PDF to Word OCR</a> for those instead. And if the layout itself must survive untouched, convert nothing: open the PDF in a desktop office suite that can preserve it.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this converter <em>does</em></>}
          sub="Plain facts, no fine print."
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
              t: "Input: PDF",
              d: "Any text-based PDF — reports, articles, ebooks, invoices. Password-protected or corrupted PDFs can't be opened.",
            },
            {
              t: "Output: genuine .docx",
              d: "A real Word document with editable paragraphs and “Page N” headings — opens in Word, Google Docs, and LibreOffice. Named after your PDF: report.pdf becomes report.docx.",
            },
            {
              t: "Text-based, not pixel-perfect",
              d: "Editable text transfers; exact layouts, tables, images, and fonts don't. For layout-faithful output, a desktop office suite is still better.",
            },
            {
              t: "No OCR — scanned pages flagged",
              d: "Scanned pages (photos of text) have no extractable text. The tool writes an explicit note on those pages instead of inventing words.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>editable</em></>} />
        <Steps
          steps={[
            {
              title: "Drop your PDF",
              text: "Drag the file onto the upload area or click to choose it. It's read locally — never uploaded.",
            },
            {
              title: "Text gets extracted",
              text: "Every page is read in your browser and its text pulled out, page by page, with a live progress bar.",
            },
            {
              title: "Download the DOCX",
              text: "Check the first-page preview, then download a real, editable .docx with page headings. Open it in Word or Google Docs and edit away.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When this converter <em>helps</em></>}
          sub="Everyday moments a locked PDF stands in your way."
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
              t: "Fix a sent invoice",
              d: "A freelancer's client spots a wrong address on an invoice PDF and the original Word file is gone. She extracts the text, corrects the address, and re-sends a clean invoice the same afternoon.",
            },
            {
              t: "Reuse a report's wording",
              d: "A researcher needs three paragraphs from a 60-page PDF report for a literature review. Instead of retyping them, he converts the file and copies the exact wording — with the page headings showing which PDF page each paragraph came from.",
            },
            {
              t: "Update an old CV",
              d: "A job seeker only has his CV as a PDF from two years ago. Converting it gives him an editable document where he can add his latest role without rebuilding the whole CV from scratch.",
            },
            {
              t: "Prepare a translation",
              d: "A translator receives a product manual as a PDF and needs editable source text for her translation tool. The conversion hands her clean paragraphs she can paste straight into her workflow.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>PDF to Word <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-to-pdf-converter", "text-to-pdf", "pdf-to-jpg"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
