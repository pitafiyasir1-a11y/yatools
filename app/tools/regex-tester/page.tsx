import RegexTesterClient from "./ToolClient";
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

const tool = toolBySlug("regex-tester")!;

export const metadata = pageMeta({
  title: "Regex Tester Online Free - Test Regular Expressions Live",
  description:
    "Regex tester online free: test regular expressions against sample text with live match highlighting, match count, and capture-group display. 100% in-browser, private.",
  path: "/tools/regex-tester",
  keywords: [
    "regex tester online free",
    "regex tester online",
    "regular expression tester",
    "test regex online",
    "javascript regex tester",
    "regex tester free",
  ],
});

const faqs = [
  {
    q: "How do I test a regular expression?",
    a: "Type your pattern in the top box, pick flags (g for all matches, i to ignore case), and paste test text below. Matches highlight live as you type, with the count and capture groups listed underneath.",
  },
  {
    q: "Which regex flavor is this?",
    a: "JavaScript — the same engine your browser and Node.js use. Patterns that work here work in JavaScript code. Python, Java, and PCRE differ slightly: Python writes named groups as (?P<name>...) while JavaScript uses (?<name>...), so a pattern copied from a Python tutorial may need adjusting.",
  },
  {
    q: "What do the flags do?",
    a: "g finds every match instead of just the first; i ignores case; m makes ^ and $ match at line starts and ends; s lets . match newlines; u enables full Unicode mode; y (sticky) matches only from the last match position.",
  },
  {
    q: "Why does my pattern show “Invalid pattern”?",
    a: "The pattern has a syntax error — an unclosed bracket or parenthesis, a stray backslash, or a bad quantifier. The error message names the problem; fix that spot and the highlights return.",
  },
  {
    q: "How are capture groups shown?",
    a: "Parentheses in your pattern create groups. Each match lists its groups as $1, $2, and so on, in order, with the character index where the match starts. Named groups (?<name>...) appear in the same list by position.",
  },
  {
    q: "Is there a limit on matches?",
    a: "The tester stops after 1,000 matches so a runaway pattern cannot freeze the tab, and the results list shows the first 50 matches in detail. If you hit either limit, narrow the pattern or test a shorter piece of text.",
  },
  {
    q: "Is my pattern or test text uploaded?",
    a: "No. Testing runs entirely in your browser with the built-in JavaScript regex engine. Your patterns and test data — including log lines and customer data — never leave your device.",
  },
];

export default function RegexTesterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Regex Tester", path: "/tools/regex-tester" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Regex Tester" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Regex Tester</em> Online
            </>
          }
          tagline="Test regular expressions live: matches highlight as you type, with counts and capture groups — free, no sign-up."
        />

        <RegexTesterClient />
        <PrivacyNote>
          Testing runs 100% in your browser with the built-in JavaScript regex engine — your
          patterns and test text are never uploaded, stored, or sent anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>regex tester</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Regular expressions are powerful and unforgiving: one misplaced bracket and nothing
            matches, and the error message rarely says where. This free regex tester shows you
            exactly what your pattern does, live, as you type it — matches highlighted in the text,
            a count, the character index of each match, and every capture group listed as $1, $2,
            and so on. It starts with an email pattern already loaded and a test sentence
            containing two real addresses and one fake one, so you can see the format working
            before writing your own pattern — the fake address stays unhighlighted, which is the
            point.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The flavor is JavaScript — the same engine your browser and Node.js use — so a pattern
            that works here works in your frontend and backend JavaScript code without changes.
            Toggle the six flags (g, i, m, s, u, y) and the highlights update instantly, which is
            how you learn what each flag actually does instead of guessing from documentation.
            Syntax errors are reported immediately with the browser&apos;s own error message, and
            everything runs in your tab: log lines, customer data, and test strings never leave
            your device. More developer tools live on the{" "}
            <a href="/developer-tools">developer tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: do not parse JSON or HTML with a regular expression — nested
            structures defeat regex, and the pattern you end up with is fragile and unreadable.
            For JSON, use the <a href="/tools/json-formatter">JSON Formatter</a>, which parses and
            validates the real structure instead of guessing at it with pattern matching.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Engine & limits"
          title={<>What the tester <em>runs on</em></>}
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
              t: "Engine",
              d: "Your browser's built-in JavaScript RegExp engine — the same one Node.js uses. No server, no upload, no account. A pattern that works here works in JavaScript code.",
            },
            {
              t: "Flags",
              d: "All six JavaScript flags as toggle buttons: g (global), i (ignore case), m (multiline), s (dot matches newlines), u (Unicode), y (sticky, from last match position).",
            },
            {
              t: "Match display",
              d: "Every match is highlighted in the test text with its character index, and capture groups are listed per match. The results list shows the first 50 matches in detail.",
            },
            {
              t: "Safety cap",
              d: "Matching stops after 1,000 matches so a greedy pattern cannot freeze the tab. Empty matches are handled by advancing one character at a time, so the tester never loops forever.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your match</em></>} />
        <Steps
          steps={[
            {
              title: "Type your pattern",
              text: "Enter the regex in the top box. Syntax errors are reported immediately with the reason.",
            },
            {
              title: "Pick flags",
              text: "g for all matches, i to ignore case, m for multiline — toggle the ones your pattern needs.",
            },
            {
              title: "Read the highlights",
              text: "Matches light up in the test text, with a count and every capture group listed below.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a pattern <em>needs proving</em></>}
          sub="Test it here before it ships."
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
              t: "Signup-form validation",
              d: "A developer is about to ship an email check on a signup form. She tests her pattern here against real and fake addresses first, and finds it rejects “name+tag@example.com” — fixed before a single user hits it.",
            },
            {
              t: "Pulling IDs from logs",
              d: "A support engineer has 2,000 lines of server logs and needs every order ID. He writes \\bORD-\\d{6}\\b, watches the matches highlight, and copies the count to confirm nothing was missed.",
            },
            {
              t: "Bulk text cleanup",
              d: "An editor inherits a document full of double spaces and stray tabs. She tests \\s{2,} against a sample paragraph here to see exactly what it catches before running the replacement across the whole file.",
            },
            {
              t: "Learning regex",
              d: "A student learning regular expressions starts from the preloaded email pattern, changes one piece at a time, and watches the highlights move — the fastest way to learn what \\b, \\d, and + actually do.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Regex <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["json-formatter", "base64-encoder-decoder", "url-encoder-decoder"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
