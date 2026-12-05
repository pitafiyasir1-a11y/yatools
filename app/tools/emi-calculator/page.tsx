import EmiCalculatorClient from "./ToolClient";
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

const tool = toolBySlug("emi-calculator")!;

export const metadata = pageMeta({
  title: "EMI Calculator - Monthly Loan Payment in Any Currency",
  description:
    "EMI calculator: work out your monthly loan payment, total interest, and total payable from loan amount, interest rate, and tenure. Any currency — USD, PKR, INR, EUR, GBP and more. Free, in-browser.",
  path: "/tools/emi-calculator",
  keywords: [
    "emi calculator",
    "emi calculator online",
    "loan emi calculator",
    "emi calculator pkr",
    "home loan emi calculator",
    "car loan emi calculator",
  ],
});

const faqs = [
  {
    q: "What is EMI?",
    a: "EMI is the fixed monthly payment on a loan — Equated Monthly Instalment — covering part of the principal plus that month's interest. You pay the same amount every month until the loan is done.",
  },
  {
    q: "How is EMI calculated?",
    a: "With the reducing-balance formula: EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1), where P is the loan amount, r is the monthly interest rate, and n is the number of months. This calculator uses exactly that formula; at 0% the EMI is simply the loan amount divided by the months.",
  },
  {
    q: "Which currencies can I use?",
    a: "41 currencies, with USD as the default: PKR, INR, EUR, GBP, AED, SAR, CAD, AUD, JPY, CNY, and 30 more. Pick your currency and every amount is shown in it.",
  },
  {
    q: "Can I use it for a car loan or a home loan?",
    a: "Yes — any fixed-rate loan with a fixed tenure works the same way: home, car, or personal. It does not fit floating-rate loans where the rate changes during the tenure.",
  },
  {
    q: "Why is most of my early EMI interest?",
    a: "Interest is charged on the balance you still owe, which is highest at the start. As the balance shrinks, the interest share falls and the principal share grows — the year-by-year table shows this.",
  },
  {
    q: "Does a longer tenure mean a lower EMI?",
    a: "Yes — but you pay much more interest overall. A 20-year loan's total interest can nearly double the 10-year figure for the same amount. Compare both before choosing.",
  },
  {
    q: "Is this a bank quote?",
    a: "No. This is an estimate using the standard formula. Banks add processing fees, insurance, and their own rounding, and rates vary by borrower. Always confirm the final figures with your bank.",
  },
];

export default function EmiCalculatorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "EMI Calculator", path: "/tools/emi-calculator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "EMI Calculator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>EMI Calculator</em> — Any Currency
            </>
          }
          tagline="Work out your monthly loan payment, total interest, and year-by-year breakdown — in USD, PKR, INR, EUR, or 35+ other currencies."
        />

        <EmiCalculatorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your loan figures are never uploaded, stored, or
          sent anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>EMI calculator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Before you take a loan — home, car, or personal — you need one number: the monthly EMI.
            This free EMI calculator works it out from the loan amount, annual interest rate, and
            tenure, in any of 41 currencies with USD as the default. It loads with a ready example
            (500,000 at 12% for 5 years) so you can see the result before typing anything, and the
            numbers update live as you type — no button to press. It also shows total interest,
            total payable, and a year-by-year table of interest paid, principal paid, and balance
            left. Worked examples are on the blog: the{" "}
            <a href="/blog/emi-calculator-home-loan">EMI calculator for home loan</a> and the{" "}
            <a href="/blog/emi-calculator-car-loan">EMI calculator for car loan</a>.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            The number that matters most is the total interest, not the EMI. Stretching a loan to
            20 years instead of 10 shrinks the monthly payment but can nearly double what you pay
            the bank — and the year-by-year table shows it: early payments are mostly interest,
            and the principal share only grows as the balance shrinks. The maths is the standard
            reducing-balance formula, with one honest edge case handled: at a 0% rate the EMI is
            simply the loan amount divided by the number of months. Everything runs in your
            browser, so your loan figures are never uploaded or stored.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: this is an estimate for fixed-rate loans, not a bank quote. If
            your loan has a floating rate, or the bank adds processing fees, insurance, and its own
            rounding, the real monthly payment will differ — sometimes by enough to matter. Use it
            to compare tenures and set your budget, then confirm the final figures with your
            lender before signing. If you only need a percentage of one amount, the{" "}
            <a href="/tools/percentage-calculator">Percentage Calculator</a> is the quicker tool.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="What it covers"
          title={<>What the calculator <em>handles</em></>}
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
              t: "Currencies",
              d: "41 currencies, USD default — PKR, INR, EUR, GBP, AED, SAR, CAD, AUD, JPY, CNY, and 30 more. Every figure is shown in the currency you pick.",
            },
            {
              t: "Loan types",
              d: "Any fixed-rate loan with a fixed tenure: home, car, or personal. Enter tenure in years or months — the calculator converts years to months itself.",
            },
            {
              t: "What you get",
              d: "Monthly EMI, total interest (with interest as a percentage of the loan amount), total payable, and a year-by-year table.",
            },
            {
              t: "What it leaves out",
              d: "Processing fees, insurance, floating rates, and bank rounding are not included. A 0% rate is handled (EMI = amount ÷ months) — but confirm the final figures with your lender.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your EMI</em></>} />
        <Steps
          steps={[
            {
              title: "Enter the loan",
              text: "Loan amount, annual interest rate, and tenure in years or months — pick your currency first.",
            },
            {
              title: "Read your EMI",
              text: "See the monthly payment, total interest, and total payable — updated live as you type.",
            },
            {
              title: "Compare tenures",
              text: "Try 10 vs 20 years in the table and see how the total interest changes before you commit.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When the EMI <em>decides the loan</em></>}
          sub="Compare before you commit."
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
              t: "First home, 10 vs 20 years",
              d: "A first-time buyer is offered a home loan and must choose the tenure. She runs the same amount at 10 and 20 years: the 20-year EMI is smaller, but the total interest nearly doubles, so she picks the shorter loan she can afford.",
            },
            {
              t: "Car loan vs monthly budget",
              d: "A buyer finds a car he likes and the dealer quotes a monthly payment. He enters the price, the dealer's rate, and 5 years here to check whether the EMI fits his salary after rent and bills.",
            },
            {
              t: "PKR loan, real cost",
              d: "A borrower in Karachi is comparing a PKR personal loan from two banks at different rates. He runs both rates on the same amount and tenure and sees, in rupees, how much more the higher rate costs over the full loan.",
            },
            {
              t: "Personal loan for shop stock",
              d: "A shop owner needs a short personal loan to buy stock before Eid. She enters a 12-month tenure, finds the EMI higher than expected, and borrows less to keep the payment inside her cash flow.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>EMI <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["percentage-calculator", "invoice-generator", "unit-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
