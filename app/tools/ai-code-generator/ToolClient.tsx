"use client";
import { CodeBlock } from "@/lib/ai-markdown";

import { useEffect, useRef, useState } from "react";

const LANGUAGES = [
  { value: "Python", ext: "py" }, { value: "JavaScript", ext: "js" },
  { value: "TypeScript", ext: "ts" }, { value: "HTML/CSS", ext: "html" },
  { value: "React", ext: "jsx" }, { value: "SQL", ext: "sql" },
  { value: "Java", ext: "java" }, { value: "PHP", ext: "php" },
  { value: "C++", ext: "cpp" }, { value: "C#", ext: "cs" },
  { value: "Go", ext: "go" }, { value: "Rust", ext: "rs" },
  { value: "Ruby", ext: "rb" }, { value: "Kotlin", ext: "kt" },
  { value: "Swift", ext: "swift" }, { value: "Bash", ext: "sh" },
];
const MAX_LEN = 20000;
const EXAMPLES = [
  "A function that checks if a string is a palindrome, ignoring spaces and capitals",
  "A login form with email, password, show/hide password and validation",
  "Read a CSV file and print total sales by city, highest first",
  "A to-do list app with add, delete, mark done and save in browser",
  "Fetch data from a REST API with loading, error handling and retry",
];
type Status = "idle" | "streaming" | "ready" | "error";
type HistoryItem = { task: string; language: string; code: string; at: number };
const KEYWORDS = /\b(def|return|import|from|class|if|else|elif|for|while|function|const|let|var|new|public|private|static|void|int|fn|func|package|using|namespace|async|await|try|catch|throw|throws|SELECT|FROM|WHERE|GROUP|ORDER|BY|INSERT|UPDATE|DELETE|CREATE|TABLE|echo|print|println|console|true|false|null|None|True|False|this|self|extends|implements|interface|enum|switch|case|break|continue|in|of|typeof)\b/g;

