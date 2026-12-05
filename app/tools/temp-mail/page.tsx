import TempMailClient from "./ToolClient";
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
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Temporary Email — YATools",
    url: `${SITE.url}/tools/temp-mail`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Get a free temporary email address online — a disposable inbox for sign-ups and verification codes. Receive-only, no sign-up needed, auto-expiry. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Temporary Email Generator - Free Disposable Inbox Online",
  description:
    "Get a free temporary email address online — a disposable inbox for sign-ups and verification codes. Receive-only, no sign-up needed, auto-expiry. Try it now!",
  path: "/tools/temp-mail",
  keywords: [
    "temporary email generator",
    "temporary email",
    "disposable email",
    "temp mail",
    "fake email",
  ],
});

const faqs = [
  {
    q: "What is a temporary email address?",
    a: "A throwaway inbox you can use instead of your real address — handy for one-time sign-ups, downloads, and free trials that demand an email. You can read incoming mail here, and the address expires on its own. It is receive-only: you can read mail, but you cannot send or reply.",
  },
  {
    q: "Can I send emails from a temp address?",
    a: "No — receive-only by design. There's no compose or reply function, which also keeps the service abuse-resistant: an inbox that can't send mail is far less useful to spammers.",
  },
  {
    q: "How long does a temp address last?",
    a: "Addresses expire automatically after a short period — no exact duration is stated, so treat every temp address as short-lived. Grab your verification code and move on; don't plan to revisit the same inbox tomorrow.",
  },
  {
    q: "Why didn't my verification email arrive?",
    a: "Two common reasons. Some sites block disposable domains outright, so the mail is never sent. Otherwise the mail is simply slow — wait a minute, hit Check inbox again; the inbox auto-refreshes every 30 seconds while the address is active.",
  },
  {
    q: "Is there a usage limit?",
    a: "Yes — 20 mail actions per day per visitor, shared by every mail action: generating an address and checking the inbox draw from the same 20. When it runs out, auto-refresh pauses until tomorrow — plenty for normal one-off sign-ups and keeps the free service abuse-resistant.",
  },
  {
    q: "Is it safe to use temp mail for important accounts?",
    a: "Absolutely not. Never use a temporary address for account recovery, banking, work email, or anything you can't afford to lose — you cannot recover access once the address expires, and anyone who knows the address can read its inbox.",
  },
  {
    q: "Can someone else read my temporary inbox?",
    a: "Yes. Temp addresses are guessable and readable by anyone who knows them, and inbox contents arrive from the mail provider through our proxy — never stored by us, but not private to you either. Never receive passwords, personal documents, or sensitive codes through a temp address; treat every message in it as public.",
  },

];

export default function TempMailPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Temporary Email", path: "/tools/temp-mail" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Temporary Email" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Temporary <em>Email</em> Online
            </>
          }
          tagline="A free temporary email generator: a disposable inbox in one click — perfect for sign-ups that don't deserve your real address."
        />

        <TempMailClient />
        <PrivacyNote>
          We don&apos;t ask for any personal details to create an address. Inbox contents come
          from the mail provider through our proxy and are never stored by us — but remember,
          anyone with the address can read its mail.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Temporary Email</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A temporary email gives you a throwaway inbox for the sign-ups, downloads, and free trials that demand an address but do not deserve your real one. One click on this free tool creates a random disposable address — add a custom name first if you want something memorable — and incoming mail lands in the inbox panel, auto-refreshing every 30 seconds, so verification codes and download links appear without ever touching your personal inbox. It is receive-only by design: no sending, no replies, which keeps the service simple and abuse-resistant.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Use it wisely and it is a genuine privacy shield for one-off registrations, beta waitlists, forum accounts, and gated content. The honest limits matter as much as the feature: addresses expire automatically after a short period, anyone who knows the address can read its mail, some sites block disposable domains outright, and the service allows 20 mail actions per day per visitor — generating and checking share that quota. Inbox contents arrive from the mail provider through our proxy and are never stored by us, but treat every message in a temp inbox as public.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: never for anything you cannot afford to lose. Password recovery, banking, two-factor backup, and work accounts all need an address you permanently control — a temp inbox cannot do that job, and once it expires there is no way back in. For the accounts that matter, use your real address and protect it with a strong password from the <a href="/tools/password-generator">Password Generator</a>.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What a temp inbox <em>is</em> — and is not</>}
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
              t: "The address",
              d: "One click creates a random disposable address — no sign-up, no personal details. Add a custom name first if you want something memorable instead of random.",
            },
            {
              t: "Receive-only",
              d: "You can read incoming mail, but there is no compose or reply function. That is deliberate: a disposable inbox that cannot send mail is far less useful to spammers.",
            },
            {
              t: "Daily limit",
              d: "20 mail actions per day per visitor, shared across everything — generating an address and checking the inbox draw from the same 20. When it runs out, auto-refresh pauses until tomorrow.",
            },
            {
              t: "Expiry & privacy",
              d: "Addresses expire automatically after a short period (no exact duration is stated). Anyone who knows the address can read its inbox, so never receive anything sensitive through one.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>clean inbox</em></>} />
        <Steps
          steps={[
            {
              title: "Generate an address",
              text: "One click creates a random disposable address — add a custom name first if you want something memorable.",
            },
            {
              title: "Use it anywhere",
              text: "Paste the address into the sign-up form, download gate, or trial that asked for your email.",
            },
            {
              title: "Read the mail",
              text: "Incoming messages land in the inbox panel and auto-refresh every 30 seconds. Open, copy your code, and discard the address when done.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a <em>throwaway inbox</em> is the right call</>}
          sub="Disposable email is a shield for your real inbox — here's how to hold it right."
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
              t: "A shopper chasing a discount code",
              d: "An online store promises 10% off for joining its list — which means weekly marketing mail forever. The shopper signs up with a temp address, grabs the code, checks out, and the inbox expires on its own.",
            },
            {
              t: "A student downloading a sample paper",
              d: "A past-papers site gates its PDF behind an email form. A student pastes a temp address, the download link arrives in the inbox panel, and her real inbox never learns the site exists.",
            },
            {
              t: "A tester trying a free trial",
              d: "Someone curious about a new budgeting app starts its 7-day trial with a temp address. If the app is not for them, there is no account to delete and no “we miss you” mail afterwards.",
            },
            {
              t: "A reader asking one forum question",
              d: "A hobbyist needs a single answer from a forum that demands registration. A temp address gets them through sign-up, they ask the question, read the reply, and walk away without a new permanent account.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Temp mail <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["password-generator", "qr-code-generator", "word-counter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
