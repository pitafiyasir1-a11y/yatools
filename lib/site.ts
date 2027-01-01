import type { Metadata } from "next";

/* ============ YATools site-wide constants & tool registry (single source of truth) ============ */

export const SITE = {
  name: "YATools",
  url: "https://yatools.vegevista.pk",
  description:
    "100 free online tools & AI GPT assistants: PDF, image, audio, QR, converters and more. No sign-up, no watermarks — most tools run in your browser.",
  tagline: "Free tools for screenshots, audio, documents, and everyday work.",
  email: "pitafiyasir1@gmail.com",
  owner: "Yasir Abbas",
  locale: "en",
} as const;

export type ToolCategory =
  | "Screenshots & PDF"
  | "Audio & Speech"
  | "Urdu Tools"
  | "Developer Tools"
  | "AI Tools"
  | "Everyday Utilities";

export interface ToolDef {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ToolCategory;
  keyword: string;
  badge: string;
  badgeColor: "red" | "green" | "blue" | "purple";
  api: string | null; // our proxy route, e.g. "/api/v1/websnap"; null = pure client-side
  related: string[]; // slugs of genuinely related tools
  href?: string; // override for GPT pages (/ai/...) in All Tools/search
}

export const TOOLS: ToolDef[] = [
  {
    slug: "website-screenshot",
    name: "Website Screenshot",
    tagline: "Capture any URL as a full-page screenshot.",
    description:
      "Turn any public web page into a full-page PNG screenshot. Paste a link, get an image — perfect for client reports, design reviews, and archiving pages.",
    category: "Screenshots & PDF",
    keyword: "website screenshot online",
    badge: "API",
    badgeColor: "blue",
    api: "/api/v1/websnap",
    related: ["wikipedia-to-pdf", "movie-tv-search", "qr-code-generator"],
  },
  {
    slug: "audio-to-text",
    name: "Audio to Text",
    tagline: "Voice note to text free — WhatsApp voice notes, MP3, WAV and YouTube links into text.",
    description:
      "Voice note to text free: turn WhatsApp voice notes into readable, searchable text — upload an MP3, WAV or M4A file, or paste a YouTube link, and get an accurate transcript with optional SRT timestamps. Free, no sign-up, no app needed. Great for lecture notes, interviews, voice messages, and podcasts.",
    category: "Audio & Speech",
    keyword: "audio to text converter free without login",
    badge: "AI",
    badgeColor: "purple",
    api: "/api/v1/transcribe",
    related: ["text-to-speech", "urdu-handwriting", "word-counter"],
  },
  {
    slug: "text-to-speech",
    name: "Text to Speech",
    tagline: "Convert any text into natural-sounding audio.",
    description:
      "AI text to speech free — type or paste text and generate lifelike AI speech in multiple voices and languages. Ideal for video narration, Urdu voiceovers, and accessibility.",
    category: "Audio & Speech",
    keyword: "ai text to speech free",
    badge: "AI",
    badgeColor: "purple",
    api: "/api/v1/tts",
    related: ["audio-to-text", "urdu-handwriting", "word-counter"],
  },
  {
    slug: "urdu-handwriting",
    name: "Urdu Text to Handwriting Converter",
    tagline: "Convert Urdu text to realistic handwriting — free, online.",
    description:
      "Free Urdu text to handwriting converter online: type or paste Urdu or English text and turn it into realistic handwritten pages. Choose from 14 handwriting styles (including Nastaliq), ink colors and ruled or plain paper, then download as PNG. Perfect for assignments, notes and study material — no sign-up, runs in your browser.",
    category: "Urdu Tools",
    keyword: "urdu text to handwriting converter online free",
    badge: "Urdu",
    badgeColor: "green",
    api: "/api/v1/hand",
    related: ["wikipedia-to-pdf", "text-to-speech", "word-counter"],
  },
  {
    slug: "wikipedia-to-pdf",
    name: "Wikipedia to PDF",
    tagline: "Convert any Wikipedia article into a clean PDF.",
    description:
      "Save any Wikipedia article as a beautifully formatted, selectable-text PDF with working links. Perfect for offline reading and study packs.",
    category: "Screenshots & PDF",
    keyword: "wikipedia article to pdf",
    badge: "Docs",
    badgeColor: "blue",
    api: "/api/v1/wikipdf",
    related: ["website-screenshot", "urdu-handwriting", "word-counter"],
  },
  {
    slug: "n8n-workflow-search",
    name: "n8n Workflow Search",
    tagline: "Search thousands of n8n automation workflows.",
    description:
      "Find ready-made n8n workflow templates by keyword, category, complexity, and trigger type. Jump-start your next automation instead of building from zero.",
    category: "Developer Tools",
    keyword: "n8n workflow templates",
    badge: "Dev",
    badgeColor: "red",
    api: "/api/v1/n8n",
    related: ["json-formatter", "website-screenshot", "qr-code-generator"],
  },
  {
    slug: "ai-image-generator",
    name: "AI Image Generator",
    tagline: "Generate images from text prompts, free.",
    description:
      "Describe anything and get a high-quality AI image in seconds. Eleven aspect ratios for thumbnails, reels, posts, and presentations.",
    category: "AI Tools",
    keyword: "free ai image generator",
    badge: "AI",
    badgeColor: "purple",
    api: "/api/v1/tti",
    related: ["website-screenshot", "qr-code-generator", "color-picker"],
  },
  {
    slug: "ai-chatbot",
    name: "AI Chatbot",
    tagline: "Chat with free AI online — no sign-up, no app.",
    description:
      "Chat with a free AI chatbot online: ask questions, get explanations, brainstorm ideas, and draft messages — no sign-up, no app, no credits. Runs on a free AI text model, so answers can be slow at peak times.",
    category: "AI Tools",
    keyword: "ai chatbot free no sign up",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["ai-writer", "ai-code-generator", "ai-image-generator"],
  },
  {
    slug: "ai-logo-generator",
    name: "AI Logo Generator",
    tagline: "Make a free logo with AI — no watermark, no sign-up.",
    description:
      "Generate a free AI logo online: type your business name, pick a style, and download a clean 512×512 logo with no watermark and no sign-up. Six styles — minimal, modern, vintage, 3D, mascot, hand-drawn — for startups, shops, channels, and side projects.",
    category: "AI Tools",
    keyword: "ai logo generator free without watermark",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["ai-image-generator", "background-remover", "image-upscaler"],
  },
  {
    slug: "ai-writer",
    name: "AI Writer",
    tagline: "Write essays, emails, stories and captions with free AI.",
    description:
      "Free AI writer online, no sign-up: draft essays, emails, stories, captions, and product descriptions in seconds. Pick a mode and a tone — formal, friendly, or short — and edit the result your way. Runs on a free AI text model.",
    category: "AI Tools",
    keyword: "ai writer free online no sign up",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["ai-chatbot", "grammar-checker", "ai-code-generator"],
  },
  {
    slug: "ai-code-generator",
    name: "AI Code Generator",
    tagline: "Write Python, JavaScript, HTML, SQL and Java code with AI.",
    description:
      "AI code generator free with no sign-up: describe what you want in plain words and get working Python, JavaScript, HTML/CSS, SQL, or Java code back — no account, no login. Copy the code straight into your project. AI code can have bugs, so always read and test it before using it.",
    category: "AI Tools",
    keyword: "ai code generator free no sign up",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["json-formatter", "regex-tester", "ai-chatbot"],
  },
  {
    slug: "run-code-online",
    name: "Run Code Online — Online Compiler",
    tagline: "Run HTML, JavaScript, Python, TypeScript, SQL and Lua in your browser.",
    description:
      "Run code online free with no sign-up: an online compiler and code runner for HTML/CSS/JavaScript, TypeScript, Python, SQL and Lua. Paste code, press Run, see live output or preview instantly. Python compiler online, HTML editor with run button, JavaScript playground — all in your browser.",
    category: "Developer Tools",
    keyword: "run code online free",
    badge: "Dev",
    badgeColor: "red",
    api: null,
    related: ["ai-code-generator", "json-formatter", "regex-tester"],
  },
  {
    slug: "ai-quiz-generator",
    name: "AI Quiz Generator",
    tagline: "Make a quiz on any topic with AI — play it right on the page.",
    description:
      "Free AI quiz generator online: pick any topic and get a ready-to-play quiz — multiple choice or true/false, easy to hard — with answers and your score. No sign-up.",
    category: "AI Tools",
    keyword: "ai quiz generator free",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["ai-chatbot", "ai-writer", "ai-code-generator"],
  },
  {
    slug: "ai-caption-generator",
    name: "AI Caption Generator",
    tagline: "Write Instagram, TikTok & Facebook captions with AI — free.",
    description:
      "Free AI caption generator online: describe your post, pick a platform and a tone, and get ready-to-post captions with hashtags in seconds. No sign-up.",
    category: "AI Tools",
    keyword: "ai caption generator free",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["ai-writer", "ai-chatbot", "ai-logo-generator"],
  },
  {
    slug: "movie-tv-search",
    name: "Movie & TV Search",
    tagline: "Search movies and shows — ratings, cast, posters.",
    description:
      "Look up movies and TV shows with ratings, genres, cast, and posters. Plan your next watch or research titles for content.",
    category: "AI Tools",
    keyword: "movie tv show search",
    badge: "Media",
    badgeColor: "blue",
    api: "/api/v1/msearch",
    related: ["ai-image-generator", "website-screenshot", "qr-code-generator"],
  },
  {
    slug: "qr-code-generator",
    name: "QR Code Generator",
    tagline: "QR code generator free that doesn't expire - for Google reviews and business cards.",
    description:
      "QR code generator for Google reviews, business cards, links, text and Wi-Fi - free, no sign-up, with your logo in the middle. Static QR codes that never expire, made in your browser.",
    category: "Everyday Utilities",
    keyword: "qr code generator free that doesn't expire",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["qr-scanner", "url-encoder-decoder", "website-screenshot"],
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    tagline: "Word counter free online - words, characters and reading time.",
    description:
      "Word counter online free — paste text to count words, characters, sentences, and paragraphs, plus estimated reading time. A must-have for writers, students, and creators.",
    category: "Everyday Utilities",
    keyword: "word counter online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["case-converter", "text-to-pdf", "text-to-speech"],
  },
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    tagline: "Format, validate, and minify JSON.",
    description:
      "JSON formatter online — paste raw JSON to pretty-print it, validate it, or minify it for production. Errors are highlighted with clear messages for developers.",
    category: "Developer Tools",
    keyword: "json formatter online",
    badge: "Dev",
    badgeColor: "red",
    api: null,
    related: ["jwt-decoder", "regex-tester", "base64-encoder-decoder"],
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    tagline: "Create strong, random passwords in one click.",
    description:
      "Random password generator — generate cryptographically strong random passwords with the options you choose: length, symbols, numbers. Created locally; never sent anywhere.",
    category: "Everyday Utilities",
    keyword: "random password generator",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["qr-code-generator", "base64-encoder-decoder", "jwt-decoder"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    tagline: "Case converter free online - Sentence case, Title Case, UPPER and lower.",
    description:
      "Case converter free online: switch text to Sentence case, Title Case, UPPERCASE, lowercase, camelCase, or snake_case instantly. No sign-up, runs in your browser.",
    category: "Everyday Utilities",
    keyword: "case converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-counter", "slug-generator", "fancy-text-generator"],
  },
  {
    slug: "color-picker",
    name: "Color Picker",
    tagline: "Pick colors and copy HEX, RGB, HSL codes.",
    description:
      "Choose any color and instantly copy its HEX, RGB, and HSL values. Includes a curated palette of designer-friendly swatches.",
    category: "Everyday Utilities",
    keyword: "color picker hex",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["ai-image-generator", "text-to-image", "background-remover"],
  },
  {
    slug: "certificate-maker",
    name: "Certificate Maker",
    tagline: "Create fun novelty certificates in seconds.",
    description:
      "Design a novelty certificate with any name, title, and date — pick from 8 styles and download it as PDF, PNG, or JPG. For fun and personal use only.",
    category: "Everyday Utilities",
    keyword: "novelty certificate maker free",
    badge: "Fun",
    badgeColor: "green",
    api: "/api/v1/certificate",
    related: ["resume-builder", "text-to-pdf", "image-to-pdf"],
  },
  {
    slug: "ai-vision-chat",
    name: "AI Vision Chat",
    tagline: "Upload an image and ask AI about it.",
    description:
      "Upload any photo and ask questions about it — describe scenes, read text in images, identify objects. Powered by AI vision, free with fair-use limits.",
    category: "AI Tools",
    keyword: "ai image chat ask questions",
    badge: "AI",
    badgeColor: "purple",
    api: "/api/v1/imgchat",
    related: ["image-to-text", "ai-chatbot", "ai-image-generator"],
  },
  {
    slug: "text-to-pdf",
    name: "Text to PDF",
    tagline: "Turn styled text into a downloadable PDF.",
    description:
      "Write, paste or import text, style it with headings, lists, quotes and checklists, then fine-tune fonts, margins, headers, page numbers and watermarks — and download a clean PDF. Everything happens in your browser.",
    category: "Screenshots & PDF",
    keyword: "text to pdf converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["image-to-pdf", "merge-pdf", "wikipedia-to-pdf"],
  },
  {
    slug: "background-remover",
    name: "Background Remover",
    tagline: "Remove background from image free — right in your browser.",
    description:
      "Remove background from image free: upload a photo and erase its background with an on-device AI model. Your image never leaves your device — processing is 100% local and private.",
    category: "AI Tools",
    keyword: "remove background from image free",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["image-compressor", "image-converter", "image-upscaler"],
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    tagline: "Image compressor to 20KB: shrink JPG, PNG, and WebP to 20KB for forms and uploads — free, in your browser.",
    description:
      "Image compressor to 20KB free online: shrink JPG, PNG, and WebP images with a live quality slider and exact before/after sizes. Files stay on your device — nothing is uploaded.",
    category: "Everyday Utilities",
    keyword: "image compressor to 20kb",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["image-converter", "image-resizer", "jpg-to-webp-converter"],
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    tagline: "Convert PNG to WebP free online — no sign-up.",
    description:
      "PNG to WebP converter — convert PNG images to WebP free online in your browser. Also converts JPG and WebP in any direction. Fast, private, and no watermarks.",
    category: "Everyday Utilities",
    keyword: "png to webp converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["image-compressor", "jpg-to-webp-converter", "image-resizer"],
  },
  {
    slug: "image-resizer",
    name: "Image Resizer",
    tagline: "Resize images to exact dimensions.",
    description:
      "Set exact width and height — with aspect-ratio lock — and download your resized image. Fast, free, and fully private in-browser processing.",
    category: "Everyday Utilities",
    keyword: "resize image online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["image-compressor", "image-cropper", "image-converter"],
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    tagline: "Convert length, weight, temperature, and data.",
    description:
      "Instantly convert between metric and imperial units — length, weight, temperature, and data storage. Type a number, get every conversion at once.",
    category: "Everyday Utilities",
    keyword: "unit converter online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["percentage-calculator", "age-calculator", "emi-calculator"],
  },
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    tagline: "Merge PDF on iPhone: combine PDFs into one, in your chosen order — no app needed.",
    description:
      "Merge PDF on iPhone free: combine multiple PDF files into one document right in Safari — no app, no sign-up, nothing uploaded. Files merge in the order you choose.",
    category: "Screenshots & PDF",
    keyword: "merge pdf on iphone",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["split-pdf", "compress-pdf", "rotate-pdf"],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    tagline: "Extract pages, page ranges, or split a PDF into parts.",
    description:
      "Split a PDF into separate files: extract page ranges, split every N pages, or pick individual pages — all in your browser, free.",
    category: "Screenshots & PDF",
    keyword: "split pdf online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["merge-pdf", "rotate-pdf", "compress-pdf"],
  },
  {
    slug: "compress-pdf",
    name: "Compress PDF",
    tagline: "Shrink PDF file size by cleaning up its structure.",
    description:
      "Compress PDF online free: reduce PDF file size with honest structural compression — removes unused objects and strips metadata. Runs in your browser, no sign-up.",
    category: "Screenshots & PDF",
    keyword: "compress pdf online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["merge-pdf", "split-pdf", "image-to-pdf"],
  },
  {
    slug: "image-to-pdf",
    name: "Image to PDF",
    tagline: "Turn JPG, PNG, and WebP images into a single PDF.",
    description:
      "Scan multiple pages into one PDF: photograph pages with your phone, upload the scans, and combine them into a single PDF. Page size, orientation, and margins included — free, in your browser.",
    category: "Screenshots & PDF",
    keyword: "jpg to pdf online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["text-to-pdf", "pdf-to-jpg", "merge-pdf"],
  },
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    tagline: "Turn every PDF page into a high-quality JPG image.",
    description:
      "Convert PDF pages to JPG images in your browser. Preview every page, download individually or all at once — free, no uploads.",
    category: "Screenshots & PDF",
    keyword: "pdf to jpg converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["image-to-pdf", "pdf-to-png-converter", "image-converter"],
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    tagline: "Rotate all or selected PDF pages 90°, 180°, or 270°.",
    description:
      "Rotate PDF online free: fix sideways or upside-down pages — rotate every page or just the ones you pick, in your browser.",
    category: "Screenshots & PDF",
    keyword: "rotate pdf online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["merge-pdf", "split-pdf", "compress-pdf"],
  },
  {
    slug: "qr-scanner",
    name: "QR Code Scanner",
    tagline: "QR code scanner from image — scan a photo, screenshot or live camera, free online.",
    description:
      "Free QR code scanner from image: upload a photo or screenshot and decode the QR code instantly in your browser — private, no app, no sign-up. Live camera supported too.",
    category: "Everyday Utilities",
    keyword: "qr code scanner from image",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["qr-code-generator", "image-to-text", "image-converter"],
  },
  {
    slug: "invert-image",
    name: "Invert Image",
    tagline: "Flip any photo into its negative with one click.",
    description:
      "Invert image colors online for free. Upload a photo and flip every pixel to its opposite color — instant photo-negative effect, right in your browser.",
    category: "Everyday Utilities",
    keyword: "invert image colors online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["mirror-image", "image-cropper", "background-remover"],
  },
  {
    slug: "mirror-image",
    name: "Mirror Image",
    tagline: "Flip any photo horizontally or vertically.",
    description:
      "Mirror an image online for free. Flip photos horizontally or vertically with a live preview — great for fixing selfies and creating symmetric edits.",
    category: "Everyday Utilities",
    keyword: "mirror image online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["invert-image", "image-cropper", "image-resizer"],
  },
  {
    slug: "image-cropper",
    name: "Image Cropper",
    tagline: "Crop image online free — drag to select any size.",
    description:
      "Crop image online free: drag to select the exact area, lock aspect ratios like 1:1 or 16:9, preview live, and download the full-resolution crop. No sign-up, no upload.",
    category: "Everyday Utilities",
    keyword: "crop image online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["image-resizer", "image-compressor", "mirror-image"],
  },
  {
    slug: "text-to-image",
    name: "Text to Image",
    tagline: "Turn words into shareable typography posters.",
    description:
      "Free text to image generator. Design typography posters with custom fonts, colors, and gradients — square, landscape, or portrait — and download as PNG.",
    category: "Everyday Utilities",
    keyword: "text to image generator",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["ai-image-generator", "fancy-text-generator", "qr-code-generator"],
  },
  {
    slug: "image-to-text",
    name: "Image to Text OCR",
    tagline: "Extract editable text from any image.",
    description:
      "Image to text converter online free: upload a photo, screenshot, or scan and extract editable English text — right in your browser, no sign-up.",
    category: "Everyday Utilities",
    keyword: "image to text converter online free",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["pdf-to-word-ocr", "qr-scanner", "word-counter"],
  },
  {
    slug: "universal-downloader",
    name: "Universal Downloader",
    tagline: "Get download links for videos and audio.",
    description:
      "Free online video downloader. Paste a link from YouTube, TikTok, Instagram, Facebook, and more to get direct download links — for content you own or have the right to save.",
    category: "Everyday Utilities",
    keyword: "online video downloader",
    badge: "API",
    badgeColor: "blue",
    api: "/api/v1/alldl",
    related: ["mp4-to-mp3-converter", "video-to-gif-converter", "audio-to-text"],
  },
  {
    slug: "temp-mail",
    name: "Temporary Email",
    tagline: "Disposable inboxes for sign-ups, minus the spam.",
    description:
      "Free temporary email generator. Create a disposable address in one click and read incoming mail — receive-only, no sign-up, addresses expire automatically.",
    category: "Everyday Utilities",
    keyword: "temporary email generator",
    badge: "API",
    badgeColor: "blue",
    api: "/api/v1/mail",
    related: ["password-generator", "qr-code-generator", "word-counter"],
  },
  {
    slug: "heic-to-jpg-converter",
    name: "HEIC to JPG Converter",
    tagline: "Turn iPhone HEIC photos into JPGs that open anywhere.",
    description:
      "Free HEIC to JPG converter: convert HEIC to JPG on iPhone, iPad, Mac or desktop photos — JPGs that open on any device. Runs entirely in your browser — no uploads, no sign-up.",
    category: "Everyday Utilities",
    keyword: "heic to jpg converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["heic-to-png-converter", "jpg-to-png-converter", "image-converter"],
  },
  {
    slug: "jpg-to-png-converter",
    name: "JPG to PNG Converter",
    tagline: "Convert JPG photos to PNG with zero quality loss.",
    description:
      "Free JPG to PNG converter: change JPG photos into lossless PNG images with every pixel preserved. No uploads, no sign-up, runs in your browser.",
    category: "Everyday Utilities",
    keyword: "jpg to png converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["png-to-jpg-converter", "heic-to-jpg-converter", "image-converter"],
  },
  {
    slug: "png-to-jpg-converter",
    name: "PNG to JPG Converter",
    tagline: "Shrink PNG screenshots and graphics into lightweight JPGs.",
    description:
      "Free PNG to JPG converter: turn PNG images into compact JPGs with a quality slider and background picker for transparency. All in your browser.",
    category: "Everyday Utilities",
    keyword: "png to jpg converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["jpg-to-png-converter", "heic-to-jpg-converter", "image-converter"],
  },
  {
    slug: "webp-to-jpg-converter",
    name: "WebP to JPG Converter",
    tagline: "Convert WebP images to JPG for maximum compatibility.",
    description:
      "Free WebP to JPG converter: change modern WebP images into universally compatible JPGs. Runs 100% in your browser — no uploads.",
    category: "Everyday Utilities",
    keyword: "webp to jpg converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["jpg-to-webp-converter", "png-to-jpg-converter", "image-converter"],
  },
  {
    slug: "jpg-to-webp-converter",
    name: "JPG to WebP Converter",
    tagline: "Convert JPGs to modern WebP files that load faster.",
    description:
      "Free JPG to WebP converter: shrink JPG photos into smaller, faster-loading WebP images with a quality slider. Private, in-browser, no sign-up.",
    category: "Everyday Utilities",
    keyword: "jpg to webp converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["webp-to-jpg-converter", "image-compressor", "image-converter"],
  },
  {
    slug: "avif-to-jpg-converter",
    name: "AVIF to JPG Converter",
    tagline: "Convert next-gen AVIF images to JPGs that open everywhere.",
    description:
      "Free AVIF to JPG converter: change AVIF images into universally supported JPGs using your browser's own decoder. No uploads, no sign-up.",
    category: "Everyday Utilities",
    keyword: "avif to jpg converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["webp-to-jpg-converter", "png-to-jpg-converter", "image-converter"],
  },
  {
    slug: "svg-to-png-converter",
    name: "SVG to PNG Converter",
    tagline: "Rasterize SVG vectors into crisp PNGs at any size.",
    description:
      "Free SVG to PNG converter: turn vector SVG files into sharp PNG images at sizes up to 4096 px. Transparency preserved, runs in your browser.",
    category: "Everyday Utilities",
    keyword: "svg to png converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["png-to-svg-converter", "image-converter", "jpg-to-png-converter"],
  },
  {
    slug: "pdf-to-png-converter",
    name: "PDF to PNG Converter",
    tagline: "Export every PDF page as a sharp, high-quality PNG.",
    description:
      "Free PDF to PNG converter: render each PDF page as a PNG image at up to 300 DPI. Everything happens in your browser — no uploads.",
    category: "Screenshots & PDF",
    keyword: "pdf to png converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["pdf-to-jpg", "pdf-to-word-converter", "png-to-jpg-converter"],
  },
  {
    slug: "image-upscaler",
    name: "AI Image Upscaler",
    tagline: "Upscale image online free — enlarge photos 2x with AI, sharper and cleaner, right in your browser.",
    description:
      "Upscale image online free: enlarge photos 2x with the ESRGAN neural network. Free, private, runs entirely in your browser — no uploads, no sign-up, no watermark.",
    category: "AI Tools",
    keyword: "upscale image online free",
    badge: "AI",
    badgeColor: "purple",
    api: null,
    related: ["image-compressor", "image-converter", "background-remover"],
  },
  {
    slug: "mp4-to-mp3-converter",
    name: "MP4 to MP3 Converter",
    tagline: "Pull the audio out of any video as an MP3 — right in your browser.",
    description:
      "Convert MP4 to MP3 online free: extract audio from video in your browser with ffmpeg. Choose 128–320 kbps quality. No uploads, fully private.",
    category: "Everyday Utilities",
    keyword: "mp4 to mp3 converter online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["video-to-gif-converter", "audio-to-text", "video-converter"],
  },
  {
    slug: "video-to-gif-converter",
    name: "Video to GIF Converter",
    tagline: "Video to GIF converter free no sign up: turn any video clip into a looping GIF — pick the moment, set the quality.",
    description:
      "Video to GIF converter free no sign up: make GIFs from MP4, WebM, or MOV in your browser. Choose start time, length, fps, and size. No uploads, no account, fully private.",
    category: "Everyday Utilities",
    keyword: "video to gif converter free no sign up",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["gif-to-mp4-converter", "video-trimmer", "video-converter"],
  },
  {
    slug: "video-trimmer",
    name: "Video Trimmer",
    tagline: "Cut out the part you want — frame-accurate trims, exported as MP4.",
    description:
      "Trim video online free: cut MP4, WebM, or MOV clips in your browser with frame-accurate precision. Export as MP4 (H.264 + AAC). No uploads, fully private.",
    category: "Everyday Utilities",
    keyword: "trim video online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["video-converter", "mp4-to-mp3-converter", "video-to-gif-converter"],
  },
  {
    slug: "video-converter",
    name: "Video Converter",
    tagline: "Turn MOV, MKV, and WebM into MP4 that plays everywhere.",
    description:
      "Video converter online free: convert MOV, MKV, WebM, and AVI to MP4 (H.264 + AAC) in your browser. Fast remux when possible, re-encode fallback. No uploads.",
    category: "Everyday Utilities",
    keyword: "video converter online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["video-trimmer", "mp4-to-mp3-converter", "video-to-gif-converter"],
  },
  {
    slug: "audio-to-mp3",
    name: "Audio to MP3 Converter",
    tagline: "Turn WAV, FLAC, M4A, and OGG into MP3 — in your browser.",
    description:
      "Convert audio to MP3 free: convert WAV, FLAC, M4A, and OGG to MP3 with the LAME encoder. Choose 96–320 kbps. Runs in your browser, fully private.",
    category: "Audio & Speech",
    keyword: "ogg to mp3 converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["mp4-to-mp3-converter", "audio-to-text", "text-to-speech"],
  },
  {
    slug: "base64-encoder-decoder",
    name: "Base64 Encoder & Decoder",
    tagline: "Turn images into Base64 data URIs, encode text to Base64, or decode it back.",
    description:
      "Free image to Base64 converter online: convert JPG, PNG, WebP or any image to a Base64 data URI, or encode and decode text — instant and private in your browser.",
    category: "Developer Tools",
    keyword: "image to base64 converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["url-encoder-decoder", "json-formatter", "jwt-decoder"],
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder & Decoder",
    tagline: "Encode or decode URLs and query strings in two modes.",
    description:
      "Free URL encoder and decoder online: percent-encode URLs and query parameters or decode them back — with full-URL and component modes, instant in your browser.",
    category: "Developer Tools",
    keyword: "url encode decode online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["base64-encoder-decoder", "html-encoder-decoder", "json-formatter"],
  },
  {
    slug: "html-encoder-decoder",
    name: "HTML Encoder & Decoder",
    tagline: "Free HTML encoder and decoder online: convert HTML to entities and back.",
    description:
      "Free HTML entity encoder and decoder online: escape < > & &#34; ' for safe display or decode named and numeric entities — instant in your browser.",
    category: "Developer Tools",
    keyword: "html encoder decoder online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["markdown-to-html-converter", "html-to-markdown-converter", "base64-encoder-decoder"],
  },
  {
    slug: "unix-timestamp-converter",
    name: "Unix Timestamp Converter",
    tagline: "Turn epoch timestamps into dates and dates into timestamps.",
    description:
      "Free Unix timestamp converter: epoch to human date and back, with a live current-timestamp ticker, automatic second/millisecond detection, and UTC + local time.",
    category: "Developer Tools",
    keyword: "unix timestamp converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["json-formatter", "url-encoder-decoder", "base64-encoder-decoder"],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    tagline: "Placeholder text by paragraphs, sentences, or words — one click.",
    description:
      "Free lorem ipsum generator online: generate placeholder text by paragraphs, sentences, or words with one-click copy — instant, no sign-up.",
    category: "Developer Tools",
    keyword: "lorem ipsum generator",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-counter", "case-converter", "text-to-pdf"],
  },
  {
    slug: "slug-generator",
    name: "URL Slug Generator",
    tagline: "Turn any headline into a clean, SEO-friendly URL slug.",
    description:
      "Free URL slug generator: paste a title and get a clean hyphenated slug as you type — with underscore option and length limit, instant in your browser.",
    category: "Developer Tools",
    keyword: "url slug generator",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["url-encoder-decoder", "word-counter", "case-converter"],
  },
  {
    slug: "markdown-to-html-converter",
    name: "Markdown to HTML Converter",
    tagline: "Write Markdown, get clean HTML with a live preview.",
    description:
      "Free Markdown to HTML converter online: live preview plus one-click HTML copy — headings, lists, links, code blocks, and blockquotes, all in your browser.",
    category: "Developer Tools",
    keyword: "markdown to html converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["html-to-markdown-converter", "json-formatter", "base64-encoder-decoder"],
  },
  {
    slug: "html-to-markdown-converter",
    name: "HTML to Markdown Converter",
    tagline: "Turn messy HTML into clean, readable Markdown.",
    description:
      "Free HTML to Markdown converter online: live conversion of headings, links, lists, code, and formatting — runs in your browser, no sign-up.",
    category: "Developer Tools",
    keyword: "html to markdown converter",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["markdown-to-html-converter", "json-formatter", "base64-encoder-decoder"],
  },
  {
    slug: "pdf-to-word-converter",
    name: "PDF to Word Converter",
    tagline: "PDF to editable Word converter - free, no sign-up.",
    description:
      "PDF to editable Word converter free, no sign-up: turn a PDF into an editable .docx document right in your browser. Private and fast, no upload to a server.",
    category: "Screenshots & PDF",
    keyword: "pdf to word converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-to-pdf-converter", "text-to-pdf", "pdf-to-jpg"],
  },
  {
    slug: "word-to-pdf-converter",
    name: "Word to PDF Converter",
    tagline: "Turn any .docx into a PDF with your browser's print engine.",
    description:
      "Convert Word to PDF online for free: render your .docx in the browser and save it as PDF via print. Private, fast, no sign-up.",
    category: "Screenshots & PDF",
    keyword: "word to pdf converter online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["pdf-to-word-converter", "text-to-pdf", "pdf-to-jpg"],
  },
  {
    slug: "word-to-jpg-converter",
    name: "Word to JPG Converter",
    tagline: "Turn every page of a .docx into a shareable JPG image.",
    description:
      "Convert Word to JPG online for free: render each .docx page as a crisp image in your browser. Choose quality, download individually. No sign-up.",
    category: "Screenshots & PDF",
    keyword: "word to jpg converter online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-to-pdf-converter", "pdf-to-jpg", "image-converter"],
  },
  {
    slug: "excel-to-pdf-converter",
    name: "Excel to PDF Converter",
    tagline: "Turn spreadsheet sheets into clean, printable PDFs.",
    description:
      "Excel to PDF converter free online: read .xlsx/.xls/.csv in your browser and save sheets as PDF via print. Private, fast, no sign-up.",
    category: "Screenshots & PDF",
    keyword: "excel to pdf converter free online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-to-pdf-converter", "pdf-to-word-converter", "excel-to-jpg-converter"],
  },
  {
    slug: "excel-to-jpg-converter",
    name: "Excel to JPG Converter",
    tagline: "Turn spreadsheet sheets into shareable JPG images.",
    description:
      "Convert Excel to JPG online for free: capture .xlsx/.xls/.csv sheets as crisp images in your browser. Quality control, no sign-up.",
    category: "Screenshots & PDF",
    keyword: "excel to jpg converter online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["excel-to-pdf-converter", "word-to-jpg-converter", "pdf-to-jpg"],
  },
  {
    slug: "video-compressor",
    name: "Video Compressor",
    tagline: "MP4 compressor for Discord — reduce video size online free and fit Discord's 10 MB upload limit, in your browser.",
    description:
      "MP4 compressor for Discord — reduce video size online free in your browser and shrink a video under Discord's 10 MB free upload limit. MP4, WebM, MOV in; smaller H.264 MP4 out. No sign-up, no watermark.",
    category: "Everyday Utilities",
    keyword: "mp4 compressor for discord",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["video-converter", "video-trimmer", "video-to-gif-converter"],
  },
  {
    slug: "gif-to-mp4-converter",
    name: "GIF to MP4 Converter",
    tagline: "Turn heavy GIFs into tiny MP4 videos — free, in your browser.",
    description:
      "Free online GIF to MP4 converter: turn animated GIFs into small, compatible MP4 videos in your browser. No upload, no sign-up, no watermark.",
    category: "Everyday Utilities",
    keyword: "gif to mp4",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["video-to-gif-converter", "mp4-to-mp3-converter", "video-converter"],
  },
  {
    slug: "png-to-svg-converter",
    name: "PNG to SVG Converter",
    tagline: "Vectorize logos and icons — PNG to clean, scalable SVG.",
    description:
      "Free online PNG to SVG converter: trace logos, icons and line art into scalable vectors in your browser. No upload, no sign-up. Not for photos.",
    category: "Everyday Utilities",
    keyword: "png to svg",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["svg-to-png-converter", "png-to-jpg-converter", "image-converter"],
  },
  {
    slug: "tiff-to-jpg-converter",
    name: "TIFF to JPG Converter",
    tagline: "Turn TIFF scans and photos into shareable JPGs — even multi-page.",
    description:
      "Free online TIFF to JPG converter: turn .tif/.tiff scans (even multi-page) into shareable JPGs in your browser. No upload, no sign-up.",
    category: "Everyday Utilities",
    keyword: "tiff to jpg",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["jpg-to-png-converter", "png-to-jpg-converter", "image-converter"],
  },
  {
    slug: "heic-to-png-converter",
    name: "HEIC to PNG Converter",
    tagline: "Open iPhone HEIC photos anywhere — as lossless PNGs.",
    description:
      "Free online HEIC to PNG converter: turn iPhone .heic photos into lossless, universally-compatible PNGs in your browser. No upload, no sign-up.",
    category: "Everyday Utilities",
    keyword: "heic to png",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["heic-to-jpg-converter", "png-to-jpg-converter", "image-converter"],
  },
  {
    slug: "pdf-to-word-ocr",
    name: "PDF to Word (OCR)",
    tagline: "Scanned PDF to Word converter free — OCR turns scans into editable Word, in your browser.",
    description:
      "Scanned PDF to Word converter free: OCR turns scanned pages into a real editable .docx — free, private, and 100% in your browser. No sign-up, no upload.",
    category: "Screenshots & PDF",
    keyword: "scanned pdf to word converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["pdf-to-word-converter", "image-to-text", "text-to-pdf"],
  },
  {
    slug: "mp3-to-wav-converter",
    name: "MP3 to WAV Converter",
    tagline: "Turn MP3 audio into uncompressed WAV — in your browser.",
    description:
      "MP3 to WAV converter free online: convert MP3 to uncompressed WAV (16-bit PCM) for editing, sampling, and CD burning. Runs 100% in your browser — no uploads, no sign-up.",
    category: "Audio & Speech",
    keyword: "mp3 to wav converter free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["audio-cutter", "mp4-to-mp3-converter", "audio-to-mp3"],
  },
  {
    slug: "mkv-to-mp4-converter",
    name: "MKV to MP4 Converter",
    tagline: "Turn MKV video into universal MP4 — in your browser.",
    description:
      "Convert MKV to MP4 free: remux MKV to MP4 instantly when possible, re-encode to H.264 + AAC when needed. Runs 100% in your browser — no uploads.",
    category: "Everyday Utilities",
    keyword: "convert mkv to mp4 free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["mov-to-mp4-converter", "video-compressor", "video-converter"],
  },
  {
    slug: "mov-to-mp4-converter",
    name: "MOV to MP4 Converter",
    tagline: "Turn MOV video — including iPhone clips — into MP4.",
    description:
      "MOV to MP4 converter online free: perfect for iPhone videos. Remux MOV to MP4 instantly when possible, re-encode to H.264 + AAC when needed. 100% in-browser.",
    category: "Everyday Utilities",
    keyword: "mov to mp4 converter online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["video-compressor", "video-converter", "video-trimmer"],
  },
  {
    slug: "fancy-text-generator",
    name: "Fancy Text Generator",
    tagline: "Fancy text generator copy and paste: stylish Unicode fonts for bios, captions, and names.",
    description:
      "Fancy text generator copy and paste — type once, get 12 stylish Unicode fonts — bold, italic, script, monospace, fraktur and more. Copy-paste ready for Instagram bios, TikTok names, and WhatsApp. 100% in-browser.",
    category: "Everyday Utilities",
    keyword: "fancy text generator copy and paste",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-counter", "case-converter", "qr-code-generator"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    tagline: "Your exact age in years, months, and days.",
    description:
      "Age calculator by date of birth — enter your birthdate for your exact age in years, months, and days, plus total days lived, next birthday countdown, and day of week born. 100% in-browser, private.",
    category: "Everyday Utilities",
    keyword: "age calculator by date of birth",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["bmi-calculator", "percentage-calculator", "unit-converter"],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    tagline: "Check your Body Mass Index instantly.",
    description:
      "BMI calculator online — free: enter height and weight (metric or imperial) for your Body Mass Index with color-coded WHO category — underweight, normal, overweight, or obese. 100% in-browser, private.",
    category: "Everyday Utilities",
    keyword: "bmi calculator online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["age-calculator", "percentage-calculator", "unit-converter"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    tagline: "X% of Y, percent change, and more — instantly.",
    description:
      "Percentage calculator online: find X% of Y, what percent one number is of another, and percent increase or decrease between two values. Free, instant answers, 100% in-browser.",
    category: "Everyday Utilities",
    keyword: "percentage calculator online",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["unit-converter", "age-calculator", "bmi-calculator"],
  },
  {
    slug: "resume-builder",
    name: "Resume Builder",
    tagline: "Build a clean, professional resume in minutes — free.",
    description:
      "Resume builder free, no sign-up: fill in your details and get a clean, professional resume with live preview. Download as PDF. 100% in-browser, private.",
    category: "Everyday Utilities",
    keyword: "resume builder free no sign up",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["text-to-pdf", "certificate-maker", "word-counter"],
  },
  {
    slug: "invoice-generator",
    name: "Invoice Generator",
    tagline: "Make tax invoices, quotes & receipts online — free, no sign-up.",
    description:
      "Invoice generator online free — make a tax invoice (GST), quote, estimate or receipt in minutes, no sign-up. Add your logo, discounts and payment details, then download a free invoice template as PDF. 100% in-browser.",
    category: "Everyday Utilities",
    keyword: "invoice generator online free",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["percentage-calculator", "text-to-pdf", "unit-converter"],
  },
  {
    slug: "audio-cutter",
    name: "Audio Cutter",
    tagline: "Trim audio online free, no sign up — MP3 and audio files trimmed in your browser.",
    description:
      "Trim audio online free, no sign up: upload an audio file, pick start and end points, and export the trimmed clip as MP3. Runs in your browser with no upload, no account.",
    category: "Audio & Speech",
    keyword: "trim audio online free no sign up",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["audio-to-mp3", "video-trimmer", "mp4-to-mp3-converter"],
  },
  {
    slug: "grammar-checker",
    name: "Grammar Checker",
    tagline: "Check grammar and spelling free — no sign-up.",
    description:
      "Grammar checker free, no sign-up: paste your text and get grammar and spelling suggestions with one-click fixes. Checking uses LanguageTool's free public API; your text is sent to LanguageTool for checking and not stored by YATools.",
    category: "Everyday Utilities",
    keyword: "grammar checker free no sign up",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["word-counter", "ai-writer", "case-converter"],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    tagline: "Test regular expressions live, with match highlighting.",
    description:
      "Regex tester online free: test regular expressions against sample text with live match highlighting, match count, and capture-group display. 100% in-browser, private.",
    category: "Developer Tools",
    keyword: "regex tester online free",
    badge: "Free",
    badgeColor: "blue",
    api: null,
    related: ["json-formatter", "base64-encoder-decoder", "url-encoder-decoder"],
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    tagline: "Decode any JSON Web Token instantly — free.",
    description:
      "JWT decoder online: paste a JSON Web Token to see its decoded header and payload. The signature is not verified — this tool only decodes. 100% in-browser, private.",
    category: "Developer Tools",
    keyword: "jwt decoder online",
    badge: "Free",
    badgeColor: "blue",
    api: null,
    related: ["base64-encoder-decoder", "json-formatter", "unix-timestamp-converter"],
  },
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    tagline: "Monthly loan payments in any currency — free.",
    description:
      "EMI calculator: work out your monthly loan payment (EMI), total interest, and total payable from loan amount, interest rate, and tenure. Pick any currency — USD, PKR, INR, EUR, GBP and more. 100% in-browser.",
    category: "Everyday Utilities",
    keyword: "emi calculator",
    badge: "Free",
    badgeColor: "green",
    api: null,
    related: ["percentage-calculator", "invoice-generator", "unit-converter"],
  },
];

