/* Privacy-safe usage counters for Yasir's private dashboard.
   Counts only: no prompts, no IPs, no user data, no provider names.
   Stored permanently in a private Cloudflare D1 database behind a
   secret-authenticated worker, so every server instance shares the
   same numbers and redeploys never reset them to zero. The secret is
   the existing WHISPER_WORKER_SECRET env var (already in Vercel). */
type Bucket = { requests: number; ok: number; errors: number; estTokensIn: number; estTokensOut: number; totalMs: number; cacheHits: number; lastAt: string };
type Store = { startedAt: string; ai: Record<string, Bucket>; models: Record<string, number>; pages: Record<string, number> };
const WORKER = "https://yatools-usage.yasirabbas-digital.workers.dev";
async function send(events: { k: string; n: number }[], sets?: Record<string, string>) {
  const secret = process.env.WHISPER_WORKER_SECRET;
  if (!secret) return;
  try {
    await fetch(`${WORKER}/record`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${secret}` },
      body: JSON.stringify({ events, sets }),
      signal: AbortSignal.timeout(2500),
    });
  } catch { /* counting must never break a tool */ }
}
export async function recordAi(kind: string, ok: boolean, promptChars: number, outputChars: number, ms: number, modelLabel?: string, cache = false) {
  const events = [
    { k: `ai:${kind}:requests`, n: 1 },
    { k: `ai:${kind}:${ok ? "ok" : "errors"}`, n: 1 },
    { k: `ai:${kind}:tin`, n: Math.ceil(promptChars / 4) },
    { k: `ai:${kind}:tout`, n: Math.ceil(outputChars / 4) },
    { k: `ai:${kind}:ms`, n: Math.round(ms) },
  ];
  if (cache) events.push({ k: `ai:${kind}:cache`, n: 1 });
  if (modelLabel) {
    const label = modelLabel.replace(/^[a-z0-9_-]+:/i, "").slice(0, 60);
    if (label) events.push({ k: `model:${label}`, n: 1 });
  }
  await send(events, { [`last:${kind}`]: new Date().toISOString() });
}
export async function recordPage(path: string) {
  await send([{ k: `page:${path}`, n: 1 }]);
}
export async function usageSnapshot(): Promise<Store> {
  const empty: Store = { startedAt: new Date().toISOString(), ai: {}, models: {}, pages: {} };
  const secret = process.env.WHISPER_WORKER_SECRET;
  if (!secret) return empty;
  try {
    const r = await fetch(`${WORKER}/snapshot`, {
      headers: { authorization: `Bearer ${secret}` },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!r.ok) return empty;
    const data = (await r.json()) as { startedAt: string; counters: Record<string, number>; meta?: Record<string, string> };
    const store: Store = { startedAt: data.startedAt, ai: {}, models: {}, pages: {} };
    for (const [k, v] of Object.entries(data.counters || {})) {
      if (k.startsWith("page:")) store.pages[k.slice(5)] = v;
      else if (k.startsWith("model:")) store.models[k.slice(6)] = v;
      else if (k.startsWith("ai:")) {
        const [, kind, field] = k.split(":");
        const b = store.ai[kind] ?? (store.ai[kind] = { requests: 0, ok: 0, errors: 0, estTokensIn: 0, estTokensOut: 0, totalMs: 0, cacheHits: 0, lastAt: data.meta?.[`last:${kind}`] || "" });
        if (field === "requests") b.requests = v;
        else if (field === "ok") b.ok = v;
        else if (field === "errors") b.errors = v;
        else if (field === "tin") b.estTokensIn = v;
        else if (field === "tout") b.estTokensOut = v;
        else if (field === "ms") b.totalMs = v;
        else if (field === "cache") b.cacheHits = v;
      }
    }
    return store;
  } catch { return empty; }
}
