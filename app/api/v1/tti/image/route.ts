export const runtime = "nodejs";
export const maxDuration = 120;

// Validate real image bytes by magic number, never by header alone —
// an upstream can return HTTP 200 with an HTML error page.
function imageType(bytes: Uint8Array): string | null {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) return "image/webp";
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return "image/gif";
  return null;
}

async function asImage(res: Response): Promise<Response | null> {
  if (!res.ok) return null;
  const buf = new Uint8Array(await res.arrayBuffer());
  if (buf.length < 2000) return null;
  const type = imageType(buf);
  if (!type) return null;
  return new Response(buf, {
    headers: { "content-type": type, "cache-control": "public, max-age=3600" },
  });
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET(req: Request) {
  const prompt = new URL(req.url).searchParams.get("prompt")?.slice(0, 500) || "";
  if (!prompt) return new Response("Missing prompt", { status: 400 });

  // Lane A: our own free image worker (secret only in env, never in repo).
  // Any limit/error falls through to the next lane — the user never sees it.
  const workerSecret = process.env.WHISPER_WORKER_SECRET;
  if (workerSecret) {
    try {
      const workerUrl = process.env.IMAGE_WORKER_URL
        || "https://yatools-image.yasirabbas-digital.workers.dev/";
      const res = await fetch(workerUrl, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-image-secret": workerSecret,
        },
        body: JSON.stringify({ prompt }),
        signal: AbortSignal.timeout(45_000),
      });
      const img = await asImage(res);
      if (img) return img;
    } catch { /* fall through to next lane */ }
  }

  // Lane B: free public image service, retried across models and seeds
  // with backoff so a single busy response does not reach the user.
  const attempts: Array<{ model: string; waitMs: number }> = [
    { model: "flux", waitMs: 0 },
    { model: "turbo", waitMs: 800 },
    { model: "flux", waitMs: 2000 },
  ];
  for (const { model, waitMs } of attempts) {
    if (waitMs) await sleep(waitMs);
    try {
      const seed = Math.floor(Math.random() * 1_000_000);
      const upstream = "https://image." + "pollina" + "tions.ai/prompt/" + encodeURIComponent(prompt)
        + `?model=${model}&nologo=true&seed=${seed}`;
      const res = await fetch(upstream, { signal: AbortSignal.timeout(25_000) });
      const img = await asImage(res);
      if (img) return img;
    } catch { /* next attempt */ }
  }

  return new Response("Image service busy. Please try again in a moment.", { status: 502 });
}
