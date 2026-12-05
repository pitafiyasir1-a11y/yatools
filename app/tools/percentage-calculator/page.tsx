import PercentageCalculatorClient from "./ToolClient";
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

const tool = toolBySlug("percentage-calculator")!;

export const metadata = pageMeta({
  title: "Percentage Calculator Online - X% of Y, Percent Change Free",
  description:
    "Percentage calculator online: find X% of Y, what percent one number is of another, and percent increase or decrease. Free, instant answers, no sign-up, works in your browser.",
  path: "/tools/percentage-calculator",
  keywords: [
    "percentage calculator online",
    "percentage calculator",
    "percent of",
    "percent increase calculator",
    "percent decrease",
    "what percent",
  ],
});

const faqs = [
  {
    q: "How do I calculate X percent of Y?",
    a: "Divide the percentage by 100, then multiply by Y. Example: 20% of 150 = (20 ÷ 100) × 150 = 30. Use the first mode on this calculator and it does the math instantly.",
  },
  {
    q: "How do I find what percent X is of Y?",
    a: "Divide X by Y and multiply by 100. Example: 30 is what percent of 150? (30 ÷ 150) × 100 = 20%. The second mode here handles it.",
  },
  {
    q: "How is percent increase or decrease calculated?",
    a: "Subtract the original from the new value, divide by the original, and multiply by 100. Going from 120 to 150 is ((150 − 120) ÷ 120) × 100 = 25% increase. A negative result means a decrease.",
  },
  {
    q: "What's the difference between percent and percentage points?",
    a: "A classic mix-up: if a rate rises from 10% to 15%, that's a 5 percentage-point rise but a 50% increase (5 ÷ 10 × 100). This calculator shows percent change, which is the relative figure.",
  },
  {
    q: "How do I work out a discount price?",
    a: "Use the first mode: find the discount amount, then subtract it. A Rs 2,000 shirt at 25% off means 25% of 2,000 = Rs 500 off, so you pay Rs 1,500. Or calculate 75% of 2,000 directly — same answer, one step.",
  },
  {
    q: "How do I calculate a tip?",
    a: "Use the first mode with the bill as Y. A 15% tip on a Rs 3,000 bill is (15 ÷ 100) × 3,000 = Rs 450, so the total is Rs 3,450. For 10%, just move the decimal point: Rs 300 — then add half again for 15%.",
  },
  {
    q: "Is my data private?",
    a: "Yes. All calculations run entirely in your browser — your numbers are never uploaded, stored, or sent anywhere.",
  },
];

export default function PercentageCalculatorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Percentage Calculator", path: "/tools/percentage-calculator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Percentage Calculator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Percentage</em> Calculator
            </>
          }
          tagline="Three calculators in one: X% of Y, X is what percent of Y, and percent increase or decrease — instant answers."
        />

        <PercentageCalculatorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your numbers are never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>percentage</em> calculator</>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Percentages show up everywhere — discounts, tips, taxes, grades, salary raises, and
            business growth. This free calculator bundles the three questions people actually ask:
            what is X% of Y (discounts and tips), X is what percent of Y (grades and shares), and
            the percent change between two numbers (growth, inflation, price drops). Switch modes
            with one tap; answers update live as you type, with a plain-English explanation of the
            result — for example, “120 → 150 is a 25% increase” — so you see the reasoning, not
            just a number.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The increase/decrease mode color-codes results — green for growth, red for drops — so
            the direction is obvious at a glance, which matters when a negative sign is easy to
            miss. The most common mistake this tool prevents is mixing up percent change with
            percentage points: a rate rising from 10% to 15% is a 5-point rise but a 50% increase,
            and this calculator always shows the relative figure. Like every YATools utility, it
            runs entirely in your browser with nothing uploaded.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: a percentage alone can&apos;t work out a loan — knowing that a
            loan costs 12% a year doesn&apos;t tell you the monthly payment. For that, use the{" "}
            <a href="/tools/emi-calculator">EMI calculator</a>, which turns a rate, a loan amount,
            and a tenure into the actual monthly instalment.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Modes & outputs"
          title={<>Three modes, <em>one answer each</em></>}
          sub="Pick the question you're actually asking."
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
              t: "X% of Y",
              d: "What is 20% of 150? Answer: 30. The discount-and-tip mode — find the amount a percent represents, then subtract or add it yourself.",
            },
            {
              t: "X is what % of Y",
              d: "30 is what percent of 150? Answer: 20%. The grades-and-shares mode — turn a part and a whole into a percentage.",
            },
            {
              t: "Percent increase / decrease",
              d: "120 → 150 is a 25% increase. The growth mode — compares two numbers and color-codes the direction, green for up, red for down.",
            },
            {
              t: "Live answers, plain English",
              d: "No button to press: type both numbers and the answer appears with a sentence explaining it. Your numbers never leave your browser.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your answer</em></>} />
        <Steps
          steps={[
            {
              title: "Pick a mode",
              text: "X% of Y, X is what % of Y, or percent increase/decrease — one tap to switch.",
            },
            {
              title: "Enter two numbers",
              text: "Type both values. The answer computes live — no button to press.",
            },
            {
              title: "Read the answer",
              text: "See the result with a plain-English explanation, e.g. “120 → 150 is a 25% increase”.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When percentages <em>decide</em></>}
          sub="Small math, real money."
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
              t: "A sale price in the shop",
              d: "A shopper sees a Rs 2,000 shirt at 25% off. The calculator says 25% of 2,000 is Rs 500, so she pays Rs 1,500 — and spots that the 'sale' tag on the next rack is no bargain at all.",
            },
            {
              t: "A student's exam grade",
              d: "A student scores 42 out of 60 on a test. The 'what percent' mode gives 70% in a second — no long division, no guessing whether the paper went well.",
            },
            {
              t: "A shopkeeper's monthly growth",
              d: "A small shop's sales rise from Rs 120,000 in January to Rs 150,000 in February. The change mode shows a 25% increase — the number the owner quotes when ordering more stock.",
            },
            {
              t: "A salary raise, checked",
              d: "An employee is offered a raise from Rs 80,000 to Rs 88,000 and wants to know if it beats inflation. The calculator says 10% — a concrete figure to compare against the 12% rise in prices.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Percentage <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["unit-converter", "age-calculator", "bmi-calculator"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
