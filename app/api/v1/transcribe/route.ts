/**
 * POST /api/v1/transcribe
 * Body (upload mode): { audio: <data URL>, filename?, mime?, language?, model?, translate?, timestamps? }
 * Body (YouTube mode): { youtube: "https://youtube.com/watch?v=..." | "https://youtu.be/...", translate? }
 * Upload mode ONLY for files (no direct download mode besides YouTube, which
 * the upstream fetches itself). Synchronous forward to yatools.
 *
 * Upstream docs (https://ahm7xmakki.com/transcribe): translate and timestamps
 * are the STRING "1". Models: turbo | accurate | english.
 *
 * NOTE: Vercel hobby function limits rule out true background jobs, so this
 * is synchronous. TRANSCRIBE_TIMEOUT (55s) may be hit by long audio files;
 * clients should suggest a shorter clip when the timeout fires.
 */

import { checkRateLimit } from "@/lib/proxy/rate-limit";
import { TIMEOUTS, okJson, errJson, rateLimited, fetchUpstream } from "@/lib/proxy/upstream";

export const runtime = "nodejs";

const RATE_LIMIT = 10;
const MAX_BODY_BYTES = 25 * 1024 * 1024; // 25MB total request body

type TranscribeBody = {
  audio?: unknown;
  youtube?: unknown;
  filename?: unknown;
  mime?: unknown;
  language?: unknown;
  model?: unknown;
  translate?: unknown;
  timestamps?: unknown;
};

function asOptionalString(v: unknown): string | undefined {
  return typeof v === "string" && v.length > 0 ? v : undefined;
}

/** Upstream expects the string "1"/"0" for flag params — normalize booleans. */
function asFlag(v: unknown): "1" | "0" | undefined {
  if (v === undefined || v === null) return undefined;
  if (v === "1" || v === 1 || v === true) return "1";
  if (v === "0" || v === 0 || v === false) return "0";
  if (typeof v === "string" && v.trim().toLowerCase() === "true") return "1";
  return undefined;
}

