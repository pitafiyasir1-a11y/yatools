import WordCounterClient from "./ToolClient";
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

const tool = toolBySlug("word-counter")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Word Counter — YATools",
    url: `${SITE.url}/tools/word-counter`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Word counter online free: count words, characters, sentences, and paragraphs as you type, with live reading-time estimates. Private, in-browser, no sign-up. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Word Counter Online Free - Count Words & Characters",
  description:
    "Word counter online free: count words, characters, sentences, and paragraphs as you type, with live reading-time estimates. Private, in-browser, no sign-up. Try now!",
  path: "/tools/word-counter",
  keywords: [
    "word counter online free",
    "word counter",
    "word count tool",
    "character counter",
    "count words",
    "word checker",
  ],
});

const faqs = [
  {
    q: "How does this word counter count words?",
    a: "Any run of characters separated by spaces, tabs, or line breaks counts as one word — so a hyphenated word like “well-known” counts as one word here, and a number on its own counts as one word too. Paste your text and every count — words, characters, sentences, paragraphs — updates instantly as you type.",
  },
  {
    q: "What counts as a sentence?",
    a: "Text is split at periods, exclamation marks, question marks, and ellipses, and empty fragments are ignored. Abbreviations like “e.g.” can inflate the sentence count slightly, so treat it as an estimate rather than an exact figure.",
  },
  {
    q: "How is reading time calculated?",
    a: "Reading time assumes an average adult reading speed of 200 words per minute. Anything under a minute is shown in seconds; longer texts show minutes and seconds. Skimming or technical material will differ — and spoken delivery is slower than silent reading, so a script's reading time is shorter than the video it becomes.",
  },
  {
    q: "Why does the count differ from Microsoft Word or Google Docs?",
    a: "Different counters split words differently. This tool counts any whitespace-separated run as one word, while Word and Docs have their own rules for hyphenated words, numbers, and symbols — so small differences of a few words on a long document are normal. If a submission has a hard limit, leave a small margin rather than aiming for the exact number.",
  },
  {
    q: "Is there a character limit?",
    a: "No. The counter runs entirely in your browser, so you can paste a full thesis, novel chapter, or data dump — the counts update live no matter the size.",
  },
  {
    q: "Is my text private?",
    a: "Yes. Nothing is uploaded or stored — counting happens locally on your device. Safe for drafts, client work, and unpublished manuscripts.",
  },

];

export default function WordCounterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/word-counter" },
          { name: "Word Counter", path: "/tools/word-counter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Word Counter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Word <em>Counter</em> Online
            </>
          }
          tagline="A free word counter: count words, characters, sentences, and paragraphs as you type — with live reading-time estimates."
        />

        <WordCounterClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your text is never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Word Counter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A word counter is the simplest writing tool and one of the most used: paste your text and instantly see words, characters with and without spaces, sentences, paragraphs, and estimated reading time. This free online word counter updates live with every keystroke, entirely in your browser — nothing is uploaded, so there is no character limit and no privacy concern. Students check essay word limits, bloggers hit article targets, SEO writers keep meta descriptions under the character cap, and scriptwriters estimate video length from reading time.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Reading time assumes 200 words per minute, the commonly cited adult average, so a 1,000-word article shows as about five minutes — matching the read-time labels you see across the web. Character counts matter wherever strict caps apply: social posts, SMS, headlines, and search snippets. Because everything runs locally, you can paste a full thesis or a data dump without slowdown. Use the sentence and paragraph counts as a readability check too — if your average sentence runs past 25 words, readers start skimming.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: counting is all it does — it will not fix your writing. If the draft is over the limit because the sentences are bloated, run it through the <a href="/tools/grammar-checker">Grammar Checker</a> to tighten the prose, and if you want the text read aloud instead of counted, use <a href="/tools/text-to-speech">Text to Speech</a>.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What the <em>numbers mean</em></>}
          sub="Six live metrics, and how to use each one."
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
              t: "Words vs. characters",
              d: "Word counts decide essay limits and article pricing; character counts (with spaces) decide tweet, meta-description, and SMS limits. This tool shows both, plus a no-spaces count for strict limits.",
            },
            {
              t: "Reading time",
              d: "Based on 200 words per minute — the commonly cited average for adult readers. A 1,000-word article reads as about 5 minutes, which matches the “X min read” labels you see on blogs.",
            },
            {
              t: "Sentences & paragraphs",
              d: "Sentences split on . ! ? and ellipses; paragraphs split on line breaks. Useful for readability checks: if your average sentence runs past 25 words, or paragraphs past 5 sentences, readers start skimming. Break them up.",
            },
            {
              t: "No limits, no tracking",
              d: "Because counting happens on your device, there is no character cap and no analytics on your content. Paste a 100,000-word manuscript if you like.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your count</em></>} />
        <Steps
          steps={[
            {
              title: "Paste or type",
              text: "Drop your essay, article, caption, or script into the box. No sign-up, no file upload — just text.",
            },
            {
              title: "Watch it count",
              text: "Words, characters (with and without spaces), sentences, paragraphs, and reading time update live with every keystroke.",
            },
            {
              title: "Hit your target",
              text: "Trim to a word limit, check a character cap for meta descriptions, or estimate how long your script takes to read aloud.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When counting <em>helps</em></>}
          sub="The number decides whether the draft is done."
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
              t: "University essay, 1,500-word limit",
              d: "A student pastes her draft and sees 1,732 words — 232 over. She cuts the introduction and one example, re-checks at 1,489 words, and submits with room to spare.",
            },
            {
              t: "Meta description that fits",
              d: "An SEO writer drafts a 180-character meta description, pastes it in, and trims it to under the ~155-character display limit so Google doesn't cut it off mid-sentence.",
            },
            {
              t: "YouTube script timing",
              d: "A creator's script reads as 6 minutes at 200 words per minute — but spoken delivery is slower, so he plans for around 8 minutes of video and records without rushing the ending.",
            },
            {
              t: "Freelancer pricing a job",
              d: "A freelance writer pastes a client's 3,400-word draft to quote the editing job. The word count — not a guess — sets the price, and the paragraph count shows her the structure at a glance.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Word counter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["case-converter", "text-to-pdf", "text-to-speech"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
