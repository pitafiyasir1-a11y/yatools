import ImageToTextClient from "./ToolClient";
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
  slug: "image-to-text",
  name: "Image to Text OCR",
  tagline: "Extract editable text from any image.",
  description:
    "Image to text converter online free: upload a photo, screenshot, or scan and extract editable English text — right in your browser, no sign-up.",
  category: "Everyday Utilities",
  keyword: "image to text converter online free",
  badge: "AI",
  badgeColor: "purple",
  api: null,
  related: ["pdf-to-word-ocr", "qr-scanner", "word-counter"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Image to Text OCR — YATools",
    url: `${SITE.url}/tools/image-to-text`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Image to text converter online free: extract text from images with in-browser OCR — upload photos, screenshots, or scans and get editable English text free. No sign-up.",
  };
}

export const metadata = pageMeta({
  title: "Image to Text Converter Online Free — Extract Text from Images",
  description:
    "Image to text converter online free: extract text from images with in-browser OCR — upload photos, screenshots, or scans and get editable English text free. No sign-up. Try now!",
  path: "/tools/image-to-text",
  keywords: [
    "image to text converter online free",
    "extract text from image free",
    "image to text ocr online",
    "image to text",
    "photo to text",
    "OCR online",
    "extract text from image",
  ],
});

const faqs = [
  {
    q: "How does the OCR work?",
    a: "Your browser downloads the Tesseract OCR engine (about 10 MB, cached after the first run) and reads the image locally. Recognition takes roughly 10–30 seconds depending on image size — larger images take longer. You can watch the progress bar move through loading the engine, loading the English language data, and warming up the recognizer.",
  },
  {
    q: "What exactly do I get back?",
    a: "Plain editable text in a text box — not a file download. The result shows a live character count and word count underneath, and a Copy text button puts the cleaned text on your clipboard. Fix any misread words in the box first, then copy; the tool never saves what you typed.",
  },
  {
    q: "Which languages are supported?",
    a: "English only, for now. Clear printed English text — screenshots, documents, signs, book pages — gives the best results, including common Latin characters, numbers, and punctuation.",
  },
  {
    q: "Why is some text misread?",
    a: "OCR is best with sharp, high-contrast printed text. It struggles with handwriting, stylized fonts, blurry photos, rotated text, and busy backgrounds. Similar-looking characters get mixed up most often — 0 and O, 1 and lowercase l and capital I — so always proofread the result before pasting it anywhere important.",
  },
  {
    q: "Is there a file size limit?",
    a: "Yes: images must be under 20 MB, so the browser stays responsive while the engine works. Anything larger is rejected with a message telling you the file's size. There is no limit on how many images you can process, one at a time.",
  },
  {
    q: "Is my image uploaded anywhere?",
    a: "No. Both the OCR engine download (from a public CDN) and the recognition itself happen on your device — your image never leaves your browser and nothing is stored. The only network traffic is fetching the engine itself on the first run.",
  },
  {
    q: "What if the OCR fails completely?",
    a: "The most common cause is the first-run engine download being blocked — the tool needs an internet connection to fetch Tesseract the first time, even though recognition itself is local. Check your connection and try again; if the image is very dark, blurry, or sideways, straighten and brighten it first and re-upload.",
  },
];

export default function ImageToTextPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Image to Text", path: "/tools/image-to-text" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Image to Text" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Image to Text <em>OCR</em> Online
            </>
          }
          tagline="A free image to text OCR tool: pull editable text out of photos, screenshots, and scans — right in your browser."
        />

        <ImageToTextClient />
        <PrivacyNote>
          Everything runs 100% in your browser — the OCR engine and your image never touch our
          servers, and nothing is stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Image to Text OCR</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Image to text OCR reads the words inside your pictures and hands them back as editable text. Upload a photo, screenshot, or scanned page to this free online tool and the Tesseract recognition engine — running entirely in your browser — extracts the English text into a box you can edit, with a live character and word count and a one-click Copy text button. The first run downloads the engine itself (about 10 MB, cached in your browser afterwards); recognition then takes roughly 10–30 seconds depending on image size, with a progress bar narrating each stage.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Accuracy depends on the source: crisp, high-contrast printed text on a clean background extracts almost perfectly, while blurry photos, decorative fonts, and cluttered backgrounds produce more errors — photograph documents straight-on in good light, and always proofread important passages, because lookalike characters like 0/O and 1/l/I are the classic mix-ups. Because the OCR runs on your device, your images are never uploaded anywhere, which makes this safe for documents you would not send to a server. More tools in the same family live in the <a href="/image-tools">image tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When not to use this tool:</strong> if your text is inside a PDF rather than an image, do not screenshot every page — use <a href="/tools/pdf-to-word-converter">PDF to Word Converter</a> for text-based PDFs, or <a href="/tools/pdf-to-word-ocr">PDF to Word OCR</a> for scanned ones. And if the writing is handwritten, this tool will struggle: neat handwriting is a much harder problem than print, and no setting here fixes that.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this OCR <em>handles</em></>}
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
              t: "Input: any image under 20 MB",
              d: "Photos, screenshots, and scans in any image format. Files over 20 MB are rejected with a message showing the file's size, so the browser stays responsive.",
            },
            {
              t: "Language: English only",
              d: "Printed English text, including common Latin characters, numbers, and punctuation. Other languages are not supported yet.",
            },
            {
              t: "Output: editable text",
              d: "The result lands in an editable box with live character and word counts — fix misreads, then copy the clean text with one click. No file is downloaded.",
            },
            {
              t: "First run downloads the engine",
              d: "Tesseract (about 10 MB) downloads from a public CDN on the first run and is cached afterwards. Recognition itself is local and takes roughly 10–30 seconds per image.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>editable text</em></>} />
        <Steps
          steps={[
            {
              title: "Upload an image",
              text: "Drag and drop a photo, screenshot, or scan — or click to browse. Clear, high-contrast text reads best.",
            },
            {
              title: "Extract the text",
              text: "Press Extract text. The OCR engine loads (about 10 MB on first run) and reads your image in 10–30 seconds.",
            },
            {
              title: "Edit and copy",
              text: "The result lands in an editable box. Fix any misreads, then copy the clean text with one click.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When OCR <em>helps</em></>}
          sub="Retyping is the slow way."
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
              t: "Quote a textbook page",
              d: "A student needs two paragraphs from a library book for an essay. She photographs the page straight-on, extracts the text, fixes one misread character, and pastes an accurate quote with its citation.",
            },
            {
              t: "Rescue an error message",
              d: "A support agent's customer sends a screenshot of an error dialog instead of the text. The agent extracts the exact error string and pastes it into the ticket — no guessing at spelling, no retyping.",
            },
            {
              t: "Digitize a whiteboard",
              d: "After a planning meeting, a team lead photographs the whiteboard full of action items and turns the photo into an editable list she can assign and share in minutes.",
            },
            {
              t: "Reuse a printed notice",
              d: "A shopkeeper wants the wording of a supplier's printed price notice in a WhatsApp message. One photo and one copy-paste later, the exact prices go out to customers — typed once, correctly.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>OCR <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["pdf-to-word-ocr", "qr-scanner", "word-counter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
