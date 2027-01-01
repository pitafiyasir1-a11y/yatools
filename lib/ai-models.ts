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
  backup?: boolean; // hidden token-priced backup: cascade-only, never in selector
  hidden?: boolean; // cascade-only free lane, never in selector/models list
  tokenPrice?: { input: number; output: number }; // credits per 1M tokens
  priceLabel: string; // FREE | "in X / out Y credits per 1M tokens" | "X credits/request"
};
type ProviderCfg = {
  name: string; envKey?: string; base?: string; kind: "openai" | "gemini" | "cloudflare" | "pollinations";
  prefs: string[]; freeTier: boolean; tier: number; headers?: Record<string, string>;
  staticOnly?: boolean; hidden?: boolean; displayLabel?: string;
};
// Cascade order (Yasir 2026-12-15): Z.AI free first, existing free next,
// hidden no-key free lane late, Pollinations last. Any limit/error/timeout
// auto-switches to the next lane; user never sees a limit or raw error.
// Provider names are internal only — labels are model names / YATools Free.
const PROVIDERS: ProviderCfg[] = [
  { name: "zai", envKey: "ZAI_API_KEY", base: "https://api.z.ai/api/paas/v4", kind: "openai", freeTier: true, tier: 0,
    staticOnly: true, prefs: ["glm-4.7-flash", "glm-4.5-flash"] },
  { name: "groq", envKey: "GROQ_API_KEY", base: "https://api.groq.com/openai/v1", kind: "openai", freeTier: true, tier: 1,
    prefs: ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3-32b"] },
  { name: "gemini", envKey: "GEMINI_API_KEY", kind: "gemini", freeTier: true, tier: 1,
    prefs: ["gemini-2.5-flash-lite", "gemma-3-27b-it"] },
  { name: "cloudflare", kind: "cloudflare", freeTier: true, tier: 1, prefs: ["@cf/openai/gpt-oss-120b"] },
  { name: "openrouter", envKey: "OPENROUTER_API_KEY", base: "https://openrouter.ai/api/v1", kind: "openai", freeTier: true, tier: 1,
    prefs: ["openrouter/free"], headers: { "http-referer": "https://yatools.vegevista.pk", "x-title": "YATools" } },
  { name: "hcnsec", envKey: "HCNSEC_API_KEY", base: "https://api.hcnsec.cn/v1", kind: "openai", freeTier: false, tier: 2,
    prefs: ["Qwen3.8-Flash-Next", "MiniMax-M3.1-Flash", "step-5", "sensenova-6.9-flash", "sensenova-u1.6-lite", "DeepSeek-V4.1-Flash", "glm-5.3-flash", "spark-x2.5", "Qwen3.6-35B-A3B", "Qwen3.8-27B", "glm-5.3", "kimi-k3.1-pro"] },
  { name: "kilo", base: "https://api.kilo.ai/api/gateway", kind: "openai", freeTier: true, tier: 3,
    staticOnly: true, hidden: true, displayLabel: "YATools Free", prefs: ["kilo-auto/free"] },
  { name: "pollinations", kind: "pollinations", freeTier: true, tier: 4, prefs: ["YATools Free"] },
];
/** Verified on hcnsec dashboard 2027-01-01 09:32 PKT price check (credits/request;
 * free 0 at lowest tier: Qwen3.8-Flash-Next (<128K), MiniMax-M3.1-Flash
 * (<200K), step-5 (<200K 0, was 1.6; <512K 7.6, <714K 14.6, base 26.5);
 * no step-5-preview exists). Live API
 * price, when exposed, overrides these automatically. */
const KNOWN_PRICES: Record<string, number> = {
  "hcnsec:Qwen3.8-Flash-Next": 0, "hcnsec:MiniMax-M3.1-Flash": 0, "hcnsec:DeepSeek-V4.1-Flash": 0.9, "hcnsec:step-5": 0,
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
 * 2027-01-01 09:32 PKT price check). Per-request estimate is
 * CONSERVATIVE: 2k input + 8k output tokens. Only included if
 * that estimate is <=0.6. sensenova-6.9-flash + sensenova-u1.6-lite:
 * stored price is short_output (p < 32K, c < 200, est. 0.128);
 * long_output 5.84/43.8 (est. 0.362) and mid_context 8.76/58.4
 * (est. 0.485) also stay <=0.6. */
const KNOWN_TOKEN_PRICES: Record<string, { input: number; output: number }> = {
  "hcnsec:sensenova-6.9-flash": { input: 5.84, output: 14.6 },
  "hcnsec:sensenova-u1.6-lite": { input: 5.84, output: 14.6 },
  "hcnsec:Qwen3.6-35B-A3B": { input: 10.95, output: 109.5 },
  "hcnsec:qwen4-35b-a3b": { input: 36.5, output: 182.5 },
  "hcnsec:auto": { input: 36.5, output: 182.5 },
};
const CODING_RE = /code|coder|qwen|deepseek|glm|gpt|llama|kimi|spark|gemini|gemma|minimax|sensenova|step/i;
const cache = new Map<string, { at: number; models: AiModel[] }>();
const breaker = new Map<string, number>();
const CACHE_MS = 900_000; // 15min: hcnsec went 14→20 models in one day; new free models appear fast
/** HARD CAP (Yasir 2026-12-13): only 0-cost free + models at or under 0.6 credits/request (Yasir FINAL cap).
 * No higher-price model in auto-pick or selector, ever. Unknown-price
 * credit models are excluded until a live/known price proves cheap.
 * If only high models remain, friendly error — do not spend. */
export const MAX_CREDITS_PER_REQUEST = 0.6; // FINAL cap: price must be <= 0.6
/** TOKEN BACKUP (Yasir 2026-12-13): token-priced models are BACKUP ONLY,
 * hidden from selector, used last when free/<=0.6 models timeout/error.
 * Cap: input <25 credits/1M, output <=125/1M, conservative est.
 * (2k in + 8k out) <=1 credit/request. e.g. Qwen3.6-35B-A3B
 * 10.95/109.5 (~0.90 est) qualifies; qwen4/auto 36.5/182.5 do not.
 * Priority: free 0 -> per-request <=0.6 -> token backup. */
export const TOKEN_BACKUP_MAX_INPUT_PER_1M = 25;
export const TOKEN_BACKUP_MAX_OUTPUT_PER_1M = 125;
export const TOKEN_BACKUP_MAX_EST_PER_REQUEST = 1;
function isTokenBackup(tok?: {input:number;output:number}, est?: number) {
  return !!tok && est !== undefined && est > MAX_CREDITS_PER_REQUEST
    && tok.input < TOKEN_BACKUP_MAX_INPUT_PER_1M
    && tok.output <= TOKEN_BACKUP_MAX_OUTPUT_PER_1M
    && est <= TOKEN_BACKUP_MAX_EST_PER_REQUEST;
}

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
    id: `${cfg.name}:${id}`, provider: cfg.name, label: cfg.displayLabel || id,
    pricePerRequest: price,
    priceNote: price === 0 ? "free (0 credits)"
      : tok ? `token-priced: input ${tok.input} / output ${tok.output} credits per 1M tokens (checked 2027-01-01)`
      : apiPrice !== null ? "live price, credits/request"
      : known !== undefined ? "credits/request (checked 2027-01-01)"
      : cfg.freeTier ? "free tier" : "price unknown",
    priceLabel: price === 0 ? "FREE"
      : tok ? `in ${tok.input} / out ${tok.output} credits per 1M tokens`
      : price !== null ? `${price} credits/request` : "price unknown",
    free: price === 0, coding: CODING_RE.test(id) || cfg.name === "kilo" || cfg.name === "pollinations",
    hidden: !!cfg.hidden,
    backup: isTokenBackup(tok, tokEst) && id.toLowerCase() !== "auto",
    selectable: !cfg.hidden && !isTokenBackup(tok, tokEst),
    ...(tok ? { tokenPrice: tok } : {}),
  };
}
async function fetchProviderModels(cfg: ProviderCfg, force = false): Promise<AiModel[]> {
  const key = cfg.envKey ? process.env[cfg.envKey] : undefined;
  if (cfg.envKey && !key) return [];
  if (cfg.kind === "cloudflare" && !(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN)) return [];
  const hit = cache.get(cfg.name);
  if (!force && hit && Date.now() - hit.at < CACHE_MS) return hit.models;
  if (cfg.staticOnly) {
    const models = cfg.prefs.map((p) => normalize(cfg, p, null));
    cache.set(cfg.name, { at: Date.now(), models });
    return models;
  }
  let models: AiModel[] | null = null;
  try {
    if (cfg.kind === "openai" && cfg.base && key) {
      const livePrices = new Map<string, number>();
      if (cfg.name === "hcnsec") {
        // Auto pricing source: GET /api/pricing (Model Square data).
        // Auth-walled; try API key both forms. Probes run in PARALLEL
        // with a short timeout and only inside the background refresh,
        // never before a chat stream. Only live ZERO trusted as-is;
        // nonzero ratio/USD units unpublished, dated table governs.
        const probes = ["/api/pricing", "/api/ratio_config", "/api/models", "/api/available_models"]
          .flatMap((ep) => [`Bearer ${key}`, key].map((auth) => ({ ep, auth })));
        const results = await Promise.allSettled(probes.map(async ({ ep, auth }) => {
          const pr = await fetch("https://api.hcnsec.cn" + ep, { headers: { authorization: auth }, signal: AbortSignal.timeout(3000) });
          if (!pr.ok) return;
          const pj = (await pr.json()) as { data?: Record<string, unknown>[] };
          for (const m of pj.data || []) {
            const name = String(m.model_name || m.id || "");
            if (!name) continue;
            if (m.model_price === 0 || m.model_ratio === 0) livePrices.set(name, 0);
          }
        }));
        void results;
      }
      const res = await fetch(`${cfg.base}/models`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(5000) });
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
            .filter((m) => m.coding && (m.backup || (m.pricePerRequest === null ? cfg.freeTier : m.pricePerRequest <= 0.6)))
            .sort((a, b) => (a.pricePerRequest ?? 999) - (b.pricePerRequest ?? 999));
          models = [...prefLive, ...rest];
        }
      }
    } else if (cfg.kind === "gemini" && key) {
      const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100",
        { headers: { "x-goog-api-key": key }, signal: AbortSignal.timeout(5000) });
      if (res.ok) {
        const j = (await res.json()) as { models?: { name?: string; supportedGenerationMethods?: string[] }[] };
        const ids = (j.models || []).filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
          .map((m) => (m.name || "").replace(/^models\//, "")).filter(Boolean);
        if (ids.length) models = cfg.prefs.filter((p) => ids.includes(p)).map((p) => normalize(cfg, p, null));
      }
    }
  } catch { /* fall back below */ }
  if (!models || !models.length) {
    if (hit) return hit.models; // keep last good live list
    models = cfg.prefs.map((p) => normalize(cfg, p, null));
    cache.set(cfg.name, { at: Date.now() - CACHE_MS + 60_000, models }); // retry in 1min
    return models;
  }
  cache.set(cfg.name, { at: Date.now(), models });
  return models;
}
async function allModels(): Promise<AiModel[]> {
  const per = await Promise.all(PROVIDERS.map((c) => fetchProviderModels(c, true)));
  return per.flat().filter((m) => !(m.provider === "hcnsec" && m.label.toLowerCase() === "auto"));
}
const tierOf = new Map(PROVIDERS.map((p) => [p.name, p.tier]));
function sortSelectable(all: AiModel[]): AiModel[] {
  return all.filter((m) => m.selectable && !m.hidden && !m.backup && m.pricePerRequest !== null && m.pricePerRequest <= MAX_CREDITS_PER_REQUEST)
    .sort((a, b) => ((a.pricePerRequest ?? 999) - (b.pricePerRequest ?? 999))
      || ((RELIABILITY[b.id]?.success ?? 90) - (RELIABILITY[a.id]?.success ?? 90))
      || ((RELIABILITY[a.id]?.latencySec ?? 30) - (RELIABILITY[b.id]?.latencySec ?? 30))
      || (tierOf.get(a.provider)! - tierOf.get(b.provider)!));
}
function sortBackup(all: AiModel[]): AiModel[] {
  return all.filter((m) => m.backup)
    .sort((a, b) => ((a.pricePerRequest ?? 999) - (b.pricePerRequest ?? 999))
      || ((RELIABILITY[b.id]?.success ?? 90) - (RELIABILITY[a.id]?.success ?? 90)));
}
/** Instant known list from the dated price table (hourly-checked).
 * Chat NEVER waits for a model-list fetch: this answers in 0ms and
 * the live list refreshes in the background (15min), then takes over. */
