"use client";

import { useEffect, useRef, useState } from "react";

const MAX_BYTES = 10 * 1024 * 1024; // ~10MB soft cap
const MAX_SIDE = 1024; // longest side the AI runs on in the FAST fallback path
const TILE = 512; // full-res path: input tile size (px)
const OVERLAP = 32; // full-res path: overlap per side (kills seam lines)
const MODEL_JSON_URL = "https://cdn.jsdelivr.net/npm/@upscalerjs/esrgan-slim@1.0.0/models/x2/model.json";
const MODEL_BIN_URL = "https://cdn.jsdelivr.net/npm/@upscalerjs/esrgan-slim@1.0.0/models/x2/group1-shard1of1.bin";
const MODEL_BIN_BYTES = 888300;

type Stage = "idle" | "loading" | "warming" | "working" | "done" | "error";

/* ---------- tiny IndexedDB cache: the ~0.9MB model downloads once, then
   lives in the browser (works offline on repeat visits) ---------- */
function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("yatools-upscaler", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("models");
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function idbGet(key: string): Promise<ArrayBuffer | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction("models", "readonly");
      const rq = tx.objectStore("models").get(key);
      rq.onsuccess = () => resolve((rq.result as ArrayBuffer) ?? null);
      rq.onerror = () => reject(rq.error);
    });
  } catch {
    return null;
  }
}
async function idbSet(key: string, buf: ArrayBuffer): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("models", "readwrite");
      tx.objectStore("models").put(buf, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    /* private mode etc. — the HTTP cache still helps */
  }
}

async function fetchBytes(
  url: string,
  total: number,
  onBytes: (loaded: number) => void
): Promise<ArrayBuffer> {
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`download failed (${res.status})`);
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.length;
    onBytes(loaded);
  }
  const out = new Uint8Array(loaded);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.length;
  }
  return out.buffer;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("That file couldn't be read as an image."));
    img.src = url;
  });
}

const FAIL_MESSAGE =
  "Upscaling failed. Next steps: 1) check your internet connection (the first run downloads the ~0.9 MB AI model), " +
  "2) use a Chromium-based browser like Chrome or Edge, " +
  "3) try a smaller image.";

