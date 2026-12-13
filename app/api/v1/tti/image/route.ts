export const runtime = "nodejs";
export async function GET(req: Request) {
  const prompt = new URL(req.url).searchParams.get("prompt")?.slice(0, 500) || "";
  if (!prompt) return new Response("Missing prompt", { status: 400 });
  const seed = Math.floor(Math.random() * 1_000_000);
  const upstream = "https://image." + "pollina" + "tions.ai/prompt/" + encodeURIComponent(prompt) + `?model=flux&nologo=true&seed=${seed}`;
  const res = await fetch(upstream, { signal: AbortSignal.timeout(90000) });
  if (!res.ok || !res.body) return new Response("Image service busy", { status: 502 });
  return new Response(res.body, { headers: { "content-type": res.headers.get("content-type") || "image/jpeg", "cache-control": "public, max-age=3600" } });
}