function Highlighted({ code, wrap }: { code: string; wrap: boolean }) {
  return (<>{code.split("\n").map((line, i) => {
    const parts: React.ReactNode[] = []; let k = 0;
    const pushPlain = (text: string) => {
      let lm: RegExpExecArray | null; let ll = 0; KEYWORDS.lastIndex = 0;
      while ((lm = KEYWORDS.exec(text))) {
        if (lm.index > ll) parts.push(text.slice(ll, lm.index));
        parts.push(<span key={k++} style={{ color: "#c792ea" }}>{lm[0]}</span>);
        ll = lm.index + lm[0].length;
      }
      if (ll < text.length) parts.push(text.slice(ll));
    };
    const tokenRe = /(\/\/.*$|#.*$|--.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(\d+(?:\.\d+)?)\b/g;
    let m: RegExpExecArray | null; let last = 0;
    while ((m = tokenRe.exec(line))) {
      if (m.index > last) pushPlain(line.slice(last, m.index));
      parts.push(<span key={k++} style={{ color: m[1] ? "#7a7a72" : m[2] ? "#c3e88d" : "#f78c6c" }}>{m[0]}</span>);
      last = m.index + m[0].length; if (m[1]) break;
    }
    if (last < line.length) pushPlain(line.slice(last));
    return (
      <div key={i} style={{ display: "flex" }}>
        <span aria-hidden style={{ width: 44, flexShrink: 0, textAlign: "right", paddingRight: 14, color: "#5c5c55", userSelect: "none" }}>{i + 1}</span>
        <span style={{ whiteSpace: wrap ? "pre-wrap" : "pre", wordBreak: wrap ? "break-word" : "normal", overflowWrap: wrap ? "anywhere" : "normal", flex: 1, minWidth: 0 }}>{parts.length ? parts : " "}</span>
      </div>
    );
  })}</>);
}

function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i} style={{ background: "var(--surface2, rgba(127,127,127,.15))", padding: "1px 5px", borderRadius: 4, fontSize: "0.92em" }}>{part.slice(1, -1)}</code>;
    return part;
  });
}
function Explanation({ text }: { text: string }) {
  const blocks: React.ReactNode[] = []; let list: string[] = []; let k = 0;
  const flush = () => { if (list.length) { const items = list; list = []; blocks.push(<ul key={k++} style={{ margin: "6px 0 12px", paddingLeft: 22, lineHeight: 1.7 }}>{items.map((it, i) => <li key={i}>{renderInline(it)}</li>)}</ul>); } };
  for (const raw of text.replace(/```[a-zA-Z]*\n?/g, "").split("\n")) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (h) { flush(); blocks.push(<h4 key={k++} style={{ fontWeight: 700, margin: "16px 0 6px", fontSize: 16 }}>{renderInline(h[1])}</h4>); continue; }
    const li = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (li) { list.push(li[1]); continue; }
    flush(); blocks.push(<p key={k++} style={{ margin: "0 0 10px", lineHeight: 1.7 }}>{renderInline(line)}</p>);
  }
  flush();
  return <div>{blocks}</div>;
}
const cleanCode = (out: string) => out.replace(/^```[a-zA-Z+#]*\n?/, "").replace(/\n?```\s*$/, "").trim();

export default function AiCodeGeneratorClient() {
  const [task, setTask] = useState("");
  const [language, setLanguage] = useState("Python");
  const [level, setLevel] = useState("Advanced");
  const [comments, setComments] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [stage, setStage] = useState(""); const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [resultLang, setResultLang] = useState("");
  const [resultTask, setResultTask] = useState("");
  const [explanation, setExplanation] = useState("");
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [wrap, setWrap] = useState(true);
  const [model, setModel] = useState("auto");
  const [models, setModels] = useState<{ id: string; label: string; provider: string; pricePerRequest: number | null; free: boolean; priceLabel?: string; tokenPrice?: { input: number; output: number } }[]>([]);
  const [modelNote, setModelNote] = useState("");
  const [turns, setTurns] = useState<{ role: string; text: string }[]>([]);
  const [followUp, setFollowUp] = useState(""); const [editing,setEditing]=useState(false); const [showRun,setShowRun]=useState(false); const [errText,setErrText]=useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const abortRef = useRef<AbortController | null>(null);
  const preRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status !== "streaming") return; setElapsed(0); const t0 = Date.now(); const iv = setInterval(() => setElapsed(Math.round((Date.now() - t0) / 1000)), 500); return () => clearInterval(iv); }, [status]);
  useEffect(() => { fetch("/api/v1/models").then((r) => r.json()).then((j) => setModels(j?.data?.models || [])).catch(() => {}); }, []);
  useEffect(() => { try { const r = localStorage.getItem("ya-codegen-history"); if (r) setHistory(JSON.parse(r).slice(0, 8)); } catch {} }, []);
  useEffect(() => { if (status === "streaming" && preRef.current) preRef.current.scrollTop = preRef.current.scrollHeight; }, [code, status]);

  const buildPrompt = (t: string, lang: string, mode: string) => {
    if (mode === "explain") return `Explain this ${lang} code in simple easy English: what it does, how it works step by step, how to run it, and any bug or improvement. Short headings, no code rewrite.\n\n${code.slice(0, 24000)}`;
    if (mode === "improve") return `Improve and fix this ${lang} code. Return ONLY the complete improved working code, no markdown fences, no explanation. Fix bugs, add error handling, keep same purpose.\n\n${code.slice(0, 24000)}`;
    return [
      `You are an expert ${lang} developer. Write complete, real, working ${lang} code for this task:`, t, ``, `Rules:`,
      `- Return ONLY the code. No markdown fences, no explanation before or after.`,
      `- Complete and runnable as one file: include every import/include/using needed.`,
      `- No placeholders, no TODO, no "..." gaps, no fake functions. Every part must work.`,
      `- Add proper error handling and input validation where it matters.`,
      level === "Beginner" ? `- Keep it simple and easy to read for a beginner.` : `- Write clean, professional, advanced-level code with good structure.`,
      comments ? `- Add short helpful comments, including one line at the top saying how to run/use it.` : `- Minimal comments only.`,
      `- Match ${lang} exactly — do not mix in another language.`,
      `- Complete but compact (about 2200-3800 characters): finish fully, no endless verbosity.`,
      /html|css|react/i.test(lang) ? `- Best modern design: gradient, glass/soft shadows, rounded corners, responsive layout, smooth animations (@keyframes, transitions, hover/focus states) and real working JavaScript logic — never plain/basic.` : `- Clean structure, real working logic, no dead code.`,
    ].join("\n");
  };

  const serverOnce = async (prompt: string, signal: AbortSignal, onChunk: (f: string) => void, nonce?: string) => {
    const res = await fetch("/api/v1/codegen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt, stream: true, model, ...(nonce ? { nonce, regenerate: true } : {}) }), signal });
    if (!res.ok || !res.body) throw new Error("Server route unavailable");
    const reader = res.body.getReader(); const decoder = new TextDecoder();
    let buf = "", full = "";
    for (;;) {
      const { done, value } = await reader.read(); if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split("\n"); buf = lines.pop() || "";
      for (const line of lines) {
        const t = line.trim(); if (!t.startsWith("data:")) continue;
        const data = t.slice(5).trim(); if (data === "[DONE]") continue;
        try { const j = JSON.parse(data); if (j.error) throw new Error("busy"); if (j.done && j.fellBack) setModelNote("Selected model was unavailable — auto-switched to the cheapest free model."); else if (j.done) setModelNote("Model used: " + j.model + (j.truncated ? " — result may be cut off, press Regenerate." : "")); if (j.replace) { full = j.replace; onChunk(full); } else if (j.content) { full += j.content; onChunk(full); } } catch (e) { if ((e as Error).message === "busy") throw e; }
      }
    }
    if (!full.trim()) throw new Error("Server route empty");
    return full; // partial code is kept, never thrown away/restarted
  };

  const run = async (mode: "generate" | "explain" | "improve" = "generate", taskOverride?: string, displayTask?: string, regenerate = false) => {
    const t = (taskOverride ?? task).trim();
    const shown = (displayTask ?? t).trim();
    if (mode === "generate" && !t) { setError("Describe the code you need first — plain words are fine."); return; }
    if (mode !== "generate" && !code) return;
    const lang = mode === "generate" ? language : resultLang || language;
    const prompt = buildPrompt(t, lang, mode);
    const prevCode = code;
    const ctrl = new AbortController(); abortRef.current = ctrl;
    const timeout = setTimeout(() => ctrl.abort(), 290000);
    setStatus("streaming"); setError(null); setCopied(false);
    if (mode === "explain") setExplanation("");
    else { setExplanation(""); setCode(""); setResultLang(lang); if (mode === "generate") setResultTask(shown); }
    const apply = (full: string) => { if (mode === "explain") setExplanation(full); else setCode(cleanCode(full)); };
    try {
      let out = ""; let lastErr: unknown = null;
      const nonce = regenerate ? `${Date.now()}-${Math.random().toString(36).slice(2)}` : undefined;
      const attempts: [string, () => Promise<string>][] = [
        ["Connecting to AI…", () => serverOnce(prompt, ctrl.signal, apply, nonce)],
        ["Auto-switching model…", () => serverOnce(prompt, ctrl.signal, apply, nonce)],
      ];
      for (const [label, attempt] of attempts) {
        if (ctrl.signal.aborted) throw new DOMException("Aborted", "AbortError");
        setStage(label);
        try {
          out = await attempt();
          if (out && out.trim().length > 2 && !/free limit reached|at its limit/i.test(out)) break;
          lastErr = new Error("Empty result"); out = "";
        } catch (e) {
          if ((e as Error)?.name === "AbortError") throw e;
          lastErr = e; await new Promise((r) => setTimeout(r, 400));
        }
      }
      if (!out.trim()) throw lastErr || new Error("Empty result");
      const final = mode === "explain" ? out.trim() : cleanCode(out);
      apply(final); setStatus("ready"); setStage("");
      if (mode === "generate") setTurns((prev) => [...prev, { role: "You", text: shown }, { role: "AI", text: lang + " code generated (" + final.split("\n").length + " lines)" }]);
      if (mode !== "explain") {
        const item: HistoryItem = { task: mode === "generate" ? shown : resultTask || "Improved code", language: lang, code: final, at: Date.now() };
        setHistory((h) => { const next = [item, ...h].slice(0, 8); try { localStorage.setItem("ya-codegen-history", JSON.stringify(next)); } catch {} return next; });
      }
    } catch (e) {
      if ((e as Error)?.name === "AbortError") {
        // Keep streamed code on timeout/stop — never discard a result.
        setStatus(code ? "ready" : prevCode ? "ready" : "idle");
        if (!code && prevCode && mode !== "explain") setCode(prevCode);
        setStage(""); return;
      }
      if (mode !== "explain" && prevCode) { setCode(prevCode); setStatus("ready"); } else setStatus("error");
      setError("The free AI service is busy or its daily limit is reached. Your previous code is safe — wait a minute and press Generate again.");
      setStage("");
    } finally { clearTimeout(timeout); abortRef.current = null; }
  };

  const busy = status === "streaming";
  const ext = LANGUAGES.find((l) => l.value === resultLang)?.ext || "txt";
  const lines = code ? code.split("\n").length : 0;
  const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setError("Copy failed — select the code manually instead."); } };
  const download = () => { const url = URL.createObjectURL(new Blob([code], { type: "text/plain;charset=utf-8" })); const a = document.createElement("a"); a.href = url; a.download = `yatools-code.${ext}`; a.click(); URL.revokeObjectURL(url); };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 md:p-8">
        <div className="flex items-end justify-between mb-2">
          <label className="field-label !mb-0" htmlFor="code-task">Describe what the code should do</label>
          <span className="font-mono2 text-xs" style={{ color: "var(--muted)" }}>{task.length}/{MAX_LEN}</span>
        </div>
        <textarea id="code-task" className="textarea" style={{ fontSize: 16 }} value={task}
          onChange={(e) => setTask(e.target.value.slice(0, MAX_LEN))}
          placeholder="e.g. a complete expense tracker with add, delete, total and save to file… long descriptions are fine" rows={5} />
        <div className="flex flex-wrap gap-2 mt-3">
          {EXAMPLES.map((ex) => (
            <button key={ex} className="btn" style={{ fontSize: 13, padding: "6px 12px", minHeight: 44 }}
              onClick={() => { setTask(ex); setError(null); }}>{ex.slice(0, 42)}…</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-3 gap-4 mt-5">
          <div>
            <label className="field-label" htmlFor="code-lang">Language</label>
            <select id="code-lang" className="select" style={{ fontSize: 16 }} value={language}
              onChange={(e) => { setLanguage(e.target.value); setExplanation(""); setError(null); if (status === "error") setStatus(code ? "ready" : "idle"); }}>
              {LANGUAGES.map((l) => <option key={l.value} value={l.value}>{l.value}</option>)}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="code-level">Level</label>
            <select id="code-level" className="select" style={{ fontSize: 16 }} value={level} onChange={(e) => setLevel(e.target.value)}>
              <option>Advanced</option><option>Beginner</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="code-comments">Comments</label>
            <select id="code-comments" className="select" style={{ fontSize: 16 }} value={comments ? "on" : "off"} onChange={(e) => setComments(e.target.value === "on")}>
              <option value="on">With comments</option><option value="off">Minimal</option>
            </select>
          </div>
        </div>
        <div className="mt-5">
          <label className="field-label" htmlFor="code-model">AI model (free first, cheapest credits next — list updates automatically)</label>
          <select id="code-model" className="select" style={{ fontSize: 16 }} value={model} onChange={(e) => { setModel(e.target.value); setModelNote(""); }}>
            <option value="auto">Auto — recommended (cheapest free model)</option>
            {models.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label} · {m.provider} · {m.priceLabel || (m.free ? "FREE" : m.tokenPrice ? `in ${m.tokenPrice.input} / out ${m.tokenPrice.output} credits per 1M tokens` : m.pricePerRequest !== null ? m.pricePerRequest + " credits/request" : "price unknown")}
              </option>
            ))}
          </select>
          {modelNote && <p className="text-sm mt-2" style={{ color: "var(--muted)" }}>{modelNote}</p>}
        </div>
        <div className="flex flex-wrap gap-3 mt-5">
          <button className="btn btn-primary" style={{ flex: 1, minHeight: 48 }} onClick={() => run("generate")} disabled={busy}>
            {busy ? `${stage || "Generating…"} ${elapsed}s${code ? " · " + code.length + " chars" : ""}` : `Generate ${language} code`}
          </button>
          {busy && <button className="btn" style={{ minHeight: 48 }} onClick={() => abortRef.current?.abort()}>■ Stop</button>}
        </div>
        {error && <div className="notice notice-warn mt-6"><strong>Note:</strong> {error}</div>}
      </div>

      {(code || busy) && (
        <div className="card p-4 md:p-5 mt-6">
          <div className="code-window mt-0">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span className="font-mono2 text-xs ml-2" style={{ color: "#a9a7a0" }}>{resultLang || language} · yatools-code.{ext}{busy ? " · streaming…" : ""}</span>
              <span className="font-mono2 text-xs ml-auto" style={{ color: "#a9a7a0" }}>{lines} lines · {code.length} chars</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:showRun?"repeat(auto-fit,minmax(280px,1fr))":"1fr",gap:0}}>
            <div ref={preRef} style={{ padding: 18, overflow: "auto", maxHeight: expanded ? "85vh" : 520, lineHeight: 1.65, fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 14 }}>
              {editing && !busy ? <textarea aria-label="Edit code in IDE" value={code} onChange={e=>setCode(e.target.value)} spellCheck={false} style={{width:"100%",minHeight:420,fontFamily:"monospace",fontSize:14,background:"transparent",color:"inherit",border:0,outline:"none"}} />
              : code ? <Highlighted code={code} wrap={wrap} /> : <span style={{ color: "#a9a7a0" }}>{stage || "Connecting…"}</span>}
              {busy && <span style={{ color: "#28c840" }}>▌</span>}
            </div>
            {showRun && code && <div style={{padding:12}}><CodeBlock autoRun code={code} lang={(resultLang||language).toLowerCase()} ext={ext} /></div>}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-4">
            <button className="btn btn-primary" onClick={copy} disabled={!code}>{copied ? "Copied!" : "Copy code"}</button>
            <button className="btn" onClick={download} disabled={!code}>Download .{ext}</button>
            <button className="btn" onClick={() => { setTask(resultTask); run("generate", resultTask, undefined, true); }} disabled={busy || !resultTask}>Regenerate</button>
            <button className="btn btn-primary" onClick={() => { try{localStorage.setItem("yatools-run-code",JSON.stringify({code,lang:(resultLang||language).toLowerCase(),at:Date.now()}));}catch{} window.open(`/tools/run-code-online?lang=${encodeURIComponent((resultLang||language).toLowerCase())}&autorun=1`,"_blank"); }} disabled={!code}>▶ Run / Preview in Compiler</button>
            <button className="btn" onClick={() => setEditing(!editing)} disabled={busy || !code}>{editing ? "Done editing" : "✎ Edit in IDE"}</button>
            <button className="btn" onClick={() => run("improve")} disabled={busy || !code}>Upgrade / improve</button>
            <button className="btn" onClick={() => run("generate", `Extend this ${resultLang||language} code with more advanced features, keeping everything existing. Return ONLY complete updated code:\n${code.slice(0,24000)}`, "Extend code")} disabled={busy || !code}>Extend with AI</button>
            <button className="btn" onClick={() => run("explain")} disabled={busy || !code}>Explain code</button>
            <button className="btn" onClick={() => setExpanded(!expanded)}>{expanded ? "Shrink" : "Expand"}</button>
            <button className="btn" onClick={() => setWrap(!wrap)} aria-pressed={wrap}>{wrap ? "Wrap: on" : "Wrap: off"}</button>
          </div>
          <div className="flex gap-2 mt-4"><input className="input" style={{flex:1,fontSize:16,minHeight:48}} value={errText} onChange={e=>setErrText(e.target.value)} placeholder="Paste an error here — AI fixes this exact code" />
            <button className="btn" style={{minHeight:48}} disabled={busy||!code||!errText.trim()} onClick={()=>{const e=errText.trim();setErrText("");run("generate",`Fix this error in the ${resultLang||language} code below. Keep all features, change only what is needed, return ONLY complete fixed code:\nERROR: ${e}\n\nCODE:\n${code.slice(0,24000)}`,"Fix error: "+e.slice(0,60));}}>Fix error</button></div>
          {resultLang && language !== resultLang && !busy && (
            <p className="text-sm mt-3" style={{ color: "var(--muted)" }}>Showing your {resultLang} result. Language is now set to {language} — press Generate to make {language} code, no refresh needed.</p>
          )}
          <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>AI code can contain bugs — always read it, test it, and never run code you do not understand on important data. Free AI has a daily quota; if it is busy, wait a minute and retry.</p>
        </div>
      )}

      {explanation && (
        <div className="card p-6 mt-6">
          <h3 className="font-bold mb-2">Explanation</h3>
          <Explanation text={explanation} />
        </div>
      )}

      {turns.length > 0 && (
        <div className="card p-6 mt-6">
          <h3 className="font-bold mb-3">Chat — keep improving this code</h3>
          <div className="flex flex-col gap-2 mb-4">
            {turns.map((m, i) => (
              <div key={i} style={{ alignSelf: m.role === "You" ? "flex-end" : "flex-start", maxWidth: "85%", padding: "8px 14px", borderRadius: 16, background: m.role === "You" ? "var(--accent, #2563eb)" : "var(--surface2, rgba(127,127,127,.15))", color: m.role === "You" ? "#fff" : "inherit", lineHeight: 1.5 }}>
                <strong>{m.role}:</strong> {m.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input className="input" style={{ flex: 1, fontSize: 16, minHeight: 48 }} value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && followUp.trim() && !busy) { const f = followUp.trim(); setFollowUp(""); run("generate", `Previous task: ${resultTask}\nPrevious ${resultLang} code:\n${code.slice(0, 24000)}\n\nNow change/extend it: ${f}\nReturn the complete updated code only.`, f); } }}
              placeholder="Ask a follow-up… e.g. add dark mode, fix the error, explain simply" />
            <button className="btn btn-primary" style={{ minHeight: 48 }} disabled={busy || !followUp.trim()}
              onClick={() => { const f = followUp.trim(); setFollowUp(""); run("generate", `Previous task: ${resultTask}\nPrevious ${resultLang} code:\n${code.slice(0, 24000)}\n\nNow change/extend it: ${f}\nReturn the complete updated code only.`, f); }}>Send</button>
          </div>
        </div>
      )}

      {history.length > 0 && (
        <div className="card p-6 mt-6">
          <h3 className="font-bold mb-3">Recent generations</h3>
          <div className="flex flex-col gap-2">
            {history.map((h, i) => (
              <button key={h.at + "-" + i} className="btn" style={{ justifyContent: "flex-start", textAlign: "left", minHeight: 44 }}
                onClick={() => { setCode(h.code); setResultLang(h.language); setResultTask(h.task); setTask(h.task); setLanguage(h.language); setExplanation(""); setError(null); setStatus("ready"); }}>
                {h.language} — {h.task.slice(0, 70)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
