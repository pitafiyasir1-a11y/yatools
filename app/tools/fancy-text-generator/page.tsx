import FancyTextGeneratorClient from "./ToolClient";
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

const tool = toolBySlug("fancy-text-generator")!;

export const metadata = pageMeta({
  title: "Fancy Text Generator Copy and Paste — Stylish Fonts",
  description:
    "Fancy text generator copy and paste: 12 stylish Unicode fonts — bold, italic, script and more. Copy-paste ready for Instagram bios, TikTok & WhatsApp. Free.",
  path: "/tools/fancy-text-generator",
  keywords: [
    "fancy text generator copy and paste",
    "fancy text generator",
    "stylish text",
    "cool fonts",
    "instagram fonts",
    "tiktok fonts",
    "fancy letters",
  ],
});

const faqs = [
  {
    q: "Can I copy and paste fancy text for free?",
    a: "Yes — type your text, tap Copy on any of the 12 styles, and paste it anywhere: Instagram bios, TikTok names, WhatsApp status, or captions. It is free with no sign-up and no app — the styles are real Unicode characters, so they paste exactly as shown.",
  },
  {
    q: "How do I use fancy text on Instagram?",
    a: "Type your text in the generator, tap Copy on any style you like, then paste it into your Instagram bio, name field, caption, or story text. The styles are real Unicode characters, so they work everywhere — no app needed. Keep it to a word or two: a fully styled bio is hard to read.",
  },
  {
    q: "Will fancy text work on TikTok and WhatsApp?",
    a: "Yes. Because these are standard Unicode characters (not images or custom fonts), they display on TikTok bios and video captions, WhatsApp names and status, Twitter, Facebook — anywhere you can paste text.",
  },
  {
    q: "Can I use fancy text in my Instagram or TikTok username?",
    a: "Usually not. Most platforms only allow plain letters, numbers, dots, and underscores in usernames. Fancy text belongs in the display name, bio, and captions — the fields that accept any text.",
  },
  {
    q: "Why do some styles look different on my phone?",
    a: "Unicode rendering depends on your device's font support. Most modern phones show all 12 styles correctly. Very old devices may show boxes for rarer characters like Fraktur or double-struck — bold and italic always work.",
  },
  {
    q: "Can screen readers read fancy text?",
    a: "Badly — and that matters. A screen reader spells styled letters out one by one, so a fully styled bio is nearly unusable for blind readers. Use fancy text for a short display name, and keep the rest of your bio in plain text.",
  },
  {
    q: "Is there a character limit?",
    a: "The input is capped at 120 characters, which is plenty for bios and display names. Instagram bios allow 150 characters, so styled text fits comfortably.",
  },
  {
    q: "Is my text private?",
    a: "Yes. Conversion happens entirely in your browser with a simple character map — nothing is uploaded, stored, or sent anywhere.",
  },
];

export default function FancyTextGeneratorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Fancy Text Generator", path: "/tools/fancy-text-generator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Fancy Text Generator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Fancy Text Generator <em>Copy and Paste</em>
            </>
          }
          tagline="Fancy text generator copy and paste — type once, get your text in 12 stylish Unicode fonts. Copy-paste ready for bios and captions."
        />

        <FancyTextGeneratorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your text is never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>fancy text</em> generator</>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A fancy text generator converts plain letters into stylish Unicode characters — 𝐛𝐨𝐥𝐝,{" "}
            <i>italic</i>, 𝒔𝒄𝒓𝒊𝒑𝒕, 𝕕𝕠𝕦𝕓𝕝𝕖-𝕤𝕥𝕣𝕦𝕔𝕜 — that work anywhere text works. Unlike
            image-based text stylers, these are real characters from the Unicode standard, so they
            paste into Instagram bios, TikTok display names, WhatsApp status, Twitter
            handles, and YouTube comments with no app or font install. The trick is that Unicode
            already contains styled alphabets — mathematical bold, script, Fraktur, monospace,
            circled letters — and this tool simply maps each plain letter to its styled twin.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            This free generator offers 12 styles — Bold, Italic, Bold Italic, Script, Bold Script,
            Fraktur, Double-struck, Monospace, Sans Bold, Sans Italic, Sans Bold Italic, and
            Circled — with a one-tap copy button on each. Type your name, a quote, or a short phrase
            and preview every style live. Because conversion is a simple character map running
            in your browser, it works with no character fees and never sends your text to a server.
            Input is capped at 120 characters, which fits a display name or a short bio line
            comfortably. One honest caveat: screen readers spell styled letters out one by one, so
            keep the styled part short and leave the rest of your bio in plain text.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you only want your text in ALL CAPS or lowercase, styled
            Unicode is the wrong tool — use the <a href="/tools/case-converter">case converter</a>{" "}
            instead, which changes letter case without swapping the characters themselves. And never
            put fancy text in a password or a username: most platforms reject non-standard
            characters there, and a styled password is easy to mistype.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Styles & limits"
          title={<>What you can <em>style</em></>}
          sub="Twelve styles, one 120-character limit."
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
              t: "12 Unicode styles",
              d: "Bold, Italic, Bold Italic, Script, Bold Script, Fraktur, Double-struck, Monospace, Sans Bold, Sans Italic, Sans Bold Italic, and Circled — every style previews live as you type.",
            },
            {
              t: "Real characters, not images",
              d: "Styled text is plain Unicode, so it pastes into bios, captions, comments, and chats exactly as shown — no font install, no app, no screenshot needed.",
            },
            {
              t: "120-character input",
              d: "The input is capped at 120 characters: plenty for a display name, a bio line, or a short quote. Instagram bios allow 150 characters, so styled text fits comfortably.",
            },
            {
              t: "Old phones may show boxes",
              d: "Most modern phones render all 12 styles. Very old devices may show boxes for rarer characters like Fraktur or double-struck — bold and italic always work, so use those for the widest reach.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>stylish text</em></>} />
        <Steps
          steps={[
            {
              title: "Type your text",
              text: "Enter a name, word, or short phrase — up to 120 characters. Previews update instantly.",
            },
            {
              title: "Pick a style",
              text: "Browse 12 Unicode styles: bold, italic, script, fraktur, monospace, circled, and more.",
            },
            {
              title: "Copy & paste",
              text: "Tap Copy on your favorite style, then paste it into your bio, caption, or message.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When fancy text <em>works</em></>}
          sub="A little styling goes a long way."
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
              t: "An Instagram bio that stands out",
              d: "A food blogger styles just her name in Script and leaves the rest of her bio plain — her profile is the one that catches the eye in a list of similar accounts, and it still reads fine.",
            },
            {
              t: "A TikTok display name with personality",
              d: "A dance creator sets her display name in Bold Script so it pops on every video she posts. Her username stays plain so fans can still search for her.",
            },
            {
              t: "A WhatsApp status with a quote",
              d: "A student posts a short motivational quote in Double-struck as her status. It looks handwritten and gets more replies than her usual plain-text statuses.",
            },
            {
              t: "A gaming clan tag in chat",
              d: "A gamer styles his clan tag in Circled letters for the group chat header — it reads like a badge, and because it is real text, everyone can copy it.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Fancy text <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-counter", "case-converter", "qr-code-generator"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
