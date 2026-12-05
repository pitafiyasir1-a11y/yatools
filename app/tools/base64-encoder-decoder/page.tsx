import Base64Client from "./ToolClient";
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
} from "@/lib/site";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const tool: ToolDef = {
  slug: "base64-encoder-decoder",
  name: "Base64 Encoder & Decoder",
  tagline: "A free image to Base64 converter: turn any image into a Base64 data URI — or encode text to Base64 and decode it back. No upload, no sign-up.",
  description:
    "Free image to Base64 converter online: convert JPG, PNG, WebP or any image to a Base64 data URI, or encode and decode text — instant and private in your browser.",
  category: "Developer Tools",
  keyword: "image to base64 converter",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "url-encoder-decoder",
    "json-formatter",
    "jwt-decoder"
],
};

export const metadata = pageMeta({
  title: "Image to Base64 Converter — Encode Images & Text Free Online",
  description:
    "Image to Base64 converter free online: turn JPG, PNG or WebP into a Base64 data URI, or encode and decode text. No sign-up, private in your browser. Try it now — it's free!",
  path: "/tools/base64-encoder-decoder",
  keywords: [
    "image to base64 converter",
    "convert image to base64",
    "image to base64 online free",
    "jpg to base64",
    "png to base64",
    "Base64 encoder",
    "Base64 decoder",
    "Base64 converter",
    "encode Base64",
    "decode Base64",
  ],
});

const faqs = [
  {
    q: "Can I convert an image to Base64?",
    a: "Yes. Choose File → Base64, pick any image — JPG, PNG, WebP or another format up to 5 MB — and you get a data:image/...;base64,... URI you can paste straight into an <img> tag's src or a CSS background. The image never leaves your browser.",
  },
  {
    q: "What is Base64 encoding used for?",
    a: "Base64 turns binary data into plain ASCII text so it can travel safely through text-only systems — embedding images in HTML/CSS as data URIs, putting files in JSON payloads, or sending attachments in email (MIME). It is encoding, not encryption: anyone can decode it.",
  },
  {
    q: "Does this handle emoji and non-English text?",
    a: "Yes. Text is encoded as UTF-8 before conversion, so Urdu, Arabic, emoji and every Unicode character round-trips correctly. Many older tools only handle ASCII — this one doesn't have that problem.",
  },
  {
    q: "Does it accept URL-safe Base64 with - and _ ?",
    a: "No — this tool uses the standard Base64 alphabet (A–Z, a–z, 0–9, +, / with = padding). URL-safe Base64 swaps + and / for - and _, and those characters make decoding fail here. If your string contains - or _, replace them with + and / (and restore any missing = padding) before decoding.",
  },
  {
    q: "Is my text or file uploaded anywhere?",
    a: "No. Encoding and decoding happen entirely in your browser. Nothing you paste or upload leaves your device — safe for API keys, tokens and sensitive strings.",
  },
  {
    q: "Why does decoding fail with an error?",
    a: "The input probably isn't valid standard Base64: look for stray spaces, missing padding (=) at the end, or characters outside A–Z, a–z, 0–9, + and / — including the URL-safe - and _ characters. Remove them and try again.",
  },
  {
    q: "How do I use the data URI the file mode gives me?",
    a: "You can paste it straight into an <img> tag's src attribute or a CSS background:url(). It works offline because the file's bytes are embedded in the string — but the encoded string is about a third larger than the file, so it's best for small images and icons.",
  },
  {
    q: "Is there a file size limit?",
    a: "Yes — 5 MB. Encoding happens in memory in your browser, and very large files would freeze the tab. For bigger files, use a desktop tool.",
  },
];

const steps = [
  {
    title: "Pick a direction",
    text: "Choose Text → Base64 to encode, Base64 → Text to decode, or File → Base64 to turn an upload into a data URI.",
  },
  {
    title: "Paste or pick",
    text: "Type or paste your text, or choose a file. Text modes convert live as you type; files encode the moment you select them.",
  },
  {
    title: "Copy the result",
    text: "The output panel shows the result with a character count. Hit Copy result and paste it wherever you need it.",
  },
];

