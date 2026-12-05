import UrlClient from "./ToolClient";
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
  slug: "url-encoder-decoder",
  name: "URL Encoder & Decoder",
  tagline: "A free URL encoder and decoder: percent-encode URLs or decode them back — two modes, instant.",
  description:
    "Free URL encoder and decoder online: percent-encode URLs and query parameters or decode them back — with full-URL and component modes, instant in your browser.",
  category: "Developer Tools",
  keyword: "url encode decode online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "base64-encoder-decoder",
    "html-encoder-decoder",
    "json-formatter"
],
};

export const metadata = pageMeta({
  title: "URL Encoder Decoder - Percent-Encode URLs Free Online",
  description:
    "URL encoder and decoder, free online: percent-encode URLs and query strings or decode them back, in two instant modes. No sign-up. Try it now — it’s free!",
  path: "/tools/url-encoder-decoder",
  keywords: [
    "URL encoder",
    "URL decoder",
    "URL encoder decoder",
    "percent encoding",
    "URL encode online",
  ],
});

const faqs = [
  {
    q: "What's the difference between component and full URL mode?",
    a: "Component mode (encodeURIComponent) escapes almost everything except letters, digits and - _ . ! ~ * ' ( ) — use it for query values like search terms. Full URL mode (encodeURI) leaves :// ? & = / # intact and only encodes truly unsafe characters — use it when pasting a complete link. Encoding “hello world & lang=en” as a component gives “hello%20world%20%26%20lang%3Den”; in full URL mode the same text keeps its & and = untouched.",
  },
  {
    q: "Why do spaces show up as %20?",
    a: "URLs can only contain a limited set of characters, so unsafe ones are replaced with a % followed by their hex code. A space is %20, an ampersand is %26, a question mark is %3F, and a forward slash is %2F. This is called percent-encoding. Non-English text is encoded the same way as UTF-8 bytes — for example, Urdu and Arabic characters and emoji all become %XX sequences.",
  },
  {
    q: "When do I need to decode a URL?",
    a: "When you're debugging redirect chains, tracking links, or API callbacks and the link arrives as one long %3A%2F%2F mess. Decode it to see the real parameters, or to check whether a link is hiding a suspicious destination before you click it.",
  },
  {
    q: "What is double encoding, and why does my URL still look encoded after decoding once?",
    a: "Some links are encoded twice — a space becomes %2520 instead of %20, because the % itself was encoded as %25. Decode once and you get %20; decode the result again and you get the space. Double-encoded strings are common in redirect URLs, where one encoded link is embedded inside another.",
  },
  {
    q: "I pasted text to decode and the result came back empty. Why?",
    a: "Decoding uses decodeURIComponent, which throws on a malformed sequence — a lone % with no two hex digits after it, or a % followed by non-hex characters — and the tool then shows an empty result rather than a half-decoded mess. Check the input for stray % signs, truncated links, or a % that was meant literally, and try again.",
  },
  {
    q: "Is my URL uploaded anywhere?",
    a: "No. Encoding and decoding run entirely in your browser with the built-in encodeURI / decodeURI functions. The links you paste never leave your device, and there is no built-in length cap — long tracking URLs and multi-kilobyte query strings work the same as short ones.",
  },
  {
    q: "Is percent-encoding the same as Base64 or HTML encoding?",
    a: "No — they solve different problems. Percent-encoding makes text safe inside a URL (%20 for a space). HTML encoding makes text safe inside a web page (&amp; for &, &lt; for <). Base64 turns arbitrary bytes into plain ASCII letters for embedding in JSON or data URIs. If your problem is a URL, use this tool; if it's HTML source, use the HTML Encoder; if it's embedding data, use the Base64 Encoder.",
  },
];

const steps = [
  {
    title: "Choose encode or decode",
    text: "Pick Encode to turn plain text into %20-style encoding, or Decode to turn an encoded string back into readable text.",
  },
  {
    title: "Pick the right mode",
    text: "Use component mode for query values and path segments, full URL mode when you paste a complete link you want to keep structurally valid.",
  },
  {
    title: "Copy the result",
    text: "Conversion happens live as you type. Hit Copy result and paste it into your code, browser, or API request.",
  },
];

