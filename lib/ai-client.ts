/** Browser helper: shared dynamic AI cascade first (/api/v1/ai,
 * free->cheapest->hidden token backup, silent auto-switch on
 * timeout/error), Pollinations direct on user's own IP last.
 * Never surface a raw status code to the user. */
const FRIENDLY = "The free AI is busy right now. Please wait a moment and try again.";
async function viaCascade(prompt: string, model = "auto"): Promise<string | null> {
  try {
    const res = await fetch("/api/v1/ai", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, model }),
    });
    const j = await res.json().catch(() => null);
    const text = j?.data?.text?.trim();
    if (res.ok && text && !/free limit reached/i.test(text)) return text;
  } catch { /* fall through */ }
  return null;
}
export async function aiText(prompt: string, model = "auto"): Promise<string> {
  // Cascade already auto-switches models server-side; one retry covers
  // a transient flap before falling to Pollinations on the user's IP.
  const first = await viaCascade(prompt, model);
  if (first) return first;
  const second = await viaCascade(prompt, model);
  if (second) return second;
  try {
    const res = await fetch("https://text.pollinations.ai/", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
    });
    if (res.ok) {
      const text = (await res.text()).trim();
      if (text && !/free limit reached/i.test(text)) return text;
    }
  } catch { /* friendly error below */ }
  throw new Error(FRIENDLY);
}

/** Streaming variant: token-by-token via /api/v1/ai SSE, so first
 * words appear fast. Falls back to aiText if streaming fails. */
export async function aiTextStream(prompt: string, model: string, onToken: (t: string) => void): Promise<string> {
  try {
    const res = await fetch("/api/v1/ai", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, model, stream: true }) });
    if (!res.ok || !res.body) throw new Error("stream");
    const reader = res.body.getReader(); const dec = new TextDecoder();
    let buf = "", full = "";
    for (;;) { const { done, value } = await reader.read(); if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n"); buf = lines.pop() || "";
      for (const line of lines) { const t = line.trim(); if (!t.startsWith("data:")) continue;
        const data = t.slice(5).trim(); if (data === "[DONE]") continue;
        try { const j = JSON.parse(data); if (j.content) { full += j.content; onToken(full); } } catch {} } }
    if (full.trim()) return full.trim();
    throw new Error("empty");
  } catch { const text = await aiText(prompt, model); onToken(text); return text; }
}
