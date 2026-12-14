/**
 * GET /api/v1/alldl?url=
 * Universal downloader. Primary: yatools /api/alldl?url=.
 *
 * The live upstream answers:
 *   { success, links: string[], note, mediaInfo: {...}, message?, supportedPlatforms? }
 * The `links` array is only ever two promo-spam links ("follow our channels"),
 * so it is NEVER passed through. The real payload is `mediaInfo`:
 *   { title, author, thumbnail, duration, videoUrl, audioUrl, coverImage,
 *     musicUrl, qualities (null | {quality, url}[]), platform, originalUrl, ... }
 * success=false with a message (e.g. TikTok currently) is surfaced honestly
 * as data, not as an error.
 *
 * No free keyless fallback exists for multi-platform downloading, so when the
 * upstream is down we fail honestly instead of faking results.
 *
 * Strict quota: 10 requests per IP per day (abuse-prone endpoint).
 */

import { checkRateLimit } from "@/lib/proxy/rate-limit";
import { assertSafeUrl } from "@/lib/proxy/ssrf";
import { UPSTREAM, FALLBACK_UPSTREAM, TIMEOUTS, okJson, errJson, rateLimited } from "@/lib/proxy/upstream";

export const runtime = "nodejs";

const RATE_LIMIT = 10;
const MAX_URL_LEN = 2000;

type QualityOption = { quality: string; url: string };

type MediaResult = {
  title: string | null;
  author: string | null;
  thumbnail: string | null;
  duration: string | null;
  platform: string | null;
  videoUrl: string | null;
  audioUrl: string | null;
  coverImage: string | null;
  musicUrl: string | null;
  qualities: QualityOption[];
};

type DownloadResult = {
  /** Upstream-reported status; false means the platform lookup failed. */
  success: boolean;
  message: string | null;
  supportedPlatforms: string[];
  /** Null when the upstream has no media for the URL. */
  media: MediaResult | null;
};

const nonEmptyString = (v: unknown): string | null =>
  typeof v === "string" && v.trim() ? v.trim() : null;

