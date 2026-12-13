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

const tool = toolBySlug("ai-quiz-generator")!;

export const metadata = pageMeta({
  title: "AI Quiz Generator Free — Make Quizzes on Any Topic",
  description:
    "Generate a quiz free with AI — pick any topic, choose multiple choice or true/false, and get a ready-to-play quiz with answers in seconds. No sign-up. Try it now!",
  path: "/tools/ai-quiz-generator",
  keywords: [
  "ai quiz generator",
  "ai quiz generator free",
  "make a quiz with ai",
  "quiz maker ai",
  "generate quiz questions",
  "free quiz generator"
],
});

const FAQS = [
  {
    "q": "What happens when the free AI service hits its daily limit?",
    "a": "This generator runs on the free YATools AI, which has a daily quota per IP address. When it is spent, the page shows an error saying the limit is hit and resets at midnight UTC — so come back after midnight UTC. There is no account to create and no way to pay for more."
  },
  {
    "q": "How long can my topic be?",
    "a": "500 characters at most — the box shows a character count as you type, and anything past 500 is cut off. A topic works best as one or two sentences, like “photosynthesis for a Year 9 biology class”. Do not paste a whole chapter — only the topic line is read."
  },
  {
    "q": "Why only 5 or 10 questions — and only multiple choice or true/false?",
    "a": "Those are the only options the tool offers: multiple choice with four options (A–D), true/false, or a mix of the two; easy, medium, or hard difficulty; and 5 or 10 questions. There is no fill-in-the-blank, matching, or short-answer mode,"
  },
  {
    "q": "How does scoring work?",
    "a": "Tap an answer for each question and the page tells you immediately whether it is right. The “See my score” button stays disabled until every question is answered, then it shows your total out of 5 or 10. Scores are not saved anywhere, so copy the quiz into your own document if you need a record."
  },
  {
    "q": "Can I trust the answers for a real exam or competition?",
    "a": "No — verify the answer key first. The AI usually gets straightforward questions right, but it can write a confident-sounding wrong answer, especially on niche topics, recent events, or questions with two defensible answers. Check each answer against a textbook or a reliable source before the quiz counts for anything."
  },
  {
    "q": "What do I get when I download the quiz?",
    "a": "A plain .txt file containing the quiz exactly as the AI wrote it — questions, options, and answers in text form. There is no PDF export or share link, so paste the text into Google Docs, Word, or your slides app to format it."
  },
  {
    "q": "Why did my quiz come back as plain text instead of clickable questions?",
    "a": "Occasionally the AI returns the quiz in a format the page cannot parse into clickable questions. The page then shows the raw text instead, with the same copy and download buttons — press generate again for a fresh attempt."
  }
];

const STEPS = [
  {
    "title": "Enter a topic",
    "text": "Type a topic in up to 500 characters — “the solar system”, “basic Python”, “World War II”. A focused topic gives a focused quiz; “science” gives a scattered one."
  },
  {
    "title": "Pick type, difficulty, length",
    "text": "Multiple choice (four options, A–D), true/false, or a mix; easy, medium, or hard; 5 or 10 questions. The defaults — multiple choice, medium, 5 questions — suit most revision sessions."
  },
  {
    "title": "Play it, then copy or download",
    "text": "Tap answers on the page, watch each one mark right or wrong instantly, then press “See my score” for your total. Copy the quiz or save it as a .txt file to use in class, in a group chat, or on paper."
  }
];