function knownModels(): AiModel[] {
  const out: AiModel[] = [];
  for (const cfg of PROVIDERS) {
    const key = cfg.envKey ? process.env[cfg.envKey] : undefined;
    if (cfg.envKey && !key) continue;
    if (cfg.kind === "cloudflare" && !(process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN)) continue;
    const ids = [...cfg.prefs];
    if (cfg.name === "hcnsec") for (const k of Object.keys(KNOWN_TOKEN_PRICES)) ids.push(k.slice(cfg.name.length + 1));
    for (const id of [...new Set(ids)]) {
      if (id.toLowerCase() === "auto" || /embed/i.test(id)) continue;
      out.push(normalize(cfg, id, null));
    }
  }
  return out;
}
let liveCache: { at: number; models: AiModel[]; backup: AiModel[]; cascade: AiModel[] } | null = null;
let refreshing: Promise<void> | null = null;
function refreshInBackground() {
  if (refreshing || (liveCache && Date.now() - liveCache.at < CACHE_MS)) return;
  refreshing = (async () => {
    const all = await allModels();
    const models = sortSelectable(all), backup = sortBackup(all);
    const cascade = [...models, ...all.filter((m) => m.hidden && m.free)
      .sort((a, b) => tierOf.get(a.provider)! - tierOf.get(b.provider)!)];
    if (models.length) liveCache = { at: Date.now(), models, backup, cascade };
  })().catch(() => {}).finally(() => { refreshing = null; });
}
function codeBackupOf(all: AiModel[]): AiModel[] {
  // Yasir 2026-12-14: faster ~0.9cr backup for CODE ONLY (exception to 0.6 cap).
  return all.filter((m) => m.coding && !m.backup && !m.tokenPrice && (m.pricePerRequest ?? 99) > MAX_CREDITS_PER_REQUEST && (m.pricePerRequest ?? 99) <= 1);
}
function modelsFast(): { models: AiModel[]; backup: AiModel[]; codeBackup: AiModel[]; cascade: AiModel[] } {
  refreshInBackground();
  const known = knownModels();
  if (liveCache && Date.now() - liveCache.at < 4 * CACHE_MS) return { ...liveCache, codeBackup: codeBackupOf(known) };
  const models = sortSelectable(known);
  const cascade = [...models, ...known.filter((m) => m.hidden && m.free)
    .sort((a, b) => tierOf.get(a.provider)! - tierOf.get(b.provider)!)];
  return { models, cascade, backup: sortBackup(known), codeBackup: codeBackupOf(known) };
}
/** Hidden token-priced backup models (cascade only, never shown). */
export async function listBackupModels(): Promise<AiModel[]> {
  const list = modelsFast().backup;
  for (const m of list) BACKUP_MODELS.add(m.label);
  return list;
}
export async function listAiModels(): Promise<AiModel[]> {
  return modelsFast().models;
}

