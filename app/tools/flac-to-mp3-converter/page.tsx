import { permanentRedirect } from "next/navigation";

// Merged into /tools/audio-to-mp3 (Dec 2026 indexing cleanup).
// The 301 lives in next.config.ts; this stub keeps the route building.
export default function FlacToMp3ConverterPage() {
  permanentRedirect("/tools/audio-to-mp3");
}
