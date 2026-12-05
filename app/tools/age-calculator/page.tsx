import AgeCalculatorClient from "./ToolClient";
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

const tool = toolBySlug("age-calculator")!;

export const metadata = pageMeta({
  title: "Age Calculator by Date of Birth - Exact Age in Years, Months & Days",
  description:
    "Age calculator by date of birth: enter your birthdate for your exact age in years, months and days — plus total days lived, next birthday countdown & day of week born. No sign-up.",
  path: "/tools/age-calculator",
  keywords: [
    "age calculator by date of birth",
    "age calculator",
    "calculate age",
    "how old am i",
    "birthday calculator",
    "age in days",
  ],
});

const faqs = [
  {
    q: "How is exact age calculated?",
    a: "The calculator compares your birthdate with today's date: full years first, then remaining months, then remaining days — borrowing days from the previous month when needed, exactly like counting on a calendar.",
  },
  {
    q: "Does it account for leap years?",
    a: "Yes. Total days are computed from the actual millisecond difference between the two dates, so leap years (including Feb 29 birthdays) are handled automatically.",
  },
  {
    q: "What if I was born on February 29?",
    a: "Your age still counts correctly: in non-leap years the calculator treats your birthday as falling on the corresponding date in that year, and your total days lived are exact because they come from the real difference between the dates.",
  },
  {
    q: "What does 'day of week born' mean?",
    a: "It's the weekday your birthdate fell on — e.g. if you were born on a Tuesday, it shows Tuesday. Fun for birthday trivia and throwback posts.",
  },
  {
    q: "How does the birthday countdown work?",
    a: "It finds your next birthday (this year if it hasn't happened yet, otherwise next year) and counts the days remaining. If today is your birthday, it celebrates with you.",
  },
  {
    q: "Can I use this for a child's school admission age?",
    a: "Yes — that is one of its most practical uses. Schools often ask for age in years and months on a cut-off date, and the years-months-days breakdown gives you exactly that. Double-check the school's own cut-off date, since the calculator uses today unless you check on that date.",
  },
  {
    q: "Is my birthdate private?",
    a: "Yes. The calculation runs entirely in your browser — your birthdate is never uploaded, stored, or sent anywhere.",
  },
];

export default function AgeCalculatorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Age Calculator", path: "/tools/age-calculator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Age Calculator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Age</em> Calculator
            </>
          }
          tagline="Enter your birthdate for your exact age in years, months, and days — plus total time lived and your next birthday countdown."
        />

        <AgeCalculatorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your birthdate is never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>age</em> calculator</>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            An age calculator answers the simple question “how old am I, exactly?” — not just in
            years but down to months and days. Enter your date of birth and instantly see your
            precise age, the total days, weeks, and hours you&apos;ve lived, which weekday you were born
            on, and a live countdown to your next birthday. The math is calendar-accurate: full
            years first, then remaining months, then remaining days, borrowing from the previous
            month exactly the way you would count on a wall calendar.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Beyond curiosity, exact age matters for forms, eligibility checks, insurance quotes, and
            school admissions that ask for age in years and months. The calculation handles leap
            years automatically, so Feb 29 birthdays come out right, and the total-days figure comes
            from the real millisecond difference between the two dates — no rounding, no estimates.
            Everything runs locally in your browser — your birthdate never leaves your device.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: an age in years says nothing about health, so don&apos;t use it as
            a fitness check — pair it with the <a href="/tools/bmi-calculator">BMI calculator</a>{" "}
            if what you actually want to know is where your weight sits for your height. And this
            calculator always counts from today; it cannot tell you how old someone will be on a
            future cut-off date, so check again on that date.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Inputs & outputs"
          title={<>What you enter, <em>what you get</em></>}
          sub="One date in, six answers out."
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
              t: "Input: your birthdate",
              d: "One date, picked from the calendar picker — day, month, and year. Nothing is uploaded; the date stays on your device.",
            },
            {
              t: "Exact age",
              d: "Years, months, and days, counted calendar-accurately — full years first, then remaining months, then remaining days.",
            },
            {
              t: "Total time lived",
              d: "Total days, weeks, and hours lived, computed from the real difference between the dates — leap years included automatically.",
            },
            {
              t: "Birthday extras",
              d: "The weekday you were born on, plus a countdown in days to your next birthday — with a celebration if today is the day.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your age</em></>} />
        <Steps
          steps={[
            {
              title: "Enter your birthdate",
              text: "Pick the date from the calendar picker. Nothing is uploaded — it stays on your device.",
            },
            {
              title: "See your exact age",
              text: "Years, months, and days computed calendar-accurately, plus total days, weeks, and hours lived.",
            },
            {
              title: "Check the extras",
              text: "Find which weekday you were born on and count down the days to your next birthday.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When an exact age <em>matters</em></>}
          sub="More than birthday trivia."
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
              t: "A school admission form",
              d: "A mother filling in her son's admission form needs his age in years and months on the dot — the calculator gives her '5 years, 7 months' instead of a guess, and the form goes in correct first time.",
            },
            {
              t: "A job's age limit",
              d: "A graduate sees a government post with a 28-year age limit and checks whether he still qualifies. The exact years-months-days answer tells him he has four months left — no ambiguity.",
            },
            {
              t: "An insurance quote",
              d: "An agent asks a client for his exact age for a life-insurance quote. The client reads off years and months from the calculator instead of rounding down and getting the premium wrong.",
            },
            {
              t: "A 10,000-days milestone",
              d: "A woman notices her total-days-lived figure is nearing 10,000 and plans a small celebration for the day it lands — the countdown to her next birthday tells her exactly how far away it is.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Age calculator <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["bmi-calculator", "percentage-calculator", "unit-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
