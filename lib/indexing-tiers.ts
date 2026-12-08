// Indexing recovery (2026-12-03) — single source of truth for the tier lists
// used by app/sitemap.ts (priority / tools / guides split) and app/feed.xml
// (RSS feed). Full reasoning per URL: hidden_files/indexing-20261203/tiers.md
// in the goal workspace.
//   Tier 1 (~36 URLs): homepage + 5 hubs + 20 tools + 10 guides. The only
//     URLs in sitemap-priority.xml and the only pages Request Indexing is
//     ever spent on.
//   Tier 2: everything else worth keeping (61 tools + 34 posts + 14 static).
//   Tier 3 (was 11 tools + 8 posts; after P3 on 2026-12-03: 3 tools + 3 posts):
//     merged-away pages, now 301 redirects. They stay OUT of all sitemaps.
//     Do NOT noindex them (the redirect target is the indexed page).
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
  // P3 merges (2026-12-03): WAV / FLAC / M4A to MP3 now live on the single
  // Audio to MP3 converter, which already accepted all three inputs.
  // The 9 other ex-Tier-3 tools were DIFFERENTIATED, not merged — each does
  // a job its supposed keeper cannot — and are back in the sitemaps.
  "wav-to-mp3-converter",
  "flac-to-mp3-converter",
  "m4a-to-mp3-converter",
]);

export const TIER3_POST_SLUGS: ReadonlySet<string> = new Set([
  // P3 merges (2026-12-03): the 3 remove-bg / compression posts folded into
  // their survivors. The 5 PDF-to-X posts were KEPT — read them: each is a
  // distinct 800+ word guide for a different conversion, not a thin duplicate.
  "remove-bg-shutting-down-alternative",
  "removebg-vs-free-alternatives",
  "compress-jpg-to-200kb",
]);

export const TOOL_EDIT_DATES: Record<string, string> = {
  "age-calculator": "2026-12-03",
  "ai-caption-generator": "2026-12-03",
  "ai-chatbot": "2026-12-03",
  "ai-code-generator": "2026-12-03",
  "ai-image-generator": "2026-12-03",
  "ai-logo-generator": "2026-12-03",
  "ai-quiz-generator": "2026-12-03",
  "ai-vision-chat": "2026-12-03",
  "ai-writer": "2026-12-03",
  "audio-cutter": "2026-12-05",
  "audio-to-mp3": "2026-12-03",
  "audio-to-text": "2026-12-03",
  "avif-to-jpg-converter": "2026-12-03",
  "background-remover": "2026-12-03",
  "base64-encoder-decoder": "2026-12-03",
  "bmi-calculator": "2026-12-03",
  "case-converter": "2026-12-07",
  "certificate-maker": "2026-12-03",
  "color-picker": "2026-12-03",
  "compress-pdf": "2026-12-03",
  "emi-calculator": "2026-12-03",
  "excel-to-jpg-converter": "2026-12-03",
  "excel-to-pdf-converter": "2026-12-03",
  "fancy-text-generator": "2026-12-03",
  "gif-to-mp4-converter": "2026-12-03",
  "grammar-checker": "2026-12-03",
  "heic-to-jpg-converter": "2026-12-03",
  "heic-to-png-converter": "2026-12-03",
  "html-encoder-decoder": "2026-12-08",
  "html-to-markdown-converter": "2026-12-03",
  "image-compressor": "2026-12-04",
  "image-converter": "2026-12-03",
  "image-cropper": "2026-12-03",
  "image-resizer": "2026-12-03",
  "image-to-pdf": "2026-12-03",
  "image-to-text": "2026-12-03",
  "image-upscaler": "2026-12-03",
  "invert-image": "2026-12-03",
  "invoice-generator": "2026-12-07",
  "jpg-to-png-converter": "2026-12-03",
  "jpg-to-webp-converter": "2026-12-03",
  "json-formatter": "2026-12-03",
  "jwt-decoder": "2026-12-03",
  "lorem-ipsum-generator": "2026-12-03",
  "m4a-to-mp3-converter": "2026-11-02",
  "markdown-to-html-converter": "2026-12-03",
  "merge-pdf": "2026-12-06",
  "mirror-image": "2026-12-03",
  "mkv-to-mp4-converter": "2026-12-03",
  "mov-to-mp4-converter": "2026-12-03",
  "movie-tv-search": "2026-12-03",
  "mp3-to-wav-converter": "2026-12-03",
  "mp4-to-mp3-converter": "2026-12-03",
  "n8n-workflow-search": "2026-12-03",
  "password-generator": "2026-12-03",
  "pdf-to-jpg": "2026-12-03",
  "pdf-to-png-converter": "2026-12-03",
  "pdf-to-word-converter": "2026-12-03",
  "pdf-to-word-ocr": "2026-12-03",
  "percentage-calculator": "2026-12-03",
  "png-to-jpg-converter": "2026-12-03",
  "png-to-svg-converter": "2026-12-03",
  "qr-code-generator": "2026-12-03",
  "qr-scanner": "2026-12-03",
  "regex-tester": "2026-12-03",
  "resume-builder": "2026-12-03",
  "rotate-pdf": "2026-12-03",
  "slug-generator": "2026-12-03",
  "split-pdf": "2026-12-03",
  "svg-to-png-converter": "2026-12-03",
  "temp-mail": "2026-12-03",
  "text-to-image": "2026-12-03",
  "text-to-pdf": "2026-12-03",
  "text-to-speech": "2026-12-03",
  "tiff-to-jpg-converter": "2026-12-03",
  "unit-converter": "2026-12-03",
  "universal-downloader": "2026-12-03",
  "unix-timestamp-converter": "2026-12-03",
  "urdu-handwriting": "2026-12-03",
  "url-encoder-decoder": "2026-12-03",
  "video-compressor": "2026-12-03",
  "video-converter": "2026-12-03",
  "video-to-gif-converter": "2026-12-03",
  "video-trimmer": "2026-12-03",
  "webp-to-jpg-converter": "2026-12-03",
  "website-screenshot": "2026-12-03",
  "wikipedia-to-pdf": "2026-12-03",
  "word-counter": "2026-12-03",
  "word-to-jpg-converter": "2026-12-03",
  "word-to-pdf-converter": "2026-12-03",
};
