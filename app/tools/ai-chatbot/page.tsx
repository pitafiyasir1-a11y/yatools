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

const tool = toolBySlug("ai-chatbot")!;

export const metadata = pageMeta({
  title: "AI Chatbot Free, No Sign Up — Chat with AI Online",
  description:
    "Chat with a free AI chatbot online — ask questions, get explanations, brainstorm ideas, and draft messages. No sign-up, no app. Free model with a daily limit, so replies can slow at peak times. Try it now!",
  path: "/tools/ai-chatbot",
  keywords: [
    "free ai tools",
    "ai chat free online",
    "free ai chat",
    "chat ai",
    "ai chat",
  "ai chatbot free no sign up",
  "free ai chatbot",
  "chat with ai online",
  "ai chat bot",
  "talk to ai free",
  "ai assistant free",
  "ai chatbot for students free",
  "ethical hacking ai assistant",
  "free gpt assistants"
],
});

const FAQS = [
  {
    "q": "What free GPT assistants are included?",
    "a": "Student GPT for homework and exams, Business GPT, Ethical Hacker GPT for security learning, Coding GPT, Marketing & SEO GPT, Writing GPT, Data & Excel GPT, Career & Interview GPT, and Teacher GPT — each with its own expert instructions and example prompts, all free with no sign-up."
  },
  {
    "q": "Is this AI chatbot really free?",
    "a": "Yes — no sign-up, no app, no credits. It runs on a free AI text model with a per-IP daily limit, so chat is free but not unlimited: at peak times replies slow, and the free tier can run out for the day. If a reply fails, try again later."
  },
  {
    "q": "Does the chatbot remember what I said?",
    "a": "Yes, for a short while — it keeps your last 8 messages as context, so follow-ups like “explain that more simply” work. Anything older is forgotten, and Clear chat wipes the thread entirely."
  },
  {
    "q": "Can the chatbot be wrong?",
    "a": "Yes. AI models sometimes state wrong facts confidently. It is instructed to say when it does not know something rather than invent facts, links, or quotes — but it still gets things wrong. Treat answers as a starting point and double-check dates, numbers, and important claims."
  },
  {
    "q": "Why is the chatbot slow or not replying?",
    "a": "It runs on a free text-AI service shared by everyone using this tool, with a daily limit per IP address. At busy times it queues or refuses requests, and when the day's allowance is used up it stops until the limit resets. Shorter questions help, as does trying again later."
  },
  {
    "q": "Is my chat private?",
    "a": "Your messages are sent to the free AI service only to generate replies, and nothing is stored in an account here. Still, avoid sharing passwords, addresses, or sensitive personal information."
  },
  {
    "q": "How long can my messages be?",
    "a": "Each message is capped at 1,000 characters. For a long question, split it and follow up — the chatbot keeps the last 8 messages as context."
  },
  {
    "q": "What should I not ask it?",
    "a": "Don't rely on it for medical, legal, or financial decisions — it is a general chatbot, not a professional. It also can't browse the web, so don't ask it for today's news, prices, or scores."
  }
];

const STEPS = [
  {
    "title": "Ask your question",
    "text": "Type anything up to 1,000 characters — a homework question, an idea to explore, or a message to draft."
  },
  {
    "title": "Read the reply",
    "text": "The AI answers in seconds. Ask a follow-up and it remembers your last 8 messages."
  },
  {
    "title": "Copy what you need",
    "text": "Use the answer as a starting point — edit it in your own words before using it, and double-check important facts."
  }
];

const USE_CASES = [
  {
    "title": "Homework, explained simply",
    "text": "A student stuck on a physics problem at 11pm types it in, asks for an explanation like she's five, then asks for one worked example."
  },
  {
    "title": "A tricky message, drafted",
    "text": "A new freelancer needs to tell a client the deadline has slipped. She asks the chatbot for a polite draft, then rewrites it in her own voice before sending — the awkward first sentence is no longer blank."
  },
  {
    "title": "Brainstorming blog titles",
    "text": "A blogger with a finished post and no headline asks for ten title ideas and combines the two best."
  },
  {
    "title": "Interview prep",
    "text": "A graduate with an interview tomorrow asks the chatbot to quiz her on common questions for the role, answers out loud, and gets feedback on each answer."
  }
];

