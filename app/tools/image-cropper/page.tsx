import ImageCropperClient from "./ToolClient";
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
  slug: "image-cropper",
  name: "Image Cropper",
  tagline: "Crop image online free — drag to select any size.",
  description:
    "Crop image online free: drag to select the exact area, lock aspect ratios like 1:1 or 16:9, preview live, and download the full-resolution crop. No sign-up, no upload.",
  category: "Everyday Utilities",
  keyword: "crop image online free",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["image-resizer", "image-compressor", "mirror-image"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Image Cropper — YATools",
    url: `${SITE.url}/tools/image-cropper`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Crop image online free with drag-to-select — lock aspect ratios like 1:1 or 16:9, preview live, and download the full-resolution crop free. No sign-up. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Crop Image Online Free — Crop Photos to Any Size",
  description:
    "Crop image online free with drag-to-select — lock aspect ratios like 1:1 or 16:9, preview live, and download the full-resolution crop free. No sign-up, no upload. Try it now!",
  path: "/tools/image-cropper",
  keywords: [
    "crop image online free",
    "crop image online",
    "image cropper",
    "crop photo",
    "free image crop",
    "crop picture",
    "crop image online free no sign up",
  ],
});

const faqs = [
  {
    q: "How do I crop an image?",
    a: "Upload your photo, then click or tap and drag across the image to draw the crop box. You can start a new selection any time by dragging again. The live preview shows exactly what you'll download — no guessing about edges.",
  },
  {
    q: "Can I crop to a specific aspect ratio?",
    a: "Yes. Pick Free for any shape, or lock to 1:1 (square, great for profile pictures), 4:3 (classic photo), or 16:9 (widescreen). Locked ratios reshape the selection as you drag, so the box can never drift off-ratio.",
  },
  {
    q: "Will the cropped image lose quality?",
    a: "No. The crop is cut from the original pixels at full resolution — only the area outside your selection is discarded. Nothing is resized or recompressed beyond your chosen PNG or JPG format, and JPG downloads are encoded at 92% quality.",
  },
  {
    q: "Can I crop a photo into a circle?",
    a: "Crops here are rectangular, which is what every platform expects for uploads. For a circular profile picture, crop a square 1:1 first — most apps mask it into a circle automatically.",
  },
  {
    q: "Does it work on phones and tablets?",
    a: "Yes. The selection box supports both mouse and touch, so you can drag with a finger on mobile and get the same live preview and download as on a desktop.",
  },
  {
    q: "My photo is very wide — is the preview the real size?",
    a: "The editor scales wide photos down to 680 pixels wide so they fit your screen, but the crop itself is cut from the full-resolution original — the selection is tracked in original-image pixels, so the download is as sharp as the source.",
  },
  {
    q: "Is my image uploaded anywhere when I crop it?",
    a: "No. Cropping happens entirely in your browser with the canvas engine — your image never leaves your device and nothing is stored.",
  },

];

export default function ImageCropperPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Image Cropper", path: "/tools/image-cropper" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Image Cropper" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Image <em>Cropper</em> Online
            </>
          }
          tagline="A free image cropper: drag to select exactly what to keep — aspect-ratio locks, live preview, full-resolution download."
        />

        <ImageCropperClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your image is never uploaded, processed, or
          stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Image Cropper</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An image cropper lets you cut away everything you do not want and keep exactly the frame you do. To crop image online free, upload a photo to this tool and drag a selection box over the area to keep — lock the aspect ratio to 1:1 for a profile picture, 16:9 for a video thumbnail, or 4:3 for a classic print, then download the crop at full resolution. The step-by-step version with screenshots is in our guide, <a href="/blog/crop-image-online-free-no-sign-up">crop image online free, no sign-up</a>, and the rest of the editing set is in the <a href="/image-tools">image tools</a> collection.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The live preview shows precisely what the download will contain, so there is no guesswork about edges. Because cropping here simply selects pixels from your original, the kept area loses no quality — the editor may scale a wide photo down to 680 pixels wide to fit your screen, but the crop is cut from the full-resolution source. It works smoothly on phones and tablets too, with touch-friendly dragging. Your images never leave your device: the entire crop happens in the browser.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: cropping throws pixels away — it can never make a photo smaller while keeping the whole scene. If you want the entire picture, just at fewer pixels or a smaller file, use the <a href="/tools/image-resizer">Image Resizer</a> instead, which scales the full frame down without cutting anything off.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What cropping <em>keeps</em> — and what it cuts</>}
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
              d: "Any image your browser can open — PNG, JPG, WebP, GIF, BMP. There is no stated file-size limit; very large images just use more browser memory while you drag the selection.",
            },
            {
              t: "Aspect ratios",
              d: "Four locks: Free (any shape), 1:1 square, 4:3 classic, and 16:9 widescreen. A locked ratio reshapes the selection as you drag, so it can never drift off-ratio.",
            },
            {
              t: "Output",
              d: "PNG for a lossless crop, or JPG re-encoded at 92% quality for a smaller file. Crops are rectangular only — there is no circle crop.",
            },
            {
              t: "Full resolution",
              d: "The editor display scales wide photos to 680 pixels wide, but the selection is tracked in original-image pixels — the download is cut from the full-resolution source, not the preview.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>clean crop</em></>} />
        <Steps
          steps={[
            {
              title: "Upload your photo",
              text: "Drag and drop any image or click to browse. It opens in the crop editor with the full image pre-selected.",
            },
            {
              title: "Drag your selection",
              text: "Click or touch and drag to draw the crop box. Lock 1:1, 4:3, or 16:9 for exact ratios, and watch the live preview.",
            },
            {
              title: "Download the crop",
              text: "Hit Crop & download to save just your selection as PNG or JPG — cut from the original at full resolution.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When <em>cropping</em> helps</>}
          sub="Cut the clutter, keep the subject."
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
              t: "A seller isolating a product",
              d: "A handmade-soap seller photographs a bar on a cluttered kitchen table. She crops tight around the soap, cutting out the dishes and the drying rack — and the listing photo suddenly looks like a shop, not a kitchen.",
            },
            {
              t: "A job seeker's LinkedIn headshot",
              d: "The only good photo of a graduate is a group shot from a farewell dinner. He crops a 1:1 square around his own face, and the result is a clean profile picture — no one else in the frame.",
            },
            {
              t: "A YouTuber's thumbnail frame",
              d: "A creator pauses a video on the one expressive frame and crops it to 16:9, cutting the boom mic out of the top corner. The thumbnail now matches the video frame exactly, with no black bars.",
            },
            {
              t: "A student's timetable screenshot",
              d: "A class group chat keeps getting a full-screen screenshot of a timetable app. One student crops it to just the exam-week table and sends that — everyone can read it without pinching to zoom.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Cropping <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-resizer", "image-compressor", "mirror-image"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
