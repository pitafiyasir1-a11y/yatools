"use client";
import AiModelSelect from "@/lib/AiModelSelect";

import { useEffect, useState } from "react";

const PLATFORMS = [
  "Instagram",
  "Facebook",
  "TikTok",
  "X (Twitter)",
  "LinkedIn",
  "YouTube",
  "Pinterest",
  "WhatsApp Status",
];

const TONES = [
  { value: "funny", label: "😂 Funny", hint: "funny and playful" },
  { value: "professional", label: "💼 Professional", hint: "professional and polished" },
  { value: "inspirational", label: "✨ Inspirational", hint: "inspirational and uplifting" },
  { value: "short", label: "⚡ Short & punchy", hint: "short and punchy, under 25 words each" },
  { value: "romantic", label: "❤️ Romantic", hint: "romantic and heartfelt" },
  { value: "attitude", label: "😎 Attitude", hint: "confident with attitude, bold one-liners" },
  { value: "sad", label: "🌧️ Sad / deep", hint: "sad, deep and emotional" },
  { value: "sales", label: "🛍️ Sales / promo", hint: "sales-focused with a clear call to action to buy or order" },
  { value: "question", label: "💬 Ask a question", hint: "ending with an engaging question that invites comments" },
];

const LANGUAGES = [
  { value: "English", label: "English" },
  { value: "Roman Urdu (Urdu written in English letters, like 'bohat khoobsurat din tha')", label: "Roman Urdu" },
  { value: "Urdu script", label: "اردو Urdu" },
  { value: "Hindi (Devanagari script)", label: "हिंदी Hindi" },
];

const COUNTS = ["3", "5", "8"];

const HASHTAG_OPTIONS = [
  { value: "0", label: "No hashtags", hint: "Do not add any hashtags." },
  { value: "5", label: "5 hashtags", hint: "End each caption with exactly 5 relevant hashtags." },
  { value: "10", label: "10 hashtags", hint: "End each caption with exactly 10 relevant hashtags, mixing popular and niche tags." },
  { value: "15", label: "15 hashtags", hint: "End each caption with exactly 15 relevant hashtags, mixing popular and niche tags." },
  { value: "20", label: "20 hashtags", hint: "End each caption with exactly 20 relevant hashtags, mixing popular and niche tags." },
  { value: "30", label: "30 hashtags", hint: "End each caption with exactly 30 relevant hashtags, mixing popular and niche tags." },
];

const LENGTHS = [
  { value: "short", label: "Short", hint: "very short, under 15 words each" },
  { value: "medium", label: "Medium", hint: "1–2 sentences each" },
  { value: "long", label: "Long", hint: "long and detailed, 3–4 sentences each, telling a small story" },
];

const LINES = [
  { value: "one", label: "1 line", hint: "Write each caption as a single line." },
  { value: "few", label: "2–3 lines", hint: "Write each caption over 2–3 lines with line breaks between them." },
  { value: "paragraph", label: "Paragraph", hint: "Write each caption as a paragraph, then put the hashtags on their own line after a blank line." },
];

const EXAMPLES = [
  "Sunset photo at Clifton beach with friends",
  "Our new handmade soap launch, lavender scent",
  "Graduation day photo with my family",
  "Morning coffee and mountain view on my trip",
  "Before/after photo of my home workout results",
];

const MAX_LEN = 500;
const FAV_KEY = "yatools-caption-favorites";

type Status = "idle" | "loading" | "ready" | "error";

function parseCaptions(text: string): string[] {
  const parts = text.split(/(?=^\d+[.)]\s)/m).filter((p) => /^\d+[.)]\s/.test(p));
  if (parts.length === 0) return [text];
  return parts.map((p) => p.replace(/^\d+[.)]\s*/, "").trim()).filter(Boolean);
}

function hashtagsOf(text: string): string {
  return (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).join(" ");
}

