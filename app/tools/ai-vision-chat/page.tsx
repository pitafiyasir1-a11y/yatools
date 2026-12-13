import AiVisionChatClient from "./ToolClient";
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

const tool = toolBySlug("ai-vision-chat")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AI Vision Chat — YATools",
    url: `${SITE.url}/tools/ai-vision-chat`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Chat with AI about any image free online — upload a photo, ask questions, get descriptions, and follow up in context. Private, no sign-up needed. Try now!",
  };
}

export const metadata = pageMeta({
  title: "AI Vision Chat - Ask Questions About Images Free Online",
  description:
    "Chat with AI about any image free online — upload a photo, ask questions, get descriptions, and follow up in context. Private, no sign-up needed. Try now!",
  path: "/tools/ai-vision-chat",
  keywords: [
    "AI vision chat",
    "image chat AI",
    "AI image analyzer",
    "visual AI chat",
    "image understanding AI",
  ],
});

const faqs = [
  {
    q: "What can I ask about my image?",
    a: "Almost anything you can see: describe the scene, read text on signs or documents, identify objects, plants, or landmarks, transcribe handwriting, or ask what someone is doing. Keep questions to what’s visible in the image for the best answers.",
  },
  {
    q: "What image formats and sizes are supported?",
    a: "JPG, PNG, WebP, and GIF up to 5MB. If your photo is larger, compress it or take a screenshot of the part you care about before uploading. Your question itself is limited to 500 characters.",
  },
  {
    q: "Is my image stored or used for training?",
    a: "Your image is sent to the AI vision API only to generate the answer to your question. It is not stored by YATools. Don’t upload sensitive photos — IDs, credit cards, private documents, or anything you wouldn’t share.",
  },
  {
    q: "Can I ask follow-up questions about the same image?",
    a: "Yes. After the first answer, the image stays loaded — just type another question and hit Ask. Each follow-up is answered with the same image in context, and each one counts toward your daily limit.",
  },
  {
    q: "How accurate are the answers?",
    a: "Very good for everyday photos — scenes, objects, readable text. The AI can still misread small or blurry text, miscount objects, or misidentify obscure things. Treat answers as a smart best guess and double-check anything important.",
  },
  {
    q: "How many questions can I ask?",
    a: "10 free questions per day per IP address — a fair-use limit so the free tier stays available for everyone. The counter resets daily, no account needed.",
  },
  {
    q: "Why did I get an error, or no answer at all?",
    a: "Be honest with yourself here: this tool’s vision backend has been unreliable — it times out and goes down for stretches, and when it does, no question gets an answer no matter how good the photo is. If you see an error, wait and try again later rather than re-uploading the same image; retries burn your daily questions. If you only need the text in a photo read out, the Image to Text tool is a simpler job that does not depend on the chat backend.",
  }
];

