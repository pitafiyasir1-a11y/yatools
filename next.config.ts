import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No remote image optimization needed; binaries stream through our own routes.
  async redirects() {
    return [
      // The Urdu version of the site was removed (2026-10-06); keep no dead ends.
      { source: "/ur", destination: "/", permanent: true },
      { source: "/ur/:path*", destination: "/", permanent: true },
      // Phantom blog slugs sitting in Google's discovered queue (found
      // 2026-10-22): these URLs 404 but match our tool-slug pattern, so
      // send them to the real posts instead of wasting the discovery.
      { source: "/blog/pdf-to-word-converter", destination: "/blog/pdf-to-word", permanent: true },
      { source: "/blog/word-to-pdf-converter", destination: "/blog/word-to-pdf", permanent: true },
      { source: "/blog/excel-to-pdf-converter", destination: "/blog/excel-to-pdf", permanent: true },
      // P3 merges (2026-12-03): the X-to-MP3 cluster now lives on the single
      // Audio to MP3 converter, which already accepted WAV, FLAC and M4A.
      { source: "/tools/wav-to-mp3-converter", destination: "/tools/audio-to-mp3", permanent: true },
      { source: "/tools/flac-to-mp3-converter", destination: "/tools/audio-to-mp3", permanent: true },
      { source: "/tools/m4a-to-mp3-converter", destination: "/tools/audio-to-mp3", permanent: true },
      // P3 post merges (2026-12-03): remove.bg shutdown + alternatives folded
      // into the background-removal guide; the 200KB method folded into the
      // image-compression guide.
      { source: "/blog/removebg-vs-free-alternatives", destination: "/blog/remove-image-background-free", permanent: true },
      { source: "/blog/remove-bg-shutting-down-alternative", destination: "/blog/remove-image-background-free", permanent: true },
      { source: "/blog/compress-jpg-to-200kb", destination: "/blog/compress-images-without-losing-quality", permanent: true },
      // /sitemap.xml is where everyone looks first — send it to the real index.
      { source: "/sitemap.xml", destination: "/sitemap-index.xml", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Block MIME-type sniffing attacks.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // This site is never meant to be iframed by third parties.
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Don't leak full URLs to other sites on navigation.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // The private blog studio: never index it, but don't advertise its
        // path in robots.txt either. Unlinked + password-gated + noindex.
        source: "/site-studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/site-studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
