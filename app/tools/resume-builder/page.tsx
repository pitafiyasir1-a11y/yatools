import ResumeBuilderClient from "./ToolClient";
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
} from "@/lib/site";

const tool = toolBySlug("resume-builder")!;

export const metadata = pageMeta({
  title: "Resume Builder Free No Sign Up - Make a Professional CV Online",
  description:
    "Resume builder free, no sign-up: fill in your details and get a clean, professional resume with live preview. Save it as a PDF through your browser's print dialog. 100% in-browser, private.",
  path: "/tools/resume-builder",
  keywords: [
    "resume builder free no sign up",
    "resume builder free",
    "free resume maker",
    "cv maker online free",
    "make a resume online free",
    "resume builder no sign up",
  ],
});

const faqs = [
  {
    q: "Is this resume builder really free with no sign-up?",
    a: "Yes. There is no account, no trial, and no paywall. Fill in the form, preview your resume live, and save it as a PDF through your browser's print dialog. Everything runs on your device.",
  },
  {
    q: "How do I save my resume as a PDF?",
    a: "Press “Download as PDF”. Your browser's print dialog opens — choose “Save as PDF” as the destination. Only the resume itself prints, not the rest of the page. There is no one-click direct PDF download button: the print dialog is how the file is made, on any device and any operating system.",
  },
  {
    q: "What should I put in the summary?",
    a: "Two or three sentences: what you do, how much experience you have, and one concrete achievement with a number. Example: “Frontend developer with 3 years of experience. Shipped features used by 50,000+ people and cut load times by 40%.”",
  },
  {
    q: "How many jobs should I list?",
    a: "Your two most recent roles are enough for most applications. Hiring managers skim — one or two lines per job, each starting with what you did and, when you can, the result.",
  },
  {
    q: "Can I add more jobs or degrees later?",
    a: "Yes. The “+ Add experience” and “+ Add education” buttons add as many entries as you need, and each one can be removed. Keep it to one page, though — a second page is where resumes go to be ignored.",
  },
  {
    q: "Is my information private?",
    a: "Yes. The builder runs entirely in your browser. Your name, email, and work history are never uploaded, stored, or sent anywhere.",
  },
  {
    q: "Can I use this resume anywhere in the world?",
    a: "Yes. The layout is a standard international one-page resume — name, title, contact, summary, experience, education, skills — accepted by employers everywhere. Use your local phone format and location.",
  },
];

export default function ResumeBuilderPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resume Builder", path: "/tools/resume-builder" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Resume Builder" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Resume Builder</em> — No Sign Up
            </>
          }
          tagline="Build a clean, professional resume in minutes: fill in your details, watch the live preview, and save it as a PDF from your browser."
        />

        <ResumeBuilderClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your resume details are never uploaded, stored, or
          sent anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>resume builder</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A good resume is one page, easy to scan, and full of specifics. This free resume builder
            keeps it simple: your name and title at the top, contact details, a short summary, your
            most recent experience, education, and skills. As you type, the preview on the right
            updates instantly, so what you see is exactly what prints. No templates locked behind a
            paywall, no account to create, no watermark on the PDF. Not sure where to start? Press
            “Fill with example” and the form loads a complete sample — Ayesha Khan, a frontend
            developer with 3 years of experience, whose summary reads “Shipped features used by
            50,000+ people and cut page load times by 40%” — then replace her details with your own
            line by line. Our guide, <a href="/blog/resume-builder-online-free">resume builder online free: make a professional CV</a>, walks through the same sample and the writing tips behind it.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The download uses your browser&apos;s print-to-PDF, which keeps the layout crisp on any
            device and any operating system — press the button, choose “Save as PDF” in the print
            dialog, and only the resume itself prints. One tip that matters more than design: put
            numbers in your experience lines. “Built React apps” is forgettable; “Built React apps
            used by 50,000 people” is not. List your two most recent roles, one or two lines each,
            and keep your skills as a short comma-separated list the way the example shows — React,
            TypeScript, JavaScript, HTML, CSS, Next.js, Git, Figma.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: this builder makes a one-page resume, not a full academic CV — if
            you need publications, grants, and a multi-page record, a word processor is the right
            tool. And if you already have a finished resume as plain text, don&apos;t retype it here:
            turn it into a PDF directly with the <a href="/tools/text-to-pdf">text-to-PDF tool</a>{" "}
            instead.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Sections & limits"
          title={<>What goes on <em>your resume</em></>}
          sub="One page, six sections, no paywall."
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
              t: "Six sections",
              d: "Name and job title, contact details, a two-to-three-sentence summary, experience, education, and a comma-separated skills list — the standard international one-page layout.",
            },
            {
              t: "Add as many entries as you need",
              d: "“+ Add experience” and “+ Add education” add extra jobs and degrees, each removable. The builder doesn't cap entries — but a resume that spills to two pages gets skimmed, not read.",
            },
            {
              t: "Live preview, exactly as printed",
              d: "The resume on the right updates as you type. What you see is what the PDF looks like — check spacing and length here, before you print.",
            },
            {
              t: "Print-to-PDF export",
              d: "There is no direct PDF download button: press “Download as PDF”, choose “Save as PDF” in your browser's print dialog, and only the resume prints — never the form around it.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your resume</em></>} />
        <Steps
          steps={[
            {
              title: "Fill in your details",
              text: "Name, title, contact, summary, experience, education, and skills. Use “Fill with example” to see the format first.",
            },
            {
              title: "Check the live preview",
              text: "The resume on the right updates as you type — that is exactly what your PDF will look like.",
            },
            {
              title: "Download as PDF",
              text: "Press “Download as PDF” and choose “Save as PDF” in the print dialog. Send it anywhere.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a clean resume <em>wins</em></>}
          sub="One page, read in six seconds."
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
              t: "A graduate's first application",
              d: "A fresh computer-science graduate has no work history yet, so she leads with her degree, her final-year project, and skills like React and Git. The example format shows her exactly where each piece goes.",
            },
            {
              t: "A career switch into tech",
              d: "A bank clerk applying for a junior developer role lists his two most recent jobs with results, not duties — 'automated reports, cutting weekly prep from 4 hours to 30 minutes' — and the summary frames the switch in two sentences.",
            },
            {
              t: "A freelancer's client pitch",
              d: "A freelance designer needs a one-page CV to attach to a proposal. She builds it in ten minutes and sends the PDF with the quote — no sign-up, no watermark.",
            },
            {
              t: "A quick update before a deadline",
              d: "An engineer spots a job posting that closes tonight. He updates the title and latest role, checks the preview, and has a fresh PDF within minutes.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Resume <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["text-to-pdf", "certificate-maker", "word-counter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
