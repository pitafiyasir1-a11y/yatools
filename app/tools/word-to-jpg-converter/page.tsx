import WordToJpgClient from "./ToolClient";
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
  slug: "word-to-jpg-converter",
  name: "Word to JPG Converter",
  tagline: "A free Word to JPG converter: turn every .docx page into a shareable JPG image — no sign-up, no watermark.",
  description:
    "Convert Word to JPG online for free: render each .docx page as a crisp image in your browser. Choose quality, download individually. No sign-up.",
  category: "Screenshots & PDF",
  keyword: "word to jpg converter online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "word-to-pdf-converter",
    "pdf-to-jpg",
    "image-converter"
],
};

export const metadata = pageMeta({
  title: "Word to JPG Converter - DOCX Pages to JPG Free Online",
  description:
    "Word to JPG converter, free online: turn every page of a .docx into a shareable JPG image in your browser. No sign-up, no watermark. Try it now — it’s free!",
  path: "/tools/word-to-jpg-converter",
  keywords: [
    "Word to JPG",
    "Word to JPG converter",
    "DOCX to JPG",
    "convert Word to JPG",
    "Word document to JPG",
  ],
});

const faqs = [
  {
    q: "How does the conversion work?",
    a: "Your .docx is rendered in your browser with docx-preview, which lays it out as one section per page in a hidden staging area. Then html2canvas captures each page section at double resolution (scale 2) on a white background and saves it as a JPEG. You pick the quality level and download pages one by one or all at once.",
  },
  {
    q: "What quality will the JPGs be?",
    a: "Pages are captured at double resolution for crisp text, even when zoomed. You choose the JPEG quality: Medium (0.7) for the smallest files, High (0.9, recommended) for the balance of sharpness and size, or Maximum (0.98) for the sharpest result at the largest file size.",
  },
  {
    q: "Can I convert just one page?",
    a: "Yes. After conversion every page appears as a thumbnail with its own download button — grab only the pages you need. Files are named after your document plus the page number, for example Award-Letter-page-2.jpg, so they stay in order.",
  },
  {
    q: "Will the text still be editable in the JPG?",
    a: "No — and that's worth knowing upfront. A JPG is a picture of the page: the text can't be selected, copied, or edited, and there is no hidden text layer. If you need editable text, don't convert at all — keep the .docx. If you need a single document file instead of separate images, use our Word to PDF converter.",
  },
  {
    q: "What files can I convert — does .doc work?",
    a: "Modern .docx files only — from Word, Google Docs, or LibreOffice. Old .doc files are rejected, and password-protected, corrupted, or unusually complex documents fail with an honest error instead of a broken image. There is no file-size limit coded into the tool, but very long documents convert page by page, so give them a moment.",
  },
  {
    q: "Will the JPG look exactly like my Word document?",
    a: "Almost always, but not guaranteed pixel-for-pixel. The document is rendered by docx-preview in your browser, so fonts that aren't installed on your device are substituted, and very complex layouts may shift slightly. Check the thumbnails before you send the images on — what you see there is what the JPG contains.",
  },
  {
    q: "Is my document uploaded anywhere?",
    a: "Never. Rendering with docx-preview and image capture with html2canvas happen entirely on your device. Your document is discarded the moment you leave the page.",
  },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to convert Word to JPG online",
  description:
    "Render a .docx in your browser and save each page as a crisp JPG image.",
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
      name: "Pick a quality",
      text: "Choose Medium, High, or Maximum JPG quality depending on whether file size or sharpness matters more.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Download the images",
      text: "Convert the pages, then download them individually or all at once as JPG files.",
    },
  ],
};

