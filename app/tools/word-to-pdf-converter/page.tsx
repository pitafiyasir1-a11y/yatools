import WordToPdfClient from "./ToolClient";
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
  slug: "word-to-pdf-converter",
  name: "Word to PDF Converter",
  tagline: "A free Word to PDF converter: turn any .docx into a clean, downloadable PDF right in your browser — no sign-up.",
  description:
    "Convert Word to PDF online for free: render your .docx in the browser and download it as a PDF. Private, fast, no sign-up.",
  category: "Screenshots & PDF",
  keyword: "word to pdf converter online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "pdf-to-word-converter",
    "text-to-pdf",
    "pdf-to-jpg"
],
};

export const metadata = pageMeta({
  title: "Word to PDF Converter - Convert DOCX to PDF Free Online",
  description:
    "Word to PDF converter, free online: turn any .docx into a clean, printable PDF right in your browser. No sign-up, no watermark. Try it now!",
  path: "/tools/word-to-pdf-converter",
  keywords: [
    "Word to PDF",
    "Word to PDF converter",
    "DOCX to PDF",
    "convert Word to PDF",
    "Word document to PDF",
  ],
});

const faqs = [
  {
    q: "How does the conversion work?",
    a: "Your .docx is rendered right in your browser with the docx-preview library and turned into a PDF on the spot — click “Download PDF” and the file saves to your device. A “Print / Save as PDF” option is also there if you prefer the print dialog. No servers, no uploads, no waiting in a queue.",
  },
  {
    q: "Will the PDF look like my Word document?",
    a: "Yes, for typical documents — headings, paragraphs, tables, images, and page breaks carry over. Very complex layouts (floating objects, intricate headers/footers) may render slightly differently than in desktop Word.",
  },
  {
    q: "Which Word files are supported?",
    a: "Modern .docx files (Word 2007 and later, Google Docs exports, LibreOffice exports). Old .doc files and password-protected documents are not supported — re-save as .docx first.",
  },
  {
    q: "Do I need Microsoft Word installed?",
    a: "No. The whole conversion happens in your browser. You don't need Word, a Microsoft account, or any software installed.",
  },
  {
    q: "Is my document uploaded anywhere?",
    a: "Never. Rendering and PDF creation happen entirely on your device. The document is discarded the moment you leave the page.",
  },
  {
    q: "Why can't I select or copy text in the downloaded PDF?",
    a: "The “Download PDF” button saves each page as an image inside the PDF, so it looks exactly like the preview but the text isn't selectable. If you need selectable, copyable text, use the “Print / Save as PDF” button instead and choose “Save as PDF” in the print dialog — that route keeps the text real.",
  },
  {
    q: "Can I convert several Word files at once?",
    a: "One document at a time. Convert each .docx, then combine the resulting PDFs into a single file with the Merge PDF tool if you need one document at the end.",
  },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to convert Word to PDF online",
  description:
    "Render a .docx in your browser and download it as a PDF.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your Word file",
      text: "Drop your .docx onto the upload area or click to choose it. It's rendered locally.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Check the preview",
      text: "Review the rendered document below the uploader to confirm it looks right.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download your PDF",
      text: "Click “Download PDF” for a PDF that looks exactly like the preview, or use “Print / Save as PDF” if you need selectable text.",
    },
  ],
};

export default function WordToPdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd data={howTo} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/word-to-pdf-converter" },
          { name: "Word to PDF Converter", path: "/tools/word-to-pdf-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Word to PDF Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Word to <em>PDF Converter</em> Online
            </>
          }
          tagline="A free Word to PDF converter: turn any .docx into a clean, downloadable PDF right in your browser — no sign-up."
        />

        <WordToPdfClient />
        <PrivacyNote>
          Your Word document is rendered 100% in your browser with docx-preview and converted into a PDF
          on your device. Nothing is ever uploaded.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Word to PDF Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A Word file is editable by design — and that is exactly why it is the wrong format to send. Fonts shift, layouts reflow, and the wording can be quietly changed before anyone signs it. This converter turns a modern .docx into a fixed PDF right in your browser, using the docx-preview library to render your document on screen first so you can check it before downloading. Headings, paragraphs, tables, lists, images, and page breaks carry over cleanly for typical documents, and you need no Word install, no Microsoft account, and no upload — the file never leaves your device.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            There are two ways out, and the difference matters. “Download PDF” saves a real PDF whose pages look exactly like the preview — but those pages are rendered as images, so the text inside is not selectable or copyable. If you need selectable text — for a recruiter who copies details from a resume, or a portal that extracts text — use “Print / Save as PDF” instead and choose “Save as PDF” in the print dialog; that route keeps the text real. Two more honest limits: only modern .docx files are supported (old .doc and password-protected documents need re-saving first), and extremely complex layouts with floating objects or intricate headers and footers may render slightly differently than in desktop Word.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you have a PDF and need the Word file back, this is the wrong direction — use the <a href="/tools/pdf-to-word-converter">PDF to Word converter</a> instead. If you want a picture of a Word document to post or share as an image, the <a href="/tools/word-to-jpg-converter">Word to JPG converter</a> is the right tool. And if your document must stay editable after sending, do not convert it at all — send the .docx.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this converter <em>handles</em></>}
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
              t: "Input: .docx",
              d: "Modern Word files from Word, Google Docs, or LibreOffice. Old .doc and password-protected files aren't supported.",
            },
            {
              t: "Output: downloadable PDF",
              d: "Click “Download PDF” and a real .pdf file saves to your device — pages look exactly like the preview, but are rendered as images, so the text isn't selectable. For selectable text, use “Print / Save as PDF” instead.",
            },
            {
              t: "Faithful for normal documents",
              d: "Headings, text, tables, lists, images, and page breaks carry over cleanly. Exotic floating layouts may shift slightly.",
            },
            {
              t: "No limits, no queue",
              d: "No file-size cap on our side, no daily quota, no account. Convert as many documents as you like, one at a time.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>PDF</em></>} />
        <Steps
          steps={[
            {
              title: "Drop your .docx",
              text: "Drag the file onto the upload area or click to choose it. It renders in your browser — nothing uploads.",
            },
            {
              title: "Preview the pages",
              text: "Scroll through the rendered document below to confirm headings, tables, and images look right.",
            },
            {
              title: "Download the PDF",
              text: "Hit “Download PDF” for a PDF that matches the preview, or “Print / Save as PDF” if you need selectable text.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When this converter <em>helps</em></>}
          sub="The moments a .docx just won't do."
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
              t: "Job applicant sending a resume",
              d: "A graduate emails her resume and cover letter as PDFs — they look identical on every recruiter's screen, with no font surprises and no accidental edits.",
            },
            {
              t: "Student submitting to a portal",
              d: "A university submission portal accepts PDF only. The student converts the assignment .docx in seconds instead of hunting for Word on a shared computer.",
            },
            {
              t: "Freelancer sending a contract",
              d: "A designer sends a project proposal as a PDF so the scope and price can't be quietly changed before the client signs it.",
            },
            {
              t: "Shop owner printing a price list",
              d: "A price list printed at a copy shop from a .docx can reflow on an unfamiliar machine. As a PDF it prints exactly as designed, every time.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Word to PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["pdf-to-word-converter", "text-to-pdf", "pdf-to-jpg"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