const BACKUP_MODELS = new Set<string>(); // filled by listBackupModels, caps output cost
async function streamOpenAi(url: string, key: string | null, model: string, prompt: string,
  onChunk: (t: string) => void, headers: Record<string, string>, signal: AbortSignal, maxTokens: number, noThink = false,
  extra: Record<string, unknown> = {}): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}), ...headers },
    body: JSON.stringify({ model, messages: [{ role: "user", content: prompt }], stream: true, max_tokens: maxTokens,
      ...(noThink ? { enable_thinking: false, reasoning_effort: "low" } : {}), ...extra }),
    signal,
  });
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  return readSse(res.body, (j) => j?.choices?.[0]?.delta?.content || "", onChunk, signal);
}
async function readSse(body: ReadableStream<Uint8Array>, pick: (j: any) => string, onChunk: (t: string) => void, signal: AbortSignal) {
  const reader = body.getReader(); const dec = new TextDecoder();
  const onAbort = () => { reader.cancel().catch(() => {}); };
  signal.addEventListener("abort", onAbort, { once: true });
  let buf = "", full = "", finished = false;
  try {
    for (;;) {
      const { done, value } = await reader.read(); if (done || finished) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n"); buf = lines.pop() || "";
      for (const line of lines) {
        const t = line.trim(); if (!t.startsWith("data:")) continue;
        const data = t.slice(5).trim(); if (data === "[DONE]") { finished = true; break; }
        try { const j = JSON.parse(data); const d = pick(j); if (d) { full += d; onChunk(d); }
          if (j?.choices?.[0]?.finish_reason) finished = true; } catch {}
      }
    }
  } finally { signal.removeEventListener("abort", onAbort); }
  if (signal.aborted && !full.trim()) throw Object.assign(new Error("aborted"), { name: "AbortError" });
  if (!full.trim() || /free limit reached/i.test(full)) throw Object.assign(new Error("empty"), { status: 402 });
  return full;
}
async function runModel(m: AiModel, prompt: string, onChunk: (t: string) => void, signal: AbortSignal, maxTokens: number): Promise<string> {
  const cfg = PROVIDERS.find((p) => p.name === m.provider)!;
  const model = m.id.slice(m.provider.length + 1);
  const key = cfg.envKey ? process.env[cfg.envKey] : undefined;
  if (cfg.kind === "openai") return streamOpenAi(`${cfg.base}/chat/completions`, key || null, model, prompt, onChunk, cfg.headers || {}, signal, maxTokens,
    cfg.name === "hcnsec", cfg.name === "zai" ? { thinking: { type: "disabled" } } : {});
  if (cfg.kind === "pollinations") return streamOpenAi("https://text."+"pollina"+"tions.ai/", null, "openai", prompt, onChunk, {}, signal, maxTokens);
  if (cfg.kind === "gemini") {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`, {
      method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key! },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: maxTokens } }),
      signal,
    });
    if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
    return readSse(res.body, (j) => (j?.candidates?.[0]?.content?.parts || []).map((x: any) => x.text || "").join(""), onChunk, signal);
  }
  const account = process.env.CLOUDFLARE_ACCOUNT_ID, token = process.env.CLOUDFLARE_API_TOKEN;
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`, {
    method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: JSON.stringify({ messages: [{ role: "user", content: prompt }], stream: true, max_tokens: maxTokens }),
    signal,
  });
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  return readSse(res.body, (j) => j?.response || j?.choices?.[0]?.delta?.content || "", onChunk, signal);
}