const LIMITS = [
  {
    "title": "Message length",
    "text": "Each message is capped at 1,000 characters. Split long questions into parts — the chat keeps your last 8 messages as context."
  },
  {
    "title": "Short memory",
    "text": "Only your last 8 messages are sent with each new question. Re-state key details if the conversation runs long."
  },
  {
    "title": "Free-tier limit",
    "text": "The free text-AI service has a daily limit per IP address. Replies slow at peak times, and when the allowance is used up the chat stops until it resets."
  },
  {
    "title": "No account, no storage",
    "text": "No sign-up, no saved history. Clear chat wipes the thread."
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
  "ai-writer",
  "ai-code-generator",
  "ai-quiz-generator"
];

const CODE_EXAMPLE = `// Call the free AI text API from JavaScript
const res = await fetch("/api/v1/ai", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt: "Hello! What can you do?" }),
});
const reply = (await res.json()).data.text;`;

export default function AiChatbotPage() {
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
          AI Chatbot Free, <em>No Sign Up</em>
        </h1>
        <p className="sec-sub mx-auto mt-4">A free AI chatbot: ask questions, get explanations, brainstorm ideas, and draft messages — no sign-up, no app, no credits.</p>
      </header>

      <section aria-label="AI Chatbot tool">
        <ToolClient />
        <p
          className="text-center text-sm mt-5"
          style={{ color: "var(--muted)" }}
        >
          Free AI chat — answers come from a free AI text model, so they can be slow at peak times and are sometimes wrong. Double-check important facts.
        </p>
      </section>

      <section className="mt-14">
        <p className="sec-label">About this tool</p>
        <h2 className="sec-title">
          About the <em>AI Chatbot</em>
        </h2>
        <div className="card p-6 mt-6">
          <p className="text-sm" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            An AI chatbot answers questions, explains things, brainstorms ideas, and drafts messages — like texting a knowledgeable friend who never sleeps. This free online chatbot needs no account, no app, and no credits: type a question and get an answer in seconds. It runs on a free YATools AI with a short memory — your last 8 messages travel with each new question, so follow-ups like “explain that more simply” work, and anything older is forgotten. Our walkthrough of what it can and can&apos;t do is on the blog: <Link href="/blog/ai-chatbot-free">AI chatbot free, no sign up</Link>.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            Free here means free with a limit, not unlimited: the shared free tier has a daily allowance per IP address, so at busy times replies slow down and the chat can stop until the limit resets — if a reply fails, try again later. The model is told to say when it doesn&apos;t know something instead of inventing facts, links, or quotes, but it still gets things wrong — use it for ideas, explanations, and drafts, and double-check anything important. Nothing is stored in an account here, but messages do go to the AI service to generate replies — never share passwords or sensitive personal information.
          </p>
          <p className="text-sm mt-4" style={{ color: "var(--text2)", lineHeight: 1.8 }}>
            When NOT to use this: if you need a finished piece of writing rather than a back-and-forth — a full essay, article, or cover letter — go straight to the <Link href="/tools/ai-writer">AI Writer</Link>, built for long-form drafts. If you need working code, use the <Link href="/tools/ai-code-generator">AI Code Generator</Link> instead of coaxing snippets out of a general chat. And for medical, legal, or financial decisions, talk to a qualified person — a general chatbot is not a professional.
          </p>
        </div>
      </section>

      <section className="mt-14">
        <p className="sec-label">Formats &amp; limits</p>
        <h2 className="sec-title">
          What the chat <em>can and can&apos;t do</em>
        </h2>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          {LIMITS.map((u) => (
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
          The same free text model behind this chatbot is available as a public API — one POST request, no key.
        </p>
        <CodeBlock label="JavaScript — chat with the free AI text API" code={CODE_EXAMPLE} />
      </section>

      <div className="notice mt-12 max-w-3xl mx-auto">
        <strong>Private by design.</strong> Your messages are sent to the free AI service only to generate replies. Nothing is stored in an account — avoid sharing passwords or sensitive personal information.
      </div>
    <p className="card p-4 my-6"><a className="btn btn-primary" style={{minHeight:44}} href="/tools/run-code-online">▶ Run Code Online — Compile &amp; Run HTML, Python, JavaScript</a></p></main>
  );
}
