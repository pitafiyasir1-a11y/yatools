import InvertImageClient from "./ToolClient";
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
  slug: "invert-image",
  name: "Invert Image",
  tagline: "Flip any photo into its negative with one click.",
  description:
    "Invert image colors online for free. Upload a photo and flip every pixel to its opposite color — instant photo-negative effect, right in your browser.",
  category: "Everyday Utilities",
  keyword: "invert image colors online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["mirror-image", "image-cropper", "background-remover"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Invert Image Colors — YATools",
    url: `${SITE.url}/tools/invert-image`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Invert image colors free online — turn any photo into its negative with one click. Instant, private, in-browser processing, no sign-up needed. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Invert Image Colors - Free Photo Negative Effect Online",
  description:
    "Invert image colors free online — turn any photo into its negative with one click. Instant, private, in-browser processing, no sign-up needed. Try it now!",
  path: "/tools/invert-image",
  keywords: [
    "invert image colors online",
    "invert image",
    "photo negative effect",
    "negative image maker",
    "invert colors",
  ],
});

const faqs = [
  {
    q: "What does inverting an image do?",
    a: "Inverting maps every colour channel to its opposite: black becomes white, white becomes black, red becomes cyan, green becomes magenta, and blue becomes yellow. The result is the classic photographic negative — the same look film negatives have before they are printed.",
  },
  {
    q: "Will inverting reduce the quality of my image?",
    a: "The inversion itself loses nothing: it remaps colours at the original resolution, so dimensions and sharpness stay exactly the same. What matters is the format you download — PNG is lossless and keeps every inverted pixel exactly, while JPG re-encodes at 92% quality, which adds its usual mild compression.",
  },
  {
    q: "Does inverting twice restore my original photo?",
    a: "Yes — if you stay in PNG. Inverting maps every colour to its opposite, so a second inversion returns every pixel to its original value, pixel-perfect. With JPG there is a tiny catch: each JPG save re-compresses slightly, so a JPG round trip comes back extremely close but not bit-for-bit identical.",
  },
  {
    q: "Which image formats can I upload?",
    a: "Any image your browser can open — PNG, JPG, WebP, GIF, and BMP all work, because the tool accepts any browser-readable image. There is no stated file-size limit; very large images simply use more of your browser's memory while they invert.",
  },
  {
    q: "Should I download the inverted image as PNG or JPG?",
    a: "Choose PNG when you want a perfect, lossless copy — for printing, further editing, or inverting back later. Choose JPG when you want a smaller file for sharing online, messaging, or posting, where the mild compression at 92% quality won't be noticeable.",
  },
  {
    q: "Does inverting work on black-and-white photos?",
    a: "Yes, and the results are striking. Greyscale images invert cleanly into classic film-negative looks — dark skies turn white, white shirts turn black — which is why photographers use inversion to preview dramatic monochrome edits before committing to them.",
  },
  {
    q: "Does the inverted image ever leave my device?",
    a: "No. The inversion runs entirely in your browser using the canvas engine: the file is read, flipped, and downloaded locally. Nothing is uploaded, nothing is stored on a server, and no one else can see your photo.",
  },

];

export default function InvertImagePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Invert Image", path: "/tools/invert-image" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Invert Image" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Invert Image <em>Colors</em> Online
            </>
          }
          tagline="A free invert-image tool: turn any photo into its negative in one click — private, in-browser, instant."
        />

        <InvertImageClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your image is never uploaded, processed, or
          stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Invert Image Colors</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Inverting an image flips every pixel to its opposite colour — the photographic negative effect, like classic film before it is printed. Drop any picture into this free online tool and the inverted version appears instantly in a before-and-after viewer, right in your browser. Black turns white, red turns cyan, blue turns yellow, and a familiar photo becomes something strange and striking. A full walkthrough with examples lives in our guide, <a href="/blog/invert-image-online-free">invert image online free</a>, and more one-click edits sit in the <a href="/image-tools">image tools</a> collection.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The effect is a pure colour remap done with your browser's canvas engine, so nothing about the picture changes except its colours: same dimensions, same sharpness, same file. Download as PNG for a lossless copy or JPG for a smaller file, and because the whole operation runs on your device, your photos are never uploaded, stored, or seen by anyone but you. Invert the result a second time and — in PNG — you get the exact original back.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: inversion changes colours, not geometry. If your photo is the right colours but facing the wrong way — a backwards selfie, mirrored text — inverting will only make it stranger. Flip it instead with the <a href="/tools/mirror-image">Mirror Image</a> tool, which swaps left and right without touching a single colour.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What inversion <em>keeps</em> — and what it changes</>}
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
              d: "Any image your browser can open — PNG, JPG, WebP, GIF, BMP. There is no stated file-size limit; very large images just use more browser memory while they invert.",
            },
            {
              t: "Output: PNG",
              d: "Lossless. Every inverted pixel is preserved exactly, so a PNG can be inverted back to the pixel-perfect original.",
            },
            {
              t: "Output: JPG",
              d: "Smaller files, with the usual JPG trade-off: the download is re-encoded at 92% quality, so it carries mild compression.",
            },
            {
              t: "Reversible",
              d: "Inversion is its own undo. Invert an inverted PNG and you are back to the exact original — colours, dimensions, sharpness, all of it.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>negative</em></>} />
        <Steps
          steps={[
            {
              title: "Upload a photo",
              text: "Drag and drop any image (PNG, JPG, WebP, GIF, BMP) or click to browse. It opens instantly in the before/after viewer.",
            },
            {
              title: "Invert the colors",
              text: "Hit Invert colors and every pixel is flipped to its exact opposite — black to white, red to cyan, blue to yellow — at full resolution.",
            },
            {
              title: "Download it",
              text: "Pick PNG for a lossless copy or JPG for a smaller file, then download the negative to your device.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When <em>inversion</em> comes in handy</>}
          sub="The negative effect is more than a filter — people use it for real work."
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
              t: "A photography teacher's film-negative demo",
              d: "Before the class touches a darkroom, the teacher inverts a portrait on screen so students can see exactly what a film negative looks like — dark where the print will be light — and understand the process before handling chemicals.",
            },
            {
              t: "A designer's dark-mode preview",
              d: "A UI designer inverts a light-mode app screenshot to rough out how the same screens would read as a dark theme — checking contrast and hierarchy in seconds, before writing any CSS.",
            },
            {
              t: "A printmaker's cyanotype negative",
              d: "For a cyanotype or screen print, the artwork must be a negative. The printmaker inverts a black-and-white line drawing, prints it on transparency film, and exposes it — no photo editor needed.",
            },
            {
              t: "Night-time reading of scanned pages",
              d: "A student revising from bright white-background scans late at night inverts the pages to white text on black, which is far easier on tired eyes — and inverts them back before sharing the file with classmates.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Inversion <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["mirror-image", "image-cropper", "background-remover"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
