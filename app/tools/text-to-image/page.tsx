import TextToImageClient from "./ToolClient";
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
  slug: "text-to-image",
  name: "Text to Image",
  tagline: "Turn words into shareable typography posters.",
  description:
    "Free text to image generator. Design typography posters with 8 pro templates, neon glow, 3D depth, custom fonts, colors, gradients and textures — 6 canvas sizes — and download as PNG.",
  category: "Everyday Utilities",
  keyword: "text to image generator",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["ai-image-generator", "fancy-text-generator", "qr-code-generator"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Text to Image Generator — YATools",
    url: `${SITE.url}/tools/text-to-image`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Turn words into images free online — design typography posters with custom fonts, colors, and gradients. Square, portrait, or landscape PNG. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Text to Image Generator - Create Typography Posters Free",
  description:
    "Turn words into images free online — design typography posters with 8 pro templates, neon glow and 3D text effects, custom fonts, colors, gradients and textures. 6 canvas sizes, full-resolution PNG. Try it now!",
  path: "/tools/text-to-image",
  keywords: [
    "text to image generator",
    "text to image",
    "typography poster maker",
    "quote image maker",
    "text poster generator",
    "neon text generator",
    "quote card maker",
  ],
});

const faqs = [
  {
    q: "Is this AI image generation?",
    a: "No — this is a typography designer, not AI. It renders your exact words in the font and style you choose, so text always comes out spelled correctly and fully under your control. AI image generators invent pictures from a description; this tool styles words you already wrote.",
  },
  {
    q: "Which image sizes can I export?",
    a: "Six presets: Square 1080 × 1080 (Instagram posts), Portrait 1080 × 1350, Story 1080 × 1920 (stories and reel covers), Landscape 1200 × 630 (link previews), YouTube 1280 × 720 (thumbnails), and Wide banner 1920 × 640. Every export is a full-resolution PNG.",
  },
  {
    q: "What design templates are included?",
    a: "Eight one-click starting points: Neon Nights, Golden Luxury, Bold Impact, Minimal Clean, Ocean Drive, Sunset Pop, Retro Cream, and Midnight Purple. Pick one, edit the text, and every font, colour, effect, and background updates instantly. Hit Shuffle for a random style when you can't decide.",
  },
  {
    q: "What text effects are available?",
    a: "Five effects: none, soft shadow, neon glow, outline, and 3D depth (extruded). Each effect has its own colour picker, so a glow can be cyan on dark or gold on black — your call. You can also add a texture pattern: dots, grid, or diagonal lines.",
  },
  {
    q: "How do I make long text fit?",
    a: "Long lines wrap automatically inside your padding, and pressing Enter adds manual line breaks. If text still overflows, lower the text size or increase the padding with the sliders — and remember that fewer words at a bigger size almost always reads better on a phone screen.",
  },
  {
    q: "Can I download the poster as JPG?",
    a: "No — export is PNG only. That is deliberate: PNG keeps sharp text edges crisp, while JPG compression smears fine lettering. The PNG is full-resolution, so it works for both posting and printing.",
  },
  {
    q: "Who can read the words on my poster?",
    a: "Only you. The poster is rendered entirely in your browser with the canvas engine — your words never leave your device and nothing is stored, so even a private message or a surprise announcement stays private.",
  },

];

export default function TextToImagePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Text to Image", path: "/tools/text-to-image" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Text to Image" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Text to Image <em>Generator</em> Online
            </>
          }
          tagline="A free text to image generator: turn words into share-ready typography posters — custom fonts, colors, and gradients."
        />

        <TextToImageClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your text and designs are never uploaded,
          processed, or stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Text to Image Generator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            This text to image generator turns your words into designed typography posters — quotes, announcements, and headlines rendered as shareable images. Start from 8 pro design templates (Neon Nights, Golden Luxury, Bold Impact, Minimal Clean, Ocean Drive, Sunset Pop, Retro Cream, Midnight Purple), or build custom: two text layers — a headline and an optional subtext — 10 fonts from Bangers to Georgia to DM Mono, neon glow, outline and 3D depth effects, gradients in three directions, dot, grid, or diagonal-line textures, and 6 canvas sizes from square 1080 × 1080 to a 1920 × 640 banner. Download a crisp full-resolution PNG.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            To be clear about what this is: a typography designer, not an AI art generator. You control the lettering, layout, and style directly, which means the output always says exactly what you typed — no AI surprises, no misspelled words, no six-fingered hands. Long text reflows across lines automatically, Enter adds your own line breaks, and the live preview shows the final poster before you download. Everything renders in your browser, so your words stay private.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: this tool styles words — it does not draw pictures. If you want an image generated from a description, like a sunset landscape or a product scene with no text in it, use the <a href="/tools/ai-image-generator">AI Image Generator</a> instead. Come back here when the words themselves are the design.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What your poster <em>can be</em></>}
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
              t: "Canvas sizes",
              d: "Six presets, all full-resolution: Square 1080 × 1080, Portrait 1080 × 1350, Story 1080 × 1920, Landscape 1200 × 630, YouTube 1280 × 720, and Wide banner 1920 × 640.",
            },
            {
              t: "Fonts",
              d: "10 built-in fonts — Bangers, Impact, Arial Black, DM Sans, Trebuchet MS, Verdana, Georgia, Palatino, Courier New, and DM Mono — one for the headline, one for the subtext. There is no custom font upload.",
            },
            {
              t: "Effects & texture",
              d: "Five text effects (none, shadow, neon glow, outline, 3D depth), each with its own colour, plus gradients in three directions and dot, grid, or diagonal-line texture patterns.",
            },
            {
              t: "Export",
              d: "PNG only, at the full size of the canvas you picked. PNG keeps sharp text edges crisp; JPG would smear fine lettering, so it is not offered.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>poster</em></>} />
        <Steps
          steps={[
            {
              title: "Type your text",
              text: "Enter a quote, announcement, or headline. Line breaks and automatic word-wrapping shape the layout.",
            },
            {
              title: "Style it",
              text: "Pick a design template or go custom: 10 fonts, headline + subtext layers, neon glow, outline, 3D depth, letter spacing, gradients, and texture patterns.",
            },
            {
              title: "Download the PNG",
              text: "Export at full resolution in 6 sizes — square, portrait, story, landscape, YouTube thumbnail, or wide banner — ready for social posts, banners, or print.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a <em>poster</em> beats plain text</>}
          sub="Words as images travel further than words alone."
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
              t: "A shop's weekend-sale announcement",
              d: "A small clothing shop owner types “Weekend Sale — 20% Off, Sat & Sun”, picks the Sunset Pop template, and exports a square 1080 × 1080 card for Instagram — done in two minutes, no designer hired.",
            },
            {
              t: "A teacher's classroom quote",
              d: "A teacher turns a line from a lesson — “Read a little every day” — into a bold portrait poster in the Minimal Clean template, prints the PNG, and pins it above the classroom reading corner.",
            },
            {
              t: "A YouTuber's thumbnail headline",
              d: "A creator needs a thumbnail that reads at a glance. She types the video's hook in Impact with a neon glow on the 1280 × 720 YouTube canvas, and the title is legible even at phone-screen size.",
            },
            {
              t: "A friend's inside joke, as a story",
              d: "Two friends turn a running joke into a story graphic: one line in Bangers, a punchline underneath in DM Sans, exported at 1080 × 1920 and shared before the joke gets old.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Poster <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["ai-image-generator", "fancy-text-generator", "qr-code-generator"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
