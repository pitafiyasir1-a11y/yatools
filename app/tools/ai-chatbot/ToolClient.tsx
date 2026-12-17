"use client";
import AiModelSelect from "@/lib/AiModelSelect";
import { aiTextStream } from "@/lib/ai-client";
import { AiMarkdown } from "@/lib/ai-markdown";
import { AI_PERSONAS } from "@/lib/ai-personas";
import { useEffect, useRef, useState } from "react";
type Msg = { role: "user" | "assistant"; text: string };
const MAX_LEN = 20000;
export default function AiChatbotClient({ initialPersona = "general" }: { initialPersona?: string }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiModel, setAiModel] = useState("auto");
  const [copied, setCopied] = useState(-1);
  const persona = AI_PERSONAS.find((x) => x.id === initialPersona) || AI_PERSONAS[0];
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  useEffect(() => { const el = scrollRef.current; if (el) el.scrollTop = el.scrollHeight; }, [messages, busy]);
  const send = async (override?: string) => {
    const text = (override ?? input).trim();
    if (!text || busy) return;
    setInput(""); setError(null);
    const history: Msg[] = [...messages, { role: "user", text }];
    setMessages([...history, { role: "assistant", text: "" }]); setBusy(true);
    try {
      const recent = history.slice(-8);
      const reply = await aiTextStream(persona.system + "\n\n" + recent.map((m) => `${m.role}: ${m.text}`).join("\n"), aiModel,
        (partial) => setMessages([...history, { role: "assistant", text: partial }]), "chat");
      if (!reply) throw new Error("empty");
      setMessages([...history, { role: "assistant", text: reply }]);
    } catch { setMessages(history); setError("The free AI is busy right now. Tap Send again in a moment."); setInput(text); }
    finally { setBusy(false); inputRef.current?.focus(); }
  };
  return (
    <div className="chat-shell">
      <aside className="chat-side" aria-label="Choose an assistant">
        <p className="chat-side-title">Assistants</p>
        {AI_PERSONAS.map((x) => (
          <a key={x.id} href={`/ai/${x.slug}`} className={`chat-side-link${x.id === persona.id ? " chat-side-active" : ""}`} aria-current={x.id === persona.id ? "page" : undefined}>
            <strong>{x.name}</strong><span>{x.tagline}</span>
          </a>
        ))}
        <a href="/tools/ai-code-generator" className="chat-side-link"><strong>AI Code Generator</strong><span>Build complete code</span></a>
        <a href="/#tools" className="chat-side-link"><strong>All 100 tools</strong><span>Free, no sign-up</span></a>
      </aside>
      <section className="chat-main" aria-label={`${persona.name} chat`}>
        <div className="chat-topbar">
          <div><strong>{persona.name}</strong><span> · {persona.tagline}</span></div>
          <button type="button" className="btn btn-sm" disabled={busy || messages.length === 0} onClick={() => { setMessages([]); setError(null); setInput(""); }}>+ New chat</button>
        </div>
        <label className="chat-mobile-picker">
          <span>Assistant</span>
          <select className="select" value={persona.slug} onChange={(e) => { window.location.href = "/ai/" + e.target.value; }}>
            {AI_PERSONAS.map((x) => <option key={x.id} value={x.slug}>{x.name} — {x.tagline}</option>)}
          </select>
        </label>
        <div className="chat-scroll" ref={scrollRef} aria-live="polite">
          {messages.length === 0 && (
            <div className="chat-welcome">
              <h2>How can {persona.name} help?</h2>
              <p>Type your question below, or tap an example to start instantly.</p>
              <div className="chat-suggestions">
                {persona.examples.map((ex) => <button key={ex} type="button" onClick={() => send(ex)}>{ex}<span aria-hidden="true">→</span></button>)}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`chat-row chat-row-${m.role}`}>
              <div className={`chat-bubble chat-bubble-${m.role}`}>
                {m.role === "assistant" ? (m.text ? <AiMarkdown text={m.text} /> : <span className="chat-typing" aria-label="Thinking"><i /><i /><i /></span>) : m.text}
                {m.role === "assistant" && m.text && !busy && (
                  <button type="button" className="chat-copy" onClick={async () => { try { await navigator.clipboard.writeText(m.text); setCopied(i); } catch {} }}>{copied === i ? "Copied ✓" : "Copy answer"}</button>
                )}
              </div>
            </div>
          ))}
          {error && <div className="notice notice-warn" role="alert">{error}</div>}
        </div>
        <div className="chat-composer-wrap">
          <div className="chat-composer">
            <textarea ref={inputRef} id="ai-chat-input" aria-label={`Message ${persona.name}`} value={input} rows={1}
              onChange={(e) => setInput(e.target.value.slice(0, MAX_LEN))}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder={`Message ${persona.name}…`} />
            <button type="button" className="chat-send" aria-label="Send message" disabled={busy || !input.trim()} onClick={() => send()}>{busy ? "…" : "↑"}</button>
          </div>
          <div className="chat-composer-meta">
            <span>Free · No sign-up · Enter to send</span><span>{input.length}/{MAX_LEN}</span>
          </div>
          <details className="chat-model"><summary>AI model: Auto (free first) — tap to change</summary><AiModelSelect id="chat-model" value={aiModel} onChange={setAiModel} /></details>
        </div>
      </section>
    </div>
  );
}
