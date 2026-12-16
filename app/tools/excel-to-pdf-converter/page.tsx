import ExcelToPdfClient from "./ToolClient";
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
  slug: "excel-to-pdf-converter",
  name: "Excel to PDF Converter",
  tagline: "A free Excel to PDF converter: turn spreadsheet sheets into clean, printable PDFs — right in your browser.",
  description:
    "Convert Excel to PDF online for free: read .xlsx/.xls/.csv in your browser and download the sheets as a PDF. Private, fast, no sign-up.",
  category: "Screenshots & PDF",
  keyword: "excel to pdf converter free online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "word-to-pdf-converter",
    "pdf-to-word-converter",
    "excel-to-jpg-converter"
],
};

export const metadata = pageMeta({
  title: "Excel to PDF Converter Free Online — Convert XLSX to PDF",
  description:
    "Excel to PDF converter free online: turn spreadsheet sheets into clean, printable PDFs right in your browser. No uploads, no sign-up needed. Try now!",
  path: "/tools/excel-to-pdf-converter",
  keywords: [
    "Excel to PDF",
    "Excel to PDF converter",
    "excel to pdf converter free online",
    "excel to pdf converter in one page",
    "excel to pdf one page",
    "spreadsheet to PDF",
    "convert Excel to PDF",
    "XLSX to PDF",
  ],
});

const faqs = [
  {
    q: "How does the conversion work?",
    a: "Your spreadsheet is read in your browser with the SheetJS library, each sheet is shown as a clean table with tabs to switch between them, and one click on “Download PDF” builds a real PDF of every sheet on your device. Nothing is uploaded.",
  },
  {
    q: "Which sheets end up in the PDF?",
    a: "Every non-empty sheet in the workbook, each rendered as its own clean table — the file is named after your spreadsheet (sales.xlsx becomes sales.pdf). Completely empty sheets are skipped, and trailing fully-empty rows are dropped, so you don't get blank pages.",
  },
  {
    q: "Which file types are supported?",
    a: ".xlsx and .xls Excel files plus .csv files. Each sheet gets its own tab so you can preview them one at a time before converting. Password-protected workbooks can't be opened.",
  },
  {
    q: "Will formulas, charts, and formatting carry over?",
    a: "Cell values carry over; formulas are replaced by their calculated values, and charts, images, and fancy formatting won't transfer. The output is a clean data table — ideal for records, reports, and lists, but not a clone of your styled workbook.",
  },
  {
    q: "Download PDF or Print / Save as PDF — what's the difference?",
    a: "“Download PDF” builds a real PDF file of every sheet at once, rendered at double resolution and sliced into A4 pages — but the pages are images of the tables, so the text inside isn't selectable. “Print / Save as PDF” uses your browser's print dialog on the sheet you're viewing, which keeps the table as real, selectable text. Pick Download for the whole workbook, Print when you need to select and copy text out of the PDF.",
  },
  {
    q: "Can I convert an Excel sheet to PDF in one page?",
    a: "A small sheet already comes out as one page. A tall or wide sheet is sliced into A4 pages by “Download PDF”, so it won't shrink itself to fit. To force one page, use “Print / Save as PDF” on the sheet you're viewing and lower the Scale (or pick landscape for a wide sheet) in your browser's print dialog until the preview shows a single page — the text stays selectable that way too.",
  },
  {
    q: "What about very large sheets?",
    a: "Sheets are capped at the first 400 rows and 26 columns for a clean, readable PDF, and the tool warns you when a sheet was truncated. Your original file is untouched — only the converted view is limited.",
  },
  {
    q: "Is my spreadsheet uploaded anywhere?",
    a: "Never. Reading and converting happen entirely on your device. Close the tab and nothing remains on any server.",
  },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to convert Excel to PDF online",
  description:
    "Read a spreadsheet in your browser and download its sheets as one clean PDF.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Upload your spreadsheet",
      text: "Drop your .xlsx, .xls, or .csv onto the upload area or click to choose it. It's read locally.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Pick a sheet",
      text: "Switch between sheets with the tab buttons and check the table preview looks right.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download your PDF",
      text: "Click “Download PDF” and the PDF saves straight to your device.",
    },
  ],
};