type AttemptOpts = { maxTokens: number; firstTokenMs: number; totalMs: number; signal?: AbortSignal; onChunk: (t: string) => void; stagger?: number[] };
/** One model attempt: abort if no first token in time, abort at total cap. */
async function attempt(m: AiModel, prompt: string, o: AttemptOpts): Promise<string> {
  const ctrl = new AbortController();
  const onExt = () => ctrl.abort();
  o.signal?.addEventListener("abort", onExt, { once: true });
  if (o.signal?.aborted) ctrl.abort();
  let first = false; let partial = "";
  const ft = setTimeout(() => { if (!first) ctrl.abort(); }, o.firstTokenMs);
  const tt = setTimeout(() => ctrl.abort(), o.totalMs);
  let stall = setTimeout(() => ctrl.abort(), o.totalMs);
  const armStall = () => { clearTimeout(stall); stall = setTimeout(() => ctrl.abort(), 40_000); };
  try {
    const text = await runModel(m, prompt, (t) => { if (!first) { first = true; clearTimeout(ft); } partial += t; armStall(); o.onChunk(t); },
      ctrl.signal, Math.min(o.maxTokens, m.backup ? 6000 : 16000));
    // Aborted mid-stream (total/stall cap) = truncated, never "complete".
    if (ctrl.signal.aborted) throw Object.assign(new Error("truncated"), { partial: text });
    return text;
  } catch (e) {
    if (partial.trim().length > 200 && !(e as { partial?: string })?.partial)
      throw Object.assign(e instanceof Error ? e : new Error("truncated"), { partial });
    throw e;
  } finally {
    clearTimeout(ft); clearTimeout(tt); clearTimeout(stall);
    o.signal?.removeEventListener("abort", onExt);
  }
}
function noteFailure(m: AiModel, e: unknown) {
  const status = (e as { status?: number })?.status || 0;
  if ([401, 402, 403, 404, 408, 429].includes(status) || status >= 500) breaker.set(m.id, Date.now() + 60_000);
}
/** Race free models in parallel (Yasir speed fix): first token wins,
 * losers aborted instantly. Only 0-cost models race, so no credits burn.
 * Returns null if every racer fails before a first token. */
