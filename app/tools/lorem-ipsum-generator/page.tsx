import LoremClient from "./ToolClient";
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
  slug: "lorem-ipsum-generator",
  name: "Lorem Ipsum Generator",
  tagline: "A free Lorem Ipsum generator: placeholder text by paragraphs, sentences, or words — one click.",
  description:
    "Free lorem ipsum generator online: generate placeholder text by paragraphs, sentences, or words with one-click copy — instant, no sign-up.",
  category: "Developer Tools",
  keyword: "lorem ipsum generator",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "word-counter",
    "case-converter",
    "text-to-pdf"
],
};

export const metadata = pageMeta({
  title: "Lorem Ipsum Generator - Placeholder Text Free Online",
  description:
    "Lorem Ipsum generator, free online: placeholder text by paragraphs, sentences, or words with one click. No sign-up, no limits. Try it now — it’s free!",
  path: "/tools/lorem-ipsum-generator",
  keywords: [
    "Lorem Ipsum generator",
    "Lorem Ipsum text",
    "placeholder text",
    "dummy text generator",
    "Lorem Ipsum paragraphs",
  ],
});

const faqs = [
  {
    q: "What is lorem ipsum?",
    a: "Scrambled Latin text used as placeholder in design and publishing. It looks like real copy — so clients judge the layout, not the words — without distracting anyone with readable content. It comes from Cicero's writings, scrambled centuries ago into text nobody tries to read.",
  },
  {
    q: "How much text can I generate?",
    a: "Up to 100 paragraphs, sentences, or words per click. That's plenty for mockups; generate a few times if you're laying out a long document. The generator draws from a bank of five classic paragraphs, shuffled each time — so if you ask for more than five paragraphs, they repeat in a new order.",
  },
  {
    q: "Does it always start with “Lorem ipsum…”?",
    a: "By default, yes — the classic opening line. The tool prefixes “Lorem ipsum dolor sit amet, ” to the first paragraph when it doesn't already start that way. Untick the checkbox if you want purely random paragraphs without the famous first sentence.",
  },
  {
    q: "What is the difference between paragraphs, sentences, and words mode?",
    a: "Paragraphs mode shuffles whole paragraphs — best for layout mockups. Sentences mode shuffles individual sentences, giving you short realistic blocks. Words mode shuffles single words, so the output is a stream of random Latin words rather than readable sentences — use it only when you need an exact word count for a tight space.",
  },
  {
    q: "Is this text safe to use in commercial designs?",
    a: "Yes. Lorem ipsum is centuries-old scrambled Latin from Cicero's writings — no one owns it, and it's been the industry standard placeholder for decades.",
  },
  {
    q: "Is anything tracked or uploaded?",
    a: "No. Generation picks from a text bank stored in the page itself and runs in your browser. Nothing you generate leaves your device.",
  },
  {
    q: "What is the difference between lorem ipsum and readable dummy text?",
    a: "Lorem ipsum's fake Latin means nobody tries to read it, so layout reviews stay focused on design. Readable placeholder like your text here distracts reviewers into critiquing words you have not written yet — and clients start editing sentences that were never meant to survive.",
  },
  {
    q: "Can I get lorem ipsum in other languages or variants?",
    a: "The classic generator uses the traditional Latin-based text. Themed variants exist elsewhere, but standard lorem ipsum is the safest choice — every client recognises it instantly as placeholder, which is exactly the point.",
  },

];

const steps = [
  {
    title: "Choose a unit",
    text: "Pick paragraphs for layout mockups, sentences for short blocks, or words when you need an exact length.",
  },
  {
    title: "Set the count",
    text: "Enter how many you need (up to 100) and decide whether the first paragraph should open with the classic “Lorem ipsum…” line.",
  },
  {
    title: "Generate and copy",
    text: "Hit Generate, preview the text with its word and character counts, then copy it straight into your design.",
  },
];

export default function LoremPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to generate lorem ipsum text",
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
          { name: "Tools", path: "/tools/lorem-ipsum-generator" },
          { name: "Lorem Ipsum Generator", path: "/tools/lorem-ipsum-generator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Lorem Ipsum Generator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Lorem Ipsum <em>Generator</em> Online
            </>
          }
          tagline="A free Lorem Ipsum generator: placeholder text by paragraphs, sentences, or words — one click."
        />

        <LoremClient />
        <PrivacyNote>
          Text is generated from a built-in word bank entirely in your browser. Nothing is uploaded or tracked.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Lorem Ipsum Generator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Every design needs text before the real copy exists — a hero section, an article card, a brochure spread — and an empty box tells the client nothing about how the page will actually look. Lorem ipsum fills that gap: scrambled Latin that has the rhythm, word lengths, and punctuation of real prose without a single readable sentence. This generator produces it by paragraphs, sentences, or words, up to 100 at a time, from a built-in bank of five classic paragraphs that are shuffled on every click. Ask for more than five paragraphs and the bank cycles in a new order. The famous “Lorem ipsum dolor sit amet…” opening is on by default and can be switched off.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The three units exist because different jobs need different shapes of filler. Paragraphs are for layout mockups — whole blocks that show how a page breathes. Sentences are for short blocks: a card, a caption, a two-line description. Words mode shuffles individual words, which is the right tool only when a space demands an exact word count, because the result reads as a stream of random Latin rather than sentences.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> lorem ipsum is for drafts and mockups, never for anything the public will see — placeholder text that ships by accident looks unfinished and unprofessional. If you need real words, write them or hire a writer; this tool can't help there. And if you've generated a block and need to know whether it fits a character limit, check it with the <a href="/tools/word-counter">Word Counter</a> rather than guessing from the on-screen count.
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
              t: "Three units",
              d: "Generate by paragraphs (layout mockups), sentences (short text blocks), or words (exact lengths for tight spaces). Words mode shuffles single words, so its output is random Latin, not sentences.",
            },
            {
              t: "1–100 at a time",
              d: "Any count from 1 to 100 per generation. The bank holds five classic paragraphs, shuffled each time — ask for more than five and they repeat in a new order. Need more? Generate twice and combine.",
            },
            {
              t: "Classic opener option",
              d: "The famous “Lorem ipsum dolor sit amet…” opening is on by default, with a checkbox to turn it off for purely random text.",
            },
            {
              t: "Live word count",
              d: "Every generation shows its word and character count, so you know immediately whether it fits your layout.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>placeholder</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When placeholder text <em>helps</em></>}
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
              t: "Website mockups",
              d: "A designer shows a client a homepage before the copywriter has delivered a word. Lorem ipsum in the hero and article cards lets the client judge the layout on real-looking text instead of empty grey boxes.",
            },
            {
              t: "Font testing",
              d: "A typeface looks fine in a specimen sheet and falls apart in a long paragraph. Fill the page with lorem ipsum to see how it handles long passages, punctuation, and line breaks before committing.",
            },
            {
              t: "Print layouts",
              d: "A magazine designer lays out a feature spread a week before the copy deadline. Realistic text flow shows whether the columns, pull quotes, and images actually fit.",
            },
            {
              t: "CMS templates",
              d: "Fill blog and product templates with dummy content to check spacing, truncation, and responsive breakpoints — a card that looks fine with two lines may break with six.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Lorem ipsum <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-counter", "case-converter", "text-to-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
