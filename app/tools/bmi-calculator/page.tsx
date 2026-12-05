import BmiCalculatorClient from "./ToolClient";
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

const tool = toolBySlug("bmi-calculator")!;

export const metadata = pageMeta({
  title: "BMI Calculator Online - Check Your Body Mass Index Free",
  description:
    "BMI calculator online: enter height and weight (metric or imperial) for your Body Mass Index instantly, with color-coded category — underweight, normal, overweight or obese. No sign-up.",
  path: "/tools/bmi-calculator",
  keywords: [
    "bmi calculator online",
    "bmi calculator",
    "body mass index",
    "bmi chart",
    "calculate bmi",
    "ideal weight",
  ],
});

const faqs = [
  {
    q: "How is BMI calculated?",
    a: "BMI = weight (kg) ÷ height (m)². In imperial units it's 703 × weight (lbs) ÷ height (in)². Enter your numbers and the result appears instantly — no math needed. For example, 70 kg at 1.75 m gives 70 ÷ (1.75 × 1.75) = 22.9.",
  },
  {
    q: "What is a healthy BMI?",
    a: "The World Health Organization defines 18.5–24.9 as the healthy range for adults. Below 18.5 is underweight, 25–29.9 is overweight, and 30+ is obese. These cutoffs apply to most adults regardless of age.",
  },
  {
    q: "Is BMI accurate for athletes or muscular people?",
    a: "Not always — BMI can't tell muscle from fat, so very muscular people can score as 'overweight' while being perfectly healthy. It's a screening tool, not a diagnosis. Body-fat percentage or waist measurements give a fuller picture.",
  },
  {
    q: "Does BMI work for children?",
    a: "Children's BMI is interpreted differently — against age- and sex-specific growth charts, not the adult cutoffs. This calculator uses adult categories; for kids, check with a pediatrician.",
  },
  {
    q: "Can I use BMI during pregnancy?",
    a: "No — pregnancy changes weight in ways BMI was never designed to measure, and the adult categories don't apply. Ask your doctor for the right way to track weight during pregnancy instead of using this calculator.",
  },
  {
    q: "How much weight would I need to lose to reach a healthy BMI?",
    a: "Work it out from the formula backwards: a healthy BMI tops out at 24.9, so multiply 24.9 by your height in metres squared. At 1.75 m that is 24.9 × 3.06 = about 76 kg. If you weigh more than that, the difference is the rough amount — and the percentage calculator can turn it into a percent change if you want the relative figure.",
  },
  {
    q: "Is my data private?",
    a: "Yes. The calculation runs entirely in your browser — your height and weight are never uploaded, stored, or sent anywhere.",
  },
];

export default function BmiCalculatorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "BMI Calculator", path: "/tools/bmi-calculator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "BMI Calculator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>BMI</em> Calculator
            </>
          }
          tagline="Enter height and weight for your Body Mass Index instantly — with a color-coded category and visual scale."
        />

        <BmiCalculatorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your measurements are never uploaded, stored, or
          sent anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>BMI</em> calculator</>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Body Mass Index (BMI) is the standard quick check relating weight to height: weight in
            kilograms divided by height in meters squared. It sorts adults into four WHO categories
            — underweight (below 18.5), normal (18.5–24.9), overweight (25–29.9), and obese (30 and
            above) — used worldwide by doctors, insurers, and fitness programs as a first
            screening step. It is popular precisely because it needs only two numbers you already
            know, and this calculator gives you the answer the moment you type them, in metric
            (cm/kg) or imperial (ft/in/lbs), with your number color-coded and plotted on a 15–40
            visual scale so you can see exactly where you land.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The important honest note is what BMI does not measure: muscle mass, bone density, and
            body composition. A very muscular person can score as overweight while being perfectly
            healthy, and the adult cutoffs do not apply to children or during pregnancy. Treat the
            result as a starting point for a conversation — with your own records, or with a doctor
            — not as a verdict on your health. Your height and weight never leave your browser.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: don&apos;t use BMI to set a weight-loss target on its own — a
            single number can&apos;t tell you how fast or how much to lose. Use the{" "}
            <a href="/tools/percentage-calculator">percentage calculator</a> to work out the change
            as a percent of your current weight, and talk to a doctor or nutritionist before acting
            on a big shift.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Inputs & outputs"
          title={<>What you enter, <em>what you get</em></>}
          sub="Two numbers in, a number and a category out."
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
              t: "Input: height & weight",
              d: "Metric (cm and kg) or imperial (feet, inches, and lbs) — switch units anytime and the result converts instantly as you type.",
            },
            {
              t: "Your BMI number",
              d: "Weight in kg ÷ height in metres squared (or 703 × lbs ÷ inches²). One number, shown the moment both fields are filled.",
            },
            {
              t: "WHO category",
              d: "Color-coded by the WHO cutoffs: underweight below 18.5, normal 18.5–24.9, overweight 25–29.9, obese 30 and above.",
            },
            {
              t: "The 15–40 scale bar",
              d: "Your result is plotted on a visual scale from 15 to 40, so you can see at a glance how far you sit from the next category boundary.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your BMI</em></>} />
        <Steps
          steps={[
            {
              title: "Pick your units",
              text: "Metric (cm/kg) or imperial (ft/in/lbs) — switch anytime, the result converts instantly.",
            },
            {
              title: "Enter height & weight",
              text: "Type your numbers. The BMI, category, and scale position update live as you type.",
            },
            {
              title: "Read your result",
              text: "See your number color-coded by WHO category, plotted on the 15–40 scale bar.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a BMI check <em>helps</em></>}
          sub="A screening number, used honestly."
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
              t: "A gym member's first weigh-in",
              d: "A man joins a gym at 92 kg and 1.78 m. His BMI comes out at 29.0 — overweight, just under the obese line — and the trainer uses it as the baseline they re-check every month.",
            },
            {
              t: "A form that asks for BMI",
              d: "A woman applying for health insurance finds the form asks for her BMI, not just her weight. She enters 62 kg and 165 cm, gets 22.8 — normal — and fills the form in correctly.",
            },
            {
              t: "A diet plan's starting point",
              d: "A nutritionist's new client arrives with a BMI of 31.4. It doesn't diagnose anything, but it gives the nutritionist a concrete starting number and a healthy-range target (24.9) to plan around.",
            },
            {
              t: "A parent checking the chart",
              d: "A father wonders whether his teenage son's weight is on track — and learns here that adult cutoffs don't apply to children, so he books the pediatrician instead of worrying over the wrong number.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>BMI <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["age-calculator", "percentage-calculator", "unit-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
