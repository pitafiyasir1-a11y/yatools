import BackgroundRemoverClient from "./ToolClient";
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

const tool = toolBySlug("background-remover")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Background Remover — YATools",
    url: `${SITE.url}/tools/background-remover`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Remove image backgrounds free online with on-device AI — upload a photo, erase the background in seconds, download a transparent PNG. Private. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Remove Background from Image Free — Background Remover",
  description:
    "Remove background from image free: upload a photo, erase the background with on-device AI in seconds, download a transparent PNG. Private — nothing uploaded.",
  path: "/tools/background-remover",
  keywords: [
    "remove background transparent png",
    "background remover ai free",
    "background remover online free",
    "remove background from image free",
    "remove background online free",
    "background remover",
    "remove background",
    "background eraser",
    "AI background remover",
    "photo background remover",
  ],
});

const faqs = [
  {
    q: "Can I remove the background from an image for free?",
    a: "Yes — upload any photo, the on-device AI erases the background, and you download a transparent PNG. It is free with no sign-up, no watermark, and nothing is ever uploaded: the AI runs entirely in your browser.",
  },
  {
    q: "How does this remove backgrounds without uploading?",
    a: "It runs a real neural network — the isnet_fp16 image-segmentation model from the @imgly/background-removal library — directly inside your browser using WebAssembly/WebGPU. The model detects the foreground subject and erases everything else, all on your device.",
  },
  {
    q: "Why does the first run take a while?",
    a: "The first run downloads the AI model (~84MB) to your browser — that's what the “Downloading AI model…” progress bar shows, and it needs an internet connection. Once cached, later removals start almost instantly. On a slow connection that first wait can take a couple of minutes — the price of a free tool with no server.",
  },
  {
    q: "Which browsers work best?",
    a: "Chromium-based browsers (Chrome, Edge, Brave, Arc) give the fastest results because they best support the hardware acceleration the model uses. Firefox and Safari generally work but can be slower. If you see a failure message, try a smaller image or switch to Chrome.",
  },
  {
    q: "What kind of images work best?",
    a: "Photos with a clear subject — people, products, pets — against a distinguishable background give the cleanest cutouts. Very busy backgrounds, fine hair wisps, or glass/transparency can leave rough edges that need manual touch-up.",
  },
  {
    q: "Can it remove the background from a video?",
    a: "No — this tool handles still images only (JPG, PNG, WebP). A video is thousands of frames, and the in-browser model processes one image at a time. Export a still frame from the video first, then remove its background here.",
  },
  {
    q: "Is my image really private?",
    a: "Yes. Your photo never leaves your device — no upload, no server, no logs. That's the whole point of doing the AI inference in the browser, and why the first-run model download is the only thing that ever touches the network.",
  },

];

const useCases = [
  {
    t: "A Daraz seller's product shots",
    d: "A seller photographing handmade soaps on her kitchen table strips the cluttered background from each shot, getting clean catalog-style images for her listings — no Photoshop subscription, no designer.",
  },
  {
    t: "A YouTuber's thumbnail cutout",
    d: "A gaming creator cuts himself out of a webcam still for a video thumbnail, then drops the transparent PNG over a bold graphic in his editor. The PNG keeps crisp edges on any backdrop he chooses.",
  },
  {
    t: "A job seeker's CV headshot",
    d: "A graduate turns a good photo from a family function into a crisp headshot with a transparent background, then layers it over her CV header — no studio visit, no plain-wall re-shoot.",
  },
  {
    t: "A teacher's worksheet stickers",
    d: "A tuition teacher cuts pictures of animals and objects out of photos to make WhatsApp-style stickers and worksheet cutouts for her young students, dropping each transparent PNG straight into Canva.",
  },
];

export default function BackgroundRemoverPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/word-counter" },
          { name: "Background Remover", path: "/tools/background-remover" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Background Remover" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Remove Background from Image <em>Free</em>
            </>
          }
          tagline="Remove background from image free — erase photo backgrounds with on-device AI, your image never leaves your browser."
        />

        <BackgroundRemoverClient />
        <PrivacyNote>
          Your image never leaves your device — the AI model runs entirely in your browser, and
          nothing is uploaded, stored, or logged.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Background Remover</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Remove background from image free with this AI tool: upload any photo and get a clean cutout with a transparent background — perfect for product listings, profile pictures, thumbnails, and design mockups. The AI is a real image-segmentation neural network (the isnet_fp16 model from the @imgly/background-removal library) that runs entirely on your device in the browser, which means your images are never uploaded to any server; even sensitive photos stay completely private.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            One honest warning: the first run is slow. The model is about 84MB, so the first removal downloads it once — on a slow connection that takes a couple of minutes — and only then does the removal run. After that it is cached and later removals start almost instantly. Results are best with clear subjects: portraits, products, pets, and vehicles against distinct backgrounds. Fine hair, fur wisps, and glass are the hardest cases for any automatic tool and may need a manual touch-up. Download the cutout as a PNG with full transparency, ready to drop onto any new background. Our guides to <a href="/blog/remove-image-background-free">removing image backgrounds free</a> and <a href="/blog/how-to-remove-background-from-images-with-ai">removing backgrounds with AI</a> walk through getting the cleanest cutout. Browse the <a href="/image-tools">image tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you only need the file smaller, background removal is the wrong job — use the <a href="/tools/image-compressor">Image Compressor</a> instead and keep your background. And if the photo is small and you need it bigger before cutting anything out, enlarge it first with the <a href="/tools/image-upscaler">AI Image Upscaler</a>, then remove the background.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>cut out</em></>}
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
              d: "JPG, PNG, or WebP photos up to ~10MB. Anything bigger is rejected with a message telling you to resize or compress it first — try the Image Compressor — and upload again.",
            },
            {
              t: "The AI model",
              d: "The isnet_fp16 model (~84MB, full quality) from @imgly/background-removal. It downloads once on your first run and is cached afterwards; that first run needs an internet connection, everything after it is pure local computation.",
            },
            {
              t: "Output",
              d: "A transparent-background PNG, ready to drop onto any new background in Canva or any editor. Compare the before and after side by side before you download.",
            },
            {
              t: "Browsers & speed",
              d: "Chromium browsers (Chrome, Edge, Brave) are fastest thanks to hardware acceleration; Firefox and Safari work but can be slower. The first run is the slow one — later removals start almost instantly.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>cutout</em></>} />
        <Steps
          steps={[
            {
              title: "Upload a photo",
              text: "Choose any JPG, PNG, or WebP up to ~10MB. It stays on your device — nothing is sent to a server.",
            },
            {
              title: "Remove the background",
              text: "The in-browser AI downloads once (~84MB, cached afterwards), then segments your subject. Watch honest progress: model download, then removal.",
            },
            {
              title: "Download the PNG",
              text: "Compare before and after side by side, then download a transparent-background PNG ready for any design tool.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>Where this <em>shines</em></>}
          sub="Four real situations where a one-click background cutout saves the day."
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
        <SectionHead label="FAQ" title={<>Background remover <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-compressor", "image-converter", "image-upscaler"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
