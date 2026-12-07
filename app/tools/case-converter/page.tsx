import CaseConverterClient from "./ToolClient";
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

const tool = toolBySlug("case-converter")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Case Converter — YATools",
    url: `${SITE.url}/tools/case-converter`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Convert case online free — switch text to UPPERCASE, lowercase, Title Case, and more. The fastest upper case to lower case and lower case to upper case converter. Instant, private. Try it free now!",
  };
}

export const metadata = pageMeta({
  title: "Convert Case Online Free — Uppercase, Lowercase, Title Case & More",
  description:
    "Convert case online free — switch text to UPPERCASE, lowercase, Title Case, and more. The fastest upper case to lower case and lower case to upper case converter. Instant, private, no sign-up.",
  path: "/tools/case-converter",
  keywords: [
    "convert case",
    "convert case online",
    "case converter",
    "uppercase",
    "upper case to lower case",
    "lower case to upper case",
    "uppercase to lowercase converter",
    "text case converter",
    "change case",
    "uppercase converter",
    "lowercase converter",
  ],
});

const faqs = [
  {
    q: "Which cases are supported?",
    a: "Nine: UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and aLtErNaTiNg. Pick a chip and the result updates live as you type — there is no convert button to press.",
  },
  {
    q: "How does Title Case actually work here?",
    a: "It lowercases the whole text first, then capitalizes the first letter of every word — including small words like “and” and “the”. There are no style-guide exceptions, so “the lord of the rings” becomes “The Lord Of The Rings”. For headlines that need strict AP or Chicago casing, review the result once — it takes seconds.",
  },
  {
    q: "What’s the difference between camelCase and PascalCase?",
    a: "Both smash words together with each word capitalized, except the first: camelCase starts lowercase (used for JavaScript variables and functions), PascalCase starts uppercase (used for classes and components). Both lowercase the rest of each word, so NASA becomes Nasa inside a camelCase or PascalCase name — restore acronyms by hand afterwards.",
  },
  {
    q: "When would I use snake_case or kebab-case?",
    a: "snake_case is the convention for Python variables, database columns, and file names. kebab-case is standard for URLs, CSS classes, and HTML attributes. Converting by hand is error-prone — paste and convert instead.",
  },
  {
    q: "What happens to acronyms and numbers?",
    a: "Conversion is deterministic and lowercases word interiors: NASA becomes Nasa in Title Case, camelCase, and PascalCase, while UPPERCASE and lowercase change the letters but keep the meaning obvious. Numbers and punctuation pass through untouched. One review pass after converting catches every acronym worth restoring.",
  },
  {
    q: "Is my text private?",
    a: "Yes. Conversion runs entirely in your browser — nothing is uploaded or stored, so proprietary code and unpublished drafts stay on your device.",
  },
  {
    q: "Can I convert variable names to snake_case or kebab-case?",
    a: "Yes. Paste identifiers like myVariableName and convert to snake_case for Python or kebab-case for CSS classes and URLs — the converter handles the word boundaries for you. It splits words on anything that is not a letter or digit, so “userProfileData”, “user-profile-data”, and “user profile data” all convert cleanly.",
  },
  {
    q: "How do I convert upper case to lower case?",
    a: "Paste your text and tap the lowercase chip — every capital letter becomes lowercase in one click, instantly. It works the same for a single word, a headline, or a whole paragraph, and nothing is uploaded.",
  },
  {
    q: "How do I convert lower case to upper case?",
    a: "Paste your text and tap the UPPERCASE chip — the whole text switches to upper case at once. It is the fastest way to turn a quiet sentence into a warning label or a shouty headline back into shape.",
  },
  {
    q: "Is this convert case tool really free?",
    a: "Yes — completely free, no sign-up, no limits. Convert case online as often as you like: the conversion runs entirely in your browser, so your text never leaves your device.",
  }
];

