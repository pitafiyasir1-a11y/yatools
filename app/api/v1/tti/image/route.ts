export const runtime = "nodejs";
export const maxDuration = 120;
export async function GET(req: Request) {
  const prompt = new URL(req.url).searchParams.get("prompt")?.slice(0, 500) || "";
  if (!prompt) return new Response("Missing prompt", { status: 400 });
  const seed = Math.floor(Math.random() * 1_000_000);
  // Try models in order; validate real image bytes type before serving.
  for (const model of ["flux", "turbo"]) {
    try {
      const upstream = "https://image." + "pollina" + "tions.ai/prompt/" + encodeURIComponent(prompt)
        + `?model=${model}&nologo=true&seed=${seed}`;
      const res = await fetch(upstream, { signal: AbortSignal.timeout(60000) });
      const type = res.headers.get("content-type") || "";
      if (!res.ok || !res.body || !type.startsWith("image/")) continue;
      return new Response(res.body, { headers: { "content-type": type, "cache-control": "public, max-age=3600" } });
    } catch { /* next model */ }
  }
  return new Response("Image service busy. Please try again in a moment.", { status: 502 });
}
