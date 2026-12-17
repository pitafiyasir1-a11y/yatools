import CompressPdfClient from "./ToolClient";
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
  slug: "compress-pdf",
  name: "Compress PDF",
  tagline: "Shrink PDF file size by cleaning up its structure.",
  description:
    "Reduce PDF file size with honest structural compression: removes unused objects and strips metadata. Runs in your browser, free.",
  category: "Screenshots & PDF",
  keyword: "compress pdf online free",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["merge-pdf", "split-pdf", "image-to-pdf"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Compress PDF — YATools",
    url: `${SITE.url}/tools/compress-pdf`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Compress PDF file size free online with honest structural compression — remove bloat, strip metadata, keep quality. Fully private and in-browser. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Compress PDF Online Free - Reduce PDF File Size Fast",
  description:
    "Compress PDF file size free online with honest structural compression — remove bloat, strip metadata, keep quality. Fully private and in-browser. Try it now!",
  path: "/tools/compress-pdf",
  keywords: [
    "compress pdf online free",
    "compress PDF",
    "reduce PDF size",
    "shrink PDF",
    "PDF compressor",
    "compress pdf to 100kb",
    "compress pdf to 200kb",
    "pdf compressor to 200kb",
    "compress pdf without losing quality",
    "compress pdf file size online free",
  ],
});

const faqs = [
  {
    q: "What exactly does this compressor remove?",
    a: "Two things, and only two things. First, dead weight inside the file: unused objects such as deleted pages, old revisions, and orphaned fonts, which the rebuild drops while repacking the rest into compressed object streams. Second, embedded metadata — title, author, subject, keywords, producer, creator, and both dates — all blanked or reset. Images and text are never touched.",
  },
  {
    q: "How do I know how much it saved?",
    a: "The tool shows you the original size, the new size, and the percentage saved right on the page — before you download anything. If the result is barely smaller, you can simply keep your original; nothing is downloaded until you choose to.",
  },
  {
    q: "Can I compress a PDF to 100KB or 200KB?",
    a: "Sometimes — it depends on what is inside the file. This tool removes unused objects and metadata without touching images or text, so a bloated text PDF can drop under 100KB or 200KB, but a scanned PDF (mostly page photos) barely shrinks and no honest tool can promise an exact size. Drop your file in and check the before/after size shown on the page before downloading. Still over your limit? Split the PDF into parts, or compress the images first with the Image Compressor and rebuild the PDF.",
  },
  {
    q: "Why did my scanned PDF barely shrink?",
    a: "Scanned pages are photographs, and almost all of their size is JPEG-compressed image data. Structural cleanup cannot touch that data, and this tool deliberately never recompresses images — doing so silently would trade away quality.",
  },
  {
    q: "Which PDFs shrink the most?",
    a: "Text-heavy files exported by word processors and report generators, which tend to carry leftover editing data and uncompressed internal structures. A cleanly exported PDF that is already tight may save only a few percent or nothing at all — a correct result, not a failure.",
  },
  {
    q: "Will compression change how my PDF looks or prints?",
    a: "No. Pages are never re-rendered, downsampled, or re-encoded — the text, fonts, images, and layout come out pixel-identical. The only visible difference is in the file's properties dialog, where the author and creation date are now blank. If the tool reports 0% saved, your pages are untouched either way.",
  },
  {
    q: "Is there a file size limit, and what about password-protected PDFs?",
    a: "No stated size limit — the practical cap is your device's memory, and very large files may take a while. Password-protected PDFs are rejected outright, because the browser cannot read their contents; unlock the file first with a password you know, then compress the unlocked copy.",
  },
  {
    q: "Does compressing strip anything I might need later?",
    a: "It strips metadata, so if the author name or creation date matters — for example in an archived legal document — keep the original and use the compressed copy only for sending. The document's content and page order are preserved.",
  },
];

