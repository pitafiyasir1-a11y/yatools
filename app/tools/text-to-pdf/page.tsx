import TextToPdfClient from "./ToolClient";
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
  toolBySlug,
  SITE,
} from "@/lib/site";

const tool = toolBySlug("text-to-pdf")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Text to PDF — YATools",
    url: `${SITE.url}/tools/text-to-pdf`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Convert text to PDF free online — write, paste or import a TXT file, then style it with headings, lists, quotes and checklists. Advanced settings: fonts, margins, orientation, headers, page numbers, watermarks and status stamps. No sign-up. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Text to PDF Converter - Create Styled PDFs Free Online",
  description:
    "Convert text to PDF free online — write or paste text, style it with a formatting toolbar, set page layout, and download a clean PDF. No watermark. Try now!",
  path: "/tools/text-to-pdf",
  keywords: [
    "text to PDF",
    "text to PDF converter",
    "create PDF from text",
    "text to PDF maker",
    "convert text to PDF",
  ],
});

const faqs = [
  {
    q: "How do I turn text into a PDF here?",
    a: "Type or paste your text into the block editor — or import a .txt/.md file — then style each block with the toolbar: H1/H2/H3 headings, bold, italic, alignment, font size, lists, quotes, checklists, dividers, and page breaks. Set a filename, check the live preview, and press Download PDF. Advanced settings hold fonts, margins, headers, watermarks, and page numbers.",
  },
  {
    q: "What templates are included?",
    a: "Three: Business Letter, Meeting Notes, and Report. Each loads a ready-made set of blocks — replace the placeholder text with your own and download. A template also sets the download filename from its title.",
  },
  {
    q: "Can I add a watermark or page numbers?",
    a: "Yes — both live in Advanced PDF settings. A watermark can run diagonally across every page or repeat as a pattern, with adjustable opacity; page numbers come in three formats: 1, Page 1 of 3, and – 1 –. You can also add a status stamp and header and footer text.",
  },
  {
    q: "Which page sizes and fonts can I choose?",
    a: "A4, Letter, Legal, and A5; portrait or landscape; three fonts — Helvetica, Times, and Courier; narrow, normal, wide, or custom margins; line spacing, paragraph spacing, and first-line indent; page background and text colours. Everything paginates automatically.",
  },
  {
    q: "Can I import a file instead of typing?",
    a: "Yes — import a plain .txt or .md file and it is split into blocks with light Markdown awareness, so # headings and list markers become real headings and lists.",
  },
  {
    q: "Does the preview match the downloaded PDF?",
    a: "Very closely — both are generated from the same block model and settings, so headings, bold/italic, alignment, lists, fonts, spacing, watermarks, and page numbers carry over. Small differences can still appear because a PDF page and a browser preview are different engines.",
  },
  {
    q: "Is my text private?",
    a: "Yes. The PDF is built entirely inside your browser with jsPDF, an open-source PDF library. Your words never leave your device, so it is safe for contracts, journals, and unpublished work.",
  },

];

const useCases = [
  {
    t: "Cover letter on a borrowed computer",
    d: "A job seeker at a library computer has no word processor installed. She pastes her cover letter, turns her name into an H1, bolds the role title, and downloads a clean PDF to attach — no install, no account.",
  },
  {
    t: "Teacher's printable worksheet",
    d: "A primary-school teacher types homework instructions as numbered blocks, adds a checklist pupils tick off, and prints the PDF for the class.",
  },
  {
    t: "Freelancer's quote",
    d: "A designer writes a one-page quote — headed sections for scope and price, bold totals, a header with the business name — and emails it as a PDF the client can open anywhere.",
  },
  {
    t: "Meeting minutes for the team",
    d: "A team lead pastes running notes from a stand-up, splits each agenda item under an H2 heading, lists action points as bullets, and downloads the minutes before the next meeting starts.",
  },
];

export default function TextToPdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/word-counter" },
          { name: "Text to PDF", path: "/tools/text-to-pdf" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Text to PDF" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Text to <em>PDF</em> Online
            </>
          }
          tagline="A free text to PDF converter: write, paste or import text, style it with a real formatting toolbar, fine-tune it with advanced PDF settings — fonts, margins, headers, watermarks — and download a clean PDF."
        />

        <TextToPdfClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your text is never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Text to PDF</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A text to PDF converter turns plain words into a proper document — and this one behaves more like a small word processor than a paste-and-pray box. Write or paste your text into the block editor, or import a .txt or .md file, then shape it with a real formatting toolbar: H1/H2/H3 headings, bold and italic, alignment, font sizes, bullet and numbered lists, quotes, checklists, dividers, and page breaks. Three templates — Business Letter, Meeting Notes, and Report — give you a head start, and the live preview shows the finished pages as you type. Our guide <a href="/blog/text-to-pdf-converter-online-free">how to convert text to PDF</a> walks through the same flow step by step.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The layout controls go further than most free converters: four page sizes (A4, Letter, Legal, A5), portrait or landscape, three fonts, narrow, normal, wide, or custom margins, line and paragraph spacing, first-line indent, headers, page numbers, a watermark, and a status stamp. The output carries no watermark unless you add one, and there is no page limit or account standing between you and the download. Everything is generated in your browser with jsPDF, which means your text is never uploaded or stored — safe for drafts, contracts, and personal documents. It sits alongside the rest of our <a href="/pdf-tools">PDF tools</a> for everything a document needs after it is created.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if your document already exists as a finished Word file, do not retype it here — <a href="/tools/word-to-pdf-converter">convert the Word document to PDF</a> instead and keep its original formatting. And if your source material is photographs or scans rather than typed words, <a href="/tools/image-to-pdf">Image to PDF</a> is the right tool, since this one works with text blocks only.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>build</em></>}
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
              d: "Typed or pasted text, or an imported .txt/.md file. Text is organised into blocks — headings, paragraphs, lists, quotes, checklists, dividers, and page breaks.",
            },
            {
              t: "Page layout",
              d: "A4, Letter, Legal, or A5; portrait or landscape; narrow, normal, wide, or custom margins; three fonts (Helvetica, Times, Courier); line and paragraph spacing, first-line indent.",
            },
            {
              t: "Finishing touches",
              d: "Optional header and footer text, page numbers in three formats, a diagonal or repeating watermark with adjustable opacity, a status stamp, and page background and text colours.",
            },
            {
              t: "Limits & privacy",
              d: "No page limit, no watermark unless you add one, and no account. The file is built in your browser with jsPDF — your text is never uploaded. Preview and PDF can differ slightly; they are different engines.",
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
              title: "Write, paste, or import",
              text: "Type or paste your text into the editor, import a .txt/.md file, or start from a Business Letter, Meeting Notes, or Report template. Press Enter inside a paragraph to split it into blocks.",
            },
            {
              title: "Style it",
              text: "Click any block, then use the toolbar: H1/H2/H3 headings, bold, italic, alignment, font size, and lists. Empty a block and hit Backspace to remove it. The preview updates on every keystroke.",
            },
            {
              title: "Download",
              text: "Set a filename, open Advanced PDF settings if you want different fonts, margins, a header, page numbers, or a watermark, and hit Download PDF — automatic pagination, no sign-up.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>Where this <em>shines</em></>}
          sub="Four everyday situations where a quick text-to-PDF beats opening a word processor."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {useCases.map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Text to PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-to-pdf", "merge-pdf", "wikipedia-to-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
