import PasswordGeneratorClient from "./ToolClient";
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

const tool = toolBySlug("password-generator")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Random Password Generator — YATools",
    url: `${SITE.url}/tools/password-generator`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Generate strong random passwords free online with crypto-grade randomness. Custom length and character sets. Nothing stored, ever. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Random Password Generator — Free, Strong & Secure Online",
  description:
    "Generate strong random passwords free online with crypto-grade randomness. Custom length and character sets. Nothing stored, ever. Try now!",
  path: "/tools/password-generator",
  keywords: [
    "random password generator",
    "password generator",
    "random password",
    "password maker",
    "secure password",
    "create password",
  ],
});

const faqs = [
  {
    q: "Are the generated passwords truly random?",
    a: "Yes. Passwords are generated with crypto.getRandomValues — the browser's cryptographically secure random number generator — with rejection sampling to avoid modulo bias. Each character is independently random, and every selected character set is guaranteed to appear at least once.",
  },
  {
    q: "Is my password sent anywhere?",
    a: "No. Generation happens entirely in your browser's memory; nothing is uploaded, logged, or transmitted. You can even disconnect from the internet after the page loads and it keeps working.",
  },
  {
    q: "What do the strength labels mean?",
    a: "Strength is estimated from entropy: password length × log₂ of the possible-character pool. Under 40 bits is Weak, under 60 is Fair, under 80 is Good, under 100 is Strong, and 100+ bits (e.g. 16+ characters from all four sets) is Excellent.",
  },
  {
    q: "What length should I use?",
    a: "16 characters from all four sets (≈104 bits of entropy) is a strong default for important accounts. For Wi-Fi or secrets people must type, 12 characters without symbols is a good balance. Longer is always better if a password manager fills it in.",
  },
  {
    q: "Should I use the symbols option?",
    a: "Yes when the site allows it — symbols expand the character pool from 62 to 89 characters, adding roughly 8 bits of entropy at the same length. Some older systems reject certain symbols; if a site complains, regenerate without them.",
  },
  {
    q: "Why would I exclude ambiguous characters?",
    a: "The letters I and l, the digit 1, and the letter O and digit 0 look identical in many fonts. If a password will be printed or read aloud, excluding them (the Il1O0 option) prevents mistyped logins — at a tiny cost in entropy, since the pool only shrinks by five characters.",
  },
  {
    q: "How do I create a strong random password for free?",
    a: "Set the length to 16 or more characters, enable all character types, and generate — then save it in a password manager instead of reusing it anywhere.",
  },

];

export default function PasswordGeneratorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/password-generator" },
          { name: "Password Generator", path: "/tools/password-generator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Password Generator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Random Password <em>Generator</em> Online
            </>
          }
          tagline="A free random password generator: create strong, random passwords with crypto-grade randomness — nothing stored, ever."
        />

        <PasswordGeneratorClient />
        <PrivacyNote>
          Passwords are generated 100% in your browser with crypto.getRandomValues — they are never
          uploaded, stored, or transmitted. For important accounts, store them in a password manager
          and enable two-factor authentication.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Password Generator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A password generator creates truly random passwords that no human would ever invent — and that is exactly the point. This free online tool uses your browser&apos;s cryptographic random number generator, crypto.getRandomValues, with rejection sampling so no character is favoured, to build passwords from 6 to 64 characters long. Pick any combination of uppercase, lowercase, digits, and 27 symbols, and every set you select is guaranteed to appear at least once. The default 16-character password from all four sets carries about 104 bits of entropy, with a live strength meter.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Length matters more than cleverness: a 20-character lowercase-only password (~94 bits) beats an 8-character mixed one (~53 bits), because every extra character multiplies the guessing effort. The habit that matters most is uniqueness — use a different random password for every account and keep them in a password manager, so one site&apos;s breach never unlocks the rest. Generation happens entirely on your device: nothing is sent, logged, or stored. Find more utilities like this on the <a href="/developer-tools">developer tools hub</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the password has to be read aloud or typed from a printed slip — a guest Wi-Fi password, for example — don&apos;t generate a 20-character string full of symbols. Generate a 12-character password with symbols off and ambiguous characters excluded, then turn it into a scannable code with the <a href="/tools/qr-code-generator">QR Code Generator</a>. This tool can&apos;t tell you whether a password you already use has leaked — if you get a breach notice, generate a fresh unique password here and never reuse the old one.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>generate</em></>}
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
              t: "Entropy, not cleverness",
              d: "Strength = length × log₂(pool size). A random 16-character password from all four sets has ~104 bits of entropy — no pattern to guess, no dictionary to try. That's what the meter measures.",
            },
            {
              t: "Length beats complexity",
              d: "Adding 2 characters helps more than adding symbols. A 20-character lowercase-only password (~94 bits) beats an 8-character mixed one (~53 bits). When in doubt, go longer.",
            },
            {
              t: "Unique per site",
              d: "The biggest real-world risk isn't guessing — it's credential stuffing from breaches. A unique random password per site, kept in a manager, neutralizes that completely.",
            },
            {
              t: "No modulo bias",
              d: "Naive random generators skew toward some characters. This tool uses rejection sampling on crypto.getRandomValues, so every character in the pool is equally likely.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>strong password</em></>} />
        <Steps
          steps={[
            {
              title: "Set length & sets",
              text: "Drag the slider (6–64 characters) and toggle uppercase, lowercase, digits, and symbols. Excluding ambiguous characters is optional.",
            },
            {
              title: "Generate",
              text: "Each password uses crypto-grade randomness with no modulo bias, and always includes at least one character from every set you selected.",
            },
            {
              title: "Copy & store",
              text: "Copy it into a password manager. Never reuse passwords across sites — a breach on one site shouldn't unlock the rest.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a fresh password <em>matters</em></>}
          sub="One unique password per account — starting with these."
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
              t: "A brand-new email account",
              d: "Someone creating their first Gmail account generates a 20-character password from all four sets and saves it in a password manager — the inbox that resets every other account deserves the strongest lock of all.",
            },
            {
              t: "A café's guest Wi-Fi",
              d: "A café owner needs a guest Wi-Fi password people can type first time. She generates a 12-character password with symbols off and ambiguous characters excluded, prints it on the counter card, and changes it every few months.",
            },
            {
              t: "After a breach notice",
              d: "A user gets an email saying his password appeared in a data breach. Instead of tweaking one letter of the old password, he generates a fresh unique 16-character replacement — and checks whether the old one was reused anywhere else.",
            },
            {
              t: "A weekend housesitter",
              d: "Parents going away for the weekend share the streaming login with the housesitter. They generate a readable 12-character password for the stay, then change it the day they return — the sitter never keeps access.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Password <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["qr-code-generator", "base64-encoder-decoder", "jwt-decoder"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