export default function CompressPdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/compress-pdf" },
          { name: "Compress PDF", path: "/tools/compress-pdf" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Compress PDF" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Compress <em>PDF</em> Online
            </>
          }
          tagline="A free PDF compressor: shrink file size with honest structural compression — unused objects removed, metadata stripped."
        />

        <CompressPdfClient />
        <PrivacyNote>
          Compression runs on your device with pdf-lib. Nothing is uploaded, stored, or seen by anyone but you.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Compress PDF</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A PDF compressor shrinks bloated documents so they email cleanly and upload without errors. Drop a PDF into this free online tool and it rebuilds the file through pdf-lib&apos;s object model: dead objects such as deleted pages, old revisions, and orphaned fonts are dropped, the remaining objects are packed into compressed streams, and the embedded metadata — title, author, subject, keywords, producer, creator, and both dates — is blanked or reset. All of it happens in your browser; your document is never uploaded anywhere.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Here is the honest part most compressors skip: results depend entirely on what is inside the file. Text-heavy PDFs exported from Word or a report generator often shrink noticeably, while already-optimized PDFs save little and scanned PDFs — really just stacks of page photographs — barely budge, because their bulk is compressed image data this tool deliberately never touches. Your text and layout stay pixel-identical either way, and the tool shows the original size, the new size, and the exact percentage saved. Our guide on <a href="/blog/how-to-compress-pdf-online-free">how to compress a PDF online free</a> walks through the same steps, and the full set lives in the <a href="/pdf-tools">PDF tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When not to use this tool:</strong> if your file is mostly scanned images, this compressor will barely move the needle — and if you need several PDFs combined into one first, compressing each separately wastes the effort. Merge the files with <a href="/tools/merge-pdf">Merge PDF</a> and then compress the single result, and for image-heavy files use <a href="/tools/image-compressor">Image Compressor</a> on the images before they become a PDF.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Honest limits"
          title={<>What it does — and <em>doesn't</em></>}
          sub="No magic-ratio claims. Here's the truth about PDF compression."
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
              t: "Removes unused objects",
              d: "PDFs accumulate dead objects — deleted pages, old revisions, orphaned fonts. The rebuild drops them and repacks the rest into compressed object streams, which can noticeably shrink sloppy files.",
            },
            {
              t: "Strips metadata",
              d: "Title, author, subject, keywords, producer, and creator are blanked, and both dates are reset. Small savings, but a real privacy bonus when sharing a document beyond its original audience.",
            },
            {
              t: "Shows the exact saving",
              d: "Original size, new size, and percentage saved are displayed on the page before you download. If it saved 0%, you see 0% — and can keep the original.",
            },
            {
              t: "Never touches images",
              d: "Scanned PDFs barely change, because their size is compressed image data and this tool never recompresses images. Quality is fully preserved — nothing is downsampled or re-encoded.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>smaller files</em></>} />
        <Steps
          steps={[
            {
              title: "Choose one PDF",
              text: "Pick the PDF you want to shrink. It stays on your device — the tool reads it locally in your browser, and non-PDF files are rejected.",
            },
            {
              title: "Run the compression",
              text: "The PDF is rebuilt with packed object streams and its metadata is stripped. This takes seconds, even for big files.",
            },
            {
              title: "Check the result",
              text: "See the exact before-and-after sizes and the percentage saved. If the savings are worth it, download the smaller file; if not, keep the original.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When compression <em>helps</em></>}
          sub="Slim files travel better."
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
              t: "Beat the 25 MB email cap",
              d: "A consultant's 28 MB project report keeps bouncing from Gmail. One compression pass trims it to 19 MB and the same email goes through without a Drive link.",
            },
            {
              t: "Pass a portal's upload limit",
              d: "A job portal caps uploads at 5 MB and a candidate's 7 MB portfolio PDF is rejected. Compressing it drops the file under the cap.",
            },
            {
              t: "Clean metadata before sharing",
              d: "A lawyer sends a draft contract outside the firm and does not want the original author's name and editing dates travelling with it — compression strips that metadata.",
            },
            {
              t: "Shrink a bloated export",
              d: "A 40-page report exported from a reporting tool is 12 MB of leftover revisions and dead objects. Rebuilding it structurally brings it down to a size that opens instantly on an old phone.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Compress PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["merge-pdf", "split-pdf", "image-to-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
