import InvoiceGeneratorClient from "./ToolClient";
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

const tool = toolBySlug("invoice-generator")!;

export const metadata = pageMeta({
  title: "Invoice Generator Free No Sign Up - Make Invoices in Any Currency",
  description:
    "Invoice generator free, no sign-up: Full mode with your logo and brand colour, discounts, shipping and per-item tax, payment details, and a one-click PDF download — or Simple mode for a small shop (just your business, your client, the items, and the total) — in any currency (USD, PKR, INR, EUR, GBP and more). 100% in-browser.",
  path: "/tools/invoice-generator",
  keywords: [
    "invoice generator free no sign up",
    "invoice generator free",
    "free invoice maker",
    "make invoice online free",
    "invoice generator pkr",
    "invoice template free",
  ],
});

const faqs = [
  {
    q: "Is this invoice generator really free with no sign-up?",
    a: "Yes. No account, no trial, no watermark. Fill in your details, pick a currency, and download the invoice as a PDF with one click — or use your browser's print dialog if you prefer.",
  },
  {
    q: "Is there a simple mode for a small shop?",
    a: "Yes — tap Simple at the top of the tool: just your business, your client, the line items, and the total. No logo, tax settings, or payment boxes in the way. The tool opens in Full mode, with branding, discounts, deposits, and payment details, and it remembers your last choice in your own browser, so a small shop stays on Simple and a bigger business stays on Full.",
  },
  {
    q: "Which currencies can I use?",
    a: "USD, EUR, GBP, PKR, INR, AED, SAR, CAD, AUD, JPY, CNY and 30 more. Amounts are formatted in the currency you pick, so the same invoice works for a client in Lahore, London, or New York.",
  },
  {
    q: "How do I save the invoice as a PDF?",
    a: "Press “Download PDF (1-click)” and a real PDF file downloads straight away, named after your invoice number and client — for example INV-001-Northwind-Traders.pdf. The invoice number bumps itself up for your next invoice. If you prefer, “Print / Save as PDF” still opens your browser's print dialog, where you choose “Save as PDF”. Only the invoice itself prints, not the rest of the page.",
  },
  {
    q: "Does it calculate tax?",
    a: "Yes. Enter a tax percentage and it is applied automatically — and you can mark individual line items as tax-exempt when some of your work is not taxed. Rename the label to GST or VAT if that is what your country calls it. Leave it at 0 if your work is not taxed — freelancers in many countries charge no tax on services.",
  },
  {
    q: "How many line items can I add?",
    a: "As many as you need — there is no limit. Each item has a description, quantity, unit (hours, pieces, days, or a flat fee), and rate; the amount is qty × rate and the totals update live as you type. Drag items to reorder them, and long invoices flow cleanly across pages when printed.",
  },
  {
    q: "Can I add a discount, shipping, or a deposit?",
    a: "Yes. Turn on Discount (a percentage or a flat amount), Shipping / Handling, and Amount Paid — the invoice shows the balance due, and “Paid in full” when nothing is left to pay.",
  },
  {
    q: "Can I save my business details and re-edit an invoice later?",
    a: "Yes, without an account. Turn on “Remember my business details” and your name, logo, and payment details are saved in your own browser for next time. “Save draft (.json)” downloads the whole invoice as a file — load it back with “Load draft” weeks later, edit it, and download a fresh PDF.",
  },
  {
    q: "What should I write in the notes field?",
    a: "Payment terms, mainly. The placeholder suggests “Payment due within 14 days” — and the due date defaults to 14 days from today. Bank details have their own box now (bank name, account/IBAN, Raast/UPI/PayPal, even a payment QR code), so the client has everything in one place.",
  },
  {
    q: "Is my business and client data private?",
    a: "Yes. The generator runs entirely in your browser. Business names, client emails, and amounts are never uploaded, stored, or sent anywhere.",
  },
];