const nonEmptyHttpUrl = (v: unknown): string | null => {
  const s = nonEmptyString(v);
  if (!s) return null;
  // Only hand the client URLs it can actually fetch/open.
  if (!/^https?:\/\//i.test(s)) return null;
  return s;
};

/**
 * Defensive mapping of the yatools alldl payload.
 * The promo `links` array is deliberately dropped — it is not media.
 */
function adaptAlldl(payload: unknown): DownloadResult {
  const out: DownloadResult = {
    success: false,
    message: null,
    supportedPlatforms: [],
    media: null,
  };
  if (typeof payload !== "object" || payload === null) return out;
  const p = payload as {
    success?: unknown;
    message?: unknown;
    supportedPlatforms?: unknown;
    mediaInfo?: unknown;
  };

  out.success = p.success === true;
  out.message = nonEmptyString(p.message);
  if (Array.isArray(p.supportedPlatforms)) {
    out.supportedPlatforms = p.supportedPlatforms.filter(
      (s): s is string => typeof s === "string" && s.length > 0
    );
  }

  const mi = p.mediaInfo;
  if (typeof mi === "object" && mi !== null) {
    const m = mi as Record<string, unknown>;
    const qualities: QualityOption[] = [];
    if (Array.isArray(m.qualities)) {
      for (const q of m.qualities) {
        if (typeof q !== "object" || q === null) continue;
        const entry = q as Record<string, unknown>;
        const quality =
          nonEmptyString(entry.quality) ?? nonEmptyString(entry.label);
        const url = nonEmptyHttpUrl(entry.url);
        if (quality && url) qualities.push({ quality, url });
      }
    }
    out.media = {
      title: nonEmptyString(m.title),
      author: nonEmptyString(m.author) ?? nonEmptyString(m.uploader),
      thumbnail: nonEmptyHttpUrl(m.thumbnail),
      duration: nonEmptyString(m.duration),
      platform: nonEmptyString(m.platform),
      videoUrl: nonEmptyHttpUrl(m.videoUrl),
      audioUrl: nonEmptyHttpUrl(m.audioUrl),
      coverImage: nonEmptyHttpUrl(m.coverImage),
      musicUrl: nonEmptyHttpUrl(m.musicUrl),
      qualities,
    };
  }

  return out;
}


/** YouTube fallback (verified 2026-12-14): public Invidious instances
 * with api:true from the official registry. Adaptive formats are
 * separate tracks, so video qualities are labelled video-only and
 * audio is a separate download — never presented as muxed. */
function youtubeId(u: URL): string | null {
  const host = u.hostname.toLowerCase().replace(/^(www\.|m\.)/, "");
  if (host === "youtu.be") return /^[\w-]{11}$/.test(u.pathname.slice(1)) ? u.pathname.slice(1) : null;
  if (host !== "youtube.com" && host !== "music.youtube.com") return null;
  const v = u.searchParams.get("v");
  if (v && /^[\w-]{11}$/.test(v)) return v;
  const m = /^\/(shorts|live|embed|v)\/([\w-]{11})/.exec(u.pathname);
  return m ? m[2] : null;
}
let invCache: { at: number; bases: string[] } | null = null;
async function invidiousBases(): Promise<string[]> {
  const known = ["https://yt.chocolatemoo53.com"];
  if (invCache && Date.now() - invCache.at < 3600_000) return invCache.bases;
  try {
    const res = await fetch("https://api.invidious.io/instances.json", { signal: AbortSignal.timeout(8000) });
    const j = (await res.json()) as [string, Record<string, unknown>][];
    const bases = j.filter(([, i]) => i.api === true && i.cors === true && i.type === "https" && typeof i.uri === "string")
      .map(([, i]) => String(i.uri).replace(/\/$/, ""));
    const all = [...new Set([...known, ...bases])].slice(0, 5);
    invCache = { at: Date.now(), bases: all };
    return all;
  } catch { return known; }
}
async function viaInvidious(id: string): Promise<DownloadResult | null> {
  for (const base of await invidiousBases()) {
    try {
      const res = await fetch(`${base}/api/v1/videos/${id}`, {
        headers: { accept: "application/json", "user-agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) continue;
      const j = (await res.json()) as Record<string, any>;
      const adaptive: any[] = Array.isArray(j.adaptiveFormats) ? j.adaptiveFormats : [];
      const muxed: any[] = Array.isArray(j.formatStreams) ? j.formatStreams : [];
      const qualities: QualityOption[] = [];
      const seen = new Set<string>();
      for (const f of muxed) {
        const q = nonEmptyString(f.qualityLabel) ?? nonEmptyString(f.quality);
        const url = nonEmptyHttpUrl(f.url);
        if (q && url && !seen.has(q)) { seen.add(q); qualities.push({ quality: `${q} (video + sound)`, url }); }
      }
      const vids = adaptive.filter((f) => String(f.type || "").startsWith("video/") && nonEmptyHttpUrl(f.url))
        .sort((a, b) => (Number(b.height) || 0) - (Number(a.height) || 0));
      for (const f of vids) {
        const q = nonEmptyString(f.qualityLabel) ?? (f.height ? `${f.height}p` : null);
        if (q && !seen.has(q)) { seen.add(q); qualities.push({ quality: `${q} (video only — no sound)`, url: f.url }); }
      }
      const audios = adaptive.filter((f) => String(f.type || "").startsWith("audio/") && nonEmptyHttpUrl(f.url))
        .sort((a, b) => (String(b.type).includes("audio/mp4") ? 1 : 0) - (String(a.type).includes("audio/mp4") ? 1 : 0)
          || (Number(b.bitrate) || 0) - (Number(a.bitrate) || 0));
      if (!qualities.length && !audios.length) continue;
      const secs = Number(j.lengthSeconds) || 0;
      const thumbs: any[] = Array.isArray(j.videoThumbnails) ? j.videoThumbnails : [];
      return {
        success: true,
        message: "Video qualities are video-only (no sound) — download the audio separately below. Qualities marked video + sound include audio.",
        supportedPlatforms: [],
        media: {
          title: nonEmptyString(j.title), author: nonEmptyString(j.author),
          thumbnail: nonEmptyHttpUrl(thumbs[0]?.url),
          duration: secs ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` : null,
          platform: "YouTube",
          videoUrl: qualities[0]?.url ?? null,
          audioUrl: audios[0]?.url ?? null,
          coverImage: null, musicUrl: null, qualities,
        },
      };
    } catch { /* next instance */ }
  }
  return null;
}

export async function GET(req: Request): Promise<Response> {
  const { allowed, retryAfterSec } = checkRateLimit("alldl", RATE_LIMIT, req);
  if (!allowed) return rateLimited("alldl", retryAfterSec ?? 86_400);

  const { searchParams } = new URL(req.url);
  const rawUrl = (searchParams.get("url") ?? "").trim();

  if (!rawUrl) {
    return errJson("MISSING_URL", "Please paste a video or audio page URL.", 400);
  }
  if (rawUrl.length > MAX_URL_LEN) {
    return errJson("URL_TOO_LONG", "That URL is too long. Please use a shorter link.", 400);
  }

  let target: URL;
  try {
    target = await assertSafeUrl(rawUrl);
  } catch (e) {
    return errJson(
      "UNSAFE_URL",
      e instanceof Error ? e.message : "That URL isn't allowed.",
      400
    );
  }

  const ytId = youtubeId(target);
  if (ytId) {
    const inv = await viaInvidious(ytId);
    if (inv) return okJson(inv, "yatools", true);
  }
  try {
    // Retry the upstream up to 3 times with backoff — the service is
    // intermittently flaky and a second attempt often succeeds. Attempts 1–2
    // hit the primary upstream; attempt 3 hits freeapi.pro (same API shape;
    // verified live 2026-11-14 — returns real download links while ahm7
    // returns 502).
    let lastErr: unknown = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const base = attempt <= 2 ? UPSTREAM : FALLBACK_UPSTREAM;
        const res = await fetch(
          `${base}/api/alldl?url=${encodeURIComponent(target.toString())}`,
          {
            headers: { accept: "application/json" },
            signal: AbortSignal.timeout(TIMEOUTS.alldl),
          }
        );
        // The upstream answers 200 AND 4xx/5xx with the same JSON shape
        // ({ success, message, mediaInfo, links, supportedPlatforms }) — only a
        // non-JSON body means the service itself is down.
        const text = await res.text();
        let json: unknown;
        try {
          json = JSON.parse(text);
        } catch {
          throw new Error("upstream returned non-JSON");
        }
        return okJson(adaptAlldl(json), "yatools", base === FALLBACK_UPSTREAM);
      } catch (e) {
        lastErr = e;
        if (attempt < 3) {
          // Backoff: 1s, then 2s before the next try.
          await new Promise((r) => setTimeout(r, attempt * 1000));
        }
      }
    }
    throw lastErr ?? new Error("upstream failed after 3 attempts");
  } catch {
    return errJson(
      "ALLDL_DOWN",
      "The download service is unavailable right now. Please try again in a moment.",
      502,
      "yatools"
    );
  }
}
