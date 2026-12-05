import TimestampClient from "./ToolClient";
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
} from "@/lib/site";
import { softwareAppJsonLd } from "../_conv-shared/seo";

const tool: ToolDef = {
  slug: "unix-timestamp-converter",
  name: "Unix Timestamp Converter",
  tagline: "A free Unix timestamp converter: turn epoch timestamps into dates — and dates back into timestamps.",
  description:
    "Free Unix timestamp converter: epoch to human date and back, with a live current-timestamp ticker, automatic second/millisecond detection, and UTC + local time.",
  category: "Developer Tools",
  keyword: "unix timestamp converter",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: [
    "json-formatter",
    "url-encoder-decoder",
    "base64-encoder-decoder"
],
};

export const metadata = pageMeta({
  title: "Unix Timestamp Converter - Epoch to Date Free Online",
  description:
    "Unix timestamp converter, free online: turn epoch time into readable dates and dates back into timestamps. No sign-up needed. No watermarks, ever. Try it now!",
  path: "/tools/unix-timestamp-converter",
  keywords: [
    "Unix timestamp converter",
    "epoch time converter",
    "timestamp to date",
    "convert timestamp",
    "Unix time converter",
  ],
});

const faqs = [
  {
    q: "What is a Unix timestamp?",
    a: "The number of seconds since January 1, 1970, 00:00:00 UTC — called the Unix epoch. It's how computers store dates compactly: one integer, no timezones, no formatting ambiguity. 1791369600, for example, is a single moment in time, and every system on earth agrees on which moment it is.",
  },
  {
    q: "How do I know if my timestamp is seconds or milliseconds?",
    a: "You usually don't have to: this tool detects it automatically from the size of the number. Values below 100,000,000,000 are treated as seconds; anything at or above that is treated as milliseconds. A 10-digit number is seconds; a 13-digit number is milliseconds, which is what JavaScript's Date.now() returns.",
  },
  {
    q: "Why does the same timestamp show two different times?",
    a: "The timestamp is one absolute moment in time. Your local timezone and UTC just label that moment differently — 5 hours apart in Pakistan (PKT). Both answers on this page are the same instant, and the relative label (“3 days ago”) is the same too.",
  },
  {
    q: "Can I convert future or past dates?",
    a: "Yes — any date JavaScript's built-in Date object can represent, which stretches far beyond any real-world use. Negative timestamps (before 1970) work too, and the date picker converts any date you choose back into seconds and milliseconds.",
  },
  {
    q: "What does the “relative” label mean?",
    a: "It's the human version of the date: “2 hours ago”, “3 days from now”, “5 months ago”. The tool picks the biggest fitting unit — seconds, minutes, hours, days, months, or years — so you can tell at a glance whether a log entry or a token expiry is recent or ancient.",
  },
  {
    q: "How do I get the current timestamp for my code?",
    a: "The live ticker at the top of the page ticks every second with the current epoch in both seconds and milliseconds — hit the copy button to grab it. In your own code, Date.now() in JavaScript gives milliseconds; divide by 1000 and round down for seconds.",
  },
  {
    q: "Is anything sent to a server?",
    a: "No. Timestamps are converted with the browser's built-in Date object. The live ticker just reads your device clock — nothing leaves your machine.",
  },
];

const steps = [
  {
    title: "Grab the current timestamp",
    text: "The live ticker at the top shows right now in seconds and milliseconds — hit the copy button to grab it.",
  },
  {
    title: "Convert either direction",
    text: "Paste a timestamp to read it as a date (local time, UTC and a relative “3 days ago” label), or pick a date to get its timestamp.",
  },
  {
    title: "Use it in your code",
    text: "Drop the timestamp into your API request, database query, or log search — no timezone math required on your end.",
  },
];

export default function TimestampPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd(tool, "UtilitiesApplication")} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to convert a Unix timestamp",
          step: steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.text,
          })),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/unix-timestamp-converter" },
          { name: "Unix Timestamp Converter", path: "/tools/unix-timestamp-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Unix Timestamp Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Unix <em>Timestamp Converter</em> Online
            </>
          }
          tagline="A free Unix timestamp converter: turn epoch timestamps into dates — and dates back into timestamps."
        />

        <TimestampClient />
        <PrivacyNote>
          Conversion uses your browser's Date object and your device clock. No timestamps are uploaded or logged.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Unix Timestamp Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Computers don't store dates as “3 December 2026, 8:30 pm”. They store one big integer: the seconds since midnight on 1 January 1970, the Unix epoch. That number turns up everywhere — server logs, API responses, database columns, JWT tokens, cache expiry fields — and it is unreadable at a glance. Paste 1791369600 here and you get the date in your local time, the same moment in UTC, and a human label like “3 days from now”, all at once. Pick a date in the calendar control instead and you get its epoch value back in both seconds and milliseconds. The live ticker at the top shows right now, ticking every second, with a copy button for when your code just needs the current moment.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The classic trap with timestamps is the seconds-versus-milliseconds mix-up: JavaScript's Date.now() returns milliseconds (13 digits), while most APIs and databases use seconds (10 digits), and feeding one to a function that expects the other lands you in the year 2286 or 1970. This tool removes the guesswork by detecting the unit from the size of the number — anything below 100,000,000,000 is treated as seconds, anything at or above it as milliseconds — and it tells you which assumption it made. Negative timestamps, for dates before 1970, work too.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            <strong>When NOT to use this:</strong> if the number in front of you isn't a timestamp at all — a database ID, a random token, or a Base64 string that happens to be all digits — no converter will make it a date, and forcing it will give you a confident-looking wrong answer. If the string is a JWT, check its expiry properly with the <a href="/tools/jwt-decoder">JWT Decoder</a> instead. And if you're debugging a whole API response, pretty-print it first with the <a href="/tools/json-formatter">JSON Formatter</a> so you can see which field actually holds the timestamp.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What this tool <em>handles</em></>}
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
              t: "Auto second/ms detection",
              d: "Paste a timestamp and the tool figures out the unit from its size: below 100,000,000,000 means seconds, at or above means milliseconds. No toggle to get wrong.",
            },
            {
              t: "Local + UTC + relative",
              d: "Every timestamp shows your local time, the UTC equivalent, and a human label like “2 hours ago” or “3 days from now”, using the biggest fitting unit (seconds up to years).",
            },
            {
              t: "Live now ticker",
              d: "The top card ticks every second with the current epoch in both units, so you can grab “right now” without opening a terminal.",
            },
            {
              t: "Date → timestamp",
              d: "Pick any date and time with the calendar control to get its epoch value in seconds and milliseconds instantly. Negative timestamps (before 1970) work too.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>converted</em></>} />
        <Steps steps={steps} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When timestamp conversion <em>helps</em></>}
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
              t: "Read log timestamps",
              d: "A server log says an error happened at 1791369600. Paste it to see exactly when that was in your timezone — 1 am or 1 pm makes all the difference to the debugging story.",
            },
            {
              t: "Debug API responses",
              d: "A JSON payload carries created_at as a bare integer. Convert it in one paste instead of writing a throwaway script or opening a terminal.",
            },
            {
              t: "Schedule cron jobs",
              d: "Pick a future date and get its epoch value for schedulers, TTL fields, and cache-expiry settings — no timezone math, no off-by-five-hours bug.",
            },
            {
              t: "Check token expiry",
              d: "A JWT exp claim is epoch seconds. Convert it to see when your token actually expires — and whether the “expired token” error means minutes ago or yesterday.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Timestamp <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["json-formatter", "url-encoder-decoder", "base64-encoder-decoder"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
