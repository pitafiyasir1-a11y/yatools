"use client";
import AiModelSelect from "@/lib/AiModelSelect";

import { aiTextStream } from "@/lib/ai-client";
import { AiMarkdown } from "@/lib/ai-markdown";
import { AI_PERSONAS } from "@/lib/ai-personas";
import { useRef, useState } from "react";

type Role = "user" | "assistant";
type Msg = { role: Role; text: string };



const MAX_LEN = 2000;

export default function AiChatbotClient({ initialPersona = "general" }: { initialPersona?: string }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Hi! I'm a free AI chatbot. Ask me anything — homework help, ideas, explanations, or a quick draft. No sign-up needed.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [personaId, setPersonaId] = useState(initialPersona);
  const [aiModel, setAiModel] = useState("auto");
  const persona = AI_PERSONAS.find((x) => x.id === personaId) || AI_PERSONAS[0];
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setError(null);
    const history: Msg[] = [...messages, { role: "user" as Role, text }];
    setMessages(history);
    setBusy(true);
    try {
      // Keep the last ~8 messages as context so the chat remembers the thread.
      const recent = history.slice(-8);
      setMessages([...history, { role: "assistant", text: "" }]);
      const reply = await aiTextStream(persona.system + "\n\n" + recent.map((m) => `${m.role}: ${m.text}`).join("\n"), aiModel,
        (partial) => setMessages([...history, { role: "assistant", text: partial }]));
      if (!reply) throw new Error("The AI returned an empty reply. Please try again.");
      setMessages([...history, { role: "assistant", text: reply }]);
    } catch (e) {
      setError(
        e instanceof Error && !/\b\d{3}\b/.test(e.message) ? e.message : "The free AI is busy right now. Please wait a moment and try again."
      );
    } finally {
      setBusy(false);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-4 sm:p-6 md:p-8" style={{ overflowWrap: "anywhere" }}>
        <p className="field-label">Choose your AI assistant (free GPTs)</p>
        <div className="flex flex-wrap gap-2 mb-2" role="tablist" aria-label="AI assistants">
          {AI_PERSONAS.map((x) => (
            <a key={x.id} href={`/ai/${x.slug}`} role="tab" aria-selected={x.id === personaId} className="btn"
              style={{ minHeight: 44, flex: "1 1 140px", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none", ...(x.id === personaId ? { background: "var(--red)", color: "#fff" } : {}) }}>
              {x.name}
            </a>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {persona.examples.map((ex) => (
            <button key={ex} className="btn" style={{ fontSize: "0.85rem", minHeight: 44, textAlign: "left" }} onClick={() => setInput(ex)}>{ex}</button>
          ))}
        </div>
        <div
          className="overflow-y-auto pr-1"
          style={{ maxHeight: "420px" }}
          aria-live="polite"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className="mb-4 flex"
              style={{ justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}
            >
              <div
                className="p-4"
                style={{
                  maxWidth: "85%",
                  borderRadius: "12px",
                  border: "2.5px solid var(--line)",
                  background:
                    m.role === "user" ? "var(--red-tint)" : "var(--surface)",
                  whiteSpace: "pre-wrap",
                  lineHeight: 1.6,
                  fontSize: "0.95rem",
                }}
              >
                {m.role === "assistant" ? <AiMarkdown text={m.text} /> : m.text}
              </div>
            </div>
          ))}
          {busy && (
            <div className="mb-4 flex">
              <div
                className="p-4 font-bold"
                style={{
                  borderRadius: "12px",
                  border: "2.5px solid var(--line)",
                  background: "var(--surface)",
                }}
              >
                Thinking…
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="flex items-end justify-between mb-2 mt-4">
          <label className="field-label !mb-0" htmlFor="ai-chat-input">
            Your message
          </label>
          <span className="font-mono2 text-xs" style={{ color: "var(--muted)" }}>
            {input.length}/{MAX_LEN}
          </span>
        </div>
        <textarea
          id="ai-chat-input"
          className="textarea"
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_LEN))}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          placeholder="Ask anything… (Enter to send, Shift+Enter for a new line)"
          rows={3}
        />
        <AiModelSelect id="chat-model" value={aiModel} onChange={setAiModel} />
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button className="btn btn-primary flex-1" onClick={send} disabled={busy}>
            {busy ? "Thinking…" : "Send"}
          </button>
          <button
            className="btn"
            onClick={() => {
              setMessages([messages[0]]);
              setError(null);
            }}
            disabled={busy}
          >
            Clear chat
          </button>
        </div>

        {error && (
          <div className="notice notice-warn mt-6">
            <strong>Something went wrong.</strong> {error}
          </div>
        )}
      </div>
      <p className="text-center text-sm mt-4" style={{ color: "var(--muted)" }}>
        Free AI chat — answers come from a free AI text model, so they can be
        slow at peak times and are sometimes wrong. Double-check important facts.
      </p>
    </div>
  );
}
