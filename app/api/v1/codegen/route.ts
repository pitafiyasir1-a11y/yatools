/**
 * POST /api/v1/codegen — AI Code Generator provider cascade.
 * Body { prompt: string 1-9000, stream?: boolean }
 * Cascade (env-gated, missing key = skip): Groq gpt-oss-120b → 20b →
 * Qwen → Gemini Flash-Lite → Gemma → Cloudflare Workers AI →
 * OpenRouter :free → Pollinations anonymous (server last; browser also
 * tries Pollinations direct after this route).
 * Streaming: normalized SSE  data: {"content":"..."}  ... data: [DONE]
 * Non-stream: { ok:true, data:{ text, provider } }
 * Per-IP 20/hr, prompt cache 24h, circuit breaker 10min on 402/429/5xx.
 * Never surfaces raw provider errors (402 etc.) to the user.
 *
 * COST RULE (Yasir, 2026-12-13): YATools is free, so ALWAYS use FREE
 * models first (costTier 0). If someday no free model is available,
 * the next choice must be the model that uses the FEWEST credits —
 * never an expensive default. Any future provider/model added here
 * must declare costTier (0 = free, higher = more credits) and the
 * cascade must stay sorted free → cheapest. Do not add paid models
 * ahead of free ones, and do not raise max_tokens on paid tiers.
 */
import { createHash } from "crypto";
import { getClientIp } from "@/lib/proxy/rate-limit";
import { okJson, errJson } from "@/lib/proxy/upstream";

export const runtime = "nodejs";
export const maxDuration = 120;

const cache = new Map<string, { text: string; at: number }>();
const breaker = new Map<string, number>();
const hourly = new Map<string, { hour: string; count: number }>();

function rateOk(req: Request): boolean {
  const hour = new Date().toISOString().slice(0, 13);
  const key = getClientIp(req);
  const e = hourly.get(key);
  const count = e && e.hour === hour ? e.count : 0;
  if (count >= 20) return false;
  hourly.set(key, { hour, count: count + 1 });
  return true;
}

type Provider = {
  name: string;
  costTier: number; // 0 = free; higher = more credits (see COST RULE above)
  run: (prompt: string, onChunk: (t: string) => void) => Promise<string>;
};

async function openAiCompat(
  url: string,
  key: string,
  model: string,
  prompt: string,
  onChunk: (t: string) => void,
  extraHeaders: Record<string, string> = {}
): Promise<string> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}`, ...extraHeaders },
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content: prompt }],
      stream: true,
      max_tokens: 8000,
    }),
    signal: AbortSignal.timeout(90000),
  });
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop() || "";
    for (const line of lines) {
      const s = line.trim();
      if (!s.startsWith("data:")) continue;
      const data = s.slice(5).trim();
      if (data === "[DONE]") continue;
      try {
        const d = JSON.parse(data)?.choices?.[0]?.delta?.content || "";
        if (d) { full += d; onChunk(d); }
      } catch {}
    }
  }
  if (!full.trim()) throw Object.assign(new Error("empty"), { status: 502 });
  return full;
}

async function gemini(model: string, key: string, prompt: string, onChunk: (t: string) => void) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 8000 },
      }),
      signal: AbortSignal.timeout(90000),
    }
  );
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop() || "";
    for (const line of lines) {
      const s = line.trim();
      if (!s.startsWith("data:")) continue;
      try {
        const parts = JSON.parse(s.slice(5).trim())?.candidates?.[0]?.content?.parts || [];
        for (const p of parts) if (p.text) { full += p.text; onChunk(p.text); }
      } catch {}
    }
  }
  if (!full.trim()) throw Object.assign(new Error("empty"), { status: 502 });
  return full;
}

async function cloudflare(prompt: string, onChunk: (t: string) => void) {
  const account = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;
  if (!account || !token) throw Object.assign(new Error("noenv"), { status: 0 });
  const model = process.env.CLOUDFLARE_AI_MODEL || "@cf/openai/gpt-oss-120b";
  const res = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${account}/ai/run/${model}`,
    {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({ messages: [{ role: "user", content: prompt }], stream: true, max_tokens: 8000 }),
      signal: AbortSignal.timeout(90000),
    }
  );
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop() || "";
    for (const line of lines) {
      const s = line.trim();
      if (!s.startsWith("data:")) continue;
      const data = s.slice(5).trim();
      if (data === "[DONE]") continue;
      try {
        const j = JSON.parse(data);
        const d = j?.response || j?.choices?.[0]?.delta?.content || "";
        if (d) { full += d; onChunk(d); }
      } catch {}
    }
  }
  if (!full.trim()) throw Object.assign(new Error("empty"), { status: 502 });
  return full;
}

