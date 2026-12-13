/**
 * POST /api/v1/captions
 * Body: { prompt: string (1–2000 chars) }
 * Server-side fallback for the AI Caption Generator: the browser first
 * tries the free Pollinations text API directly (per-user quota); when
 * that is blocked or spent, this route retries from the server.
 * Returns { ok:true, data:{ text } } or an error JSON.
 */

import { checkRateLimit } from "@/lib/proxy/rate-limit";
import { okJson, errJson, rateLimited } from "@/lib/proxy/upstream";
import { runAi } from "@/lib/ai-models";

export const runtime = "nodejs";

const RATE_LIMIT = 30;

export async function POST(req: Request): Promise<Response> {
  const { allowed, retryAfterSec } = checkRateLimit("captions", RATE_LIMIT, req);
  if (!allowed) return rateLimited("captions", retryAfterSec ?? 86_400);

  let body: { prompt?: unknown; model?: unknown };
  try {
    body = (await req.json()) as { prompt?: unknown; model?: unknown };
  } catch {
    return errJson("BAD_JSON", "The request body must be valid JSON.", 400, "yatools");
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (prompt.length < 1 || prompt.length > 2000) {
    return errJson("BAD_PROMPT", "Prompt must be between 1 and 2000 characters.", 400, "yatools");
  }

  // Shared dynamic cascade first (free→cheapest models), Pollinations last.
  try {
    const r = await runAi(prompt, { model: typeof body.model === "string" ? body.model : "auto" });
    if (r.text.trim()) return okJson({ text: r.text.trim(), model: r.model }, "cascade", true);
  } catch { /* fall through to Pollinations attempts */ }
  const attempts: (() => Promise<Response>)[] = [
    () =>
      fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
        signal: AbortSignal.timeout(45_000),
      }),
    () =>
      fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          model: "openai-fast",
          messages: [{ role: "user", content: prompt }],
        }),
        signal: AbortSignal.timeout(45_000),
      }),
    () =>
      fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`, {
        signal: AbortSignal.timeout(45_000),
      }),
  ];

  for (const attempt of attempts) {
    try {
      const res = await attempt();
      if (!res.ok) continue;
      const text = (await res.text()).trim();
      if (text && !/free limit reached|service_unavailable|at its limit/i.test(text)) {
        return okJson({ text }, "pollinations", true);
      }
    } catch {
      /* try next route */
    }
  }

  return errJson(
    "AI_UNAVAILABLE",
    "The free AI service is busy right now. Please try again in a moment.",
    502,
    "pollinations",
    true,
  );
}
