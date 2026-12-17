/** POST /api/v1/ai — shared AI cascade for all YATools AI tools.
 * Body { prompt, model?: "auto"|"<provider>:<id>", stream? }
 * Free→cheapest dynamic models (lib/ai-models). SSE when stream:true:
 * data {"content"} ... data {"done":true,"model","fellBack"} [DONE] */
import { createHash } from "crypto";
import { runAi, looksCut, jsSyntaxError } from "@/lib/ai-models";
import { getClientIp } from "@/lib/proxy/rate-limit";
import { okJson, errJson } from "@/lib/proxy/upstream";
import { recordAi } from "@/lib/usage";
export const runtime = "nodejs";
export const maxDuration = 300;
const cache = new Map<string, { text: string; at: number }>();
const hourly = new Map<string, { hour: string; count: number }>();
function rateOk(req: Request) {
  const hour = new Date().toISOString().slice(0, 13), key = getClientIp(req);
  const e = hourly.get(key), count = e && e.hour === hour ? e.count : 0;
  // Yasir: no internal limit feel for users; model auto-switch handles busy models.
  hourly.set(key, { hour, count: count + 1 }); return true;
}
export async function POST(req: Request): Promise<Response> {
  if (!rateOk(req)) return errJson("RATE_LIMITED", "Too many requests this hour. Please wait a little.", 429, "yatools", true);
  let body: { prompt?: unknown; model?: unknown; stream?: unknown; kind?: unknown; nonce?: unknown; regenerate?: unknown };
  try { body = await req.json(); } catch { return errJson("BAD_JSON", "Body must be valid JSON.", 400, "yatools"); }
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (prompt.length < 1 || prompt.length > 40000) return errJson("BAD_PROMPT", "Prompt must be 1-40000 characters.", 400, "yatools");
  const model = typeof body.model === "string" ? body.model : "auto";
  const hash = createHash("sha256").update("v2"+model + prompt).digest("hex");
  // Regenerate/nonce bypasses the cache read (user asked for a new
  // answer); the fresh result still replaces the cached one.
  const bypassCache = body.regenerate === true || (typeof body.nonce === "string" && body.nonce.length > 0) || typeof body.nonce === "number";
  const cached = bypassCache ? undefined : cache.get(hash);
  const fresh = cached && Date.now() - cached.at < 24 * 3600_000 ? cached.text : null;
  const t0 = Date.now();
  const run = async (onChunk: (t: string) => void, onReplace?: (t: string) => void) => {
    if (fresh) { onChunk(fresh); await recordAi("chat", true, prompt.length, fresh.length, Date.now()-t0, "cache", true); return { text: fresh, model: "cache", fellBack: false, truncated: false }; }
    // Explicit kind from the caller only — never regex the prompt:
    // persona system prompts mention code/games and misfired as "code".
    let r; try { r = await runAi(prompt, { model, kind: body.kind === "code" ? "code" : "chat", onChunk, onReplace }); } catch (e) { await recordAi("chat", false, prompt.length, 0, Date.now()-t0); throw e; } await recordAi("chat", true, prompt.length, r.text.length, Date.now()-t0, r.model);
    if (!r.truncated && !looksCut(r.text) && !jsSyntaxError(r.text)) cache.set(hash, { text: r.text, at: Date.now() });
    if (cache.size > 500) cache.delete(cache.keys().next().value as string);
    return r;
  };
  if (body.stream !== true) {
    try { const r = await run(() => {}); return okJson(r, "cascade", true); }
    catch { return errJson("AI_UNAVAILABLE", "The free AI service is busy right now. Please try again in a moment.", 502, "cascade", true); }
  }
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (o: unknown) => controller.enqueue(enc.encode(`data: ${JSON.stringify(o)}\n\n`));
      try { const r = await run((t) => send({ content: t }), (t) => send({ replace: t })); send({ done: true, model: r.model, fellBack: r.fellBack, truncated: !!r.truncated }); }
      catch { send({ error: "busy" }); }
      controller.enqueue(enc.encode("data: [DONE]\n\n")); controller.close();
    },
  });
  return new Response(stream, { headers: { "content-type": "text/event-stream; charset=utf-8", "cache-control": "no-cache, no-transform", connection: "keep-alive" } });
}