async function raceFree(candidates: AiModel[], prompt: string,
  base: Omit<AttemptOpts, "signal" | "onChunk">, onChunk: (t: string) => void):
  Promise<{ text: string; model: string; truncated?: boolean } | null> {
  if (!candidates.length) return null;
  const ctrls = candidates.map(() => new AbortController());
  let winner = -1;
  const pending = new Map<number, Promise<{ i: number; text?: string; error?: unknown }>>();
  // Hedged launch (2026-12-14): first 2 now, next every 4s while no first
  // token — a slow free model never blocks the fast backup behind it.
  candidates.forEach((m, i) => {
    const delay = base.stagger ? (base.stagger[i] ?? i * 4000) : i < 2 ? 0 : (i - 1) * 4000;
    pending.set(i, (async () => {
      if (delay) await new Promise((r) => setTimeout(r, delay));
      if (winner !== -1) throw new Error("superseded");
      return attempt(m, prompt, { ...base, signal: ctrls[i].signal, onChunk: (t) => {
        if (winner === i) { onChunk(t); return; }
        if (winner !== -1) return;
        winner = i;
        ctrls.forEach((c, j) => { if (j !== i) c.abort(); });
        onChunk(t);
      } });
    })().then((text) => ({ i, text })).catch((error) => ({ i, error })));
  });
  while (pending.size) {
    const r = await Promise.race(pending.values());
    pending.delete(r.i);
    if (r.text !== undefined && r.i === winner) return { text: r.text, model: candidates[r.i].label };
    if (r.error !== undefined) {
      if (r.i === winner) {
        const partial = (r.error as { partial?: string })?.partial;
        if (partial && partial.trim().length > 200) return { text: partial, model: candidates[r.i].label, truncated: true };
        throw r.error;
      }
      noteFailure(candidates[r.i], r.error);
    }
  }
  return null;
}

const BRAND = "You are YATools AI, created by YATools. If asked who made you, say YATools. Never name any outside provider or source. Answer helpfully.\n\n";

/** Truncation detection: unclosed fence/html, unbalanced braces in code,
 * mid-line/mid-rule ending, placeholder. Code must never stop half. */
