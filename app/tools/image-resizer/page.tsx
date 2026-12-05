import ImageResizerClient from "./ToolClient";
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

const tool = toolBySlug("image-resizer")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Image Resizer — YATools",
    url: `${SITE.url}/tools/image-resizer`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Resize images to exact dimensions free online — set width and height with aspect-ratio lock, preview live, and download instantly. No sign-up. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Image Resizer - Resize Photos to Exact Size Free Online",
  description:
    "Resize images to exact dimensions free online — set width and height with aspect-ratio lock, preview live, and download instantly. No sign-up. Try now!",
  path: "/tools/image-resizer",
  keywords: [
    "resize image online free",
    "image resizer",
    "resize photo",
    "change image dimensions",
    "photo resizer",
  ],
});

const faqs = [
  {
    q: "What does the aspect-ratio lock do?",
    a: "When the lock is on, changing the width automatically adjusts the height (and vice versa) to keep the original proportions — so your image never gets stretched or squashed. Turn it off to set any width and height freely.",
  },
  {
    q: "Is there a maximum size?",
    a: "Each side is capped at 8,000 pixels. Beyond that, browser canvas rendering gets slow and memory-hungry, so the tool politely asks you to pick a smaller size. 4K (3840 × 2160) presets are fully supported.",
  },
  {
    q: "Does resizing reduce file size?",
    a: "Usually, yes — fewer pixels generally means a smaller file, especially with JPG or WebP output. The tool shows a live output-size estimate before you download, so there are no surprises. Pair it with the Image Compressor if you need the smallest possible file.",
  },
  {
    q: "Will upscaling make my image look better?",
    a: "No. Enlarging an image beyond its original dimensions just stretches existing pixels — it adds no new detail, so it can look softer. The tool shows an honest note whenever you upscale. Resizing down is always safe; resizing up works best for small increases and clean graphics.",
  },
  {
    q: "How accurate is the live preview?",
    a: "Pixel-accurate. The preview is the actual resized image rendered in your browser — the same render the download uses — so what you see is exactly what you get, including the file-size estimate.",
  },
  {
    q: "What presets are available?",
    a: "Three groups: Screen (HD 1280 × 720, Full HD 1920 × 1080, 4K 3840 × 2160), Social (Instagram post 1080 × 1080, Instagram story 1080 × 1920, link preview 1200 × 630), and Web (blog 800 × 600, avatar 512 × 512). One click fills in both dimensions.",
  },
  {
    q: "Are my photos uploaded anywhere?",
    a: "Never. The whole resize happens in your browser with the canvas API — your images are never sent to a server, stored, or tracked.",
  },

];

