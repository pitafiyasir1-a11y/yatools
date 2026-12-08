import HtmlClient from "./ToolClient";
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
  slug: "html-encoder-decoder",
  name: "HTML Encoder & Decoder",
  tagline: "A free online HTML encoder and decoder: turn HTML into entities and back — instant, private.",
  description:
    "Free HTML entity encoder and decoder online: escape < > & \" ' for safe display or decode named and numeric entities — instant in your browser.",
  category: "Developer Tools",
  keyword: "html encoder decoder online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "markdown-to-html-converter",
    "html-to-markdown-converter",
    "base64-encoder-decoder"
],
};

export const metadata = pageMeta({
  title: "HTML Encoder Decoder Online Free — HTML Entity Encoder & Decoder",
  description:
    "HTML encoder decoder online, free: encode HTML to entities or decode entities back to readable text, instantly in your browser. No sign-up, no uploads. Try it now!",
  path: "/tools/html-encoder-decoder",
  keywords: [
    "html encoder decoder online",
    "html encoder online",
    "html decoder online",
    "html entity encoder",
    "html entity decoder",
    "html encoder decoder",
    "encode html online",
    "html entities converter",
  ],
});

const faqs = [
  {
    q: "What are HTML entities?",
    a: "Entities are text codes that stand in for special characters in HTML: &lt; for <, &gt; for >, &amp; for &, &quot; for quotes. Browsers render them as the character, but the HTML parser doesn't treat them as markup — so the text shows up on screen instead of being executed or parsed.",
  },
  {
    q: "Why do I need to encode HTML?",
    a: "To display code or user input safely on a page. If you paste <script> into a page without encoding, the browser tries to run it. Encoding turns it into harmless visible text — the basis of preventing XSS attacks, where an attacker injects a script through a comment box or a form field.",
  },
  {
    q: "What's the difference between named and numeric entities?",
    a: "Named entities use words: &copy; for ©, &nbsp; for a non-breaking space. Numeric entities use the character's code point: &#169; for ©, or hex &#xA9;. Both render the same. This tool decodes all three forms — named, decimal, and hex — and encodes with named entities for & < > and \", plus &#39; for the apostrophe.",
  },
  {
    q: "When do I need the decoder?",
    a: "When you scrape or copy content from a page and it arrives full of &amp; &nbsp; &quot; codes — decode them to get clean, readable text for your editor or database. It also fixes double-encoded text, where &amp;amp; has been encoded twice.",
  },
  {
    q: "Which entities does the decoder recognise?",
    a: "Nineteen named entities — amp, lt, gt, quot, apos, nbsp, copy, reg, trade, hellip, ndash, mdash, laquo, raquo, and the four curly quotes (lsquo, rsquo, ldquo, rdquo) — plus any decimal (&#169;) or hex (&#xA9;) numeric code. Anything it doesn't recognise is left exactly as-is, so nothing is silently destroyed.",
  },
  {
    q: "Is anything I paste uploaded?",
    a: "No. Encoding and decoding happen with plain JavaScript string replacement inside your browser. Your HTML never leaves your device.",
  },
  {
    q: "What characters get encoded?",
    a: "The five structural ones: & < > \" and '. These are the characters that can break markup or enable script injection, so escaping them is the safe default. Everything else — including Unicode text, Urdu, and emoji — passes through untouched.",
  },
];

const steps = [
  {
    title: "Choose encode or decode",
    text: "Pick Encode to escape HTML into entities, or Decode to turn &lt; &amp; &quot; style codes back into plain characters.",
  },
  {
    title: "Paste your text",
    text: "Drop in HTML markup, a code snippet, or entity-filled text. The result converts live as you type.",
  },
  {
    title: "Copy the result",
    text: "One click copies the output — paste it straight into your editor, CMS, or database field.",
  },
];

export default function HtmlEncoderPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to encode and decode HTML entities",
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
          { name: "Tools", path: "/tools/html-encoder-decoder" },
          { name: "HTML Encoder & Decoder", path: "/tools/html-encoder-decoder" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "HTML Encoder & Decoder" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free HTML <em>Encoder &amp; Decoder</em> Online
            </>
          }
          tagline="A free online HTML encoder and decoder: turn HTML into entities and back — instant, private."
        />

        <HtmlClient />
        <PrivacyNote>
          Conversion is plain string replacement inside your browser. Your HTML is never uploaded or stored.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>HTML Encoder & Decoder</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Browsers can't tell the difference between HTML you meant as code and HTML you meant as text — unless you encode it. The five characters that do the damage are &amp;, &lt;, &gt;, &quot;, and the apostrophe: leave a &lt;script&gt; tag unescaped in a page and the browser runs it; leave a stray &amp; in an attribute and the markup breaks. This tool swaps those five for their entity codes (&amp;amp;, &amp;lt;, &amp;gt;, &amp;quot;, &amp;#39;) so the browser shows the characters instead of obeying them. Everything else — Urdu, emoji, ordinary letters — passes through untouched, because only the structural characters need escaping.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The decoder runs the other way for the mess that comes back out of the web: copied text full of &amp;amp; and &amp;nbsp;, scraped content littered with &amp;quot;, content that was encoded twice and now reads &amp;amp;amp;. It recognises nineteen named entities — from &amp;copy; and &amp;trade; to the curly quotes and the em dash — plus any decimal or hex numeric code, and leaves anything unknown exactly as it is rather than guessing. Conversion is live, with no button to press: the output updates with every keystroke, so you can watch each character change as you type.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> encoding is for escaping characters inside HTML — it is not a way to convert a whole document between formats. To turn Markdown into HTML, use the <a href="/tools/markdown-to-html-converter">Markdown to HTML converter</a>; to strip a page down to Markdown, use the <a href="/tools/html-to-markdown-converter">HTML to Markdown converter</a>. And for making text safe inside a URL rather than inside HTML, use the <a href="/tools/url-encoder-decoder">URL Encoder & Decoder</a> — HTML entities in a URL won't work.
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
              t: "Safe encoding",
              d: "Encodes the five characters that matter for safety: & becomes &amp;, < becomes &lt;, > becomes &gt;, \" becomes &quot;, and ' becomes &#39;. Everything else — including Unicode text — passes through untouched.",
            },
            {
              t: "Named + numeric decode",
              d: "Decodes 19 named entities like &copy; and &nbsp;, decimal codes like &#169;, and hex codes like &#xA9;. Unknown entities are left as-is, never guessed at.",
            },
            {
              t: "Live conversion",
              d: "No buttons to press. The output updates with every keystroke, so you can experiment and learn what each character becomes.",
            },
            {
              t: "Any length",
              d: "Paste a snippet or a whole document — there's no practical input size limit for text conversion.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>escaped</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When entity encoding <em>helps</em></>}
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
              t: "Display code on a page",
              d: "A blogger writing a tutorial with <div> examples encodes the snippet so browsers show it as text instead of rendering a phantom empty div on the page.",
            },
            {
              t: "Prevent XSS",
              d: "A developer takes a user's comment, encodes it before inserting it into the page, and a <script> typed into the comment box shows up as harmless text instead of running.",
            },
            {
              t: "Clean scraped text",
              d: "Copied content full of &amp; and &nbsp; codes? Decode it to get plain text for your notes or database — one paste instead of hand-fixing every code.",
            },
            {
              t: "Email templates",
              d: "Email HTML is picky about special characters in subject lines and preheaders. Encode them to avoid mangled output in inboxes that parse entities strictly.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>HTML entity <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["markdown-to-html-converter", "html-to-markdown-converter", "base64-encoder-decoder"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
