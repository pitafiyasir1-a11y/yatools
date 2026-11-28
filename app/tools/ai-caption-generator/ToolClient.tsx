"use client";

import { useState } from "react";

const PLATFORMS = [
  { value: "Instagram", label: "Instagram" },
  { value: "Facebook", label: "Facebook" },
  { value: "TikTok", label: "TikTok" },
  { value: "X (Twitter)", label: "X (Twitter)" },
  { value: "LinkedIn", label: "LinkedIn" },
];

const TONES = [
  { value: "funny", label: "Funny", hint: "funny and playful" },
  { value: "professional", label: "Professional", hint: "professional and polished" },
  { value: "inspirational", label: "Inspirational", hint: "inspirational and uplifting" },
  { value: "short", label: "Short & punchy", hint: "short and punchy, under 25 words each" },
];

const COUNTS = [
  { value: "3", label: "3 captions" },
  { value: "5", label: "5 captions" },
];

const MAX_LEN = 500;

type Status = "idle" | "loading" | "ready" | "error";

function parseCaptions(text: string): string[] {
  // Expected format (enforced by the prompt): numbered captions.
  const parts = text.split(/(?=^\d+[.)]\s)/m).filter((p) => /^\d+[.)]\s/.test(p));
  if (parts.length === 0) return [text];
  return parts.map((p) => p.replace(/^\d+[.)]\s*/, "").trim()).filter(Boolean);
}

export default function AiCaptionGeneratorClient() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("funny");
  const [count, setCount] = useState("3");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [captions, setCaptions] = useState<string[]>([]);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const generate = async () => {
    const t = topic.trim();
    if (!t) {
      setStatus("error");
      setError("Describe your post first.");
      return;
    }
    const tn = TONES.find((x) => x.value === tone)!;
    setStatus("loading");
    setError(null);
    setCopiedAll(false);
    setCopiedIdx(null);
    try {
      const res = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Write exactly ${count} ${tn.hint} captions for ${platform} about the following post. Each caption should be 1–2 sentences followed by 3–5 relevant hashtags. Number them exactly like "1. ", "2. ", and so on, with a blank line between captions. No preamble, no explanation, no extra text.\n\nPost: ${t}`,
            },
          ],
        }),
      });
      if (!res.ok) throw new Error(`AI service returned ${res.status}. Please try again in a moment.`);
      const out = (await res.text()).trim();
      if (!out) throw new Error("The AI returned an empty result. Please try again.");
      // The free text model returns a plain-text "limit reached" message
      // with HTTP 200 when the daily per-IP quota is spent — never show
      // that as captions. Say so plainly instead.
      if (/free limit reached|service_unavailable|at its limit/i.test(out)) {
        throw new Error("The free AI service hit its daily limit — it resets at midnight UTC. Please try again tomorrow.");
      }
      setCaptions(parseCaptions(out));
      setStatus("ready");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  const copyOne = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      setError("Copy failed — select the text manually instead.");
    }
  };

  const copyAll = async () => {
    try {
      await navigator.clipboard.writeText(captions.join("\n\n"));
      setCopiedAll(true);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch {
      setError("Copy failed — select the text manually instead.");
    }
  };

  const download = () => {
    const blob = new Blob([captions.join("\n\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "yatools-ai-captions.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const busy = status === "loading";

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card p-6 md:p-8">
        <div className="flex items-end justify-between mb-2">
          <label className="field-label !mb-0" htmlFor="caption-topic">
            What is your post about?
          </label>
          <span className="font-mono2 text-xs" style={{ color: "var(--muted)" }}>
            {topic.length}/{MAX_LEN}
          </span>
        </div>
        <textarea
          id="caption-topic"
          className="textarea"
          value={topic}
          onChange={(e) => setTopic(e.target.value.slice(0, MAX_LEN))}
          placeholder="e.g. a photo of my morning coffee in the mountains, or our new handmade soap launch…"
          rows={3}
        />

        <div className="grid sm:grid-cols-3 gap-4 mt-5">
          <div>
            <label className="field-label" htmlFor="caption-platform">
              Platform
            </label>
            <select
              id="caption-platform"
              className="select"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
            >
              {PLATFORMS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="caption-tone">
              Tone
            </label>
            <select
              id="caption-tone"
              className="select"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              {TONES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="caption-count">
              How many?
            </label>
            <select
              id="caption-count"
              className="select"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            >
              {COUNTS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button className="btn btn-primary w-full mt-5" onClick={generate} disabled={busy}>
          {busy ? "Writing captions…" : "Generate captions"}
        </button>

        {status === "loading" && (
          <div className="result-box mt-6 text-center">
            <p className="font-bold">Writing captions…</p>
            <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
              Please keep this tab open.
            </p>
          </div>
        )}

        {status === "error" && error && (
          <div className="notice notice-warn mt-6">
            <strong>Something went wrong.</strong> {error}
          </div>
        )}
      </div>

      {status === "ready" && captions.length > 0 && (
        <div className="mt-6">
          <p className="sec-label">Your captions — copy your favourite</p>
          {captions.map((c, i) => (
            <div key={i} className="card p-6 mt-4">
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{c}</p>
              <div className="flex flex-wrap gap-3 mt-4">
                <button className="btn btn-sm" onClick={() => copyOne(c, i)}>
                  {copiedIdx === i ? "Copied!" : "Copy this caption"}
                </button>
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 mt-5">
            <button className="btn btn-primary" onClick={copyAll}>
              {copiedAll ? "Copied!" : "Copy all"}
            </button>
            <button className="btn" onClick={generate} disabled={busy}>
              New captions, same post
            </button>
            <button className="btn" onClick={download}>
              Download .txt
            </button>
          </div>
          <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>
            AI captions are a first draft — read them in your own voice and check the hashtags before posting.
          </p>
        </div>
      )}
    </div>
  );
}
