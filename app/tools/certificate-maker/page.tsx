import CertificateMakerClient from "./ToolClient";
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
  toolBySlug,
  SITE,
} from "@/lib/site";

const tool = toolBySlug("certificate-maker")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Novelty Certificate Maker — YATools",
    url: `${SITE.url}/tools/certificate-maker`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Create fun novelty certificates free online — add a name, achievement, and date, pick from 8 styles, download as PDF, PNG, or JPG. Unlimited and instant. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Novelty Certificate Maker - Create Fun Awards Free Online",
  description:
    "Create fun novelty certificates free online — add a name, achievement, and date, pick from 8 styles, download as PDF, PNG, or JPG. Unlimited and instant. Try now!",
  path: "/tools/certificate-maker",
  keywords: [
    "certificate maker",
    "certificate generator",
    "create certificate",
    "novelty certificate",
    "fun certificate",
  ],
});

const faqs = [
  {
    q: "Is this an official certificate?",
    a: "No. This is a novelty certificate — not an official credential. It has no academic, legal, or professional value. It is for fun, jokes, parties, and personal use only.",
  },
  {
    q: "Can I use this for a job application or qualification?",
    a: "Absolutely not. Presenting a novelty certificate as a real qualification can have serious consequences, from losing a job offer to legal trouble. For real credentials, always go through accredited schools, universities, or certification bodies.",
  },
  {
    q: "What formats can I download my certificate in?",
    a: "PDF (best for printing — an A4 landscape page made with jsPDF), PNG (high-quality image), and JPG (smaller file, at 0.95 quality, easy to share on WhatsApp or social media).",
  },
  {
    q: "How many certificates can I make?",
    a: "As many as you like — certificates are drawn instantly in your browser, so there is no daily limit and you don’t need an account.",
  },
  {
    q: "What can I put on the certificate?",
    a: "Any recipient name, achievement text, date, and signature line you like. The date field defaults to today, and the signature line is optional. Tip: avoid using the names or logos of real universities or institutions — the certificate should never look like it’s from an organization it isn’t.",
  },
  {
    q: "Is my name stored anywhere?",
    a: "No. The certificate is drawn on a canvas in your browser and your inputs are used only to draw it — nothing is stored or reused. Feel free to use nicknames if you prefer.",
  },
  {
    q: "Can I make a funny certificate for a friend for free?",
    a: "Absolutely. Add their name and a joke achievement, pick a style, and download it — a perfect gag gift, as long as it stays clearly for fun.",
  }
];

export default function CertificateMakerPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/certificate-maker" },
          { name: "Certificate Maker", path: "/tools/certificate-maker" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Certificate Maker" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Novelty <em>Certificate Maker</em> Online
            </>
          }
          tagline="A free novelty certificate maker: add a name and achievement, pick from 8 styles, download as PDF, PNG, or JPG."
        />

        <div className="notice notice-warn" style={{ marginBottom: 20 }}>
          <strong>Novelty certificate — not an official credential.</strong> It has no academic,
          legal, or professional value. For fun and personal use only.
        </div>

        <CertificateMakerClient />
        <PrivacyNote>
          Your name and details are used only to generate the certificate file — nothing is stored
          or reused.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Novelty Certificate Maker</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>A novelty certificate maker turns any achievement — real or gloriously silly — into a handsome certificate in seconds. Add the recipient’s name, what they achieved, the date, and a signature line, then choose from 8 styles ranging from Modern to Golden Elegant in this free online tool. Download the result as a PDF for printing, a PNG for crisp quality, or a JPG for easy sharing in chat apps. Offices run joke award nights, parents reward reading challenges, and friends commemorate everything from World’s Best Coffee Maker to Surviving Monday.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>Let us be completely clear, because it matters: every certificate made here is a novelty item. It is not an official credential and has no academic, legal, or professional value — never present one as a real qualification, and avoid using the names or logos of real institutions. Within those honest bounds, it is pure fun: the certificate is drawn on a canvas right in your browser, you get unlimited free certificates with no account, and nothing you type is stored.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginTop: 14 }}>When NOT to use this: if you need a document that actually counts — a CV, a cover letter, or anything for a real job application — a novelty certificate will hurt you, not help you. Build a proper <a href="/tools/resume-builder">Resume</a> instead, and never present a certificate from this tool as a real qualification.</p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your award</em></>} />
        <Steps
          steps={[
            {
              title: "Fill in the details",
              text: "Enter the recipient’s name, what they achieved, the date (today is filled in for you), and a signature line. A nickname or a joke title works perfectly here.",
            },
            {
              title: "Pick a style and format",
              text: "Choose from 8 certificate styles — Modern, Dark Background, Green, Classic, Red and Yellow, Golden Elegant, Blue Simple, Golden and Green — then decide whether you want a PDF for printing, a PNG for quality, or a JPG for easy sharing.",
            },
            {
              title: "Generate and download",
              text: "Hit the button and your certificate is ready instantly to download, open full-size, or print. Unlimited certificates, no account needed.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>Formats, styles & <em>limits</em></>}
          sub="The important ground rules for this tool."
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
              t: "Novelty only",
              d: "Every certificate made here is a novelty item. It is not an official credential and carries no academic, legal, or professional value — don’t present it as one.",
            },
            {
              t: "8 styles to choose from",
              d: "Modern, Dark Background, Green, Classic, Red and Yellow, Golden Elegant, Blue Simple, and Golden and Green — each with its own look for a different kind of joke or celebration.",
            },
            {
              t: "Fields on the certificate",
              d: "Recipient name, achievement text, date (defaults to today), and an optional signature line. A nickname or a joke title works perfectly here.",
            },
            {
              t: "Downloads: PDF, PNG, JPG",
              d: "PDF is an A4 landscape page made with jsPDF — best for printing. PNG is the crisp image; JPG is the smallest file, at 0.95 quality, for WhatsApp and social posts. Unlimited and free — make as many as you like, no sign-up, no daily cap.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Examples" title={<>Typical <em>use cases</em></>} />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 14,
          }}
        >
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>party-awards.txt</span>
            </div>
            <pre>{`Office farewell party:
"World's Best Coffee Maker"
"Most Likely to Reply-All"
Golden Elegant style, printed.`}</pre>
          </div>
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>kids-achievements.txt</span>
            </div>
            <pre>{`Summer reading challenge:
"Super Reader — 20 Books!"
Classic style, JPG,
framed on the bedroom wall.`}</pre>
          </div>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Use cases" title={<>Made for <em>celebrations</em></>} sub="Four parties this tool was born for." />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "The office farewell",
              d: "A team saying goodbye to a colleague prints a Golden Elegant certificate naming her “World’s Best Coffee Maker” and frames it for her desk — signed by the whole team on the signature line.",
            },
            {
              t: "The summer reading challenge",
              d: "A parent rewards a child who finished 20 books over the summer with a Classic-style certificate, “Super Reader — 20 Books!”, printed as a PDF and stuck on the bedroom wall.",
            },
            {
              t: "The birthday gag gift",
              d: "For a friend’s 40th, the group makes a “Survived 40” certificate in the Red and Yellow style, downloads it as a JPG, and drops it into the birthday WhatsApp group at midnight.",
            },
            {
              t: "The kids’ football awards",
              d: "A coach ends the season with fun awards for every player — “Most Likely to Score from Halfway”, “Best Celebration Dance” — one certificate per child, printed from the free PDFs.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Certificate maker <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["resume-builder", "text-to-pdf", "image-to-pdf"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
