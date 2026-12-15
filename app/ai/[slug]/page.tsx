import { notFound } from "next/navigation";
import { pageMeta, faqJsonLd, breadcrumbJsonLd, webApplicationJsonLd } from "@/lib/site";
import { AI_PERSONAS } from "@/lib/ai-personas";
import ToolClient from "@/app/tools/ai-chatbot/ToolClient";

export function generateStaticParams() { return AI_PERSONAS.map((p) => ({ slug: p.slug })); }
const find = (slug: string) => AI_PERSONAS.find((p) => p.slug === slug);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug); if (!p) return {};
  return pageMeta({
    title: `${p.name} Free — ${cap(p.keyword)}`,
    description: `${p.name}: ${p.tagline}. Free ${p.keyword} with streaming answers, example prompts and code copy/download. No sign-up, works on mobile.`,
    path: `/ai/${p.slug}`,
    keywords: [
    "free ai tools online",
    "free ai chat",
    "ai chat",p.keyword, `${p.keyword} no sign up`, `${p.name.toLowerCase()} free`, `${p.name.toLowerCase()} free online`, "free gpt assistants", "ai chatbot free no sign up", "ai assistant free online", "claude ai alternative free", "gemini ai alternative free", "meta ai alternative free", "free ai chatbot no sign up unlimited"],
  });
}

export default async function AiPersonaPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug); if (!p) notFound();
  const faqs = [
    { q: `What is ${p.name}?`, a: `${p.name} is a free AI assistant for ${p.tagline.toLowerCase()}. It uses expert instructions for this topic, streams answers token by token, and needs no sign-up.` },
    { q: `Is this ${p.keyword} really free?`, a: "Yes. It runs on free and cheapest-credit AI models chosen automatically, so there is no sign-up and no payment. At peak times replies can slow; if one model is busy it switches automatically." },
    { q: "Is this Claude AI, Gemini AI or Meta AI?", a: "No. This is a YATools assistant and is not affiliated with Claude, Gemini, Meta, Perplexity or Muse. If you are looking for a claude ai alternative free, a gemini ai alternative free or a meta ai alternative free with no sign-up, you can chat here free." },
    { q: "Can I copy or download code from answers?", a: "Yes. Code blocks have Copy code and Download buttons with the right file extension." },
    { q: "Does it work on mobile?", a: "Yes, the chat is mobile-friendly with large tap targets and a model selector showing free models first." },
  ];
  return (
    <main className="wrap max-w-4xl mx-auto px-4 pt-24 md:pt-28 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "AI GPTs", path: "/ai/ai-assistant" }, { name: p.name, path: `/ai/${p.slug}` }])) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationJsonLd({ name: p.name, path: `/ai/${p.slug}`, description: `${p.name}: ${p.tagline}. Free ${p.keyword}, no sign-up.` })) }} />
      <header className="card mb-6 p-6 md:p-8" style={{ position: "relative", zIndex: 1 }}>
        <p className="eyebrow mb-3"><span className="dot" aria-hidden="true" /> Free AI GPT · No sign-up</p>
        <h1 className="text-3xl md:text-5xl font-bold mb-3" style={{ color: "var(--text)", lineHeight: 1.1 }}>{p.name}</h1>
        <p className="text-lg md:text-xl font-semibold mb-2" style={{ color: "var(--text2)" }}>{cap(p.keyword)}</p>
        <p className="m-0 text-base leading-relaxed" style={{ color: "var(--muted)" }}>{p.tagline}. Free, no sign-up, streaming answers. Pick another assistant from the menu below. </p><p className="mt-4 flex flex-wrap gap-2"><a className="btn btn-primary" style={{minHeight:44}} href="/tools/run-code-online">▶ Run Code Online — Compile &amp; Run</a><a className="btn" style={{minHeight:44}} href="/tools/ai-code-generator">AI Code Generator</a></p>
      </header>
      <p className="mb-6 text-base leading-relaxed">Looking for a <strong>{p.keyword}</strong> with no sign-up? {p.name} is a free online AI assistant for {p.tagline.toLowerCase()} — ask in plain words, get streaming step-by-step answers, and copy or download any code. Also try our <a href="/tools/text-to-speech"><strong>Text to Speech</strong></a>, <a href="/tools/ai-code-generator"><strong>AI Code Generator</strong></a> and <a href="/#tools">all 100 free tools &amp; GPTs</a>.</p>
      <ToolClient initialPersona={p.id} />
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-3">{p.name} free online — {p.keyword}</h2>
        <p>{p.name} works in your browser on mobile and desktop. Short questions get fast answers; longer tasks get structured steps and examples. No account, no card, no install.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
        {faqs.map((f) => (<div key={f.q} className="mb-4"><h3 className="font-bold">{f.q}</h3><p>{f.a}</p></div>))}
      </section>
      <nav className="mt-8 flex flex-wrap gap-2" aria-label="All AI assistants">
        {AI_PERSONAS.map((x) => <a key={x.id} className="btn" style={{ minHeight: 44 }} href={`/ai/${x.slug}`}>{x.name}</a>)}
      </nav>
    </main>
  );
}