export default function AiCaptionGeneratorClient() {
  const [topic, setTopic] = useState("");
  const [aiModel, setAiModel] = useState("auto");
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState("funny");
  const [language, setLanguage] = useState(LANGUAGES[0].value);
  const [count, setCount] = useState("5");
  const [hashtags, setHashtags] = useState("5");
  const [length, setLength] = useState("medium");
  const [lines, setLines] = useState("few");
  const [emojis, setEmojis] = useState(true);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [captions, setCaptions] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [editingIdx, setEditingIdx] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(FAV_KEY) ?? "[]");
      if (Array.isArray(saved)) setFavorites(saved.filter((x) => typeof x === "string"));
    } catch {
      /* ignore */
    }
  }, []);

  const saveFavorites = (next: string[]) => {
    setFavorites(next);
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const toggleFavorite = (text: string) => {
    saveFavorites(
      favorites.includes(text)
        ? favorites.filter((f) => f !== text)
        : [text, ...favorites].slice(0, 50)
    );
  };

  const generate = async () => {
    const t = topic.trim();
    if (!t) {
      setStatus("error");
      setError("Describe your post first — or tap one of the examples.");
      return;
    }
    const tn = TONES.find((x) => x.value === tone)!;
    const ht = HASHTAG_OPTIONS.find((x) => x.value === hashtags)!;
    const ln = LENGTHS.find((x) => x.value === length)!;
    const li = LINES.find((x) => x.value === lines)!;
    setStatus("loading");
    setError(null);
    setCopiedKey(null);
    setEditingIdx(null);
    const prompt = `Write exactly ${count} ${tn.hint} captions for ${platform} about the following post, written in ${language}. Each caption should be ${ln.hint}. ${li.hint} ${ht.hint} ${emojis ? "Use 1–3 fitting emojis in each caption." : "Do not use any emojis."} Number them exactly like "1. ", "2. ", and so on, with a blank line between captions. No preamble, no explanation, no extra text.\n\nPost: ${t}`;
    try {
      // Free AI service: try the default model, then a faster model, then
      // the simple GET endpoint — the daily per-IP quota (402) often hits
      // one route before the others.
      const attempts: (() => Promise<Response>)[] = [
        () =>
          fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
          }),
        () =>
          fetch("https://text.pollinations.ai/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              model: "openai-fast",
              messages: [{ role: "user", content: prompt }],
            }),
          }),
        () => fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`),
        // Last resort: our own server retries the AI service, for
        // connections where the direct routes are blocked or spent.
        async () => {
          const res = await fetch("/api/v1/captions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, model: aiModel }),
          });
          if (!res.ok) return res;
          const json = (await res.json()) as { data?: { text?: string } };
          return new Response(json.data?.text ?? "", { status: 200 });
        },
      ];
      let out = "";
      let lastStatus = 0;
      for (const attempt of attempts) {
        try {
          const res = await attempt();
          lastStatus = res.status;
          if (!res.ok) continue;
          const text = (await res.text()).trim();
          if (text && !/free limit reached|service_unavailable|at its limit/i.test(text)) {
            out = text;
            break;
          }
        } catch {
          /* try next route */
        }
      }
      if (!out) {
        throw new Error(
          lastStatus === 402
            ? "The free AI service hit its daily limit for your connection — it resets at midnight UTC. Please try again tomorrow."
            : "The AI service is busy right now. Please try again in a moment."
        );
      }
      setCaptions(parseCaptions(out));
      setStatus("ready");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  };

  const copyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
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
  const pill = (active: boolean) => `tab${active ? " tab-active" : ""}`;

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
        <div className="flex flex-wrap gap-2 mt-3">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              className="tab"
              style={{ fontSize: 12 }}
              onClick={() => setTopic(ex)}
            >
              {ex}
            </button>
          ))}
        </div>

        <p className="field-label mt-6">Platform</p>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button key={p} type="button" className={pill(platform === p)} onClick={() => setPlatform(p)}>
              {p}
            </button>
          ))}
        </div>

        <p className="field-label mt-6">Tone</p>
        <div className="flex flex-wrap gap-2">
          {TONES.map((t) => (
            <button key={t.value} type="button" className={pill(tone === t.value)} onClick={() => setTone(t.value)}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div>
            <label className="field-label" htmlFor="caption-language">
              Language
            </label>
            <select
              id="caption-language"
              className="select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {LANGUAGES.map((l) => (
                <option key={l.value} value={l.value}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="caption-hashtags">
              Hashtags
            </label>
            <select
              id="caption-hashtags"
              className="select"
              value={hashtags}
              onChange={(e) => setHashtags(e.target.value)}
            >
              {HASHTAG_OPTIONS.map((h) => (
                <option key={h.value} value={h.value}>
                  {h.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-6">
          <span className="field-label !mb-0 mr-1">Caption length</span>
          {LENGTHS.map((l) => (
            <button key={l.value} type="button" className={pill(length === l.value)} onClick={() => setLength(l.value)}>
              {l.label}
            </button>
          ))}
          <span className="field-label !mb-0 ml-4 mr-1">Lines</span>
          {LINES.map((l) => (
            <button key={l.value} type="button" className={pill(lines === l.value)} onClick={() => setLines(l.value)}>
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-4">
          <span className="field-label !mb-0 mr-1">How many?</span>
          {COUNTS.map((c) => (
            <button key={c} type="button" className={pill(count === c)} onClick={() => setCount(c)}>
              {c} captions
            </button>
          ))}
          <span className="field-label !mb-0 ml-4 mr-1">Emojis</span>
          <button type="button" className={pill(emojis)} onClick={() => setEmojis(true)}>
            On
          </button>
          <button type="button" className={pill(!emojis)} onClick={() => setEmojis(false)}>
            Off
          </button>
        </div>

        <AiModelSelect id="caption-model" value={aiModel} onChange={setAiModel} />
        <button className="btn btn-primary w-full mt-6" onClick={generate} disabled={busy}>
          {busy ? "Writing captions…" : "✨ Generate captions"}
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
            <div key={i} className="card card-hover p-6 mt-4">
              <div className="flex items-start justify-between gap-3">
                <span className="badge badge-red">#{i + 1}</span>
                <span className="font-mono2 text-xs" style={{ color: "var(--muted)" }}>
                  {c.length} characters
                </span>
              </div>
              {editingIdx === i ? (
                <textarea
                  className="textarea mt-3"
                  value={c}
                  rows={3}
                  onChange={(e) =>
                    setCaptions(captions.map((x, j) => (j === i ? e.target.value : x)))
                  }
                />
              ) : (
                <p className="mt-3" style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>
                  {c}
                </p>
              )}
              <div className="flex flex-wrap gap-2 mt-4">
                <button className="btn btn-sm btn-primary" onClick={() => copyText(c, `c${i}`)}>
                  {copiedKey === `c${i}` ? "Copied!" : "Copy"}
                </button>
                {hashtagsOf(c) && (
                  <button className="btn btn-sm" onClick={() => copyText(hashtagsOf(c), `h${i}`)}>
                    {copiedKey === `h${i}` ? "Copied!" : "Copy hashtags only"}
                  </button>
                )}
                <button className="btn btn-sm" onClick={() => setEditingIdx(editingIdx === i ? null : i)}>
                  {editingIdx === i ? "Done editing" : "Edit"}
                </button>
                <button className="btn btn-sm" onClick={() => toggleFavorite(c)}>
                  {favorites.includes(c) ? "★ Saved" : "☆ Save"}
                </button>
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 mt-5">
            <button className="btn btn-primary" onClick={() => copyText(captions.join("\n\n"), "all")}>
              {copiedKey === "all" ? "Copied!" : "Copy all"}
            </button>
            <button className="btn" onClick={generate} disabled={busy}>
              🔄 New captions, same post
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

      {favorites.length > 0 && (
        <div className="mt-10">
          <p className="sec-label">★ Your saved captions ({favorites.length})</p>
          <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            Saved in this browser only — they stay here when you come back.
          </p>
          {favorites.map((f, i) => (
            <div key={i} className="card p-5 mt-3">
              <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{f}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <button className="btn btn-sm" onClick={() => copyText(f, `f${i}`)}>
                  {copiedKey === `f${i}` ? "Copied!" : "Copy"}
                </button>
                <button
                  className="btn btn-sm"
                  onClick={() => saveFavorites(favorites.filter((x) => x !== f))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
