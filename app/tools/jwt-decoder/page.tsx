import JwtDecoderClient from "./ToolClient";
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

const tool = toolBySlug("jwt-decoder")!;

export const metadata = pageMeta({
  title: "JWT Decoder Online - Decode JSON Web Tokens Free",
  description:
    "JWT decoder online: paste a JSON Web Token to see its decoded header and payload, with expiry shown. The signature is not verified — decoding only. 100% in-browser, private.",
  path: "/tools/jwt-decoder",
  keywords: [
    "jwt decoder online",
    "jwt decoder",
    "decode jwt token",
    "jwt.io alternative",
    "json web token decoder",
    "jwt parser free",
  ],
});

const faqs = [
  {
    q: "How do I decode a JWT?",
    a: "Paste the whole token (header.payload.signature) into the box. The header and payload decode instantly as JSON, with issued and expiry times shown in plain dates.",
  },
  {
    q: "Does this verify the signature?",
    a: "No — and that matters. Decoding only reads what's inside the token; anyone can read a JWT. A token is trustworthy only if its signature verifies on the server with the secret key. This page never sees your secret and never checks the signature.",
  },
  {
    q: "Is it safe to paste a real token here?",
    a: "Decoding happens entirely in your browser — nothing is uploaded. Still, a JWT can contain personal data and session credentials, so don't paste production tokens on a shared computer.",
  },
  {
    q: "What claims can I see in the payload?",
    a: "Whatever the token carries: usually sub (the user id), name, roles or permissions, iat (issued at), and exp (expires at). The tool shows the full payload as JSON, so nothing is hidden — including custom claims your app added.",
  },
  {
    q: "What does “alg none” mean?",
    a: "It means the token is unsigned — there is no signature at all. Nothing in it can be trusted, because anyone could have written it. Never accept an alg-none token in production.",
  },
  {
    q: "How do I know if a token is expired?",
    a: "The payload's “exp” claim is a Unix timestamp. This tool converts it to a readable date and shows an “expired” or “not expired” badge, plus an “issued” badge from the “iat” claim.",
  },
  {
    q: "What if the token won't decode?",
    a: "A valid JWT has exactly three base64url parts separated by dots. If decoding fails, you likely pasted a partial token, extra whitespace, or quotes around it — paste the raw token with nothing else.",
  },
];

export default function JwtDecoderPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "JWT Decoder", path: "/tools/jwt-decoder" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "JWT Decoder" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>JWT Decoder</em> Online
            </>
          }
          tagline="Paste a JSON Web Token and read its header and payload instantly — decoding only, signature never verified, nothing uploaded."
        />

        <JwtDecoderClient />
        <PrivacyNote>
          Decoding runs 100% in your browser — your token is never uploaded, stored, or sent
          anywhere. The signature is not verified here; only the server holding the secret can check
          it.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>JWT decoder</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A JSON Web Token is three base64url parts joined by dots: a header (algorithm and type),
            a payload (claims like who you are and when the token expires), and a signature. This
            free JWT decoder reads the first two parts and shows them as JSON, with the issued and
            expiry timestamps converted to readable dates and an expired badge when the token has
            run out. The signature is shown too — but only shown, never checked. Press “Try a
            sample token” and you get a real example: a token for John Doe, signed with HS256,
            issued on 18 January 2018 and expired on 1 January 2025 — hence the red “expired”
            badge the moment it loads.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The honest part: decoding is not verifying. A JWT&apos;s contents are readable by anyone
            — the signature is what makes it trustworthy, and only the server with the secret key
            can check that. This tool says so on the page rather than implying a decoded token is a
            valid one, and it flags the two most dangerous cases in plain sight: an “alg none”
            badge when the token is unsigned, and an “expired” badge when the expiry time has
            passed. Decoding happens entirely in your browser with plain base64url decoding, so
            your token is never uploaded. More developer tools live on the{" "}
            <a href="/developer-tools">developer tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you need to know whether a token is genuine, this tool cannot
            tell you — only the server holding the secret key can verify the signature. And if the
            string you want to read is not a JWT at all, just a plain base64 value, use the{" "}
            <a href="/tools/base64-encoder-decoder">Base64 Encoder &amp; Decoder</a> instead,
            which handles any base64 text rather than expecting three dot-separated parts.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="What it decodes"
          title={<>What you <em>see</em></>}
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
              t: "Header & payload",
              d: "Both parts are base64url-decoded and shown as formatted JSON — algorithm and type from the header, and every claim from the payload, including custom ones your app added.",
            },
            {
              t: "Timestamps",
              d: "The “iat” (issued at) and “exp” (expires at) claims are Unix timestamps, converted to readable dates with “issued” and “expired / not expired” badges next to them.",
            },
            {
              t: "Warnings",
              d: "An “alg none” badge when the token is unsigned — trust nothing in it — and an “expired” badge when the expiry time has passed. Both are shown before the JSON, not buried in it.",
            },
            {
              t: "Never verified",
              d: "The signature is displayed but never checked, and the tool never asks for your secret key. Decoding is local base64url decoding in your browser; nothing is uploaded or stored.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your claims</em></>} />
        <Steps
          steps={[
            {
              title: "Paste the token",
              text: "Copy the full JWT — header.payload.signature — and paste it into the box.",
            },
            {
              title: "Read header & payload",
              text: "Both parts decode instantly as JSON, with issued and expiry times as readable dates.",
            },
            {
              title: "Check the warnings",
              text: "An “expired” badge or an “alg none” warning tells you the token can't be trusted.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When reading a token <em>answers the bug</em></>}
          sub="Decode first, guess never."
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
              t: "Why is login failing?",
              d: "A backend developer's users keep getting “unauthorized” after an hour. She pastes a token here and sees it expired 20 minutes ago — the frontend is not refreshing tokens, and the bug is found in a minute.",
            },
            {
              t: "What role does this user have?",
              d: "A frontend developer needs to know why an admin button is hidden. He decodes the token and finds the payload carries “role: viewer” instead of “admin” — the login is fine, the role assignment is wrong.",
            },
            {
              t: "Learning how JWTs work",
              d: "A student learning authentication presses “Try a sample token” and sees the three parts laid out — header, payload, signature — with the expiry converted to a real date. The structure clicks faster than any diagram.",
            },
            {
              t: "Support triage",
              d: "A support engineer gets a report that a customer's session died. Before asking for logs, he decodes the token the customer pasted and reads the expiry date — the session simply ran out, and a fresh login fixes it.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>JWT <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["base64-encoder-decoder", "json-formatter", "unix-timestamp-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