/** Yasir top order 2026-12-13: homepage, footer, search, related. */
export const TOP_TOOL_SLUGS = ["text-to-speech", "ai-code-generator", "run-code-online", "ai-chatbot", "website-screenshot", "ai-writer", "ai-caption-generator", "ai-image-generator", "invoice-generator", "background-remover", "image-to-text", "urdu-handwriting", "qr-code-generator", "certificate-maker", "image-to-pdf", "merge-pdf", "compress-pdf", "image-compressor", "pdf-to-word-converter", "word-counter", "video-trimmer"];
export const topToolRank = (slug: string) => { const i = TOP_TOOL_SLUGS.indexOf(slug); return i === -1 ? 999 : i; };
export const sortByTopTools = <T extends { slug: string }>(list: T[]): T[] => [...list].sort((a,b)=>topToolRank(a.slug)-topToolRank(b.slug));
export const toolBySlug = (slug: string): ToolDef | undefined =>
  TOOLS.find((t) => t.slug === slug);

export const USE_CASES = [
  {
    slug: "website-screenshots-for-client-reports",
    title: "Website Screenshots for Client Reports",
    description:
      "How freelancers and agencies capture pixel-perfect website screenshots for client reports in seconds.",
    keyword: "website screenshot for client report",
  },
  {
    slug: "whatsapp-voice-note-to-text",
    title: "Convert WhatsApp Voice Notes to Text",
    description:
      "Turn long WhatsApp voice notes into readable, searchable text you can skim, quote, and save.",
    keyword: "whatsapp voice note to text",
  },
  {
    slug: "urdu-text-to-voice-for-creators",
    title: "Urdu Text to Voice for Content Creators",
    description:
      "How Pakistani creators generate Urdu voiceovers for videos without recording a single line.",
    keyword: "urdu text to voice",
  },
  {
    slug: "wikipedia-to-pdf-for-students",
    title: "Wikipedia to PDF for Students",
    description:
      "Build offline study packs by converting Wikipedia articles into clean, printable PDFs.",
    keyword: "wikipedia to pdf for studying",
  },
] as const;