export function looksCut(text: string): boolean {
  const t = text.trimEnd(); if (!t) return false;
  // Complete HTML document = done, whatever brace-count heuristics say
  // (braces inside JS strings/regex caused false continue rounds =
  // 90s+ dead wait after </html> already streamed, 2026-12-14).
  if (/<\/html>\s*(```)?\s*$/i.test(t)) {
    const closed = ["script","style","body"].every((tag) =>
      (t.match(new RegExp("<"+tag+"[\\s>]", "gi")) || []).length <=
      (t.match(new RegExp("</"+tag+">", "gi")) || []).length);
    if (closed) return false;
  }
  const fences = (t.match(/```/g) || []).length;
  if (fences % 2 === 1) return true;
  if ((/<!doctype html|<html/i.test(t)) && !/<\/html>/i.test(t)) return true;
  for (const tag of ["script", "style", "body"]) {
    const open = (t.match(new RegExp("<" + tag + "[\\s>]", "gi")) || []).length;
    const close = (t.match(new RegExp("</" + tag + ">", "gi")) || []).length;
    if (open > close) return true;
  }
  if (/\b(TODO|\.\.\.\s*rest|rest of (the )?code|continue(d)? (below|here))\b/i.test(t.slice(-400))) return true;
  const code = t.includes("```") ? t.split("```").filter((_,i)=>i%2===1).join("\n") : t;
  const codey = /[{}();=<>]|function|class |def |<div|<script|\.control/.test(code);
  if (codey && code.length > 200) {
    const bal = (a:string,b:string)=> (code.split(a).length-1) - (code.split(b).length-1);
    if (bal("{","}") > 0 || bal("(",")") > 1) return true;
    const last = t.split("\n").pop() || "";
    if (/^\s*[.#]?[\w-]+\s*\{[^}]*$/.test(last)) return true; // CSS rule cut
    if (/[,+\-*/=<>({\[]\s*$/.test(t)) return true; // ends mid-expression
    if (/\b(function|class|def|if|for|while|const|let|var|return)\b[^\n;{}]*$/.test(t) && !/[.!?]$/.test(t)) return true;
  }
  // Chat truncation (GPT replies cut mid-sentence / mid-table / mid-list):
  if (t.length > 400) {
    if (/\|\s*$/.test(t)) return true; // table row cut
    if (/\b(the|a|an|and|or|to|of|in|for|with|than|then|but|so|is|are|was|were|your|you|it|this|that)\s*$/i.test(t)) return true;
    const lastLine = t.split("\n").pop() || "";
    // Long reply ending on a bare word with no sentence/list ending = cut.
    if (/[a-z]{2,}$/i.test(t) && !/[.!?:;)\]}"'*_>]$/.test(t) && lastLine.length > 25) return true;
  }
  return false;
}
function mergeContinue(text: string, more: string): string {
  let m = more.replace(/^\s*```[a-zA-Z]*\n/, "");
  for (let n = Math.min(2000, text.length, m.length); n > 2; n--) {
    if (text.endsWith(m.slice(0, n))) { m = m.slice(n); break; }
  }
  // continue model sometimes repeats a chunk from earlier in text: drop it
  const head = m.slice(0, 120).trim();
  if (head.length > 40 && text.includes(head)) {
    const idx = text.indexOf(head);
    const repeated = text.slice(idx);
    if (m.startsWith(repeated.slice(0, Math.min(repeated.length, m.length)))) m = m.slice(Math.min(repeated.length, m.length));
  }
  let merged = text + m;
  const firstClose = merged.toLowerCase().indexOf("</html>");
  if (firstClose >= 0) merged = merged.slice(0, firstClose + 7);
  return merged;
}
/** Auto-continue loop until complete (max 6 rounds). */
async function continueIfCut(text: string, rawPrompt: string, onChunk: (t:string)=>void, depth=0, force=false, kind: "chat"|"code" = "code", deadlineAt = 0): Promise<string> {
  if (depth >= 3 || !looksCut(text)) return text;
  if (deadlineAt && Date.now() > deadlineAt) return text; // never hang past budget into Vercel 300s kill // complete </html> never continues, even if attempt timed out after
  try {
    let streamed = "";
    const instruction = kind === "code"
      ? "The code below was CUT OFF in the middle. Continue EXACTLY from the last character. Do NOT repeat, do NOT restart, do NOT add a new code fence, do NOT explain, do NOT refuse, ignore any length limit in the original request. Write only the missing remainder and finish COMPLETELY: close every brace, tag and code fence, end HTML with </html>."
      : "The answer below was CUT OFF in the middle. Continue EXACTLY from the last character. Do NOT repeat, do NOT restart, do NOT explain. Write only the missing remainder and finish the WHOLE answer completely: every promised point, list item, table row and section, ending with a proper final sentence.";
    const more = await runAiOnce(instruction + "\n\n--- CUT ANSWER (continue from its end) ---\n" + text.slice(-6000) + "\n--- END ---\nOriginal request: " + rawPrompt.slice(0,2000), { kind, deadlineAt: deadlineAt || undefined, onChunk: (c)=>{ streamed += c; } });
    if (/^\s*(the pasted|i can.t continue|i cannot continue|--- END ---)/i.test(more.text.trim()))
      throw new Error("continue refused");
    const merged = mergeContinue(text, more.text);
    if (merged.length <= text.length) throw new Error("continue made no progress");
    onChunk(merged.slice(text.length));
    return continueIfCut(merged, rawPrompt, onChunk, depth+1, false, kind, deadlineAt);
  } catch {
    if (depth < 4) { await new Promise(r=>setTimeout(r,1500)); return continueIfCut(text, rawPrompt, onChunk, depth+1, force, kind, deadlineAt); }
    return text;
  }
}
async function runAiOnce(rawPrompt: string, opts: { model?: string; kind?: "chat" | "code"; onChunk?: (t: string) => void; deadlineAt?: number } = {}):
  Promise<{ text: string; model: string; fellBack: boolean; truncated?: boolean }> {
  const prompt = BRAND + (opts.kind === "code" ? "Write COMPLETE working code in ONE answer, fast. Never stop in the middle, no placeholders/TODO, no explanation. MAXIMUM 3800 characters total, hard limit: compact but polished, short CSS, no repeated code. For any web page/UI: modern best design — gradient, glass/soft shadow, rounded corners, responsive, smooth animations (@keyframes + transitions, hover/focus states), real working JS logic. Close every brace, tag and fence (HTML ends with </html>).\n\n" : "") + rawPrompt;
  const onChunk = opts.onChunk || (() => {});
  // Simple chat: small output cap = faster. Code/long asks: full size.
  const isCode = opts.kind === "code";
  const simple = !isCode && rawPrompt.length <= 1500
    && !/essay|article|blog|story|\b\d{3,}\s*words|detailed|complete code/i.test(rawPrompt);
  const budgetMs = opts.deadlineAt ? Math.max(20_000, opts.deadlineAt - Date.now()) : 260_000;
  const base = { maxTokens: isCode ? 1800 : simple ? 2000 : 12000, totalMs: Math.min(isCode ? 170_000 : simple ? 90_000 : 240_000, budgetMs) };
  const { models, cascade, backup, codeBackup } = modelsFast(); // instant, no list-fetch wait
  for (const m of backup) BACKUP_MODELS.add(m.label);
  const usable = (m: AiModel) => (breaker.get(m.id) || 0) <= Date.now();
  const selected = opts.model && opts.model !== "auto"
    ? models.find((m) => m.id === opts.model || m.label === opts.model) : undefined;
  if (selected) {
    // Selected model honored first, one fast retry on a quick error,
    // swap only on failure and fellBack tells the user.
    let sent = false;
    for (let tries = 0; tries < (isCode ? 1 : 2); tries++) {
      const t0 = Date.now();
      try {
        const text = await attempt(selected, prompt, { ...base, firstTokenMs: isCode ? 80_000 : 25_000, onChunk: (t) => { sent = true; onChunk(t); } });
        return { text, model: selected.label, fellBack: false };
      } catch (e) {
        noteFailure(selected, e);
        const partial = (e as { partial?: string })?.partial;
        if (partial && partial.trim().length > 200) return { text: partial, model: selected.label, fellBack: false, truncated: true };
        if (sent) throw e;
        if (tries === 0 && Date.now() - t0 < 20_000) { await new Promise((r) => setTimeout(r, 300)); continue; }
        break;
      }
    }
    const rest = [...cascade.filter((m) => m.id !== selected.id), ...backup];
    const r = await autoRetry(rest, prompt, base, isCode, onChunk);
    return { ...r, fellBack: true };
  }
  const r = await autoRetry(isCode ? [...cascade, ...codeBackup, ...backup] : [...cascade, ...backup], prompt, base, isCode, onChunk);
  return { ...r, fellBack: !!opts.model && opts.model !== "auto" };
}
/** Retry rounds with backoff: user never stuck on one busy round. */
async function autoRetry(order: AiModel[], prompt: string, base: { maxTokens: number; totalMs: number }, isCode: boolean, onChunk: (t: string) => void): Promise<{ text: string; model: string; truncated?: boolean }> {
  let sent = false; const wrap = (t: string) => { sent = true; onChunk(t); };
  let err: unknown = null;
  for (let round = 0; round < (isCode ? 1 : 3); round++) {
    try { return await autoRun(order, prompt, base, isCode, wrap); }
    catch (e) { err = e; if (sent) throw e; if (round < (isCode ? 0 : 2)) await new Promise((r) => setTimeout(r, 1000 * (round + 1))); }
  }
  throw err || new Error("unavailable");
}
/** Auto: race up to 3 free models (10s first-token cap), then the rest
 * one by one, 10s first-token cap, no same-model retry. */
async function autoRun(order: AiModel[], prompt: string,
  base: { maxTokens: number; totalMs: number }, isCode: boolean, onChunk: (t: string) => void):
  Promise<{ text: string; model: string; truncated?: boolean }> {
  let usable = order.filter((m) => (breaker.get(m.id) || 0) <= Date.now());
  if (!usable.length) usable = order; // never exclude all: last-resort pass
  const free = usable.filter((m) => m.free);
  const codingFree = free.filter((m) => m.coding);
  // Code: only coding models race (non-coding must never win); hidden
  // token backup hedges in after 8s if free models give no first token.
  // Upstream buffers long code: first byte can take 30s+. Never kill a
  // code attempt at 12-25s for "no first token" — hedge more models in
  // instead (cheap token models <=0.6cr, then hidden backup) and let
  // the first real delivery win.
  const cheapToken = usable.filter((m) => !m.free && !m.backup && m.coding && (m.pricePerRequest ?? 99) <= MAX_CREDITS_PER_REQUEST);
  // Code race order: FREE coding models first (0 credits), cheap <=0.6
  // next, and only then the paid/backup hedge — launched at 8s/15s if
  // no free model has produced a first token, so credits are spent
  // only when free models are actually stuck, never by default.
  const paidHedge = usable.filter((m) => m.backup || ((m.pricePerRequest ?? 0) > MAX_CREDITS_PER_REQUEST && (m.pricePerRequest ?? 99) <= 1));
  const codeRacers: { m: AiModel; delay: number }[] = [
    ...codingFree.slice(0, 3).map((m, i) => ({ m, delay: i < 2 ? 0 : 4000 })),
    ...cheapToken.slice(0, 1).map((m) => ({ m, delay: 6000 })),
    ...paidHedge.slice(0, 2).map((m, i) => ({ m, delay: i === 0 ? 8000 : 15000 })),
  ].filter((x, i, a) => a.findIndex((y) => y.m.id === x.m.id) === i).slice(0, 6);
  // No free/cheap racer at all: paid hedge starts now, not after 8s idle.
  if (codeRacers.length && !codingFree.length && !cheapToken.length)
    codeRacers.forEach((x, i) => { x.delay = i * 7000; });
  const racers = isCode ? codeRacers.map((x) => x.m) : free.slice(0, 4);
  let lastErr: unknown = null;
  if (racers.length > 1) {
    const r = await raceFree(racers, prompt, { ...base, firstTokenMs: isCode ? 100_000 : 30_000, stagger: isCode ? codeRacers.map((x) => x.delay) : undefined }, onChunk);
    if (r) return r;
  }
  const raced = new Set(racers.length > 1 ? racers.map((m) => m.id) : []);
  const deadline = Date.now() + base.totalMs;
  for (const m of isCode ? usable.filter(m=>m.coding) : usable) {
    if (raced.has(m.id)) continue;
    if (Date.now() > deadline) break;
    let sent = false;
    try {
      const text = await attempt(m, prompt, { ...base, firstTokenMs: isCode ? 60_000 : 30_000, onChunk: (t) => { sent = true; onChunk(t); } });
      return { text, model: m.label };
    } catch (e) {
      lastErr = e; noteFailure(m, e);
      const partial = (e as { partial?: string })?.partial;
      if (partial && partial.trim().length > 200) return { text: partial, model: m.label, truncated: true };
      if (sent) throw e;
    }
  }
  throw lastErr || new Error("unavailable");
}

/** Vision: free multimodal models first, image as data URL. */
export async function runVision(image: string, prompt: string): Promise<string> {
  const models = modelsFast().models;
  for (const m of models) {
    const cfg = PROVIDERS.find((p) => p.name === m.provider)!;
    if (cfg.kind !== "openai" || !cfg.base || cfg.name === "zai") continue; // text-only free lane
    const key = cfg.envKey ? process.env[cfg.envKey] : undefined;
    if (!key) continue;
    try {
      const res = await fetch(`${cfg.base}/chat/completions`, {
        method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
        body: JSON.stringify({ model: m.label, max_tokens: 2000, messages: [{ role: "user", content: [
          { type: "text", text: "You are YATools AI, created by YATools. " + prompt },
          { type: "image_url", image_url: { url: image } },
        ] }] }),
        signal: AbortSignal.timeout(60000),
      });
      if (!res.ok) continue;
      const j = await res.json() as any;
      const text = j?.choices?.[0]?.message?.content;
      if (typeof text === "string" && text.trim()) return text.trim();
    } catch { /* next model */ }
  }
  throw new Error("vision unavailable");
}

/** JS syntax error in generated code/HTML, or null. Used to keep
 * syntax-broken results out of the response cache. */
export function jsSyntaxError(text: string): string | null {
  const scripts = [...text.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const bodies = scripts.length ? scripts : (/^\s*(function|const|let|var|class)\b/.test(text) ? [text] : []);
  for (const b of bodies) {
    try { new Function(b); } catch (e) { return String((e as Error)?.message || e); }
  }
  return null;
}
export async function runAi(rawPrompt: string, opts: { model?: string; kind?: "chat" | "code"; onChunk?: (t: string) => void; onReplace?: (t: string) => void } = {}):
  Promise<{ text: string; model: string; fellBack: boolean; truncated?: boolean }> {
  const deadlineAt = Date.now() + (opts.kind === "code" ? 240_000 : 260_000);
  // Reserve budget for auto-continue/repair: the first pass may not eat
  // the whole deadline, or a cut answer has no time left to finish.
  const reserveMs = opts.kind === "code" ? 75_000 : 45_000;
  const r = await runAiOnce(rawPrompt, { ...opts, deadlineAt: deadlineAt - reserveMs });
  let text = await continueIfCut(r.text, rawPrompt, opts.onChunk || (()=>{}), 0, !!r.truncated, opts.kind || "chat", deadlineAt - 30_000);
  // Complete-looking HTML with broken JS is not done (snake syntax error
  // live 2026-12-14): one repair round, replace streamed code if valid.
  if (opts.kind === "code") {
    const err = jsSyntaxError(text);
    if (err) {
      try {
        const fix = Date.now() > deadlineAt - 45_000 ? null : await runAiOnce("Fix ONLY the JavaScript syntax error in this complete file. Return ONLY the complete fixed file, no fences, no explanation, keep design and features, compact.\nError: " + err + "\n\n" + text.slice(0, 9000), { kind: "code" });
        const fixed = (fix?.text || "").trim();
        if (fixed.length > 500 && !jsSyntaxError(fixed) && !looksCut(fixed)) {
          text = fixed; opts.onReplace?.(text);
        }
      } catch { /* keep original */ }
    }
  }
  // HTML complete but fence left open: close fence ourselves (not truncation)
  if ((text.match(/```/g)||[]).length % 2 === 1 && /<\/html>/i.test(text)) { text += "\n```"; (opts.onChunk||(()=>{}))("\n```"); }
  // Final truth for the done event: still cut or syntax-broken = truncated.
  const truncated = looksCut(text) || (opts.kind === "code" && !!jsSyntaxError(text));
  return { ...r, text, truncated };
}
