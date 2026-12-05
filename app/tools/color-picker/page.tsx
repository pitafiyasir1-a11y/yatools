import ColorPickerClient from "./ToolClient";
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

const tool = toolBySlug("color-picker")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Color Picker — YATools",
    url: `${SITE.url}/tools/color-picker`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Pick any color free online and copy its HEX, RGB, and HSL codes instantly. Tints, shades, and contrast hints for designers. No sign-up needed. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Color Picker - Pick HEX, RGB & HSL Colors Free Online",
  description:
    "Pick any color free online and copy its HEX, RGB, and HSL codes instantly. Tints, shades, and contrast hints for designers. No sign-up needed. Try now!",
  path: "/tools/color-picker",
  keywords: [
    "color picker",
    "color picker tool",
    "pick color",
    "HEX color picker",
    "RGB color picker",
  ],
});

const faqs = [
  {
    q: "How do I copy a color code?",
    a: "Pick a color with the visual picker or type a hex code, then hit Copy next to the HEX, RGB, or HSL value. The exact string (e.g. rgb(224, 38, 60)) lands on your clipboard, ready to paste into CSS. The picker opens on YATools’ own brand red, #e0263c.",
  },
  {
    q: "What hex formats are accepted?",
    a: "Both 6-digit (#e0263c) and 3-digit shorthand (#e24, which expands to #ee2244), with or without the leading #. Anything else shows a friendly error instead of guessing.",
  },
  {
    q: "How are tints and shades generated?",
    a: "Tints mix your color toward white and shades toward black in four even steps (20%, 40%, 60%, 80%). Click any swatch to make it the active color and build a full scale from it.",
  },
  {
    q: "What does the “readable text” hint mean?",
    a: "It computes the color’s relative luminance and tells you whether near-black or white text stays legible on top of it — the same contrast logic behind WCAG accessibility guidelines. Aim for strong contrast for body text.",
  },
  {
    q: "What are the curated palettes?",
    a: "Six starter sets you can click straight into the picker: Neubrutalist (the YATools cream, ink, red, lime, and blue), Sunset, Ocean, Forest, Pastel, and Warm paper. Click any swatch to make it the active color, then build tints and shades from it.",
  },
  {
    q: "Is my color history stored anywhere?",
    a: "There is no history to store. The picker runs entirely in your browser with no uploads, no cookies, and no tracking — close the tab and your picks are gone, which is the point: your brand colors stay yours.",
  },
  {
    q: "Can I copy HEX, RGB, and HSL codes at once?",
    a: "Yes. Pick or enter any color and all three formats appear together, each with its own copy button — grab whichever your project needs.",
  }
];

export default function ColorPickerPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/color-picker" },
          { name: "Color Picker", path: "/tools/color-picker" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Color Picker" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Color <em>Picker</em> Online
            </>
          }
          tagline="A free color picker: pick any color and copy its HEX, RGB, and HSL codes instantly — with tints, shades, and contrast hints."
        />

        <ColorPickerClient />
        <PrivacyNote>
          Everything runs 100% in your browser — colors you pick are never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Color Picker</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>A color picker turns the vague idea of a color into exact codes you can use in code and design tools. Click anywhere on the picker or type a known value into this free online tool and instantly get the HEX, RGB, and HSL representations, each with a one-click copy button. Designers grab brand colors for mockups, developers paste values into CSS, and content creators build palettes for thumbnails and slides without opening heavy software.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>Beyond the base color, the tool generates four tints and four shades so you can build a full scale from one starting point, and a readability hint tells you whether white or black text stays legible on top of it — a small detail that prevents real accessibility mistakes. Six curated palettes (Neubrutalist, Sunset, Ocean, Forest, Pastel, Warm paper) give you a harmonious starting set in one click, and the picker opens on YATools’ own brand red, #e0263c. Everything runs locally in the browser with no account, no cookies, and no tracking.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginTop: 14 }}>When NOT to use this: if you want a picture made in a color you just picked — a thumbnail background, a hero image, a social post — a code will not do it. Take the HEX code to the <a href="/tools/ai-image-generator">AI Image Generator</a> or the <a href="/tools/text-to-image">Text to Image</a> tool and describe the image you want in that color.</p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>the right color</em></>} />
        <Steps
          steps={[
            {
              title: "Pick or type",
              text: "Use the visual color picker for exploration, or type an exact hex code — 6-digit or 3-digit shorthand, with or without the # — when you already know it.",
            },
            {
              title: "Copy the code",
              text: "Grab the HEX, RGB, or HSL value with one click — formatted and ready to paste into CSS or design tools. All three formats appear together for every color.",
            },
            {
              title: "Build a scale",
              text: "Click any tint or shade to make it active, or start from a curated palette to get a harmonious set in seconds. Six palettes: Neubrutalist, Sunset, Ocean, Forest, Pastel, Warm paper.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>Color formats <em>explained</em></>}
          sub="Three ways to write the same color — and when each one wins."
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
              t: "HEX — #E0263C",
              d: "The web’s shorthand: 6 hex digits for red, green, blue. Compact and universal in CSS. 3-digit shorthand (#E24) expands by doubling each digit.",
            },
            {
              t: "RGB — rgb(224, 38, 60)",
              d: "Red, green, blue as 0–255 numbers. Easiest to tweak programmatically and the format canvas, WebGL, and most APIs expect.",
            },
            {
              t: "HSL — hsl(353, 74%, 51%)",
              d: "Hue, saturation, lightness — the human-friendly one. Nudge the hue to find neighbors, drop saturation for muted tones, raise lightness for pastels.",
            },
            {
              t: "Tints, shades & contrast",
              d: "Tints mix your color toward white and shades toward black in four even steps (20%, 40%, 60%, 80%). Click any swatch to make it active. The readable-text hint uses relative luminance — keep body text at strong contrast, especially on colored buttons.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Examples" title={<>From brand color to <em>full scale</em></>} />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 14,
          }}
        >
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>brand.css</span>
            </div>
            <pre>{`:root {
  --brand: #e0263c;          /* HEX */
  --brand-rgb: 224, 38, 60;  /* RGB */
  --brand-hsl: 353 74% 51%;  /* HSL */
}`}</pre>
          </div>
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>hover-state.txt</span>
            </div>
            <pre>{`Button: #e0263c (base)
Hover:  mix 20% toward black
        → #b31e30 (a “shade”)

Generate the shade above with
one click — no guessing.`}</pre>
          </div>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Use cases" title={<>From one color to a <em>finished design</em></>} sub="Four jobs where an exact code beats eyeballing it." />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "A button and its hover state",
              d: "A front-end developer has the brand red #e0263c for a button and needs a darker hover color. She picks the red, clicks the 20% shade, and copies the darker HEX — no guessing, no opening a design app.",
            },
            {
              t: "A pitch deck palette",
              d: "A founder building a pitch deck starts from the Ocean palette, picks a deep blue for headings and a pale blue for backgrounds, and checks the readable-text hint before putting white text on the dark blue.",
            },
            {
              t: "A readable banner",
              d: "A blogger wants white text on a colored announcement banner. She tests her color in the picker, sees the hint says near-black text reads better, and switches the banner text to dark before publishing.",
            },
            {
              t: "A poster’s pastel set",
              d: "A student designing a poster for a school event starts from the Pastel palette, takes three soft colors that already sit well together, and uses their HEX codes in her design tool.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Color <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["ai-image-generator", "text-to-image", "background-remover"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
