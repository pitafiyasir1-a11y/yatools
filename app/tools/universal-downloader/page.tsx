import UniversalDownloaderClient from "./ToolClient";
import {
  Breadcrumbs,
  ToolHero,
  Steps,
  FaqList,
  RelatedTools,
  PrivacyNote,
  SectionHead,
  ApiCta,
  JsonLd,
} from "../tool-parts";
import {
  pageMeta,
  faqJsonLd,
  webAppJsonLd,
  breadcrumbJsonLd,
  type ToolDef,
  SITE,
} from "@/lib/site";

const tool: ToolDef = {
  slug: "universal-downloader",
  name: "Universal Downloader",
  tagline: "Paste a video or audio link and get direct download links — for content you own or have the right to save.",
  description:
    "Free online video downloader. Paste a link from YouTube, TikTok, Instagram, Facebook, and more to get direct download links — for content you own or have the right to save.",
  category: "Everyday Utilities",
  keyword: "online video downloader",
  badge: "API",
  badgeColor: "blue",
  api: "/api/v1/alldl",
  related: ["mp4-to-mp3-converter", "video-to-gif-converter", "audio-to-text"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Online Video Downloader — YATools",
    url: `${SITE.url}/tools/universal-downloader`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Get download links for videos and audio free online — paste a link from YouTube, TikTok, Instagram, and more. For content you own or have rights to. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Online Video Downloader - Save Videos & Audio Free",
  description:
    "Get download links for videos and audio free online — paste a link from YouTube, TikTok, Instagram, and more. For content you own or have rights to. Try it now!",
  path: "/tools/universal-downloader",
  keywords: [
    "online video downloader",
    "video downloader",
    "download videos online",
    "save video",
    "universal downloader",
  ],
});

const faqs = [
  {
    q: "Which sites does this work with?",
    a: "The service reports support for YouTube, TikTok, Instagram, Facebook, Snapchat, SoundCloud, Reddit, Twitter, Douyin, SnackVideo, and CapCut. Support varies per site and can change without notice — if a link returns nothing, that platform or video isn't currently supported.",
  },
  {
    q: "Is it legal to download videos?",
    a: "It depends on the content and the platform. Only download videos you own, that are explicitly free to download, or that you have permission to save. Many platforms prohibit downloading in their Terms of Service, and most videos are protected by copyright. When in doubt, don't download.",
  },
  {
    q: "Why did I get 'unsupported platform'?",
    a: "The service checks the link you pasted and only handles platforms it knows how to process. Private videos, login-walled content, live streams, and brand-new platform layouts often fail — that's the service being honest rather than giving you a broken file.",
  },
  {
    q: "Is there a daily limit?",
    a: "Yes — 10 lookups per day per visitor. Downloading is bandwidth-heavy on the provider's side, so the cap keeps the free service running for everyone. If you hit the cap, come back tomorrow rather than retrying the same link.",
  },
  {
    q: "Can I download just the audio from a video?",
    a: "Yes, when the provider returns one — the results include separate audio download links alongside the video quality options, so you can save the soundtrack without the picture. If no audio link appears for a post, the provider didn't return one for it.",
  },
  {
    q: "Do the download links expire?",
    a: "Yes, they can. The links come from the provider and may go dead after a while, so download promptly. If a link stops working, paste the original URL again to fetch fresh ones — as long as you still have lookups left in your daily 10.",
  },
  {
    q: "Do you store the links I fetch?",
    a: "No. Lookups go through our proxy to the provider and aren't saved. We do not log the URLs you paste, and the download links themselves come from the provider, not from us.",
  },

];

export default function UniversalDownloaderPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Universal Downloader", path: "/tools/universal-downloader" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Universal Downloader" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Universal <em>Downloader</em> Online
            </>
          }
          tagline="A free online video downloader: paste a link from YouTube, TikTok, Instagram, or Facebook and get direct download links."
        />

        <UniversalDownloaderClient />
        <PrivacyNote>
          Lookups pass through our proxy to the download provider and are never stored. We do
          not log the URLs you paste.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Online Video Downloader</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A universal downloader fetches direct download links for videos and audio from links you paste in. Drop a URL from YouTube, TikTok, Instagram, Facebook, Snapchat, SoundCloud, Reddit, Twitter, Douyin, SnackVideo, or CapCut into this free online tool and our proxy asks the download provider for the available files — usually several video quality options, plus separate audio links when the provider returns them. It is built for saving your own uploads and keeping offline copies of freely licensed material for travel and study.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An important boundary, stated plainly: only download content you own or have the right to save. Ripping copyrighted music, movies, or creators&apos; work without permission violates their rights and platform terms — this tool is built for your own content and openly licensed media, not piracy. Availability varies by platform and link type: private videos, login-walled content, and live streams won&apos;t work, and if you see an unsupported-platform message, that source cannot be fetched. Lookups are capped at 10 per day per visitor, the links can expire so download promptly, and nothing you paste is ever stored or logged.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if all you need is the sound from a video you already have saved on your device, don&apos;t spend one of your 10 daily lookups re-fetching it — pull the audio out locally with the <a href="/tools/mp4-to-mp3-converter">MP4 to MP3 Converter</a> instead. And if the video is private or behind a login, this tool cannot reach it at all; ask the owner for the file rather than retrying the link. Browse the rest of the video workflow on the <a href="/video-tools">video tools hub</a>.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>fetch</em></>}
          sub="Straightforward limits, stated plainly."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Platforms",
              d: "YouTube, TikTok, Instagram, Facebook, Snapchat, SoundCloud, Reddit, Twitter, Douyin, SnackVideo, and CapCut — as reported by the service. Support varies per site and can change without notice.",
            },
            {
              t: "Daily limit",
              d: "10 lookups per day per visitor. The cap keeps the free service running for everyone; if you hit it, come back tomorrow.",
            },
            {
              t: "What you get",
              d: "Direct download links in the video qualities the provider returns, plus separate audio links when available. Filenames come from the media title.",
            },
            {
              t: "Links expire",
              d: "Download links come from the provider and may go dead — download promptly or paste the URL again for fresh ones. Nothing is stored on our side.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>download link</em></>} />
        <Steps
          steps={[
            {
              title: "Paste a link",
              text: "Copy the page URL of a video or audio post from a supported platform and paste it into the box above.",
            },
            {
              title: "Fetch the files",
              text: "Our proxy asks the download service for available files. You'll see every direct link it returns — usually several quality options, plus audio links when available.",
            },
            {
              title: "Save the file",
              text: "Open a link in a new tab and save it from there. Links can expire, so download promptly or fetch fresh ones.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When saving a copy is <em>legitimate</em></>}
          sub="Your own content, saved your way."
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "A creator's lost original",
              d: "A TikTok creator deleted the original clip from her phone after posting. She pastes her own video's link, downloads the file back, and re-edits it into a compilation — no re-shoot needed.",
            },
            {
              t: "Offline viewing on a flight",
              d: "A traveller saves his own YouTube upload to his laptop before a long flight with no Wi-Fi, so he can show the video at a meeting on arrival instead of hoping for airport internet.",
            },
            {
              t: "A musician's own track",
              d: "An independent musician uploaded a demo to SoundCloud from a borrowed laptop and never kept the file. He fetches the audio link for his own track and archives it with his masters.",
            },
            {
              t: "A teacher's licensed lecture",
              d: "A teacher finds a Creative Commons lecture on YouTube for a class with unreliable internet. She downloads the openly licensed video, plays it offline in the classroom, and credits the creator on the slide.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Downloader <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["mp4-to-mp3-converter", "video-to-gif-converter", "audio-to-text"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
