import MergePdfClient from "./ToolClient";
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
  slug: "merge-pdf",
  name: "Merge PDF",
  tagline: "Merge PDF on iPhone: combine PDFs into one, in your chosen order — no app needed.",
  description:
    "Merge PDF on iPhone free: combine multiple PDF files into one document right in Safari — no app, no sign-up, nothing uploaded. Files merge in the order you choose.",
  category: "Screenshots & PDF",
  keyword: "merge pdf on iphone",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["split-pdf", "compress-pdf", "rotate-pdf"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Merge PDF — YATools",
    url: `${SITE.url}/tools/merge-pdf`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Merge PDF on iPhone free — combine multiple PDFs into one document in your chosen order, right in Safari. In-browser, private, no app or sign-up needed. Try it free right now!",
  };
}

export const metadata = pageMeta({
  title: "Merge PDF on iPhone Free — Combine PDF Files Online",
  description:
    "Merge PDF on iPhone free — combine multiple PDFs into one document in your chosen order, right in Safari. In-browser, private, no app or sign-up needed. Try it free right now!",
  path: "/tools/merge-pdf",
  keywords: [
    "merge pdf online free no sign up",
    "merge pdfs into one file",
    "merge pdf files free",
    "merge pdf on iphone",
    "merge pdf online free",
    "merge PDF",
    "combine PDF",
    "join PDF files",
    "PDF merger",
  ],
});

const faqs = [
  {
    q: "How many PDFs do I need to merge?",
    a: "At least two — the merge button stays off until you have added a second file, because there is nothing to combine with a single PDF. There is no upper cap in the tool itself, but each file is held in browser memory, so merging dozens of very large files at once can stall; combine them in smaller batches and then merge the results.",
  },
  {
    q: "What is the merged file called, and how do I know it worked?",
    a: "The download is named merged.pdf, and the tool tells you the total page count of the combined document before you download it — so you can check at a glance that, say, a 4-page resume and a 6-page certificate set really became one 10-page file.",
  },
  {
    q: "Does merging change page sizes or quality?",
    a: "No. Pages are copied into the new document exactly as they were — each page keeps its own size, text, images, and layout, because merging rearranges pages rather than re-rendering them.",
  },
  {
    q: "Can I remove a file after adding it, or add the same file twice?",
    a: "Yes to both. Every file in the list has a remove (×) button, and there is no duplicate check — adding the same PDF twice puts its pages in twice.",
  },
  {
    q: "What if one of my PDFs is password-protected?",
    a: "It is rejected by name: the tool reports that the file is password-protected and stops the merge, because the browser cannot read its pages. Open the file in your PDF reader with the password and save a copy without one, then merge the unlocked copy. The tool never tries to bypass document security.",
  },
  {
    q: "Why does merging feel slow the first time?",
    a: "The PDF engine (pdf-lib, about 1 MB) is downloaded only when you press merge, not when the page loads — so the first merge takes a moment longer while the engine arrives, and later merges in the same session are faster.",
  },
  {
    q: "Does merging work on my phone?",
    a: "Yes — it runs in any modern mobile browser, since everything happens on your device. On a small screen, use the arrow buttons beside each file instead of dragging. The result downloads as merged.pdf like any other file.",
  },
];

export default function MergePdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/merge-pdf" },
          { name: "Merge PDF", path: "/tools/merge-pdf" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Merge PDF" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Merge <em>PDF</em> Online
            </>
          }
          tagline="A free PDF merger for iPhone: combine multiple PDFs into one document in the exact order you choose — right in Safari, no app needed."
        />

        <MergePdfClient />
        <PrivacyNote>
          Files are merged on your device with pdf-lib. Nothing is uploaded, stored, or seen by anyone but you.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Merge PDF</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Merging PDFs takes several separate documents and binds them into one file, in the order you decide. Drop your PDFs into this free online tool, drag them into the right sequence — or nudge them with the arrow buttons — and download a single merged document. The result is always named merged.pdf, and the tool shows you its total page count so you can confirm nothing went missing. Because the merge copies pages rather than re-rendering them, every page keeps its original size, text, images, and layout exactly as it was.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The whole job happens inside your browser tab using pdf-lib, a real PDF engine that is loaded only when you press merge. Your files are never uploaded to a server, which is what makes this safe for contracts, bank statements, and identity documents you would never send to a random website. There is no file-count cap and no watermark — the practical limit is your browser&apos;s memory, so if a giant merge stalls, combine the files in smaller batches and merge those results. A step-by-step walkthrough is in our guide on <a href="/blog/merge-pdf-files-free">how to merge PDF files free</a>, and you can browse the rest of the set in the <a href="/pdf-tools">PDF tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When not to use this tool:</strong> merging only joins whole files — it cannot pull a few pages out of one PDF, shrink a file that is too big to email, or fix a sideways page. To extract pages, use <a href="/tools/split-pdf">Split PDF</a>; to shrink the result, use <a href="/tools/compress-pdf">Compress PDF</a>; to turn pages the right way up, use <a href="/tools/rotate-pdf">Rotate PDF</a>.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>merge</em></>}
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
              t: "Input: PDFs only",
              d: "Files must be .pdf — anything else is rejected by name with a clear error. Add files one at a time or several at once; each shows its name and size in the list.",
            },
            {
              t: "Output: one merged.pdf",
              d: "A single PDF with all pages preserved exactly — each page keeps its own size and layout. The tool reports the total page count before you download.",
            },
            {
              t: "Order is yours to set",
              d: "Drag files up and down, or use the arrow buttons beside each file — the top file becomes the first pages. A remove (×) button drops any file from the list.",
            },
            {
              t: "Encrypted files rejected",
              d: "Password-protected or corrupted PDFs stop the merge with a named error. Remove the password first (with the password you know), then merge the unlocked copy.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>one PDF</em></>} />
        <Steps
          steps={[
            {
              title: "Add at least two PDFs",
              text: "Click the button and pick your PDF files — two or more. Non-PDF files are rejected, and each accepted file appears in a numbered list with its size.",
            },
            {
              title: "Arrange the order",
              text: "Drag files up and down — or use the arrow buttons — until the list matches the order you want. Remove any file with its × button.",
            },
            {
              title: "Merge & download",
              text: "Hit the merge button. Your browser stitches the pages together, shows the total page count, and offers the combined file as merged.pdf.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When merging <em>helps</em></>}
          sub="One document beats a zip of five."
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
              t: "Visa applications",
              d: "An embassy portal accepts a single upload, so an applicant merges a passport scan, bank statements, and an employment letter — in the portal's required order — into one file.",
            },
            {
              t: "Job applications",
              d: "A graduate combines a two-page resume, a cover letter, and three certificate scans into one attachment, so the recruiter opens a single document instead of hunting through five files.",
            },
            {
              t: "Monthly expense packs",
              d: "A freelancer merges thirty receipt PDFs into one monthly pack for their accountant — one upload, one file to file away, instead of a folder of loose receipts.",
            },
            {
              t: "Lecture handouts",
              d: "A teacher joins the week's slide decks and worksheet PDFs into one handout pack, so students download and print a single document.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Merge PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["split-pdf", "compress-pdf", "rotate-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