async function pollinations(prompt: string, onChunk: (t: string) => void) {
  const res = await fetch("https://text.pollinations.ai/", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ messages: [{ role: "user", content: prompt }], stream: true, max_tokens: 8000 }),
    signal: AbortSignal.timeout(90000),
  });
  if (!res.ok || !res.body) throw Object.assign(new Error("provider"), { status: res.status });
  const reader = res.body.getReader();
  const dec = new TextDecoder();
  let buf = "", full = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    const lines = buf.split("\n");
    buf = lines.pop() || "";
    for (const line of lines) {
      const s = line.trim();
      if (!s.startsWith("data:")) continue;
      const data = s.slice(5).trim();
      if (data === "[DONE]") continue;
      try {
        const d = JSON.parse(data)?.choices?.[0]?.delta?.content || "";
        if (d) { full += d; onChunk(d); }
      } catch {}
    }
  }
  if (!full.trim() || /free limit reached/i.test(full))
    throw Object.assign(new Error("empty"), { status: 402 });
  return full;
}

function providers(): Provider[] {
  const list: Provider[] = [];
  const groq = process.env.GROQ_API_KEY;
  if (groq) {
    for (const model of ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3-32b"]) {
      list.push({
        name: `groq:${model}`, costTier: 0,
        run: (p, c) => openAiCompat("https://api.groq.com/openai/v1/chat/completions", groq, model, p, c),
      });
    }
  }
  const gem = process.env.GEMINI_API_KEY;
  if (gem) {
    for (const model of ["gemini-2.5-flash-lite", "gemma-3-27b-it"]) {
      list.push({ name: `gemini:${model}`, costTier: 0, run: (p, c) => gemini(model, gem, p, c) });
    }
  }
  if (process.env.CLOUDFLARE_ACCOUNT_ID && process.env.CLOUDFLARE_API_TOKEN) {
    list.push({ name: "cloudflare", costTier: 0, run: cloudflare });
  }
  const or = process.env.OPENROUTER_API_KEY;
  if (or) {
    list.push({
      name: "openrouter:free", costTier: 0,
      run: (p, c) =>
        openAiCompat("https://openrouter.ai/api/v1/chat/completions", or, "openrouter/free", p, c, {
          "http-referer": "https://yatools-tan.vercel.app",
          "x-title": "YATools",
        }),
    });
  }
  list.push({ name: "pollinations", costTier: 0, run: pollinations });
  // Free first, then cheapest credits — stable sort keeps quality order within a tier.
  return list.sort((a, b) => a.costTier - b.costTier);
}

export async function POST(req: Request): Promise<Response> {
  if (!rateOk(req))
    return errJson("RATE_LIMITED", "Too many generations this hour. Please wait a little and try again.", 429, "yatools", true);
  let body: { prompt?: unknown; stream?: unknown };
  try { body = (await req.json()) as typeof body; }
  catch { return errJson("BAD_JSON", "The request body must be valid JSON.", 400, "yatools"); }
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (prompt.length < 1 || prompt.length > 9000)
    return errJson("BAD_PROMPT", "Prompt must be between 1 and 9000 characters.", 400, "yatools");
  const wantStream = body.stream === true;
  const hash = createHash("sha256").update(prompt).digest("hex");
  const cached = cache.get(hash);
  const fresh = cached && Date.now() - cached.at < 24 * 3600_000 ? cached.text : null;

  const runCascade = async (onChunk: (t: string) => void): Promise<{ text: string; provider: string }> => {
    if (fresh) { onChunk(fresh); return { text: fresh, provider: "cache" }; }
    let lastErr: unknown = null;
    for (const provider of providers()) {
      if ((breaker.get(provider.name) || 0) > Date.now()) continue;
      let sent = false;
      try {
        const text = await provider.run(prompt, (t) => { sent = true; onChunk(t); });
        cache.set(hash, { text, at: Date.now() });
        if (cache.size > 500) cache.delete(cache.keys().next().value as string);
        return { text, provider: provider.name };
      } catch (e) {
        lastErr = e;
        const status = (e as { status?: number })?.status || 0;
        if (status === 402 || status === 429 || status >= 500)
          breaker.set(provider.name, Date.now() + 10 * 60_000);
        if (sent) break; // partial stream already shown; don't duplicate from next provider
      }
    }
    throw lastErr || new Error("unavailable");
  };

  if (!wantStream) {
    try {
      const { text, provider } = await runCascade(() => {});
      return okJson({ text, provider }, "cascade", true);
    } catch {
      return errJson("AI_UNAVAILABLE", "The free AI service is busy right now. Please try again in a moment.", 502, "cascade", true);
    }
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      try {
        await runCascade((t) => send({ content: t }));
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      } catch {
        send({ error: "busy" });
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
    },
  });
}
