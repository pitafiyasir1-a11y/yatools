// Indexing recovery (2026-12-03) — single source of truth for the tier lists
// used by app/sitemap.ts (priority / tools / guides split) and app/feed.xml
// (RSS feed). Full reasoning per URL: hidden_files/indexing-20261203/tiers.md
// in the goal workspace.
//   Tier 1 (~36 URLs): homepage + 5 hubs + 20 tools + 10 guides. The only
//     URLs in sitemap-priority.xml and the only pages Request Indexing is
//     ever spent on.
//   Tier 2: everything else worth keeping (61 tools + 34 posts + 14 static).
//   Tier 3 (11 tools + 8 posts): near-duplicate / merge candidates. They stay
//     LIVE and linked — they are in NO sitemap until rewritten or merged (P3).
//     Do NOT noindex them.
// TOOL_EDIT_DATES: real content-edit dates ONLY, dated the day of the edit
// (moved here from app/sitemap.ts so the feed shares the same honest dates).
// Never add a page here without editing it; never use a blanket "today".

export const TIER1_TOOL_SLUGS: ReadonlySet<string> = new Set([
  "merge-pdf",
  "compress-pdf",
  "qr-code-generator",
  "image-compressor",
  "text-to-speech",
  "pdf-to-word-converter",
  "image-to-text",
  "background-remover",
  "word-counter",
  "video-trimmer",
  "excel-to-pdf-converter",
  "webp-to-jpg-converter",
  "jpg-to-webp-converter",
  "image-converter",
  "video-compressor",
  "password-generator",
  "universal-downloader",
  "image-upscaler",
  "audio-to-text",
  "ai-chatbot",
]);

export const TIER1_POST_SLUGS: ReadonlySet<string> = new Set([
  "how-to-convert-pdf-to-word-free",
  "merge-pdf-files-free",
  "how-to-convert-mp4-to-mp3-free",
  "how-to-convert-heic-to-jpg-on-windows",
  "powerpoint-to-pdf",
  "how-to-compress-pdf-online-free",
  "how-to-convert-word-to-pdf-free",
  "how-to-remove-background-from-images-with-ai",
  "qr-code-with-logo",
  "mp3-to-wav-converter-free",
]);

export const TIER3_TOOL_SLUGS: ReadonlySet<string> = new Set([
  "png-to-jpg-converter",
  "png-to-svg-converter",
  "wav-to-mp3-converter",
  "heic-to-png-converter",
  "mkv-to-mp4-converter",
  "flac-to-mp3-converter",
  "pdf-to-png-converter",
  "mp4-to-mp3-converter",
  "tiff-to-jpg-converter",
  "word-to-jpg-converter",
  "url-encoder-decoder",
]);

export const TIER3_POST_SLUGS: ReadonlySet<string> = new Set([
  "pdf-to-excel",
  "pdf-to-powerpoint",
  "pdf-to-word",
  "excel-to-pdf",
  "word-to-pdf",
  "remove-bg-shutting-down-alternative",
  "removebg-vs-free-alternatives",
  "compress-jpg-to-200kb",
]);

export const TOOL_EDIT_DATES: Record<string, string> = {
  "heic-to-jpg-converter": "2026-10-24",
  "image-to-text": "2026-11-20",
  "excel-to-pdf-converter": "2026-11-21",
  "image-to-pdf": "2026-11-08",
  "text-to-speech": "2026-11-29",
  "base64-encoder-decoder": "2026-11-30",
  "rotate-pdf": "2026-10-27",
  "video-trimmer": "2026-10-28",
  "pdf-to-jpg": "2026-10-29",
  "word-counter": "2026-10-30",
  "percentage-calculator": "2026-10-31",
  "audio-to-mp3": "2026-11-24",
  "m4a-to-mp3-converter": "2026-11-02",
  "mkv-to-mp4-converter": "2026-11-03",
  "bmi-calculator": "2026-11-05",
  "json-formatter": "2026-11-06",
  "age-calculator": "2026-11-07",
  "image-cropper": "2026-11-09",
  "qr-scanner": "2026-11-10",
  "audio-to-text": "2026-11-22",
  "image-upscaler": "2026-11-28",
  "video-to-gif-converter": "2026-12-03",
  "fancy-text-generator": "2026-11-14",
  "background-remover": "2026-11-15",
  "resume-builder": "2026-11-17",
  "invoice-generator": "2026-11-17",
  "audio-cutter": "2026-12-01",
  "grammar-checker": "2026-11-18",
  "regex-tester": "2026-11-17",
  "jwt-decoder": "2026-11-17",
  "qr-code-generator": "2026-11-23",
  "emi-calculator": "2026-11-17",
  "ai-chatbot": "2026-11-22",
  "ai-logo-generator": "2026-11-22",
  "ai-writer": "2026-11-22",
  "ai-code-generator": "2026-12-02",
  "video-compressor": "2026-11-25",
  "password-generator": "2026-11-26",
  "image-converter": "2026-11-27",
  "pdf-to-word-ocr": "2026-11-28",
  "mp3-to-wav-converter": "2026-11-28",
  "ai-quiz-generator": "2026-11-28",
  "ai-caption-generator": "2026-11-28",
};