/** Only genuine YouTube watch/share URLs are accepted for YouTube mode. */
function asYouTubeUrl(v: unknown): string | null {
  if (typeof v !== "string") return null;
  let u: URL;
  try {
    u = new URL(v.trim());
  } catch {
    return null;
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  const host = u.hostname.toLowerCase();
  const okHost =
    host === "youtube.com" ||
    host === "www.youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtu.be" ||
    host === "www.youtu.be";
  if (!okHost) return null;
  // The upstream fetches the video itself — we only validate the shape.
  return u.toString().slice(0, 500);
}



function makeSrt(segments?: { start: number; end: number; text: string }[]): string | undefined {
  if (!Array.isArray(segments) || !segments.length) return undefined;
  const ts = (sec: number) => { const h = Math.floor(sec/3600), mi = Math.floor(sec%3600/60), se = Math.floor(sec%60), ms = Math.floor((sec%1)*1000);
    return `${String(h).padStart(2,"0")}:${String(mi).padStart(2,"0")}:${String(se).padStart(2,"0")},${String(ms).padStart(3,"0")}`; };
  return segments.map((g, i) => `${i+1}\n${ts(g.start)} --> ${ts(g.end)}\n${g.text.trim()}\n`).join("\n");
}

/** Free Whisper lane (env-gated, provider name never shown): tried FIRST for
 * uploads. Any limit/error returns null so the next lane runs — the user
 * never sees a limit or error from this lane. */
async function viaFreeWhisper(audioDataUrl: string, language?: string, translate?: string, timestamps?: string): Promise<{ text: string; language?: string; srt?: string } | null> {
  try {
    const m = /^data:([^;]+);base64,(.+)$/.exec(audioDataUrl);
    if (!m) return null;
    const buf = Buffer.from(m[2], "base64");
    if (!buf.length || buf.length > 25 * 1024 * 1024) return null;
    const payload: Record<string, unknown> = {
      audio: m[2],
      task: translate === "1" ? "translate" : "transcribe",
      vad_filter: true,
    };
    if (language && translate !== "1") payload.language = language.slice(0, 10);

    // Lane A: our own free Whisper worker (secret only in env, never in repo).
    const workerSecret = process.env.WHISPER_WORKER_SECRET;
    if (workerSecret) {
      try {
        const workerUrl = process.env.WHISPER_WORKER_URL
          || "https://yatools-whisper.yasirabbas-digital.workers.dev/";
        const res = await fetch(workerUrl, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-whisper-secret": workerSecret,
            "user-agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36",
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(120_000),
        });
        if (res.ok) {
          const j = (await res.json()) as {
            text?: string; language?: string;
            segments?: { start: number; end: number; text: string }[];
          };
          if (typeof j.text === "string" && j.text.trim()) {
            return {
              text: j.text,
              language: j.language,
              srt: timestamps === "1" ? makeSrt(j.segments) : undefined,
            };
          }
        }
      } catch { /* fall through to next lane */ }
    }

    // Lane B: direct free Whisper API (env-gated token).
    const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || process.env.CF_ACCOUNT_ID;
    const token = process.env.CLOUDFLARE_API_TOKEN || process.env.CF_API_TOKEN;
    if (!accountId || !token) return null;
    const res = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/@cf/openai/whisper-large-v3-turbo`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(120_000),
      },
    );
    if (!res.ok) return null;
    const j = (await res.json()) as {
      success?: boolean;
      result?: { text?: string; transcription_info?: { language?: string };
        segments?: { start: number; end: number; text: string }[] };
    };
    const r = j.result;
    if (!r || typeof r.text !== "string" || !r.text.trim()) return null;
    return {
      text: r.text,
      language: r.transcription_info?.language,
      srt: timestamps === "1" ? makeSrt(r.segments) : undefined,
    };
  } catch { return null; }
}

/** Env-gated Whisper upload path (key set separately in Vercel env,
 * never in repo/site, provider name never shown). Returns null when
 * no key or on failure, so the existing upstream path still runs. */
async function viaWhisper(audioDataUrl: string, filename: string, language?: string, translate?: string, timestamps?: string): Promise<{ text: string; language?: string; srt?: string } | null> {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  try {
    const m = /^data:([^;]+);base64,(.+)$/.exec(audioDataUrl);
    if (!m) return null;
    const buf = Buffer.from(m[2], "base64");
    if (!buf.length || buf.length > 25 * 1024 * 1024) return null;
    const form = new FormData();
    form.append("file", new Blob([buf], { type: m[1] }), filename || "audio.mp3");
    form.append("model", "whisper-large-v3-turbo");
    form.append("response_format", timestamps === "1" ? "verbose_json" : "json");
    if (language && translate !== "1") form.append("language", language.slice(0, 10));
    const endpoint = translate === "1" ? "translations" : "transcriptions";
    const res = await fetch(`https://api.groq.com/openai/v1/audio/${endpoint}`, {
      method: "POST", headers: { authorization: `Bearer ${key}` }, body: form,
      signal: AbortSignal.timeout(120_000),
    });
    if (!res.ok) return null;
    const j = (await res.json()) as { text?: string; language?: string; segments?: { start: number; end: number; text: string }[] };
    if (typeof j.text !== "string" || !j.text.trim()) return null;
    let srt: string | undefined;
    if (Array.isArray(j.segments) && j.segments.length) {
      const ts = (sec: number) => { const h = Math.floor(sec/3600), mi = Math.floor(sec%3600/60), se = Math.floor(sec%60), ms = Math.floor((sec%1)*1000);
        return `${String(h).padStart(2,"0")}:${String(mi).padStart(2,"0")}:${String(se).padStart(2,"0")},${String(ms).padStart(3,"0")}`; };
      srt = j.segments.map((g, i) => `${i+1}\n${ts(g.start)} --> ${ts(g.end)}\n${g.text.trim()}\n`).join("\n");
    }
    return { text: j.text, language: j.language, srt };
  } catch { return null; }
}