export default function ExcelToPdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd data={howTo} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/excel-to-pdf-converter" },
          { name: "Excel to PDF Converter", path: "/tools/excel-to-pdf-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Excel to PDF Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Excel to <em>PDF Converter</em> Online
            </>
          }
          tagline="A free Excel to PDF converter: turn spreadsheet sheets into clean, printable PDFs — right in your browser."
        />

        <ExcelToPdfClient />
        <PrivacyNote>
          Your spreadsheet is read 100% in your browser with SheetJS and converted into a PDF
          on your device. Nothing is ever uploaded.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Excel to PDF Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Spreadsheets are for editing; PDFs are for sharing. Drop an .xlsx, .xls, or .csv file into this free online tool and SheetJS reads it in your browser — every sheet appears as a tab with a clean table preview, first row as a bold header, so you can check each sheet looks right before converting. One click on “Download PDF” builds a real PDF of every non-empty sheet, rendered at double resolution and sliced into A4 pages, and saves it under your spreadsheet&apos;s own name: sales.xlsx becomes sales.pdf. Nothing is ever uploaded, so a salary sheet or a client price list stays on your device.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Know the two trade-offs before you convert. First, cells show their calculated values — formulas, charts, images, and complex formatting stay behind in the original file, so the PDF is a clean data table, not a clone of your styled workbook. Second, the “Download PDF” pages are rendered images of the tables, so their text is not selectable; the “Print / Save as PDF” option is still there for the sheet you are viewing, and it keeps the table as real, selectable text. Sheets are capped at the first 400 rows and 26 columns, with a warning when a sheet was cut short. Our guide on <a href="/blog/excel-to-pdf">converting Excel to PDF</a> shows the same flow, and the rest of the set is in the <a href="/pdf-tools">PDF tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When not to use this tool:</strong> if the spreadsheet&apos;s formulas, charts, or cell styling must survive exactly as they are, no browser converter will preserve them — export from desktop Excel instead. And if you need a picture of a sheet rather than a document, use <a href="/tools/excel-to-jpg-converter">Excel to JPG Converter</a> for that.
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
              t: "Input: xlsx, xls, csv",
              d: "Excel workbooks and plain CSV files. Password-protected workbooks can't be opened.",
            },
            {
              t: "Output: a real PDF of every sheet",
              d: "“Download PDF” builds a genuine PDF with every non-empty sheet as a clean table, rendered at double resolution and sliced into A4 pages. Empty sheets are skipped; trailing empty rows are dropped.",
            },
            {
              t: "Values, not formulas",
              d: "Cells show their calculated values. Charts, images, and complex formatting stay behind in the original file.",
            },
            {
              t: "Sane size cap",
              d: "First 400 rows × 26 columns per sheet — enough for real reports while keeping the PDF clean and fast. Truncated sheets show a warning.",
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
              title: "Drop your spreadsheet",
              text: "Drag the file onto the upload area or click to choose it. It's read in your browser — never uploaded.",
            },
            {
              title: "Pick a sheet",
              text: "Every sheet appears as a tab. Switch between them and check the table preview before converting.",
            },
            {
              title: "Download the PDF",
              text: "Hit “Download PDF” for a real PDF of every sheet, saved under your spreadsheet's name — or use “Print / Save as PDF” for the sheet you're viewing.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When this converter <em>helps</em></>}
          sub="Spreadsheets are for editing; PDFs are for sharing."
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
              t: "Share a report read-only",
              d: "A sales manager sends the monthly figures as a PDF so nobody on the distribution list can accidentally edit a formula before the meeting — the numbers are frozen exactly as presented.",
            },
            {
              t: "Submit an expense sheet",
              d: "A finance portal accepts only PDF uploads, so an employee converts her expense tracker — all three sheets, travel, meals, and mileage — into one file and submits it in a single upload.",
            },
            {
              t: "Print a price list",
              d: "A shop owner converts a 200-row price list to PDF and prints it at a copy shop. The PDF prints identically on any machine; the live spreadsheet never would.",
            },
            {
              t: "Archive attendance logs",
              d: "A school administrator freezes a term's attendance registers as PDFs — values fixed, no formulas to break — so the records look the same ten years from now.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Excel to PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-to-pdf-converter", "pdf-to-word-converter", "excel-to-jpg-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