export default function CaseConverterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/case-converter" },
          { name: "Case Converter", path: "/tools/case-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Case Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Convert Case <em>Online Free</em>
            </>
          }
          tagline="Convert case online free: switch text to UPPERCASE, lowercase, Title Case, camelCase, and more — including upper case to lower case and lower case to upper case in one click. Instant, private."
        />

        <CaseConverterClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your text is never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Case Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>A case converter switches your text between naming and formatting styles in one click. Paste any text into this free online tool and convert case to UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, or aLtErNaTiNg — nine cases, live as you type, with no convert button to press. Writers fix shouty headlines, developers rename variables to match a codebase convention, SEO editors normalize title tags, and data cleaners standardize spreadsheet columns — all without retyping a word.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>The two jobs people search for most are the simplest: convert upper case to lower case when a headline or a pasted paragraph comes in shouting, and convert lower case to upper case for a warning label or a short heading that needs to stand out. Both are one tap here — paste, tap the lowercase or UPPERCASE chip, copy the result. That is why this page is built as an uppercase to lowercase converter and back: no sign-up, no upload, the result updates live as you type.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>Each case has a home: camelCase for JavaScript variables, PascalCase for class and component names, snake_case for Python and database columns, kebab-case for URLs and CSS classes, Title Case for headings, Sentence case for body copy. Title Case here capitalizes the first letter of every word — small words included — so check headlines that need strict style-guide casing. Conversion is instant and runs entirely in your browser, so drafts, code, and client copy never leave your device.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginTop: 14 }}>When NOT to use this: if you need a full URL slug — lowercase, hyphenated, and stripped of special characters and stop words — kebab-case alone is only half the job. Use the <a href="/tools/slug-generator">Slug Generator</a> instead, which builds the whole slug. And for counting words or characters in the text you just converted, the <a href="/tools/word-counter">Word Counter</a> is the next stop.</p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Upper ⇄ lower" title={<>Upper case to lower case — <em>and back</em></>} />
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
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>upper-to-lower.txt</span>
            </div>
            <pre>{`HELLO WORLD, THIS IS A TEST  →  hello world, this is a test
  (upper case to lower case, one tap)

FREE ONLINE TOOLS  →  Free Online Tools
  (then Title Case for a clean headline)`}</pre>
          </div>
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>lower-to-upper.txt</span>
            </div>
            <pre>{`hello world, this is a test  →  HELLO WORLD, THIS IS A TEST
  (lower case to upper case, one tap)

free online tools  →  FREE ONLINE TOOLS
  (uppercase for a label that must stand out)`}</pre>
          </div>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>perfect casing</em></>} />
        <Steps
          steps={[
            {
              title: "Paste your text",
              text: "A headline, a variable name, a paragraph — any text works. No sign-up, no upload, and the result updates live as you type or edit.",
            },
            {
              title: "Pick a case",
              text: "Tap one of the nine case chips — UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, or aLtErNaTiNg. The output switches instantly.",
            },
            {
              title: "Copy the result",
              text: "One click copies the converted text to your clipboard, ready to paste into code, docs, or designs. Switch chips to compare cases before you settle.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>Formats & <em>limits</em></>}
          sub="Nine cases, and the edge cases to watch."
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
              t: "All nine cases",
              d: "UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, and aLtErNaTiNg — each with a live example under its chip, updating as you type.",
            },
            {
              t: "Code & identifiers",
              d: "camelCase for JavaScript variables, PascalCase for classes and React components, snake_case for Python and database fields, kebab-case for CSS classes and URL slugs.",
            },
            {
              t: "Writing & headlines",
              d: "Title Case for headings and titles, Sentence case for body copy and UI labels, UPPERCASE sparingly — for warnings or short labels, never paragraphs.",
            },
            {
              t: "Watch the edge cases",
              d: "Acronyms (NASA → Nasa in Title Case) and apostrophes need a glance after conversion, and Title Case capitalizes every word with no small-word exceptions. The tool is deterministic, so one review pass catches everything.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Examples" title={<>Before → <em>after</em></>} />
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
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>dev-rename.txt</span>
            </div>
            <pre>{`user profile data  →  userProfileData
  (camelCase for a JS variable)

user profile data  →  user_profile_data
  (snake_case for a DB column)`}</pre>
          </div>
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>headline.txt</span>
            </div>
            <pre>{`the quick brown fox  →  The Quick Brown Fox
  (Title Case for a headline)

THE QUICK BROWN FOX  →  The quick brown fox
  (Sentence case for body copy)`}</pre>
          </div>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Use cases" title={<>When casing <em>matters</em></>} sub="Four jobs where one click beats retyping." />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Renaming a JavaScript variable",
              d: "A developer inherits a codebase where a variable is described as “user profile data” in a comment and needs it as code. She pastes it, taps camelCase, and gets userProfileData — then does the same for twelve more names in a minute.",
            },
            {
              t: "Standardizing database columns",
              d: "A data analyst gets a spreadsheet export with columns like “FirstName”, “first name”, and “FIRST-NAME”. He converts the header row to snake_case and the import stops failing on mismatched column names.",
            },
            {
              t: "Fixing a shouty headline",
              d: "A blogger pastes a draft headline typed in all caps into the converter, taps Title Case, and gets a clean headline — then fixes the one acronym the converter lowercased before publishing.",
            },
            {
              t: "Naming CSS classes",
              d: "A front-end developer writing a new component needs class names from design labels like “User Profile Card”. Kebab-case gives her user-profile-card, ready to paste into the stylesheet.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Case converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["word-counter", "slug-generator", "fancy-text-generator"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