export default function InvoiceGeneratorPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Invoice Generator", path: "/tools/invoice-generator" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Invoice Generator" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free <em>Invoice Generator</em> — Any Currency
            </>
          }
          tagline="Create a professional invoice in minutes. Full mode gives you everything — your logo and brand colour, discounts and tax, payment details, and any currency; Simple mode keeps it to the basics for a small shop — then download a real PDF with one click."
        />

        <InvoiceGeneratorClient />
        <PrivacyNote>
          Everything runs 100% in your browser — business and client details are never uploaded,
          stored, or sent anywhere.
        </PrivacyNote>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>invoice generator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Freelancers and small businesses lose time — and money — to messy invoices. This free
            invoice generator keeps it simple: who you are, who you&apos;re billing, what the work
            was, and what it costs. Totals update live as you type, tax is one field, and the
            currency dropdown covers USD, PKR, INR, EUR, GBP, AED, SAR and 30 more, so the same
            tool works whether your client pays in rupees, dollars, or dirhams. A worked example
            makes the math concrete: a designer bills a client for website fixes — 6 hours at Rs
            2,500 an hour is Rs 15,000 — plus a logo refresh at a flat Rs 8,000. The subtotal is Rs
            23,000, tax is 0, and the total is Rs 23,000, due 14 days from today — the due date the
            tool fills in for you automatically. Our guide, <a href="/blog/invoice-generator-online-free">invoice generator online free: make professional invoices</a>, walks through the same example step by step.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Press “Download PDF (1-click)” and a real PDF file downloads straight away, named
            after your invoice number and client — the number bumps itself up for the next invoice.
            The invoice looks the same on every device and prints cleanly on A4 or Letter. A clear
            invoice gets paid faster: put the invoice number and due date on each one, add your
            payment details (bank, IBAN, Raast, or a payment QR code) in their own box, and keep
            the notes line for payment terms — “Payment due within 14 days” beats chasing a client
            later. There is no limit on line items: each has a description, quantity, unit, and
            rate, the amount for every line is simply quantity × rate, and you can add a discount,
            shipping, or a deposit and watch the balance due update live.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: this generator makes one invoice at a time — it is not an
            accounting system, so it won&apos;t track who has paid, send reminders, or store your
            client list. If you need the tax or discount percent itself worked out first, run the
            numbers through the <a href="/tools/percentage-calculator">percentage calculator</a>{" "}
            and then enter the result here.
          </p>
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Fields & limits"
          title={<>What goes on <em>your invoice</em></>}
          sub="Unlimited line items, 40+ currencies, live totals."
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
              t: "Simple or Full — your choice",
              d: "The tool opens in Full mode: your logo and brand, discounts, deposits, and payment details — everything a bigger business needs. Tap Simple at the top for just the basics, made for a small shop. Your last choice is remembered in your own browser.",
            },
            {
              t: "Your business & your client",
              d: "“From” carries your business name and details; “Bill to” carries the client's. Add an invoice number and dates — the due date defaults to 14 days from today.",
            },
            {
              t: "Unlimited line items",
              d: "Each item has a description, quantity, unit (hours, pieces, days, flat), and rate; the amount is qty × rate. Drag items to reorder, mark some tax-exempt, and add as many as the job needs — totals update live with every keystroke.",
            },
            {
              t: "40+ currencies, flexible math",
              d: "USD, EUR, GBP, PKR, INR, AED, SAR, CAD, AUD, JPY, CNY and 30 more, formatted in the currency you pick. Add a discount (percent or flat), shipping, and an amount paid — the balance due updates live.",
            },
            {
              t: "One-click PDF download",
              d: "Press “Download PDF (1-click)” and a real PDF file downloads, named after your invoice number and client. Print-to-PDF through your browser's dialog still works too — and only the invoice prints, never the form around it.",
            },
            {
              t: "Your brand, your details saved",
              d: "Upload your logo, pick a brand colour and a layout (Modern Bold, Minimal, or Classic Receipt), add payment details and a signature or stamp. “Remember my business details” saves them in your browser, and drafts save as .json files you can re-edit later.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your invoice</em></>} />
        <Steps
          steps={[
            {
              title: "Fill in the details",
              text: "Your business, your client, invoice number and dates, then line items with quantity and rate.",
            },
            {
              title: "Pick a currency and tax",
              text: "Choose from 40+ currencies and set a tax percentage if one applies. Add a discount, shipping, or a deposit if the job needs one. Totals update live.",
            },
            {
              title: "Download as PDF",
              text: "Press “Download PDF (1-click)” and send the file to your client — or use Print if you prefer the browser's dialog.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a clear invoice <em>gets paid</em></>}
          sub="Professional on paper, painless to send."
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
              t: "A freelancer's first foreign client",
              d: "A developer in Lahore lands a client in London and needs an invoice in GBP, not PKR. He picks GBP from the dropdown, lists 20 hours at £25, and sends a PDF that looks like it came from an agency.",
            },
            {
              t: "A tutor's monthly billing",
              d: "A home tutor bills three families at month-end. Each invoice lists the sessions as line items — 8 sessions × Rs 1,500 — with a 14-day due date, so parents know exactly what they're paying for.",
            },
            {
              t: "A small shop's repair job",
              d: "A mobile-repair shop fixes a customer's phone and needs a receipt-invoice on the spot: one line for the screen (Rs 6,500), one for labour (Rs 1,000), tax at 0, total Rs 7,500 — printed before the customer leaves.",
            },
            {
              t: "A designer chasing late payment",
              d: "A designer resends an invoice with the number, due date, and 'Payment due within 14 days' in the notes — and the client pays the same week.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Invoice <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["percentage-calculator", "text-to-pdf", "unit-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