const USE_CASES = [
  {
    "title": "A teacher’s Monday starter",
    "text": "A Year 9 biology teacher needs a 10-question medium mixed quiz on photosynthesis for Monday’s first lesson. She types the topic on Sunday evening, downloads the .txt file, and prints it."
  },
  {
    "title": "A medical student revising",
    "text": "Between lectures, a medical student turns each cardiology chapter heading into a 5-question hard quiz and plays it on her phone. Getting a question wrong tells her exactly which page to re-read."
  },
  {
    "title": "A pub quiz host",
    "text": "A trivia-night host needs fresh questions on 90s movies that his regulars have not heard before. He generates a 10-question easy mixed quiz and checks the answer key against IMDb before the night starts."
  },
  {
    "title": "A warehouse safety check",
    "text": "A new-hire trainer needs proof that four warehouse starters understood the safety briefing. He makes a 5-question easy true/false quiz on the rules — lifting, forklifts, fire exits — and only signs off staff who score 5 out of 5."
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

const RELATED_SLUGS: string[] = [
  "ai-chatbot",
  "ai-writer",
  "ai-code-generator",
];

const CODE_EXAMPLE = `// Call the free AI text API from JavaScript
const res = await fetch("/api/v1/ai", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt: "Hello! What can you do?" }),
});
const reply = (await res.json()).data.text;`;

export default function AiQuizGeneratorPage() {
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
          AI Quiz Generator <em>Free</em>
        </h1>
        <p className="sec-sub mx-auto mt-4">A free AI quiz generator: pick any topic and get a ready-to-play quiz — multiple choice or true/false, easy to hard — with answers and your score, no sign-up.</p>
      </header>

      <section aria-label="AI Quiz Generator tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          AI quizzes can contain a wrong answer — always check the key before using a quiz for a class or a test.
        </p>
      </section>

      <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>AI Quiz Generator</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>You name the topic — this free AI quiz generator writes the quiz. Pick multiple choice with four options, true/false, or a mix, set the difficulty to easy, medium, or hard, and get 5 or 10 questions with a full answer key in seconds, with no sign-up. The quiz plays right on the page: tap an answer, see instantly whether it is right, and get your score at the end. Teachers get a practice quiz for today’s lesson, students get a way to test themselves instead of re-reading, and trivia hosts get fresh questions on any theme.</p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>The questions are written by a free YATools AI, which keeps the tool free but comes with one real limit: the service has a daily quota per IP address, and when it is spent the generator stops until midnight UTC. Generate important quizzes earlier in the day rather than at the last minute. And one honest warning: AI can write a confident-sounding wrong answer, so verify the key before the quiz counts for anything.</p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>When NOT to use this: if you need study notes, a summary, or an explanation of a topic rather than questions about it, a quiz is the wrong shape — use the <Link href="/tools/ai-writer">AI Writer</Link> to draft the notes first, then turn them into a quiz here. And if you want an open-ended chat about a subject, the <Link href="/tools/ai-chatbot">AI Chatbot</Link> is the better fit.</p>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Formats &amp; limits</p>
        <h2 className="sec-title">
          Formats &amp; <em>limits</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="card p-6">
              <h3 className="font-bold">Your topic</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                Up to 500 characters, counted live as you type. One or two sentences work best — only the topic line is read.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Question types</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                Multiple choice with four options (A–D), true/false, or a mix of both. No fill-in-the-blank, matching, or short-answer questions.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Length & difficulty</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                5 or 10 questions; easy, medium, or hard. The same topic at hard difficulty asks for specifics a beginner quiz skips.
              </p>
            </div>
            <div className="card p-6">
              <h3 className="font-bold">Daily AI limit</h3>
              <p className="text-sm mt-1" style={{ color: "var(--text2)" }}>
                The free text-AI service has a daily quota per IP address. When it is spent you will see a limit message until the midnight UTC reset.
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
        <CodeBlock label="JavaScript — generate text with the free AI text API" code={CODE_EXAMPLE} />
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Your topic is sent to the free AI service only to generate the quiz. Nothing is stored in an account — avoid pasting passwords, keys, or private information.
      </div>
    <p className="card p-4 my-6"><a className="btn btn-primary" style={{minHeight:44}} href="/tools/run-code-online">▶ Run Code Online — Compile &amp; Run HTML, Python, JavaScript</a></p></main>
  );
}