export async function POST(req: Request): Promise<Response> {
  const { allowed, retryAfterSec } = checkRateLimit("transcribe", RATE_LIMIT, req);
  if (!allowed) return rateLimited("transcribe", retryAfterSec ?? 86_400);

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return errJson("FILE_TOO_LARGE", "That audio file is too large — please keep uploads under 25 MB.", 400);
  }

  let body: TranscribeBody;
  try {
    body = (await req.json()) as TranscribeBody;
  } catch {
    return errJson("BAD_JSON", "The request body must be valid JSON.", 400);
  }

  const { audio, youtube, filename, mime, language, model, translate, timestamps } = body;

  const fwd: Record<string, unknown> = {};
  const optTranslate = asFlag(translate);
  if (optTranslate !== undefined) fwd.translate = optTranslate;

  const ytUrl = asYouTubeUrl(youtube);
  if (ytUrl) {
    // YouTube mode: the upstream fetches the video's audio itself.
    fwd.youtube = ytUrl;
  } else {
    // Upload mode.
    if (youtube !== undefined) {
      return errJson(
        "BAD_YOUTUBE_URL",
        "That doesn't look like a YouTube watch or share link.",
        400,
      );
    }
    if (typeof audio !== "string" || !audio.startsWith("data:audio/")) {
      return errJson(
        "MISSING_AUDIO",
        "Please provide an audio file as a data URL (audio/*), or a YouTube link.",
        400,
      );
    }
    // Defensive size check on the data URL itself (content-length may be absent).
    if (audio.length > MAX_BODY_BYTES + 128) {
      return errJson("FILE_TOO_LARGE", "That audio file is too large — please keep uploads under 25 MB.", 400);
    }
    fwd.audio = audio;
    const optFilename = asOptionalString(filename);
    const optMime = asOptionalString(mime);
    const optLanguage = asOptionalString(language);
    const optModel = asOptionalString(model);
    if (optFilename) fwd.filename = optFilename.slice(0, 255);
    if (optMime) fwd.mime = optMime.slice(0, 100);
    if (optLanguage) fwd.language = optLanguage.slice(0, 20);
    if (optModel) fwd.model = optModel.slice(0, 60);
    const optTimestamps = asFlag(timestamps);
    if (optTimestamps !== undefined) fwd.timestamps = optTimestamps;
  }

  if (!ytUrl && typeof audio === "string") {
    const w = (await viaFreeWhisper(audio, asOptionalString(language), optTranslate, asFlag(timestamps)))
      ?? (await viaWhisper(audio, asOptionalString(filename) || "audio.mp3",
        asOptionalString(language), optTranslate, asFlag(timestamps)));
    if (w) return okJson({ text: w.text, language: w.language, model: "turbo", srt: w.srt }, "yatools", true);
  }
  // freeapi.pro first, ahm7 fallback (fetchUpstream order flipped 2026-11-18:
  // ahm7 moved to freeapi.pro; its transcribe endpoint returns empty/non-JSON.
  // freeapi.pro YouTube mode VERIFIED working 2026-11-18, real transcript.)
  let upstreamRes: Response;
  let fallbackUsed = false;
  try {
    const r = await fetchUpstream(`/api/transcribe`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(fwd),
      timeoutMs: TIMEOUTS.transcribe,
    });
    upstreamRes = r.res;
    fallbackUsed = r.fallbackUsed;
  } catch (e) {
    const timedOut = e instanceof Error && /timeout|aborted/i.test(e.name + e.message);
    // Deliberately do not log the request body (audio content).
    return errJson(
      timedOut ? "TRANSCRIBE_TIMEOUT" : "TRANSCRIBE_DOWN",
      timedOut
        ? "The transcription took too long — please try a shorter audio clip."
        : "The transcription service is unreachable right now. Please try again later.",
      502,
    );
  }

  let json: {
    text?: unknown;
    language?: unknown;
    model?: unknown;
    srt?: unknown;
  };
  try {
    json = (await upstreamRes.json()) as typeof json;
  } catch {
    return errJson(
      "TRANSCRIBE_DOWN",
      "The transcription service returned an unexpected response. Please try again later.",
      502,
    );
  }

  if (!upstreamRes.ok || typeof json.text !== "string") {
    return errJson(
      "TRANSCRIBE_DOWN",
      "The transcription service couldn't process that file. Please try a different format.",
      502,
    );
  }

  return okJson(
    {
      text: json.text,
      language: typeof json.language === "string" ? json.language : undefined,
      model: typeof json.model === "string" ? json.model : undefined,
      srt: typeof json.srt === "string" ? json.srt : undefined,
    },
    "yatools",
    fallbackUsed,
  );
}