export default function AiVisionChatPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/ai-vision-chat" },
          { name: "AI Vision Chat", path: "/tools/ai-vision-chat" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "AI Vision Chat" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free AI Vision <em>Chat</em> Online
            </>
          }
          tagline="A free AI vision chat: upload any photo and ask AI questions about it — get descriptions, details, and follow-up answers."
        />

        <AiVisionChatClient />
        <PrivacyNote>
          Your image is sent to the AI vision API only to answer your question — it is not stored
          by YATools. Avoid uploading sensitive personal photos.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>AI Vision Chat</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>AI vision chat lets you have a conversation about a picture: upload any image and ask the AI questions about what it sees. This free online tool describes scenes, reads visible text, identifies objects, and answers follow-up questions about the same image — like chatting with someone who is looking at the photo with you. Shoppers ask what style a piece of furniture is, students get diagrams explained, travellers translate signs in photos, and curious minds simply explore what the AI notices.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>The chat keeps context across follow-ups, so you can drill deeper with questions like what is in the background or what does the small text say. Answers are generated by an AI vision model and are usually accurate for clear, well-lit images, but you should double-check anything critical — tiny text, fine details, and unusual objects can be misread. And one honest note: the vision backend behind this tool has been down repeatedly and times out often, so an error usually means the service is having a bad day, not that your photo is wrong. Your images are processed to answer your questions and are not stored by YATools.</p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginTop: 14 }}>When NOT to use this: if all you need is the words in a photo typed out — a receipt, a whiteboard, a page of handwriting — a full chat is overkill and depends on the flakiest backend on the site. Use the <a href="/tools/image-to-text">Image to Text</a> tool instead, which does that one job directly. Save vision chat for questions that need a back-and-forth: what is this, what does it mean, what should I look at next?</p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your answer</em></>} />
        <Steps
          steps={[
            {
              title: "Upload a photo",
              text: "Drop any JPG, PNG, WebP, or GIF up to 5MB. You’ll see a thumbnail so you know exactly which image the AI is looking at — and if the file is bigger, compress it first.",
            },
            {
              title: "Ask your question",
              text: "Type what you want to know in up to 500 characters — “What’s in this photo?”, “Read the text on the sign”, or “What breed is this dog?”. Hit Ask (or press Enter).",
            },
            {
              title: "Chat with follow-ups",
              text: "The answer appears in a chat thread. The image stays loaded, so ask follow-ups — “What is in the top left?” — without re-uploading. Each question counts toward your 10-a-day limit.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>Formats, limits & <em>honesty</em></>}
          sub="Honest notes on strengths, limits, and staying safe."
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
              t: "Reading text in photos",
              d: "Signs, menus, labels, receipts, whiteboards, and documents — the AI reads visible text well and can translate or summarize it on request.",
            },
            {
              t: "Describing and identifying",
              d: "Scenes, objects, plants, animals, landmarks, and people’s activities. Great for accessibility descriptions or satisfying curiosity about a photo.",
            },
            {
              t: "Daily limit & reliability",
              d: "10 free questions per day per IP address. And honestly: the vision backend times out and goes down for stretches — if you get an error, try again later instead of burning questions on retries.",
            },
            {
              t: "Keep it clean",
              d: "Don’t upload IDs, credit cards, medical records, or other sensitive images. The photo leaves your device to be analyzed, so share only what you’re comfortable sharing.",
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
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>menu-photo.txt</span>
            </div>
            <pre>{`Photo of a restaurant menu:
"Translate this to English and
tell me the cheapest dish."
→ full translation + pick.`}</pre>
          </div>
          <div className="code-window">
            <div className="code-bar">
              <span className="code-dot" style={{ background: "#ff5f57" }} />
              <span className="code-dot" style={{ background: "#febc2e" }} />
              <span className="code-dot" style={{ background: "#28c840" }} />
              <span style={{ marginLeft: 8, color: "#8a887f", fontSize: "0.72rem" }}>garden-question.txt</span>
            </div>
            <pre>{`Photo of a plant:
"What is this plant and how
do I care for it?"
→ identification + care tips.`}</pre>
          </div>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Use cases" title={<>Ask the photo <em>anything</em></>} sub="Four times a conversation beats a single answer." />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 14,
          }}
        >
          {[
            {
              t: "Translating a menu abroad",
              d: "A traveller in a restaurant photographs a menu in a language she does not read and asks for a translation plus the cheapest dish — then follows up asking which dishes are vegetarian.",
            },
            {
              t: "Identifying a plant",
              d: "A gardener photographs a plant a neighbour gave her and asks what it is and how to care for it — then asks how often to water it in summer.",
            },
            {
              t: "Explaining a diagram",
              d: "A student photographs a biology diagram from the whiteboard after class and asks the AI to walk through it step by step, then asks what the labels on the left mean.",
            },
            {
              t: "Checking a second-hand chair",
              d: "A buyer finds a wooden chair at a flea market and photographs it to ask what style and era it looks like — and whether the joints in the photo look damaged — before deciding to pay.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>AI vision chat <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["image-to-text", "ai-chatbot", "ai-image-generator"]} />

        <p className="card p-4 my-6"><a className="btn btn-primary" style={{minHeight:44}} href="/tools/run-code-online">▶ Run Code Online — Compile &amp; Run HTML, Python, JavaScript</a></p>
        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
