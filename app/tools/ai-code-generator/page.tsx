import Link from "next/link";
import {
  SITE,
  pageMeta,
  toolBySlug,
  breadcrumbJsonLd,
  faqJsonLd,
  type ToolDef,
} from "@/lib/site";
import ToolClient from "./ToolClient";
import { ToolIcon } from "@/components/tool-icons";

const tool = toolBySlug("ai-code-generator")!;

export const metadata = pageMeta({
  title: "AI Code Generator Free No Sign-Up — Write Python, JavaScript & HTML Code",
  description:
    "AI code generator free, no sign-up — describe what you need in plain words and get working Python, JavaScript, HTML, SQL, Java and 11 more languages, streamed live. No account, no login. Try it now!",
  path: "/tools/ai-code-generator",
  keywords: [
    "claude ai alternative for coding free",
    "ai code generator online free",
    "ai code generator python",
  "ai code generator free no sign up",
  "ai code generator free no login",
  "ai code generator free",
  "generate code with ai",
  "ai python code generator",
  "free ai coding tool",
  "write code with ai",
  "ai programmer"
],
});

const FAQS = [
  {
    "q": "Is the generated code correct?",
    "a": "Usually, but not always. AI code can have bugs, security holes, or outdated patterns — always read it, run it, and test it before using it in anything important. Treat a passing first run as a good sign, not proof."
  },
  {
    "q": "What should I include in the task description?",
    "a": "The inputs, the expected output, and the edge cases. “A function that checks if a string is a palindrome” works; adding “ignore spaces and capital letters, return true or false” works better. The box allows up to 8,000 characters, and code streams in live as it is generated."
  },
  {
    "q": "Can it build a whole app?",
    "a": "No — it writes functions, snippets, and single files. Whole applications need architecture, testing, and decisions no snippet generator can do. Use it for the pieces, and design the app yourself."
  },
  {
    "q": "Can I use the code in my own project?",
    "a": "Yes. Review it first — you are responsible for what you ship. For production code, have a human review it, and never paste in passwords, API keys, or private code you wouldn't want leaving your machine."
  },
  {
    "q": "Why does the result have no explanation?",
    "a": "By design: the tool asks the model for only the code with one short comment at the top, and strips any markdown fences the model adds anyway. Press the Explain code button under any result for a plain-English explanation, or Fix / improve to get a corrected version."
  },
  {
    "q": "What if the result is empty or an error appears?",
    "a": "The writer runs on a free shared text model with per-IP daily limits, so at busy times it can return an empty result or an error. Wait a minute and try again with a shorter, more specific task."
  },
  {
    "q": "Does it work for SQL and HTML too?",
    "a": "Yes — 16 languages are supported, including SQL, HTML/CSS, TypeScript, React, PHP, C++, Go and Rust alongside Python, JavaScript, and Java. Describe the tables for SQL (“total sales by city, highest first”) or the layout for HTML (“a login form with email and password fields”), and the model returns the matching code."
  }
];

const STEPS = [
  {
    "title": "Describe the task",
    "text": "Plain words work — “a function that checks if a string is a palindrome”. The task box allows up to 8,000 characters; include the inputs, the expected output, and any edge cases."
  },
  {
    "title": "Pick a language",
    "text": "16 languages including Python, JavaScript, TypeScript, HTML/CSS, React, SQL, Java, PHP, C++, Go and Rust. Code streams in live, complete and runnable, with comments you can turn off."
  },
  {
    "title": "Copy and test",
    "text": "Copy the code into your project, run it, and fix anything that fails. AI code can have bugs, security holes, or outdated patterns — never run code you don't understand on important data."
  }
];

const USE_CASES = [
  {
    "title": "A homework function, unstuck",
    "text": "A first-year CS student needs a Python function that removes duplicates from a list while keeping the order; she describes it in plain words, gets working code, and studies how it works before submitting her own version."
  },
  {
    "title": "Boilerplate without the typing",
    "text": "A developer scaffolding a form asks for an HTML/CSS login form with validation states, pastes the result into a mockup, and spends the saved hour on the logic instead of the markup."
  },
  {
    "title": "A query from a sentence",
    "text": "An analyst who knows her tables but not SQL types “total sales by city for last month, highest first” and gets a SELECT with a JOIN and GROUP BY she can run and adjust."
  },
  {
    "title": "A utility for a non-programmer",
    "text": "A shop owner asks for a JavaScript snippet that formats phone numbers as they are typed, and drops it into his order form without learning to code first."
  }
];

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Tools", path: "/tools" },
  { name: tool.name, path: `/tools/${tool.slug}` },
];

