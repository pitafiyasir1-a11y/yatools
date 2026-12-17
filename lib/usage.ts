/* Privacy-safe usage counters for Yasir's private dashboard.
   Counts only: no prompts, no IPs, no user data, no provider names.
   In-memory per server instance (resets on redeploy); durable traffic
   history stays in GA4 / Clarity / Vercel Analytics. */
type Bucket = { requests: number; ok: number; errors: number; estTokensIn: number; estTokensOut: number; totalMs: number; cacheHits: number; lastAt: string };
type Store = { startedAt: string; ai: Record<string, Bucket>; models: Record<string, number>; pages: Record<string, number> };
const g = globalThis as unknown as { __yatoolsUsage?: Store };
const store: Store = g.__yatoolsUsage ?? (g.__yatoolsUsage = { startedAt: new Date().toISOString(), ai: {}, models: {}, pages: {} });
const bucket = (k: string): Bucket => store.ai[k] ?? (store.ai[k] = { requests: 0, ok: 0, errors: 0, estTokensIn: 0, estTokensOut: 0, totalMs: 0, cacheHits: 0, lastAt: "" });
export function recordAi(kind: string, ok: boolean, promptChars: number, outputChars: number, ms: number, modelLabel?: string, cache = false) {
  const b = bucket(kind);
  b.requests++; if (ok) b.ok++; else b.errors++;
  b.estTokensIn += Math.ceil(promptChars / 4); b.estTokensOut += Math.ceil(outputChars / 4);
  b.totalMs += ms; if (cache) b.cacheHits++; b.lastAt = new Date().toISOString();
  if (modelLabel) { const label = modelLabel.replace(/^[a-z0-9_-]+:/i, "").slice(0, 60); store.models[label] = (store.models[label] || 0) + 1; }
}
export function recordPage(path: string) { store.pages[path] = (store.pages[path] || 0) + 1; }
export function usageSnapshot() { return JSON.parse(JSON.stringify(store)) as Store; }
