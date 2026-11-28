"use client";

import { useEffect, useRef, useState } from "react";
import {
  loadFFmpeg,
  onFFmpegProgress,
  writeInputFile,
  readOutputBlob,
  cleanupFFmpeg,
  formatBytes,
} from "../ffmpeg-loader";
import { EngineProgress } from "../ffmpeg-progress";

// WAV is uncompressed, so the output is ~10x the MP3: a 10 MB MP3 becomes
// roughly a 100 MB WAV in memory. The cap keeps the conversion inside what
// the in-browser engine can hold, especially on phones.
const MAX_BYTES = 10 * 1024 * 1024; // ~10MB — about 10 minutes of music

const SAMPLE_RATES = [
  { id: "orig", label: "Keep original sample rate" },
  { id: "44100", label: "44.1 kHz — CD quality" },
  { id: "48000", label: "48 kHz — studio / video standard" },
];

type Stage = "idle" | "loading" | "working" | "done" | "error";

export default function Mp3ToWavClient() {
  const [file, setFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [sampleRate, setSampleRate] = useState("orig");
  const [stage, setStage] = useState<Stage>("idle");
  const [progressLabel, setProgressLabel] = useState("");
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [progressDetail, setProgressDetail] = useState("");
  const [result, setResult] = useState<{ url: string; name: string; size: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const busyRef = useRef(false);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (result) URL.revokeObjectURL(result.url);
    };
  }, [audioUrl, result]);

  const pickFile = (f: File | null) => {
    if (!f) return;
    const looksMp3 =
      f.type === "audio/mpeg" ||
      f.type === "audio/mp3" ||
      /\.mp3$/i.test(f.name);
    if (!looksMp3) {
      setError("That doesn't look like an MP3 file — please choose a .mp3 file.");
      return;
    }
    if (f.size > MAX_BYTES) {
      setError(
        `That MP3 is ${formatBytes(f.size)} — over the ~10 MB limit. WAV is uncompressed, so a bigger MP3 would make a WAV too large for the browser engine. Trim it first (try our Audio Cutter) and convert again.`
      );
      return;
    }
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    if (result) URL.revokeObjectURL(result.url);
    setError(null);
    setResult(null);
    setStage("idle");
    setProgressPct(null);
    setProgressDetail("");
    setFile(f);
    setAudioUrl(URL.createObjectURL(f));
  };

  const process = async () => {
    if (!file || busyRef.current) return;
    busyRef.current = true;
    setError(null);
    setResult(null);
    const report = (label: string, pct: number | null, detail: string) => {
      setProgressLabel(label);
      setProgressPct(pct);
      setProgressDetail(detail);
    };
    try {
      setStage("loading");
      const ff = await loadFFmpeg(report);
      setStage("working");
      setProgressLabel("Converting to WAV…");
      setProgressPct(null);
      setProgressDetail("");
      const detach = onFFmpegProgress(ff, (p) => {
        setProgressPct(p);
        setProgressDetail("");
      });
      // Capture ffmpeg's stderr so a bad file gets an honest message
      // instead of a generic failure (ff.exec only rejects with a bare
      // FS error string; the reason lives in the logs).
      const logLines: string[] = [];
      const onLog = ({ message }: { message: string }) => {
        if (logLines.length < 60) logLines.push(message);
      };
      ff.on("log", onLog);
      try {
        await writeInputFile(ff, "input", file);
        const args = ["-i", "input", "-c:a", "pcm_s16le"];
        if (sampleRate !== "orig") args.push("-ar", sampleRate);
        args.push("output.wav");
        const ret = await ff.exec(args);
        if (ret !== 0) throw new Error(logLines.join("\n") || "ffmpeg exited with an error");
      } finally {
        ff.off("log", onLog);
        detach();
      }
      const blob = await readOutputBlob(ff, "output.wav", "audio/wav");
      await cleanupFFmpeg(ff, ["input", "output.wav"]);
      if (result) URL.revokeObjectURL(result.url);
      const base = file.name.replace(/\.[^.]+$/, "") || "audio";
      setResult({ url: URL.createObjectURL(blob), name: `${base}.wav`, size: blob.size });
      setStage("done");
      setProgressLabel("");
      setProgressPct(null);
      setProgressDetail("");
    } catch (e) {
      setStage("error");
      setProgressLabel("");
      setProgressPct(null);
      setProgressDetail("");
      // NOTE: ff.exec/readFile failures reject with a plain string (the
      // worker posts e.toString()), not an Error instance.
      const msg = e instanceof Error ? e.message : typeof e === "string" ? e : "";
      setError(
        /does not contain any stream|no audio|Invalid data found/i.test(msg)
          ? "That file doesn't seem to contain MP3 audio — it may be corrupted or misnamed. Try a different MP3."
          : "Conversion failed. Your MP3 may use an unusual encoding — try converting it to MP3 again first (see our MP4 to MP3 Converter for video, or re-export it from your audio app), then try again."
      );
    } finally {
      busyRef.current = false;
    }
  };

  const busy = stage === "loading" || stage === "working";

  return (
    <div className="card" style={{ padding: "clamp(16px, 3vw, 28px)" }}>
      <input
        ref={inputRef}
        type="file"
        accept=".mp3,audio/mpeg,audio/mp3"
        style={{ display: "none" }}
        onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
      />
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16, alignItems: "center" }}>
        <button type="button" className="btn btn-sm" onClick={() => inputRef.current?.click()}>
          {file ? "Choose a different MP3" : "Choose MP3"}
        </button>
        <label className="field-label" style={{ margin: 0 }} htmlFor="wav-rate">
          Sample rate
        </label>
        <select
          id="wav-rate"
          className="input"
          style={{ width: "auto", padding: "6px 10px" }}
          value={sampleRate}
          onChange={(e) => setSampleRate(e.target.value)}
          disabled={busy}
        >
          {SAMPLE_RATES.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={process}
          disabled={!file || busy}
        >
          {busy ? "Working…" : "Convert to WAV"}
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
            Drop in an MP3
          </div>
          <p style={{ fontSize: "0.92rem" }}>
            MP3 files up to ~10MB. First run loads the conversion engine
            (~30 MB) — once, then it&apos;s instant. Your file never leaves this browser.
          </p>
        </div>
      )}

      {busy && (
        <EngineProgress
          label={progressLabel}
          pct={progressPct}
          detail={progressDetail}
          firstRun={stage === "loading"}
        />
      )}

      {audioUrl && file && (
        <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: 12 }}>
          <span className="font-mono2">{file.name}</span> · {formatBytes(file.size)}
        </p>
      )}

      {result && stage === "done" && (
        <div style={{ marginTop: 8 }}>
          <p className="field-label">Your WAV — uncompressed 16-bit PCM</p>
          <audio controls src={result.url} style={{ width: "100%", marginBottom: 12 }} />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <a href={result.url} download={result.name} className="btn btn-primary btn-sm">
              Download WAV
            </a>
            <span className="font-mono2" style={{ fontSize: "0.74rem", color: "var(--text2)" }}>
              {formatBytes(result.size)} · saved as {result.name}
            </span>
          </div>
          <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>
            WAV files are much bigger than MP3s — that&apos;s normal. WAV stores every sample,
            which is exactly why editors and samplers want it.
          </p>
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