export default function ImageResizerPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/image-resizer" },
          { name: "Image Resizer", path: "/tools/image-resizer" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Image Resizer" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Image <em>Resizer</em> Online
            </>
          }
          tagline="A free image resizer: set exact width and height — with aspect-ratio lock — and download your resized image instantly."
        />

        <ImageResizerClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your images are never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Image Resizer</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An image resizer changes a photo's dimensions to exactly what you need — and this one tells you the truth about the result before you download it. Type the target width and height, or tap a preset from the Screen, Social, or Web groups: Full HD 1920 × 1080, 4K 3840 × 2160, an Instagram post at 1080 × 1080, a story at 1080 × 1920, a link preview at 1200 × 630, a blog image at 800 × 600, or an avatar at 512 × 512. The aspect-ratio lock keeps your photo from stretching — change the width and the height follows — and the live preview shows the original next to the resized result, with the scale percentage and a file-size estimate. Our guide <a href="/blog/resize-image-online-free">how to resize an image online</a> covers the same workflow.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Resizing runs entirely in your browser on the canvas API, with high-quality smoothing, so your photos stay private. You choose the output format — PNG, JPG, or WebP — with a quality slider for JPG and WebP (85% by default); PNG is lossless and ignores the slider. One honest note: shrinking a large photo down always looks great, but enlarging a small one cannot invent detail — upscaling past the original size softens the image, and the tool says so plainly whenever you do it. Each side is capped at 8,000 pixels, which covers every screen and social size with room to spare. See the rest of our <a href="/image-tools">image tools</a> for what comes next — compressing, cropping, or converting the resized file.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the dimensions are already right and only the file is too big, resizing will not help — <a href="/tools/image-compressor">Image Compressor</a> shrinks the file while keeping the same width and height. And if you need to cut part of the picture out rather than scale the whole thing, <a href="/tools/image-cropper">Image Cropper</a> is the tool for that job.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>resize</em></>}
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
              d: "Any image your browser can open — JPG, PNG, WebP, and more. The tool shows the original dimensions the moment you drop the file in.",
            },
            {
              t: "Output formats",
              d: "PNG, JPG, or WebP. JPG and WebP get a quality slider (85% by default); PNG is lossless, so the slider does not apply to it.",
            },
            {
              t: "Size cap",
              d: "Each side is capped at 8,000 pixels. 4K (3840 × 2160) presets are fully supported — the cap only bites on extreme poster-size outputs.",
            },
            {
              t: "Live feedback",
              d: "Side-by-side preview, scale percentage, and an output-size estimate before you download — plus an honest note if you are upscaling.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to the <em>perfect size</em></>} />
        <Steps
          steps={[
            {
              title: "Upload your image",
              text: "Drop any image onto the page. The tool shows its original dimensions so you know what you're starting from.",
            },
            {
              title: "Set new dimensions",
              text: "Type exact width and height, or hit a preset — Full HD, 4K, Instagram post and story, link previews, avatars. The resized preview updates live next to the original with an exact file-size estimate.",
            },
            {
              title: "Download",
              text: "Pick PNG, JPG, or WebP output (with a quality slider for JPG/WebP) and grab the resized file. If you're upscaling past the original, the tool says so honestly before you commit.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Good to know"
          title={<>Sizes that <em>just work</em></>}
          sub="Common dimensions people actually need — all available as presets."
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
              t: "1920 × 1080 — Full HD",
              d: "The classic 16:9 size for YouTube thumbnails, slides, and desktop wallpapers. Sharp enough for most screens without bloating the file.",
            },
            {
              t: "1080 × 1080 — Instagram square",
              d: "The standard square post size for Instagram and Facebook. With the lock on, a square crop of any photo resizes cleanly to this.",
            },
            {
              t: "1200 × 630 — link previews",
              d: "The Open Graph size used by Facebook, X, and LinkedIn link cards. Set this as your og:image for crisp social shares.",
            },
            {
              t: "800 × 600 — web-friendly",
              d: "A sensible size for in-article images and thumbnails — big enough to look good, small enough to load fast on mobile data.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>Typical <em>use cases</em></>}
          sub="Four everyday jobs where exact pixels matter."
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
              t: "Blog hero from a phone photo",
              d: "A blogger's phone photo is 4032 × 3024 — far too big for a hero image. Lock on, set width to 1200, height follows at 900, download as JPG at 85% — the page loads in a flash.",
            },
            {
              t: "Marketplace square photos",
              d: "A seller lists a phone case and the marketplace wants square photos. With the lock on, the 1080 × 1080 Instagram-post preset turns every shot into a matching square in seconds.",
            },
            {
              t: "Link preview that actually looks sharp",
              d: "A writer's article shared with a blurry thumbnail. Resize the cover image to the 1200 × 630 link-preview preset and set it as the og:image — Facebook, X, and LinkedIn all show a crisp card.",
            },
            {
              t: "One avatar, every app",
              d: "A freelancer wants the same headshot on Fiverr, LinkedIn, and WhatsApp. The 512 × 512 avatar preset gives one square file that fits all three profile circles without re-cropping.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Image resizer <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-compressor", "image-cropper", "image-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
