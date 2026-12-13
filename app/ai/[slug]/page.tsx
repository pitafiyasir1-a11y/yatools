import { notFound } from "next/navigation";
import { pageMeta, faqJsonLd } from "@/lib/site";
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
    keywords: [p.keyword, `${p.name.toLowerCase()} free`, "free gpt assistants", "ai chatbot free no sign up"],
  });
}

export default async function AiPersonaPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug); if (!p) notFound();
  const faqs = [
    { q: `What is ${p.name}?`, a: `${p.name} is a free AI assistant for ${p.tagline.toLowerCase()}. It uses expert instructions for this topic, streams answers token by token, and needs no sign-up.` },
    { q: `Is this ${p.keyword} really free?`, a: "Yes. It runs on free and cheapest-credit AI models chosen automatically, so there is no sign-up and no payment. At peak times replies can slow; if one model is busy it switches automatically." },
    { q: "Can I copy or download code from answers?", a: "Yes. Code blocks have Copy code and Download buttons with the right file extension." },
    { q: "Does it work on mobile?", a: "Yes, the chat is mobile-friendly with large tap targets and a model selector showing free models first." },
  ];
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <h1 className="text-3xl md:text-4xl font-bold mb-2">{p.name} — {cap(p.keyword)}</h1>
      <p className="mb-6" style={{ color: "var(--muted)" }}>{p.tagline}. Free, no sign-up, streaming answers. Pick another assistant from the menu below.</p>
      <ToolClient initialPersona={p.id} />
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
