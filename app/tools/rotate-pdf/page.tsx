import RotatePdfClient from "./ToolClient";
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
  slug: "rotate-pdf",
  name: "Rotate PDF",
  tagline: "Rotate all or selected PDF pages 90°, 180°, or 270°.",
  description:
    "Rotate PDF online free: fix sideways or upside-down pages — rotate every page or just the ones you pick, in your browser.",
  category: "Screenshots & PDF",
  keyword: "rotate pdf online free",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["merge-pdf", "split-pdf", "compress-pdf"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Rotate PDF — YATools",
    url: `${SITE.url}/tools/rotate-pdf`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Rotate PDF online free — fix sideways or upside-down pages by 90, 180, or 270 degrees. Rotate all pages or just selected ones. Try it free right now!",
  };
}

export const metadata = pageMeta({
  title: "Rotate PDF Online Free - Fix Sideways Pages Instantly",
  description:
    "Rotate PDF online free — fix sideways or upside-down pages by 90, 180, or 270 degrees. Rotate all pages or just selected ones. Try it free right now!",
  path: "/tools/rotate-pdf",
  keywords: [
    "rotate pdf online free",
    "rotate PDF",
    "fix sideways PDF",
    "rotate PDF pages",
    "PDF rotator",
  ],
});

const faqs = [
  {
    q: "How do I rotate a PDF?",
    a: "Upload the PDF, choose “All pages” or type the pages you want (like 1, 3, 5-8), then click 90° clockwise, 90° counter-clockwise, or 180°. Download the corrected file — done in seconds.",
  },
  {
    q: "Can I rotate only some pages?",
    a: "Yes. Pick “Choose pages” and type page numbers and ranges, e.g. 2, 5-7. Only those pages rotate; the rest stay exactly as they were.",
  },
  {
    q: "Does rotation reduce quality?",
    a: "No. Rotation just changes each page's orientation flag — no recompression, no re-rendering. Text, images, and layout are byte-for-byte identical, only turned.",
  },
  {
    q: "What if different pages need different directions?",
    a: "Rotate in a few passes: fix the pages that need 90° clockwise first and download, then upload the corrected file and rotate the pages that need the other direction. Rotations stack, so two 90° clicks equal 180°.",
  },
  {
    q: "My scanned pages came out sideways. Will this fix them?",
    a: "That's exactly what this is for. Scanners often save pages in the wrong orientation; rotate them once and save a corrected copy. (If every page needs a different direction, rotate in a few passes.)",
  },
  {
    q: "Is it free, and is my file private?",
    a: "Completely free — no sign-up, no watermark, no limits. Rotation happens in your browser with pdf-lib, so your PDF never leaves your device.",
  },
  {
    q: "What if my PDF is password-protected?",
    a: "Encrypted PDFs can't be processed by the browser, so they're rejected. Open the file with its password and save an unlocked copy first, then rotate.",
  },

];

export default function RotatePdfPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/rotate-pdf" },
          { name: "Rotate PDF", path: "/tools/rotate-pdf" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Rotate PDF" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Rotate <em>PDF</em> Online
            </>
          }
          tagline="A free PDF rotator: fix sideways or upside-down pages — rotate all pages or just the ones you pick."
        />

        <RotatePdfClient />
        <PrivacyNote>
          Rotation runs on your device with pdf-lib. Your PDF never leaves your browser.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Rotate PDF</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Rotating a PDF fixes pages that came out sideways or upside-down — the classic scanned-document problem. Upload your PDF to this free online tool, rotate every page or just the selected ones by 90° clockwise, 90° counter-clockwise, or 180°, and download the corrected file. Rotations stack — two 90° clicks equal 180° — and you can target individual pages with numbers and ranges like 1, 3, 5-8 when only a few scans went wrong. Offices fix sideways scans before archiving, students straighten photographed notes, and anyone receiving a landscape-trapped document gets it readable in seconds. Our guide <a href="/blog/rotate-pdf-free">how to rotate a PDF free</a> shows the same fix on a real file.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Rotation here is lossless: pages are turned at the document level with pdf-lib, changing only each page's orientation flag rather than re-rendering anything, so text stays razor sharp and file size barely changes. If every page needs a different direction, rotate in a few passes — fix one set of pages, download, and rotate the next set. Everything runs in your browser, so your documents are never uploaded, and password-protected PDFs must be unlocked first, since the tool will not bypass document security. It sits with the rest of our <a href="/pdf-tools">PDF tools</a> for whatever the document needs next.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the problem is unwanted pages rather than wrong angles, rotating changes nothing — <a href="/tools/split-pdf">Split PDF</a> pulls out the pages you actually need. And rotation cannot fix a page whose text is itself upside-down inside the scan; it only turns the whole page, so a mis-scanned page still needs a fresh scan.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>rotate</em></>}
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
              d: "Any .pdf your browser can load. Password-protected files are rejected — remove the password first.",
            },
            {
              t: "Rotation angles",
              d: "90° clockwise, 90° counter-clockwise, or 180° upside-down. Rotations add up: two 90° clicks equal 180°.",
            },
            {
              t: "Page selection",
              d: "Rotate everything at once, or type specific pages like 1, 3, 5-8. Bad or out-of-range entries are rejected with a clear message.",
            },
            {
              t: "Quality",
              d: "Lossless — rotation changes orientation metadata only. No recompression, no quality loss, ever.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>straight pages</em></>} />
        <Steps
          steps={[
            {
              title: "Upload your PDF",
              text: "Choose the PDF with wrongly-oriented pages. The tool reads it locally and shows the page count.",
            },
            {
              title: "Pick pages & direction",
              text: "Rotate all pages at once, or select specific ones. Click 90°, counter-clockwise, or 180° — rotations stack.",
            },
            {
              title: "Download the fixed PDF",
              text: "Save the corrected file. Pages keep full quality because rotation never recompresses anything.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When rotation <em>helps</em></>}
          sub="Sideways scans happen to everyone."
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
              t: "Fix scanned documents",
              d: "An office assistant scans a 30-page contract and every page lands sideways. One 90° clockwise rotation on all pages, and the file reads normally for archiving.",
            },
            {
              t: "Mixed-orientation reports",
              d: "A student's report has three landscape charts mixed into portrait pages. She rotates just pages 8, 12, and 15 so the whole document reads in one flow.",
            },
            {
              t: "Phone photos to PDF",
              d: "A field worker photographs site notes in landscape and the PDF export turns them portrait. Rotate the affected pages 90° before sending the report to the office.",
            },
            {
              t: "Presentation handouts",
              d: "A trainer's wide slides were saved as portrait pages in a handout PDF. Rotating them back to landscape lets them print at full size instead of shrunk.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Rotate PDF <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["merge-pdf", "split-pdf", "compress-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
