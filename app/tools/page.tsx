import { SITE, pageMeta, faqJsonLd } from "@/lib/site";
import { ALL_TOOLS, ALL_TOOLS_COUNT } from "@/lib/all-tools";
import { JsonLd } from "./tool-parts";
import Breadcrumbs from "@/components/Breadcrumbs";
import SectionHead from "@/components/SectionHead";
import ToolCard from "@/components/ToolCard";

/* /tools hub: every tool + AI GPT in one indexable list.
   Also the real target of the "Tools" breadcrumb crumb used across
   tool pages (previously a 404). */

export const metadata = pageMeta({
  title: "All Free Online Tools — PDF, Image, AI & More | YATools",
  description:
    "Browse all free YATools online tools in one place: text to speech, AI code generator, merge PDF, image compressor, QR code generator, background remover and AI GPT assistants. No sign-up.",
  path: "/tools",
  keywords: [
    "free online tools",
    "all free tools online",
    "yatools tools",
    "text to speech free",
    "ai code generator free",
    "merge pdf online free",
    "image compressor online free",
  ],
});

const faqs = [
  {
    q: "Are all YATools tools really free?",
    a: "Yes. Every tool and AI GPT assistant listed here is free with no sign-up, no card and no watermark. Most tools run entirely in your browser, so your files never leave your device.",
  },
  {
    q: "Which tools do people use most?",
    a: "Text to Speech, the AI Code Generator and the AI GPT assistants lead, followed by Website Screenshot, AI Writer, AI Caption Generator, AI Image Generator, Invoice Generator, Background Remover, Image to Text and the QR Code Generator.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. Everything runs in your browser on mobile or desktop — open a tool, use it, and download the result.",
  },
];

export default function ToolsHubPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "All Free Online Tools — YATools",
    description: metadata.description,
    url: `${SITE.url}/tools`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: ALL_TOOLS.length,
      itemListElement: ALL_TOOLS.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.name,
        description: t.tagline,
        url: `${SITE.url}${t.href ?? `/tools/${t.slug}`}`,
      })),
    },
  };

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={collectionJsonLd} />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
          ]}
        />
        <h1
          className="m-0 mb-4"
          style={{
            color: "var(--text)",
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          All Free Online Tools
        </h1>
        <div className="mb-10" style={{ maxWidth: "62ch", color: "var(--text2)" }}>
          <p className="m-0 mb-4 text-[1.02rem] leading-relaxed">
            Every YATools tool in one place — {ALL_TOOLS_COUNT} free online tools and AI GPT
            assistants for PDFs, images, audio, video, QR codes, calculators and AI writing,
            coding and chat. No sign-up, no installs, no watermarks.
          </p>
          <p className="m-0 mb-4 text-[1.02rem] leading-relaxed">
            Start with the most used: <a href="/tools/text-to-speech"><strong>Text to Speech</strong></a>,{" "}
            <a href="/tools/ai-code-generator"><strong>AI Code Generator</strong></a>,{" "}
            <a href="/tools/merge-pdf"><strong>Merge PDF</strong></a>,{" "}
            <a href="/tools/image-compressor"><strong>Image Compressor</strong></a> and{" "}
            <a href="/tools/qr-code-generator"><strong>QR Code Generator</strong></a> — or browse
            the full list below.
          </p>
        </div>
        <div className="mb-12">
          <SectionHead
            eyebrow="Browse tools"
            title="All tools & AI GPTs"
            sub={`${ALL_TOOLS_COUNT} free tools — most run entirely in your browser.`}
          />
          <div className="tool-grid">
            {ALL_TOOLS.map((t) => (
              <ToolCard key={t.href ?? t.slug} tool={t} />
            ))}
          </div>
        </div>
        <div className="mb-12" style={{ maxWidth: 760 }}>
          <SectionHead eyebrow="Questions" title="Frequently asked questions" />
          {faqs.map((f) => (
            <div key={f.q} className="mb-4">
              <h3 className="font-bold">{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
