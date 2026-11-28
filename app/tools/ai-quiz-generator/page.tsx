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
    "q": "Is this AI quiz generator really free?",
    "a": "Yes — free with no sign-up. Enter any topic, pick the question type and difficulty, and get a quiz back in seconds."
  },
  {
    "q": "Can I play the quiz on the page?",
    "a": "Yes. Tap an answer for each question and the page tells you right away whether you got it right. When you finish, press “See my score” for your total."
  },
  {
    "q": "Are the AI quiz answers always right?",
    "a": "Usually, but not always. AI can write a plausible-looking wrong answer, especially on niche or fast-changing topics — always check the answers before using a quiz for a class, a test, or a competition."
  },
  {
    "q": "What topics can I quiz on?",
    "a": "Anything you can describe: school subjects, history, science, sports, movies, programming, languages, general knowledge — if you can name it, the generator can quiz on it."
  },
  {
    "q": "Can I use the quiz in my class or on my site?",
    "a": "Yes. Copy it or download it as a .txt file and use it wherever you like. Just verify the answers first — the quiz is only as good as its key."
  }
];

const STEPS = [
  {
    "title": "Enter a topic",
    "text": "Anything works — “the solar system”, “basic Python”, “World War II”."
  },
  {
    "title": "Pick type, difficulty, length",
    "text": "Multiple choice, true/false, or mixed; easy, medium, or hard; 5 or 10 questions."
  },
  {
    "title": "Play it, then copy or download",
    "text": "Tap answers on the page, check your score, then copy the quiz or save it as a .txt file."
  }
];

const USE_CASES = [
  {
    "title": "Teachers and tutors",
    "text": "A quick practice quiz on today's lesson, in seconds — no worksheet to design."
  },
  {
    "title": "Students revising",
    "text": "Turn a chapter into a quiz and test yourself instead of re-reading it."
  },
  {
    "title": "Trivia nights",
    "text": "Fresh questions on any theme — movies, sports, music, geography — ready to read out."
  },
  {
    "title": "Trainers and onboarding",
    "text": "Check that a new hire actually absorbed the material with a short quiz."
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
  "ai-code-generator"
];

const CODE_EXAMPLE = `// Call the free AI text API from JavaScript
const res = await fetch("https://text.pollinations.ai/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Hello! What can you do?" }],
  }),
});
const reply = await res.text(); // plain text, no key needed`;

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
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            You name the topic — this free AI quiz generator writes the quiz. Pick multiple choice, true/false, or a mix, set the difficulty, and get 5 or 10 questions with a full answer key in seconds, with no sign-up. Teachers get a practice quiz for today&apos;s lesson, students get a way to test themselves instead of re-reading, and trivia hosts get fresh questions on any theme.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            The quiz plays right on the page: tap an answer, see instantly whether it&apos;s right, and get your score at the end. Copy it or download it as a .txt file to use anywhere. One honest limit: AI can write a confident-sounding wrong answer, so verify the key before the quiz counts for anything.
          </p>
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
    </main>
  );
}