export default function UrlEncoderPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to encode and decode a URL",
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
          { name: "Tools", path: "/tools/url-encoder-decoder" },
          { name: "URL Encoder & Decoder", path: "/tools/url-encoder-decoder" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "URL Encoder & Decoder" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free URL <em>Encoder &amp; Decoder</em> Online
            </>
          }
          tagline="A free URL encoder and decoder: percent-encode URLs or decode them back — two modes, instant."
        />

        <UrlClient />
        <PrivacyNote>
          Encoding runs on the built-in JavaScript URI functions inside your browser. Your links are never sent to a server.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>URL Encoder &amp; Decoder</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            This tool does percent-encoding — the %20-style escaping that makes text safe inside a URL — and nothing else. It does not encode HTML entities, it does not produce Base64, and it does not encrypt or hide anything: an encoded URL is still perfectly readable to anyone who decodes it. The work is done by the browser's own built-in functions — encodeURIComponent and encodeURI for encoding, decodeURIComponent for decoding — live as you type, with no submit button and no server involved. Type a character and the result updates on the same keystroke, so you can watch exactly how each character is escaped.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The two modes are the whole skill, and picking the wrong one is the most common mistake. A worked example: you are building a search link for the term “shoes &amp; socks”. Pasted raw, https://example.com/search?q=shoes &amp; socks breaks — the &amp; splits the query, so the server sees q=shoes and a stray parameter called “socks”. Encode just the value in component mode and it becomes shoes%20%26%20socks, which slots safely into ?q=shoes%20%26%20socks. Encode the entire link in component mode instead and you destroy it — the ://, ?, and = all get escaped too. That is what full URL mode is for: paste the whole link, and encodeURI leaves the structure (: // ? &amp; = / #) intact while encoding only the truly unsafe characters, such as the space in “hello world”.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Decoding is where this tool earns its keep for debugging. Redirect chains, OAuth callbacks, and marketing tracking links routinely wrap one URL inside another, so the destination arrives as a wall of %3A%2F%2F. Decode it and the real link appears — including, sometimes, a destination you would not have clicked blind. One trap to know: double encoding. If a space shows up as %2520, the % was itself encoded as %25, so one decode leaves %20 and you must decode a second time to reach the space. And if a decode returns an empty result, the input almost certainly contains a malformed sequence — a lone % with no hex digits after it — rather than a tool failure.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> percent-encoding is only for URLs. If you need to display code or special characters safely inside a web page — turning &amp; into &amp;amp; and &lt; into &amp;lt; — use the <a href="/tools/html-encoder-decoder">HTML Encoder &amp; Decoder</a> instead; this tool will not produce HTML entities. If you need to embed text or a file as plain ASCII inside JSON, a data URI, or an email body, use the <a href="/tools/base64-encoder-decoder">Base64 Encoder &amp; Decoder</a>, which is built for that job. And never treat percent-encoding as security: it obscures a link from a casual glance, but anyone can decode it in one click, so it must never carry a password or a secret.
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
              t: "Two encoding modes",
              d: "Component mode (encodeURIComponent) encodes a single value such as a search query; full URL mode (encodeURI) encodes a whole link while keeping its ://, ?, & and = structure valid.",
            },
            {
              t: "Percent-encoding only",
              d: "Spaces become %20, & becomes %26, ? becomes %3F. This is not HTML entities (&amp;) and not Base64 — it is the escaping URLs themselves use.",
            },
            {
              t: "Unicode safe",
              d: "Non-ASCII characters — Urdu, Arabic, emoji — are encoded as UTF-8 percent sequences, exactly like modern browsers do.",
            },
            {
              t: "Live, no length cap",
              d: "No submit button: the result updates on every keystroke, so you can watch each character get encoded. Long tracking URLs and multi-kilobyte query strings work fine.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>encoded</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When URL encoding <em>helps</em></>}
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
              t: "Build query strings",
              d: "A developer building ?q=shoes & socks encodes the value to shoes%20%26%20socks first — otherwise the & splits the query and the server reads a phantom parameter.",
            },
            {
              t: "Debug redirects",
              d: "An OAuth or payment callback carries an encoded URL inside a URL. Decode the outer layer to see where the inner link actually points — and whether it points where you expect.",
            },
            {
              t: "Read tracking links",
              d: "A marketing email wraps its destination in an encoded tracking URL. Decode it to verify the real destination before clicking, instead of trusting the button text.",
            },
            {
              t: "Fix broken shared links",
              d: "A link pasted from chat contains raw spaces or brackets and won't open. Encode it in full URL mode and it becomes clickable everywhere without changing where it leads.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>URL encoding <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["base64-encoder-decoder", "html-encoder-decoder", "json-formatter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