/** Standard metadata builder: unique title/description + canonical + OG/Twitter. */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE.url}${opts.path}`;
  // Brand SEO: every page carries YATools brand keywords so Google associates
  // the brand name with all site content. Dedupe to avoid repeats.
  // Include case variations (yatools, YATools, YAtools) for broader matching.
  const brandKeywords = ["yatools", "YATools", "YAtools", "yatools free tools"];
  const keywords = [...brandKeywords, ...(opts.keywords ?? [])];
  const uniqueKeywords = [...new Set(keywords)];
  return {
    title: opts.title,
    description: opts.description,
    keywords: uniqueKeywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: SITE.name,
      type: "website",
      images: [{ url: `${SITE.url}/og-image.jpg`, width: 1200, height: 630, alt: "YATools — 100 free online tools and AI GPTs" }],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [`${SITE.url}/og-image.jpg`],
    },
  };
}

/** JSON-LD helpers (rendered via <script type="application/ld+json">). */
export function orgJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    logo: "https://yatools.vegevista.pk/og-image.jpg",
  };
}

/** Generic WebApplication JSON-LD (AI GPT pages, compiler, hubs). */
export function webApplicationJsonLd(opts: { name: string; path: string; description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${opts.name} — ${SITE.name}`,
    url: `${SITE.url}${opts.path}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: opts.description,
  };
}

export function webAppJsonLd(tool: ToolDef) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${tool.name} — ${SITE.name}`,
    url: `${SITE.url}/tools/${tool.slug}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: tool.description,
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}
