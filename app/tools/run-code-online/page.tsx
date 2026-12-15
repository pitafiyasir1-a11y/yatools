import { pageMeta, faqJsonLd, breadcrumbJsonLd, webAppJsonLd, toolBySlug, SITE } from "@/lib/site";
import ToolClient from "./ToolClient";
const tool = toolBySlug("run-code-online")!;
export const metadata = pageMeta({
  title: "Run Code Online Free — Online Compiler for HTML, Python & JavaScript",
  description: "Run code online free, no sign-up: online compiler and code runner for HTML/CSS/JavaScript, Python, TypeScript, SQL and Lua. Paste code, press Run, see live output instantly in your browser.",
  path: "/tools/run-code-online",
  keywords: ["run code online free","online compiler","online compiler python","online compiler javascript","online compiler html","python compiler online free","run code online html css js","html online editor run code","javascript playground online","sql compiler online"],
});
const faqs = [
  { q: "How do I run code online free?", a: "Pick a language, paste your code, and press Compile & Run. HTML, CSS and JavaScript show a live preview; Python, TypeScript, SQL and Lua print output below. No sign-up, nothing uploaded." },
  { q: "Can I run a Python program or an HTML game?", a: "Yes. Python runs in your browser, and full HTML games like the Snake example play live in the preview with keyboard controls." },
  { q: "Which languages cannot run here?", a: "Java, C++, PHP, Ruby, Go and Rust need a real compiler server, so we do not fake it — copy or download that code from our AI Code Generator and run it on your computer." },
  { q: "Is my code private?", a: "Yes. Code runs only in your browser tab and is never sent to a server." },
];
export default function Page() {
  return (
    <main className="wrap mx-auto px-3 md:px-5 pt-24 md:pt-28 pb-12" style={{maxWidth:1440,width:"100%"}}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd(tool)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Tools",path:"/tools"},{name:tool.name,path:"/tools/run-code-online"}])) }} />
      <header className="card mb-6 p-6 md:p-8">
        <p className="eyebrow mb-3"><span className="dot" aria-hidden="true" /> Free online compiler · No sign-up</p>
        <h1 className="text-3xl md:text-5xl font-bold mb-3" style={{ lineHeight: 1.1 }}>Run Code Online — Online Compiler Free</h1>
        <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>Run code online free: HTML, CSS, JavaScript, TypeScript, Python, SQL and Lua compile and run right in your browser. Paste code, press <strong>▶ Compile &amp; Run</strong>, see live output. Try the playable Snake game below, or generate code first with our <a href="/tools/ai-code-generator"><strong>AI Code Generator</strong></a> and <a href="/tools/text-to-speech"><strong>Text to Speech</strong></a> on <strong>YATools</strong>.</p>
      </header>
      <ToolClient />
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-3">Python compiler online, HTML editor with Run button</h2>
        <p>This free online compiler works on mobile and desktop. Students can test Python homework, check JavaScript quickly, run SQL queries, or play and edit HTML games — with no account, no install and no upload. Code from any <a href="/ai/coding-gpt">Coding GPT</a> answer also has its own ▶ Run button.</p>
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Frequently asked questions</h2>
        {faqs.map((f) => (<div key={f.q} className="mb-4"><h3 className="font-bold">{f.q}</h3><p>{f.a}</p></div>))}
      </section>
    </main>
  );
}