export default function WordToJpgPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd data={howTo} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/word-to-jpg-converter" },
          { name: "Word to JPG Converter", path: "/tools/word-to-jpg-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Word to JPG Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Word to <em>JPG Converter</em> Online
            </>
          }
          tagline="A free Word to JPG converter: turn every .docx page into a shareable JPG image — no sign-up, no watermark."
        />

        <WordToJpgClient />
        <PrivacyNote>
          Your Word document is rendered and captured 100% in your browser with docx-preview and
          html2canvas. Nothing is ever uploaded.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Word to JPG Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            This tool turns a Word document into pictures — one JPG image per page. It does not make a PDF, it does not keep the text editable, and it does not produce a single document file. The pipeline is specific: docx-preview renders your .docx in the browser, laying it out as one section per page in a hidden staging area, and then html2canvas photographs each page section at double resolution (scale 2) on a white background, saving it as a JPEG. A worked example: a three-page reference letter called Award-Letter.docx becomes three files — Award-Letter-page-1.jpg, Award-Letter-page-2.jpg, and Award-Letter-page-3.jpg — each shown as a thumbnail you can download on its own, or all at once with one click.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The quality setting is the only decision you make, and it is a file-size trade, not a resolution switch: the capture is always double resolution, and the setting chooses the JPEG compression — Medium (0.7) for the smallest files, High (0.9, recommended) for the balance of sharpness and size, or Maximum (0.98) for the sharpest result when the image will be printed or zoomed into. Because the output is a photograph of the page, the text in it cannot be selected, copied, searched, or edited — that is the whole point of the format, and also its hard limit. The preview thumbnails show exactly what each JPG contains, so check them before sending anything on.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The honest limits are in the tool, not the fine print. Only modern .docx files are accepted — old .doc files are rejected outright, and password-protected, corrupted, or very complex documents fail with a plain error rather than a silently broken image. Rendering happens with your browser's fonts, so a document set in a font your device doesn't have will be substituted and may look slightly different from Word on the author's computer. There is no file-size limit coded into the tool, but long documents convert page by page with a progress bar, so a 40-page report takes noticeably longer than a one-page letter — and if a capture fails, the tool suggests a smaller document or a Chromium-based browser.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> if you need a single, printable document file, do not make a pile of JPGs — use the <a href="/tools/word-to-pdf-converter">Word to PDF converter</a> instead. It renders the same .docx with the same docx-preview pipeline, but packs all the pages into one PDF file, which is what printers, email attachments, and official submissions expect. And if your starting point is a PDF rather than a Word file, this tool cannot help at all — use the <a href="/tools/pdf-to-jpg">PDF to JPG converter</a>, which renders PDF pages as images. Finally, if you need to keep editing the text, convert nothing: a JPG can never give you the words back, so keep the .docx itself.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this converter <em>produces</em></>}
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
              t: "Input: .docx only",
              d: "Modern Word files from Word, Google Docs, or LibreOffice. Old .doc and password-protected files aren't supported — they fail with a plain error.",
            },
            {
              t: "Output: JPG per page",
              d: "Each page becomes its own .jpg, captured at double resolution (scale 2) on a white background. Filenames keep your document's name plus the page number.",
            },
            {
              t: "You control the quality",
              d: "Three JPEG quality levels: Medium (0.7), High (0.9, recommended), Maximum (0.98). High is the sweet spot for sharing; Maximum if the image will be printed or zoomed.",
            },
            {
              t: "Pictures, not text",
              d: "The output is an image — text can't be selected, copied, or edited, and there is no hidden text layer. For a single document file, use Word to PDF instead.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>images</em></>} />
        <Steps
          steps={[
            {
              title: "Drop your .docx",
              text: "Drag the file onto the upload area or click to choose it. docx-preview renders it in your browser — nothing is uploaded.",
            },
            {
              title: "Choose quality & convert",
              text: "Pick Medium, High, or Maximum JPG quality and hit “Convert pages to JPG”. html2canvas captures each page at double resolution — watch the progress bar do its work.",
            },
            {
              title: "Download pages",
              text: "Every page appears as a thumbnail — download the ones you need, or grab them all at once as separate JPG files.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When page images <em>help</em></>}
          sub="Sometimes a picture of the document is exactly the format you need."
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
              t: "Share in a class group",
              d: "A teacher's worksheet is a .docx, but the WhatsApp class group only accepts images. Converting page 1 to a JPG lets every student see it inline — no one needs Word installed.",
            },
            {
              t: "Post a certificate",
              d: "A graduate wants a reference letter visible on LinkedIn, where documents can't be attached to a post. The letter's first page as a JPG shows the letterhead, signature, and stamp exactly as printed.",
            },
            {
              t: "Embed in slides",
              d: "A presenter drops a page image straight into PowerPoint or Canva: it looks identical on any machine, with no font or layout surprises when the file is opened elsewhere.",
            },
            {
              t: "Post where only images upload",
              d: "A blogger or forum user needs to show a document — a notice, a form, a price list — on a site that only accepts image uploads. A page JPG is the universal workaround.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Word to JPG <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-to-pdf-converter", "pdf-to-jpg", "image-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