function softwareAppJsonLd(t: ToolDef) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${t.name} — ${SITE.name}`,
    url: `${SITE.url}/tools/${t.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: t.description,
  };
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className="code-window mt-4">
      <div className="code-bar">
        <span className="code-dot" style={{ background: "#ff5f57" }} />
        <span className="code-dot" style={{ background: "#febc2e" }} />
        <span className="code-dot" style={{ background: "#28c840" }} />
        <span
          className="font-mono2 text-xs ml-2"
          style={{ color: "#a9a7a0" }}
        >
          {label}
        </span>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="card p-2 sm:p-4 mt-6">
      {faqs.map((f) => (
        <details key={f.q} className="faq-item">
          <summary className="faq-q">
            {f.q}
            <span aria-hidden="true">+</span>
          </summary>
          <p className="faq-a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

function RelatedGrid({ related }: { related: ToolDef[] }) {
  return (
    <div className="tool-grid mt-6">
      {related.map((t) => (
        <Link
          key={t.slug}
          href={`/tools/${t.slug}`}
          className="card card-hover p-5 block"
        >
          <span className={`badge badge-${t.badgeColor}`}>
            {t.badge}
          </span>
          <h3 className="font-display text-2xl mt-3">{t.name}</h3>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            {t.tagline}
          </p>
        </Link>
      ))}
    </div>
  );
}

const RELATED_SLUGS: string[] = ["json-formatter", "regex-tester", "ai-writer"];

const CODE_EXAMPLE = `// Call the free AI text API from JavaScript
const res = await fetch("/api/v1/ai", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt: "Hello! What can you do?" }),
});
const reply = (await res.json()).data.text;`;

export default function AiCodeGeneratorPage() {
  const related = RELATED_SLUGS
    .map((s) => toolBySlug(s))
    .filter((t): t is ToolDef => Boolean(t));

  return (
    <main className="wrap py-10 md:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareAppJsonLd(tool)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd(crumbs)),
        }}
      />

      <nav
        aria-label="Breadcrumb"
        className="font-mono2 text-xs mb-8 flex items-center gap-2"
        style={{ color: "var(--muted)" }}
      >
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <span>/</span>
        <Link href="/#tools" className="hover:underline">
          Tools
        </Link>
        <span>/</span>
        <span style={{ color: "var(--text)" }}>{tool.name}</span>
      </nav>

      <header className="text-center max-w-3xl mx-auto mb-10">
        <span aria-hidden="true" className="tool-icon tool-icon-lg" style={{ margin: "0 auto 16px" }}>
          <ToolIcon slug={tool.slug} />
        </span>
        <span className="eyebrow">
          <span className="dot" />
          Free tool
        </span>
        <h1 className="hero-title mt-5">
          AI Code Generator <em>Free</em>
        </h1>
        <p className="sec-sub mx-auto mt-4">AI code generator free, no sign-up: describe what you need in plain words and get working code in 16 languages — Python, JavaScript, TypeScript, HTML/CSS, React, SQL, Java, PHP, C++, Go, Rust and more — streamed live as it generates.</p>
      </header>

      <section aria-label="AI Code Generator tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          AI code can contain bugs — always read it, test it, and never run code you do not understand on important data.
        </p>
      </section>

      <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>AI Code Generator</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            You know what you want the code to do — this free AI code generator writes it for you. Describe the task in plain words, pick from 16 languages, and watch complete working code stream in live, with no sign-up. Beginners get unstuck on homework, developers scaffold boilerplate fast, and non-programmers build small utilities without learning to code first.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            The generator streams only the code, with line numbers and syntax colours, and strips any markdown fences the model adds. Copy it, download it as a file, ask it to explain or fix/improve the code, or switch language and regenerate without refreshing — your previous result is never lost if a generation fails, because backup routes retry automatically. But AI code can contain bugs, security holes, or outdated patterns, so always read it and test it before using it, and never run code you do not understand on important data. It writes functions and snippets, not whole applications, and it runs on a free shared text model with per-IP daily limits, so a busy hour can mean a failed generation — wait a minute and try again.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When not to use this: when the code touches money, passwords, or production data — payment handling, authentication, database migrations — a snippet you haven't reviewed is a liability, not a shortcut. Write those paths yourself or have a human review every line. For understanding code you already have, the <a href="/tools/ai-chatbot">AI Chatbot</a> explains it line by line, and for testing a generated pattern, the <a href="/tools/regex-tester">Regex Tester</a> runs it safely first.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Formats &amp; limits</p>
        <h2 className="sec-title">
          What it <em>handles</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="card p-6">
            <h3 className="font-bold">Languages</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              16 languages: Python, JavaScript, TypeScript, HTML/CSS, React, SQL, Java, PHP, C++, C#, Go, Rust, Ruby, Kotlin, Swift, Bash
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Input</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Task description up to 8,000 characters in plain words — inputs, expected output, and edge cases included
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Output</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Complete runnable code streamed live with line numbers — copy, download as a file, explain, or fix/improve
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-bold">Scope & limits</h3>
            <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
              Functions, snippets, and single files — not whole applications; free YATools AI model with per-IP daily limits, no sign-up
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">How it works</p>
        <h2 className="sec-title">
          Three steps to <em>done</em>
        </h2>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {STEPS.map((s, i) => (
            <div key={s.title} className="card p-6">
              <div
                className="font-display text-4xl"
                style={{ color: "var(--red)" }}
              >
                {i + 1}
              </div>
              <h3 className="font-bold mt-2">{s.title}</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Use cases</p>
        <h2 className="sec-title">
          What it is <em>for</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {USE_CASES.map((u) => (
            <div key={u.title} className="card p-6">
              <h3 className="font-bold">{u.title}</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                {u.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">FAQ</p>
        <h2 className="sec-title">
          Questions, <em>answered</em>
        </h2>
        <FaqList faqs={FAQS} />
      </section>

      <section className="mt-14">
        <p className="sec-label">Related tools</p>
        <h2 className="sec-title">
          Keep <em>going</em>
        </h2>
        <RelatedGrid related={related} />
      </section>

      <section className="mt-14">
        <p className="sec-label">For developers</p>
        <h2 className="sec-title">
          Use the <em>free API</em> in your own app
        </h2>
        <p className="sec-sub mt-2">
          The same free text model behind this tool is available as a public API — one POST request, no key.
        </p>
        <CodeBlock label="JavaScript — generate code with the free AI text API" code={CODE_EXAMPLE} />
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Your task description is sent to the free AI service only to generate the code. Nothing is stored in an account — avoid pasting passwords, keys, or private code.
      </div>
    <p className="card p-4 my-6"><a className="btn btn-primary" style={{minHeight:44}} href="/tools/run-code-online">▶ Run Code Online — Compile &amp; Run HTML, Python, JavaScript</a></p></main>
  );
}
