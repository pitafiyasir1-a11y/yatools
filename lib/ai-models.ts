/**
 * Shared dynamic AI model engine (Yasir, 2026-12-13).
 * Providers add/remove models and change prices DAILY — nothing here
 * needs a code edit when that happens:
 *  - Model lists are LIVE-fetched (GET /v1/models etc.), cached 3h.
 *  - Auto-pick = free models first, then cheapest credits (COST RULE:
 *    YATools is free; if no free model, fewest credits wins, never an
 *    expensive default). Price changes reflect automatically.
 *  - Removed/failed model → fall through to next, never hard-fail.
 * Pricing honesty: price is only shown when a provider API exposes it
 * or it is in KNOWN_PRICES (verified on the provider dashboard,
 * dated). Otherwise price=null ("unknown") and known free-tier
 * ordering is used. Never invent a price.
 */
export type AiModel = {
  id: string; provider: string; label: string;
  pricePerRequest: number | null; // credits, when known
  priceNote: string; free: boolean; coding: boolean; selectable: boolean;
};
type ProviderCfg = {
  name: string; envKey?: string; base?: string; kind: "openai" | "gemini" | "cloudflare" | "pollinations";
  prefs: string[]; freeTier: boolean; tier: number; headers?: Record<string, string>;
};
const PROVIDERS: ProviderCfg[] = [
  { name: "groq", envKey: "GROQ_API_KEY", base: "https://api.groq.com/openai/v1", kind: "openai", freeTier: true, tier: 0,
    prefs: ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3-32b"] },
  { name: "gemini", envKey: "GEMINI_API_KEY", kind: "gemini", freeTier: true, tier: 0,
    prefs: ["gemini-2.5-flash-lite", "gemma-3-27b-it"] },
  { name: "cloudflare", kind: "cloudflare", freeTier: true, tier: 0, prefs: ["@cf/openai/gpt-oss-120b"] },
  { name: "openrouter", envKey: "OPENROUTER_API_KEY", base: "https://openrouter.ai/api/v1", kind: "openai", freeTier: true, tier: 0,
    prefs: ["openrouter/free"], headers: { "http-referer": "https://yatools-tan.vercel.app", "x-title": "YATools" } },
  { name: "hcnsec", envKey: "HCNSEC_API_KEY", base: "https://api.hcnsec.cn/v1", kind: "openai", freeTier: false, tier: 1,
    prefs: ["Qwen3.8-Flash-Next", "MiniMax-M3.1-Flash", "DeepSeek-V4.1-Flash", "glm-5.3-flash", "spark-x2.5", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "glm-5.3", "kimi-k3.1-pro"] },
  { name: "pollinations", kind: "pollinations", freeTier: true, tier: 2, prefs: ["pollinations-default"] },
];
/** Verified on hcnsec dashboard 2026-12-13 (credits/request). Live API
 * price, when exposed, overrides these automatically. */
const KNOWN_PRICES: Record<string, number> = {
  "hcnsec:Qwen3.8-Flash-Next": 0, "hcnsec:MiniMax-M3.1-Flash": 0.6, "hcnsec:DeepSeek-V4.1-Flash": 0.9,
  "hcnsec:glm-5.3-flash": 1.6, "hcnsec:spark-x2.5": 2.19,
  "hcnsec:Qwen3.8-27B": 3.431, "hcnsec:kimi-k3.1-pro": 5, "hcnsec:glm-5.3": 5.3,
};
/** Reliability observed hcnsec Model Square 24h, 2026-12-13.
 * Auto-pick: price ascending FIRST (0-cost always first), then
 * success rate, then latency. hcnsec "auto" (54.6%) is banned. */
const RELIABILITY: Record<string, { success: number; latencySec: number }> = {
  "hcnsec:Qwen3.6-35B-A3B": { success: 99.87, latencySec: 12 },
  "hcnsec:spark-x2.5": { success: 98.4, latencySec: 16 },
  "hcnsec:glm-5.3": { success: 97, latencySec: 51 },
  "hcnsec:DeepSeek-V4.1-Flash": { success: 94.3, latencySec: 58 },
  "hcnsec:kimi-k3.1-pro": { success: 72.9, latencySec: 999 },
};
/** Token-priced hcnsec models (credits per 1M tokens, dashboard
 * 2026-12-13). Per-request estimate is CONSERVATIVE: 2k input +
 * 8k output tokens. Only included if that estimate is <=0.6. */
const KNOWN_TOKEN_PRICES: Record<string, { input: number; output: number }> = {
  "hcnsec:sensenova-6.8-flash": { input: 5.84, output: 14.6 },
  "hcnsec:sensenova-6.8-flash-lite": { input: 21.9, output: 21.9 },
  "hcnsec:sensenova-u1.5-lite": { input: 3.8252, output: 3.8252 },
  "hcnsec:Qwen3.6-35B-A3B": { input: 10.95, output: 109.5 },
  "hcnsec:qwen4-35b-a3b": { input: 36.5, output: 182.5 },
  "hcnsec:auto": { input: 36.5, output: 182.5 },
};
const CODING_RE = /code|coder|qwen|deepseek|glm|gpt|llama|kimi|spark|gemini|gemma|minimax|sensenova/i;
const cache = new Map<string, { at: number; models: AiModel[] }>();
const breaker = new Map<string, number>();
const CACHE_MS = 3600_000; // 1h: hcnsec went 14→20 models in one day
/** HARD CAP (Yasir 2026-12-13): only 0-cost free + models at or under 0.6 credits/request (Yasir FINAL cap).
 * No higher-price model in auto-pick or selector, ever. Unknown-price
 * credit models are excluded until a live/known price proves cheap.
 * If only high models remain, friendly error — do not spend. */
export const MAX_CREDITS_PER_REQUEST = 0.6; // FINAL cap: price must be <= 0.6

function extractPrice(m: Record<string, unknown>): number | null {
  for (const k of ["credits_per_request", "credit_per_request", "credits", "cost_per_request", "price_per_request"]) {
    if (typeof m[k] === "number") return m[k] as number;
  }
  const pricing = m.pricing as Record<string, unknown> | undefined;
  if (pricing) {
    const vals = Object.values(pricing).map(Number).filter(Number.isFinite);
    if (vals.length) return Math.max(...vals);
  }
  return null;
}
function normalize(cfg: ProviderCfg, id: string, apiPrice: number | null): AiModel {
  const known = KNOWN_PRICES[`${cfg.name}:${id}`];
  const tok = KNOWN_TOKEN_PRICES[`${cfg.name}:${id}`];
  const tokEst = tok ? Math.round(((tok.input * 2000 + tok.output * 8000) / 1e6) * 1000) / 1000 : undefined;
  const price = apiPrice ?? (known !== undefined ? known : tokEst !== undefined ? tokEst : cfg.freeTier ? 0 : null);
  return {
    id: `${cfg.name}:${id}`, provider: cfg.name, label: id,
    pricePerRequest: price,
    priceNote: apiPrice !== null ? "live price" : known !== undefined ? "credits/request (checked 2026-12-13)"
      : tokEst !== undefined ? "est. credits/request, token-priced (checked 2026-12-13)"
      : cfg.freeTier ? "free tier" : "price unknown",
    free: price === 0, coding: CODING_RE.test(id), selectable: true,
  };
}
async function fetchProviderModels(cfg: ProviderCfg): Promise<AiModel[]> {
  const key = cfg.envKey ? process.env[cfg.envKey] : undefined;
  if (cfg.envKey && !key) return [];
  if (cfg.kind === "cloudflare" && !(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN)) return [];
  const hit = cache.get(cfg.name);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.models;
  let models: AiModel[] | null = null;
  try {
    if (cfg.kind === "openai" && cfg.base && key) {
      const livePrices = new Map<string, number>();
      if (cfg.name === "hcnsec") {
        try {
          const pr = await fetch("https://api.hcnsec.cn/api/pricing", { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(8000) });
          if (pr.ok) {
            const pj = (await pr.json()) as { data?: Record<string, unknown>[] };
            for (const m of pj.data || []) {
              const name = String(m.model_name || m.id || "");
              const mp = typeof m.model_price === "number" ? m.model_price : null;
              if (name && mp !== null) livePrices.set(name, mp);
            }
          }
        } catch { /* pricing endpoint may need session auth; known table used */ }
      }
      const res = await fetch(`${cfg.base}/models`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        const j = (await res.json()) as { data?: Record<string, unknown>[] };
        const live = (j.data || []).filter((m) => m.id && !/embed/i.test(String(m.id)));
        if (live.length) {
          const byId = new Map(live.map((m) => [String(m.id), livePrices.get(String(m.id)) ?? extractPrice(m)]));
          // prefs that still exist first (quality order), then other live
          // models sorted free→cheapest (unknown price last, expensive
          // token-priced non-pref models excluded from auto-pick by price)
          const prefLive = cfg.prefs.filter((p) => byId.has(p)).map((p) => normalize(cfg, p, byId.get(p) ?? null));
          const rest = live.map((m) => String(m.id)).filter((id) => !cfg.prefs.includes(id))
            .map((id) => normalize(cfg, id, byId.get(id) ?? null))
            .filter((m) => m.coding && (m.pricePerRequest === null ? cfg.freeTier : m.pricePerRequest <= 0.6))
            .sort((a, b) => (a.pricePerRequest ?? 999) - (b.pricePerRequest ?? 999));
          models = [...prefLive, ...rest];
        }
      }
    } else if (cfg.kind === "gemini" && key) {
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100",
        { headers: { "x-goog-api-key": key }, signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        const j = (await res.json()) as { models?: { name?: string; supportedGenerationMethods?: string[] }[] };
        const ids = (j.models || []).filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
          .map((m) => (m.name || "").replace(/^models\//, "")).filter(Boolean);
        if (ids.length) models = cfg.prefs.filter((p) => ids.includes(p)).map((p) => normalize(cfg, p, null));
      }
    }
  } catch { /* fall back below */ }
  if (!models || !models.length) models = cfg.prefs.map((p) => normalize(cfg, p, null));
  cache.set(cfg.name, { at: Date.now(), models });
  return models;
}
export async function listAiModels(): Promise<AiModel[]> {
  const per = await Promise.all(PROVIDERS.map(fetchProviderModels));
  const tierOf = new Map(PROVIDERS.map((p) => [p.name, p.tier]));
  return per.flat()
    .filter((m) => !(m.provider === "hcnsec" && m.label.toLowerCase() === "auto") && m.pricePerRequest !== null && m.pricePerRequest <= MAX_CREDITS_PER_REQUEST)
    .sort((a, b) =>
      ((a.pricePerRequest ?? 999) - (b.pricePerRequest ?? 999)) || // 0-cost first, then cheaper, then higher
      ((RELIABILITY[b.id]?.success ?? 90) - (RELIABILITY[a.id]?.success ?? 90)) ||
      ((RELIABILITY[a.id]?.latencySec ?? 30) - (RELIABILITY[b.id]?.latencySec ?? 30)) ||
      (tierOf.get(a.provider)! - tierOf.get(b.provider)!));
}

async function streamOpenAi(url: string, key: string | null, model: string, prompt: string,
  onChunk: (t: string) => void, headers: Record<string, string> = {}): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}), ...headers },
    body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], stream: true, max_tokens: 8000 }),
    signal: AbortSignal.timeout(45000),
  });
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  return readSse(res.body, (j) => j?.choices?.[0]?.delta?.content || "", onChunk);
}
async function readSse(body: ReadableStream<Uint8Array>, pick: (j: any) => string, onChunk: (t: string) => void) {
  const reader = body.getReader(); const dec = new TextDecoder();
  let buf = "", full = "";
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n"); buf = lines.pop() || "";
    for (const line of lines) {
      const s = line.trim(); if (!s.startsWith("data:")) continue;
      const data = s.slice(5).trim(); if (data === "[DONE]") continue;
      try { const d = pick(JSON.parse(data)); if (d) { full += d; onChunk(d); } } catch {}
    }
  }
  if (!full.trim() || /free limit reached/i.test(full)) throw Object.assign(new Error("empty"), { status: 402 });
  return full;
}
async function runModel(m: AiModel, prompt: string, onChunk: (t: string) => void): Promise<string> {
  const cfg = PROVIDERS.find((p) => p.name === m.provider)!;
  const model = m.id.slice(m.provider.length + 1);
  const key = cfg.envKey ? process.env[cfg.envKey] : undefined;
  if (cfg.kind === "openai") return streamOpenAi(`${cfg.base}/chat/completions`, key!, model, prompt, onChunk, cfg.headers);
  if (cfg.kind === "pollinations") return streamOpenAi("https://text.pollinations.ai/", null, "openai", prompt, onChunk);
  if (cfg.kind === "gemini") {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key! },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 8000 } }),
      signal: AbortSignal.timeout(45000),
    });
    if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
    return readSse(res.body, (j) => (j?.candidates?.[0]?.content?.parts || []).map((p: any) => p.text || "").join(""), onChunk);
  }
  const account = process.env.CLOUDFLARE_ACCOUNT_ID, token = process.env.CLOUDFLARE_API_TOKEN;
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`, {
    method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: JSON.stringify({ messages: [{ role: "user", content: prompt }], stream: true, max_tokens: 8000 }),
    signal: AbortSignal.timeout(45000),
  });
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  return readSse(res.body, (j) => j?.response || j?.choices?.[0]?.delta?.content || "", onChunk);
}

export async function runAi(prompt: string, opts: { model?: string; onChunk?: (t: string) => void } = {}):
  Promise<{ text: string; model: string; fellBack: boolean }> {
  const models = await listAiModels();
  let order = models;
  let fellBack = false;
  if (opts.model && opts.model !== "auto") {
    const chosen = models.find((m) => m.id === opts.model);
    if (chosen) order = [chosen, ...models.filter((m) => m.id !== chosen.id)];
    else fellBack = true; // selected model removed → cheapest auto
  }
  let lastErr: unknown = null;
  for (const m of order) {
    if ((breaker.get(m.id) || 0) > Date.now()) { if (opts.model === m.id) fellBack = true; continue; }
    let sent = false;
    try {
      let text: string;
      try {
        text = await runModel(m, prompt, (t) => { sent = true; opts.onChunk?.(t); });
      } catch (e1) {
        if (sent) throw e1;
        await new Promise((r) => setTimeout(r, 500)); // one retry: free models flap
        text = await runModel(m, prompt, (t) => { sent = true; opts.onChunk?.(t); });
      }
      return { text, model: m.id, fellBack: fellBack || (!!opts.model && opts.model !== "auto" && m.id !== opts.model) };
    } catch (e) {
      lastErr = e;
      const status = (e as { status?: number })?.status || 0;
      if (status === 402 || status === 429 || status >= 500) breaker.set(m.id, Date.now() + 10 * 60_000);
      if (sent) throw e;
      if (opts.model === m.id) fellBack = true;
    }
  }
  throw lastErr || new Error("unavailable");
}
