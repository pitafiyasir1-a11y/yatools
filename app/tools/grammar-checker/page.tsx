import GrammarCheckerClient from "./ToolClient";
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
} from "@/lib/site";

const tool = toolBySlug("grammar-checker")!;

export const metadata = pageMeta({
  title: "Grammar Checker Free, No Sign-Up - Check Grammar & Spelling Online",
  description:
    "Grammar checker free, no sign-up: paste your text and get grammar and spelling suggestions with one-click fixes. Free, no account. Checking uses LanguageTool's free public API.",
  path: "/tools/grammar-checker",
  keywords: [
    "grammar checker free no sign up",
    "grammar checker free online",
    "grammar checker free",
    "free grammar checker no sign up",
    "check grammar online free",
    "spelling checker free",
    "grammar check free",
  ],
});

const faqs = [
  {
    q: "Is this grammar checker really free?",
    a: "Yes. Checking uses LanguageTool's free public API — no account, no key, no payment. Paste up to 10,000 characters and get grammar and spelling suggestions with one-click fixes.",
  },
  {
    q: "Is my text private?",
    a: "Not fully. Your text is sent to LanguageTool's free API for checking — that is how the checking works — and YATools does not store it. Don't paste passwords or private documents.",
  },
  {
    q: "Why is there a 10,000 character limit?",
    a: "The free LanguageTool API accepts up to 10,000 characters per check. For longer texts, split them into parts and check one part at a time — an essay of 3,000 words needs roughly three passes.",
  },
  {
    q: "Does it catch every mistake?",
    a: "No — and no free checker does. It catches common grammar and spelling mistakes: wrong verb forms, missing articles, doubled words, confused words like “their” and “there”. In our own test with four planted errors it flagged two, so treat a clean result as “no common mistakes found”, not “perfect”.",
  },
  {
    q: "What is the difference between US and UK English here?",
    a: "The checker loads a different rule set for each variant. Pick US for American spelling and style (“organize”, “color”) and UK for British spelling (“organise”, “colour”). The wrong variant flags correct spellings as errors, so set it before you check.",
  },
  {
    q: "Does it check spelling too?",
    a: "Yes. The checker flags spelling mistakes alongside grammar issues — both appear in the same list with suggested replacements you can apply with one click, or take them all at once with “Apply all fixes”.",
  },
  {
    q: "What if the checker is busy or fails?",
    a: "The free API has fair-use rate limits and can be briefly busy at peak times. If a check fails, wait a moment and try again — your text stays in the box.",
  },
];

export default function GrammarCheckerPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Grammar Checker", path: "/tools/grammar-checker" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Grammar Checker" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Grammar Checker</em> Online
            </>
          }
          tagline="Paste your text and get grammar and spelling suggestions with one-click fixes — free, no sign-up."
        />

        <GrammarCheckerClient />
        <PrivacyNote>
          Checking uses LanguageTool&apos;s free public API: your text is sent to LanguageTool for
          checking and is not stored by YATools. Don&apos;t paste passwords or private documents.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>grammar checker</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A grammar checker catches the mistakes your eyes skip: subject-verb agreement (“this
            are a example”), wrong articles, doubled words, and typos that spellcheckers miss
            because the word itself is spelled correctly — “their” instead of “there”, “grammer”
            instead of “grammar”. Paste an essay, email, cover letter, or blog draft and this free
            tool lists each issue with the sentence shown, the mistake highlighted, and up to four
            suggested replacements you can click to apply — or take every first suggestion at once
            with “Apply all fixes”. Try the built-in sample first: it is one paragraph with several
            mistakes already planted, so you can see exactly how the results look before pasting
            your own text.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The checking itself is powered by LanguageTool&apos;s free public API, the same engine
            behind many well-known checkers. That keeps it free with no account, with honest
            limits: 10,000 characters per check, US or UK English only, and fair-use rate limits
            that can make it briefly busy at peak times. And here is the honest part — it catches
            common mistakes, not every mistake. In our own test with four planted errors it flagged
            two, so a clean result means “no common mistakes found”, not “perfect”. Suggestions are
            advisory: the checker can misread names, technical terms, and deliberate style choices,
            so read each one before applying it.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if your text needs rewriting — a dull paragraph made sharper, a
            formal email made friendly — this checker will not do it, because it only fixes
            mistakes in the words you already wrote. For that, use the{" "}
            <a href="/tools/ai-writer">AI Writer</a> to draft or rephrase the text first, then
            run the result through this checker. And never paste passwords, private documents, or
            anything confidential here: your text is sent to LanguageTool&apos;s servers for
            checking.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="What it checks"
          title={<>What the checker <em>catches</em></>}
          sub="Real coverage, honestly stated."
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
              t: "Engine",
              d: "LanguageTool's free public API — the same rule-based engine behind many well-known checkers. No account, no key, no payment, and YATools stores none of your text.",
            },
            {
              t: "Grammar & spelling",
              d: "Subject-verb agreement, wrong articles, doubled words, confused words (“their” / “there”), and spelling mistakes — each shown with the sentence, the highlighted error, and up to four replacements.",
            },
            {
              t: "Limits",
              d: "Up to 10,000 characters per check — a long essay needs splitting into parts. US or UK English only; pick the wrong variant and correct spellings get flagged.",
            },
            {
              t: "What it cannot do",
              d: "It does not judge style, tone, facts, or logic, and it can miss errors — in our own test it caught 2 of 4 planted mistakes. Names and technical terms can be flagged wrongly. Always read suggestions before applying them.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>clean text</em></>} />
        <Steps
          steps={[
            {
              title: "Paste your text",
              text: "Drop in an essay, email, or draft — up to 10,000 characters. Pick US or UK English.",
            },
            {
              title: "Check grammar",
              text: "Press “Check grammar”. Each issue shows with the mistake highlighted and suggested fixes.",
            },
            {
              title: "Apply fixes",
              text: "Click a suggestion to fix one issue, or “Apply all fixes” to take every first suggestion at once.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a second pair <em>of eyes helps</em></>}
          sub="A clean draft before it goes out."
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
              t: "University assignment",
              d: "A student finishes a 2,000-word essay at midnight and pastes it in before submitting. The checker flags three agreement errors and a doubled word she read past four times — fixed in two minutes.",
            },
            {
              t: "Job cover letter",
              d: "A job seeker is applying for a customer-service role where written English is the job. He checks his one-page cover letter, fixes a “their/there” slip, and sends a letter with no mistakes in it.",
            },
            {
              t: "Shop product description",
              d: "A small-business owner writes a product description for her online shop and checks it before publishing, so a typo does not sit on the page every customer reads.",
            },
            {
              t: "Email to a client",
              d: "A freelancer who writes in English as a second language drafts an email to a new client, checks it, and catches two wrong verb forms before the client ever sees them.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Grammar <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-counter", "ai-writer", "case-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