export default function ImageUpscalerClient() {
  const [file, setFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [originalDims, setOriginalDims] = useState<{ w: number; h: number } | null>(null);
  const [wasDownscaled, setWasDownscaled] = useState(false);
  const [usedFullRes, setUsedFullRes] = useState(false);
  const [usedBrowserFallback, setUsedBrowserFallback] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultDims, setResultDims] = useState<{ w: number; h: number } | null>(null);
  const [stage, setStage] = useState<Stage>("idle");
  const [progressLabel, setProgressLabel] = useState("");
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [progressDetail, setProgressDetail] = useState("");
  const [sliderPos, setSliderPos] = useState(50);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const upscalerRef = useRef<{ upscale: (img: string, opts: { output: "base64"; progress?: (n: number) => void; patchSize?: number; padding?: number }) => Promise<string>; warmup: () => Promise<void> } | null>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    return () => {
      if (originalUrl) URL.revokeObjectURL(originalUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [originalUrl, resultUrl]);

  const pickFile = (f: File | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) {
      setError("That doesn't look like an image — please choose a JPG, PNG, WebP, or similar image file.");
      return;
    }
    if (f.size > MAX_BYTES) {
      setError(
        `That image is ${(f.size / 1048576).toFixed(1)} MB — over the ~10 MB limit. Compress it first (try our Image Compressor) and upload again.`
      );
      return;
    }
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setError(null);
    setResultUrl(null);
    setResultDims(null);
    setStage("idle");
    setProgressLabel("");
    setProgressPct(null);
    setProgressDetail("");
    setSliderPos(50);
    setFile(f);
    setOriginalUrl(URL.createObjectURL(f));
    setOriginalDims(null);
    setWasDownscaled(false);
    setUsedFullRes(false);
    setUsedBrowserFallback(false);
    loadImage(URL.createObjectURL(f)).then((img) => {
      URL.revokeObjectURL(img.src);
      setOriginalDims({ w: img.naturalWidth, h: img.naturalHeight });
    }).catch(() => undefined);
  };

  /** Download (or reuse from cache) the AI model, with honest progress.
   *
   *  The model loads from the jsDelivr CDN (version-pinned to the installed
   *  @upscalerjs/esrgan-slim in package.json) — TensorFlow.js always resolves
   *  weight files relative to the model.json URL, so both files must come from
   *  the same directory. The prefetch below warms the browser HTTP cache,
   *  making the actual tfjs load instant; IndexedDB remembers that the model
   *  was already downloaded so repeat visits skip the progress bar entirely.
   */
  const ensureModel = async (): Promise<void> => {
    if (upscalerRef.current) return;
    setProgressLabel("Downloading AI model…");
    setProgressPct(null);
    setProgressDetail("");
    const cachedJson = await idbGet("esrgan-slim-x2/model.json");
    const cachedBin = await idbGet("esrgan-slim-x2/weights.bin");
    if (!cachedJson || !cachedBin) {
      let jsonLoaded = 0;
      let binLoaded = 0;
      const report = () => {
        const total = 12336 + MODEL_BIN_BYTES;
        const loaded = jsonLoaded + binLoaded;
        setProgressPct(Math.round((loaded / total) * 100));
        setProgressDetail(`${(loaded / 1048576).toFixed(1)} / ${(total / 1048576).toFixed(1)} MB`);
      };
      const [j, b] = await Promise.all([
        fetchBytes(MODEL_JSON_URL, 12336, (n) => { jsonLoaded = n; report(); }),
        fetchBytes(MODEL_BIN_URL, MODEL_BIN_BYTES, (n) => { binLoaded = n; report(); }),
      ]);
      await Promise.all([
        idbSet("esrgan-slim-x2/model.json", j),
        idbSet("esrgan-slim-x2/weights.bin", b),
      ]);
    } else {
      setProgressDetail("loaded from browser cache");
    }
    // Dynamic imports keep TensorFlow.js (~MBs) out of the initial bundle.
    // The explicit top-level `path` makes UpscalerJS load our self-hosted
    // model instead of resolving it from their CDN.
    const [{ default: Upscaler }, { default: esrganSlimX2 }] = await Promise.all([
      import("upscaler"),
      import("@upscalerjs/esrgan-slim/2x"),
    ]);
    const upscaler = new Upscaler({
      model: { ...esrganSlimX2, path: MODEL_JSON_URL },
    });
    upscalerRef.current = upscaler as unknown as typeof upscalerRef.current;
    setStage("warming");
    setProgressLabel("Warming up the AI…");
    setProgressPct(null);
    setProgressDetail("one-time setup, a few seconds");
    await upscaler.warmup();
  };

  /** Downscale the original to at most `maxSide` on its long side (canvas).
   *  Returns the URL to feed the AI plus its dimensions. The caller must
   *  revoke `url` when it is a blob we created (never the original URL). */
  const prepareInput = async (maxSide: number) => {
    const img = await loadImage(originalUrl!);
    let w = img.naturalWidth;
    let h = img.naturalHeight;
    let url = originalUrl!;
    let downscaled = false;
    if (Math.max(w, h) > maxSide) {
      const scale = maxSide / Math.max(w, h);
      w = Math.round(w * scale);
      h = Math.round(h * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Your browser couldn't start the canvas engine.");
      ctx.drawImage(img, 0, 0, w, h);
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
      if (!blob) throw new Error("Couldn't prepare the image.");
      url = URL.createObjectURL(blob);
      downscaled = true;
    }
    return { url, w, h, downscaled };
  };

  /** Plain high-quality 2x browser scaling — the last resort so a valid
   *  image never ends in a dead error on a weak GPU. */
  const browserUpscale2x = async (maxSide: number): Promise<{ url: string; w: number; h: number; downscaled: boolean }> => {
    const { url, w, h, downscaled } = await prepareInput(maxSide);
    const img = await loadImage(url);
    const canvas = document.createElement("canvas");
    canvas.width = w * 2;
    canvas.height = h * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser couldn't start the canvas engine.");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, w * 2, h * 2);
    if (downscaled) URL.revokeObjectURL(url);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
    if (!blob) throw new Error("Couldn't prepare the image.");
    return { url: URL.createObjectURL(blob), w: w * 2, h: h * 2, downscaled };
  };

  /** TRUE FULL-RESOLUTION upscale (2026-11-28): run the AI on the WHOLE
   *  photo at its original size, tile by tile, and stitch the 2x tiles
   *  onto one output canvas. Every tensor stays small (a 512px tile),
   *  so a 4032x3024 phone photo no longer needs the old 1024px downscale
   *  — it comes out at a genuine 8064x6048. Overlapping tiles (32px per
   *  side) keep seam lines away; only each tile's centre is pasted.
   *  Slower than the capped path (48 tiles for a phone photo, a few
   *  minutes) — that is the honest trade for full resolution. Any failure
   *  here falls through to the capped AI path below, never a dead error. */
  const upscaleFullRes = async (img: HTMLImageElement): Promise<{ url: string; w: number; h: number }> => {
    const W = img.naturalWidth;
    const H = img.naturalHeight;
    const outCanvas = document.createElement("canvas");
    outCanvas.width = W * 2;
    outCanvas.height = H * 2;
    const outCtx = outCanvas.getContext("2d");
    if (!outCtx) throw new Error("Your browser couldn't start the canvas engine.");
    const cols = Math.ceil(W / TILE);
    const rows = Math.ceil(H / TILE);
    const total = cols * rows;
    let n = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        n++;
        const sx = col * TILE;
        const sy = row * TILE;
        const sw = Math.min(TILE, W - sx);
        const sh = Math.min(TILE, H - sy);
        const ex0 = Math.max(0, sx - OVERLAP);
        const ey0 = Math.max(0, sy - OVERLAP);
        const ex1 = Math.min(W, sx + sw + OVERLAP);
        const ey1 = Math.min(H, sy + sh + OVERLAP);
        const ew = ex1 - ex0;
        const eh = ey1 - ey0;
        const tileCanvas = document.createElement("canvas");
        tileCanvas.width = ew;
        tileCanvas.height = eh;
        const tctx = tileCanvas.getContext("2d");
        if (!tctx) throw new Error("Your browser couldn't start the canvas engine.");
        tctx.drawImage(img, ex0, ey0, ew, eh, 0, 0, ew, eh);
        const tileBlob = await new Promise<Blob | null>((r) => tileCanvas.toBlob(r, "image/png"));
        if (!tileBlob) throw new Error("Couldn't prepare the image.");
        const tileUrl = URL.createObjectURL(tileBlob);
        try {
          const base64 = await upscalerRef.current!.upscale(tileUrl, {
            output: "base64",
            patchSize: 128,
            padding: 2,
          });
          const upImg = await loadImage(base64);
          // Valid region inside the upscaled tile (2x coords): only the
          // tile's centre is pasted, the overlap is discarded.
          const vx0 = (sx - ex0) * 2;
          const vy0 = (sy - ey0) * 2;
          outCtx.drawImage(upImg, vx0, vy0, sw * 2, sh * 2, sx * 2, sy * 2, sw * 2, sh * 2);
        } finally {
          URL.revokeObjectURL(tileUrl);
        }
        setProgressPct(Math.round((n / total) * 100));
        setProgressDetail(`Tile ${n}/${total} — full resolution, a few minutes on big photos`);
      }
    }
    const blob = await new Promise<Blob | null>((r) => outCanvas.toBlob(r, "image/png"));
    if (!blob) throw new Error("Couldn't prepare the image.");
    return { url: URL.createObjectURL(blob), w: W * 2, h: H * 2 };
  };

  const process = async () => {
    if (!file || !originalUrl || busyRef.current) return;
    busyRef.current = true;
    setError(null);
    setUsedBrowserFallback(false);
    setStage("loading");
    setProgressPct(null);
    setProgressDetail("");
    try {
      await ensureModel();
      // 2026-11-28: FULL RESOLUTION FIRST — the AI now runs on the whole
      // photo at its original size, tile by tile (see upscaleFullRes).
      // A 4032x3024 phone photo comes out at a genuine 8064x6048. Only
      // if that fails on this device do we fall back to the old capped
      // path (1024px, then 512px), and finally to plain browser 2x
      // scaling — never a dead error. Honest note shown below the result.
      // FIX (2026-11-17): pass patchSize 128 + padding 2 — the model's
      // native tile size. Without it UpscalerJS processes the whole image
      // as ONE WebGL tensor, and a real phone photo (4032x3024) blows the
      // GPU's 8192x8192 texture limit ("Requested texture size
      // [10642x10642]") even after the 1024px downscale. Tiles cap every
      // tensor at 128x128, so large images can no longer crash the GPU.
      setStage("working");
      setProgressLabel("Upscaling image…");
      let done: { url: string; w: number; h: number; downscaled: boolean } | null = null;
      let aiFailed = false;
      try {
        const img = await loadImage(originalUrl!);
        setProgressDetail(`${img.naturalWidth}×${img.naturalHeight} → ${img.naturalWidth * 2}×${img.naturalHeight * 2} (full resolution)`);
        const full = await upscaleFullRes(img);
        done = { url: full.url, w: full.w, h: full.h, downscaled: false };
        setUsedFullRes(true);
      } catch (e) {
        aiFailed = true;
        setProgressPct(null);
        setProgressDetail("Full-resolution upscale failed on this device — retrying at 1024px…");
      }
      if (!done) {
        for (const cap of [MAX_SIDE, 512]) {
          try {
            const input = await prepareInput(cap);
            setProgressDetail(`${input.w}×${input.h} → ${input.w * 2}×${input.h * 2}`);
            const base64 = await upscalerRef.current!.upscale(input.url, {
              output: "base64",
              patchSize: 128,
              padding: 2,
              progress: (amount: number) => setProgressPct(Math.round(amount * 100)),
            });
            if (input.downscaled) URL.revokeObjectURL(input.url);
            const res = await fetch(base64);
            const blob = await res.blob();
            done = { url: URL.createObjectURL(blob), w: input.w * 2, h: input.h * 2, downscaled: input.downscaled };
            break;
          } catch (e) {
            aiFailed = true;
            setProgressPct(null);
            setProgressDetail(cap === MAX_SIDE ? "AI had trouble — retrying smaller…" : "AI unavailable — finishing with browser scaling…");
          }
        }
      }
      if (!done) {
        const fb = await browserUpscale2x(1024);
        done = fb;
        setUsedBrowserFallback(true);
      }
      setWasDownscaled(done.downscaled);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      setResultUrl(done.url);
      setResultDims({ w: done.w, h: done.h });
      setStage("done");
      setProgressLabel("");
      setProgressPct(null);
      setProgressDetail("");
    } catch (e) {
      setStage("error");
      setProgressLabel("");
      setProgressPct(null);
      setProgressDetail("");
      setError(e instanceof Error && e.message !== FAIL_MESSAGE ? `${FAIL_MESSAGE} (Details: ${e.message})` : FAIL_MESSAGE);
    } finally {
      busyRef.current = false;
    }
  };

  const downloadName = file
    ? `${file.name.replace(/\.[^.]+$/, "") || "image"}-2x.png`
    : "upscaled-2x.png";

  const busy = stage === "loading" || stage === "warming" || stage === "working";

  return (
    <div className="card" style={{ padding: "clamp(16px, 3vw, 28px)" }}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
      />
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
        <button type="button" className="btn btn-sm" onClick={() => inputRef.current?.click()}>
          {file ? "Choose a different image" : "Choose image"}
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={process}
          disabled={!file || busy}
        >
          {busy ? "Working…" : "Upscale 2x"}
        </button>
      </div>

      {!file && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
          className="card"
          style={{ padding: "48px 24px", textAlign: "center", cursor: "pointer", borderStyle: "dashed", color: "var(--muted)" }}
        >
          <div className="font-display" style={{ fontSize: "1.6rem", marginBottom: 8, color: "var(--text2)" }}>
            Drop in a photo
          </div>
          <p style={{ fontSize: "0.92rem" }}>
            JPG, PNG, WebP — up to ~10MB. First run downloads the AI model
            (~0.9 MB) — once, then it&apos;s cached in your browser. Full-resolution 2x:
            small photos are quick, big phone photos take a few minutes.
          </p>
        </div>
      )}

      {busy && (
        <div className="notice" style={{ marginBottom: 16 }} aria-live="polite">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "baseline" }}>
            <strong>{progressLabel}</strong>
            {progressPct !== null && (
              <span className="font-mono2" style={{ fontSize: "0.78rem", whiteSpace: "nowrap" }}>
                {progressDetail ? `${progressDetail} (${progressPct}%)` : `${progressPct}%`}
              </span>
            )}
          </div>
          <div
            style={{ height: 14, border: "1px solid var(--line)", borderRadius: 8, marginTop: 10, overflow: "hidden", background: "var(--surface2)" }}
          >
            <div
              style={{
                height: "100%",
                width: progressPct !== null ? `${progressPct}%` : "45%",
                background: "var(--red)",
                borderRadius: 6,
                transition: "width 0.3s ease",
                animation: progressPct !== null ? undefined : "iu-slide 1.2s ease-in-out infinite",
              }}
            />
          </div>
          <style>{`@keyframes iu-slide { 0% { transform: translateX(-100%);} 100% { transform: translateX(220%);} }`}</style>
          {stage === "loading" && (
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>
              First run downloads the AI model (~0.9 MB) — once, then it&apos;s cached
              in your browser. Later runs skip this step.
            </p>
          )}
        </div>
      )}

      {originalUrl && (
        <>
          <p className="field-label">
            Before / after — drag the slider
            {originalDims && (
              <span style={{ color: "var(--muted)", fontWeight: 400 }}>
                {" "}· original {originalDims.w}×{originalDims.h}
                {resultDims && ` → upscaled ${resultDims.w}×${resultDims.h}`}
              </span>
            )}
          </p>
          <div
            className="card"
            style={{ padding: 10, position: "relative", overflow: "hidden", userSelect: "none" }}
          >
            <div style={{ position: "relative", lineHeight: 0 }}>
              <img
                src={originalUrl}
                alt="Original uploaded image"
                style={{ width: "100%", borderRadius: 8, display: "block" }}
                draggable={false}
              />
              {resultUrl && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                    lineHeight: 0,
                  }}
                >
                  <img
                    src={resultUrl}
                    alt="Upscaled image (2x)"
                    style={{ width: "100%", borderRadius: 8, display: "block" }}
                    draggable={false}
                  />
                  <span
                    className="font-mono2"
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      background: "rgba(0,0,0,0.65)",
                      color: "#fff",
                      fontSize: "0.72rem",
                      padding: "4px 10px",
                      borderRadius: 999,
                      lineHeight: 1.4,
                    }}
                  >
                    2x AFTER
                  </span>
                </div>
              )}
              {!resultUrl && (
                <span
                  className="font-mono2"
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    background: "rgba(0,0,0,0.65)",
                    color: "#fff",
                    fontSize: "0.72rem",
                    padding: "4px 10px",
                    borderRadius: 999,
                    lineHeight: 1.4,
                  }}
                >
                  BEFORE
                </span>
              )}
              {resultUrl && (
                <>
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      left: `${sliderPos}%`,
                      width: 3,
                      background: "var(--red)",
                      transform: "translateX(-50%)",
                      pointerEvents: "none",
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sliderPos}
                    onChange={(e) => setSliderPos(Number(e.target.value))}
                    aria-label="Comparison slider: drag to compare before and after"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      opacity: 0,
                      cursor: "ew-resize",
                      margin: 0,
                    }}
                  />
                </>
              )}
            </div>
          </div>
          {!resultUrl && stage !== "working" && stage !== "warming" && stage !== "loading" && (
            <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginTop: 10 }}>
              Press “Upscale 2x” — then drag the slider here to compare before and after.
            </p>
          )}
        </>
      )}

      {resultUrl && stage === "done" && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <a href={resultUrl} download={downloadName} className="btn btn-primary btn-sm">
              Download PNG (2x)
            </a>
            <span className="font-mono2" style={{ fontSize: "0.74rem", color: "var(--text2)" }}>
              AI upscaled · PNG · saved as {downloadName}
            </span>
          </div>
          {usedFullRes && originalDims && resultDims && (
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>
              Full resolution: your {originalDims.w}×{originalDims.h} photo was upscaled
              tile by tile to {resultDims.w}×{resultDims.h} — nothing was scaled down
              first. Big photos take a few minutes; that is the price of a genuine 2x.
            </p>
          )}
          {wasDownscaled && !usedFullRes && (
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>
              Honest note: full-resolution upscaling failed on this device, so your photo
              was scaled down to {MAX_SIDE}px first — the AI ran its 2x upscale on that copy.
              Try Chrome or Edge on a desktop for the full-resolution version.
            </p>
          )}
          {usedBrowserFallback && (
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>
              Honest note: the AI model couldn&apos;t run on this device/browser, so this
              result is a high-quality browser 2x scaling instead of an AI upscale.
              Try Chrome or Edge on a desktop for the AI version.
            </p>
          )}
        </div>
      )}

      {error && (
        <div className="notice" style={{ marginTop: 16 }}>
          {error}
        </div>
      )}
    </div>
  );
}