export default function Base64Page() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to encode and decode Base64",
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.text,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/base64-encoder-decoder" },
          { name: "Base64 Encoder & Decoder", path: "/tools/base64-encoder-decoder" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Base64 Encoder & Decoder" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Image to Base64 <em>Converter</em> Online
            </>
          }
          tagline="A free image to Base64 converter: turn JPG, PNG or WebP into a data URI — or encode text to Base64 and decode it back. No sign-up, no upload."
        />

        <Base64Client />
        <PrivacyNote>
          All conversion runs in your browser's memory. Pasted text and files are never uploaded or stored anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Base64 Encoder & Decoder</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Base64 exists because binary data and text don't mix. An image, a file, or a token's raw bytes can't be pasted into JSON, an email body, or a URL — so Base64 rewrites those bytes as plain ASCII letters, digits, + and /, with = padding at the end. This tool does that conversion in three directions: text to Base64, Base64 back to text, and any file up to 5 MB into a data URI you can paste into HTML or CSS. Text is encoded as UTF-8 first, so Urdu, Arabic, and emoji survive the round trip — a detail many older ASCII-only tools get wrong. Encoding happens live as you type; decoding runs when you leave the input box.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The file mode is the one people come for most: pick a JPG, PNG, or WebP and you get a data:image/...;base64,... string that embeds the image directly in a page or stylesheet, with no separate file to host and no broken image path. The trade-off is size — Base64 inflates data by about a third — so it pays for small icons and logos and punishes large photos. Everything runs in your browser's memory, which is why the 5 MB file cap exists and why pasted text has no practical limit. Nothing is uploaded, so API keys and tokens are safe to paste here. See the <a href="/blog/base64-decoder-online-free">Base64 decoder guide</a> for worked examples.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> Base64 is encoding, not encryption — it hides nothing from anyone who cares to decode it, so never use it to “protect” a password or a secret. It also isn't the right tool for making text safe for a URL: for that, use the <a href="/tools/url-encoder-decoder">URL Encoder & Decoder</a>, which percent-encodes instead. And if the string you're staring at is a JWT, decode its claims properly with the <a href="/tools/jwt-decoder">JWT Decoder</a> rather than peeling it apart by hand.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this tool <em>handles</em></>}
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
              t: "Full Unicode support",
              d: "Text is encoded as UTF-8 first, so emoji, Urdu, Arabic and any Unicode text round-trips without corruption.",
            },
            {
              t: "Standard Base64 only",
              d: "Uses the standard alphabet (A–Z, a–z, 0–9, +, / with = padding). URL-safe Base64 (- and _) is NOT accepted — swap those characters for + and / before decoding.",
            },
            {
              t: "File → data URI",
              d: "Turns a file into a data:...;base64,... style URI you can paste into HTML or CSS. Handy for small icons and images — the output runs about a third larger than the file.",
            },
            {
              t: "5 MB file cap",
              d: "Uploads are capped at 5 MB so the tab stays responsive. There's no practical size limit for pasted text.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>converted</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When Base64 <em>helps</em></>}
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
              t: "Debug API tokens",
              d: "JWT payloads and OAuth tokens are Base64-encoded. Paste the middle segment to read its claims in plain text.",
            },
            {
              t: "Embed images in CSS",
              d: "Turn a small icon into a data URI and inline it in your stylesheet — one less HTTP request, no broken image paths, and the page works offline.",
            },
            {
              t: "Email attachments",
              d: "MIME email encodes attachments as Base64. Decode a chunk to inspect it, or encode text for a raw email test.",
            },
            {
              t: "Test webhooks",
              d: "Many APIs want binary data as Base64 strings in JSON. Encode your payload here before pasting it into the request body.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Base64 <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["url-encoder-decoder", "json-formatter", "jwt-decoder"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
