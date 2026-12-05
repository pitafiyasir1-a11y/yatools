import UnitConverterClient from "./ToolClient";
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

const tool = toolBySlug("unit-converter")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Unit Converter — YATools",
    url: `${SITE.url}/tools/unit-converter`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Convert units free online — length, weight, temperature, and data sizes. Type a number and see every conversion instantly. No sign-up needed. Try it now!",
  };
}

export const metadata = pageMeta({
  title: "Unit Converter - Convert Length, Weight & Data Free Online",
  description:
    "Convert units free online — length, weight, temperature, and data sizes. Type a number and see every conversion instantly. No sign-up needed. Try it now!",
  path: "/tools/unit-converter",
  keywords: [
    "unit converter online",
    "unit converter",
    "convert units",
    "metric to imperial",
    "measurement converter",
  ],
});

const faqs = [
  {
    q: "Which unit categories are supported?",
    a: "Four: Length (mm, cm, m, km, inches, feet, yards, miles), Weight (mg, g, kg, oz, lb), Temperature (°C, °F, K), and Data (B, KB, MB, GB, TB). Type one value and pick the input unit — every other unit in that category converts instantly.",
  },
  {
    q: "Are temperature conversions accurate?",
    a: "Yes. Temperature uses the proper formulas — °F = °C × 9/5 + 32 and K = °C + 273.15 — not simple multipliers. If your input lands below absolute zero (−273.15 °C), the tool flags it as impossible.",
  },
  {
    q: "Is 1 KB 1000 or 1024 bytes here?",
    a: "1024 — the convention operating systems use when reporting file and disk sizes. So 1 GB = 1024 MB here. Storage manufacturers sometimes advertise 1 GB as 1,000 MB, which is why a “1 TB” drive shows up smaller in your OS.",
  },
  {
    q: "How precise are the results?",
    a: "Results are rounded to 10 significant digits, so you see 2.54 cm for an inch — not 2.5399999999. Good enough for real work, clean enough to copy-paste.",
  },
  {
    q: "Why is there no volume or currency category?",
    a: "The tool covers the four categories it can convert exactly: length, weight, temperature, and data. Volume units like cups depend on the ingredient, and currency needs live exchange rates that change daily — neither fits a fixed offline converter. For money questions, try the Percentage Calculator instead.",
  },
  {
    q: "Is my data private?",
    a: "Completely. Conversions run in your browser with plain JavaScript — nothing is typed into a server, stored, or tracked.",
  },
  {
    q: "How do I convert miles to kilometers?",
    a: "Select length, enter your miles value, and the kilometer equivalent appears instantly alongside every other length unit.",
  },

];

export default function UnitConverterPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/unit-converter" },
          { name: "Unit Converter", path: "/tools/unit-converter" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Unit Converter" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Unit <em>Converter</em> Online
            </>
          }
          tagline="A free unit converter: length, weight, temperature, and data sizes — type a number and see every conversion at once."
        />

        <UnitConverterClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your numbers are never uploaded, stored, or sent
          anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Unit Converter</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A unit converter answers the everyday question of how much that is in the units you understand. Type a number into this free online tool and instantly see it converted across length, weight, temperature, and data storage — metric and imperial side by side, every unit in the category at once, with no second step. Travellers convert miles to kilometres, cooks switch Fahrenheit to Celsius, and developers translate gigabytes to megabytes without mental arithmetic. Tap any result card and it becomes the new input, keeping the same number, so you can flip a conversion around without retyping.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Conversions use standard international definitions: an inch is exactly 2.54 cm, a pound 453.59237 g, a mile 1609.344 m. Temperature is the exception that proves the rule — it needs real formulas, not a single multiplier, so °F to °C uses (°F − 32) × 5/9 and Kelvin adds 273.15, and any value below absolute zero (−273.15 °C) is flagged as impossible. For data sizes the tool follows the 1024 convention your operating system uses (1 KB = 1024 B), which is why a “1 TB” drive shows up as about 931 GB — the same bytes measured two ways. Results are rounded to 10 significant digits, so you get clean, copy-pasteable numbers. Everything calculates instantly in your browser with no sign-up and no data leaving your device.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if the question is a percentage rather than a unit — what is 15% off, or what share is 40 of 250 — <a href="/tools/percentage-calculator">Percentage Calculator</a> answers it directly. And do not use it for currency or for volume measures like cups to millilitres: exchange rates change daily and cup conversions depend on the ingredient, so neither belongs in a fixed converter.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>Conversions <em>done right</em></>}
          sub="The details other converters get wrong."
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
              t: "Categories & units",
              d: "Length: mm, cm, m, km, in, ft, yd, mi. Weight: mg, g, kg, oz, lb. Temperature: °C, °F, K. Data: B, KB, MB, GB, TB. One value converts to every unit at once.",
            },
            {
              t: "Temperature needs formulas",
              d: "Length and weight convert with a single multiplication factor. Temperature doesn't: converting °F to °C needs an offset as well as a scale ((°F − 32) × 5/9). This tool uses the real formulas, and warns you about values below absolute zero.",
            },
            {
              t: "1024, not 1000, for data",
              d: "We use 1024-based units (1 KB = 1024 B) because that's what your OS reports. If a “1 TB” drive shows 931 GB on your computer, that's the same bytes measured two ways — 1,000,000,000,000 ÷ 1024⁴ ≈ 931 GB.",
            },
            {
              t: "Precision & gaps",
              d: "Results are rounded to 10 significant digits — 2.54 cm for an inch, not 2.5399999999. Weight has no stones unit (1 st = 14 lb): convert to lb first and divide by 14. There is no volume or currency category.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>any conversion</em></>} />
        <Steps
          steps={[
            {
              title: "Pick a category",
              text: "Length, Weight, Temperature, or Data — tap the tab for the kind of conversion you need.",
            },
            {
              title: "Enter a value and unit",
              text: "Type the number and choose what it's in — say, 5 miles, 72 °F, or 2.5 GB. Results update as you type.",
            },
            {
              title: "Read every result",
              text: "The whole category converts at once — no second step. Tap any card to flip that unit into the input.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>Typical <em>use cases</em></>}
          sub="Four everyday jobs where the right number matters."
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
              t: "The road-trip distance",
              d: "A driver in the US sees the next city is 120 miles away and wants it in kilometres for a friend back home. Type 120, unit miles — 193.1 km appears instantly.",
            },
            {
              t: "The American recipe",
              d: "A baker opens a US recipe: bake at 350 °F. Enter 350, unit °F — 176.7 °C. The oven dial says 180 °C. Close enough — dinner is saved.",
            },
            {
              t: "The video upload quota",
              d: "A creator's raw footage is 47.3 GB and the upload quota is 50 GB. Enter 47.3, unit GB — 48,435 MB. That is 2.7 GB under the limit, so the upload goes ahead.",
            },
            {
              t: "The parcel to the US",
              d: "A shop owner in Karachi weighs a parcel at 2.5 kg for a US shipping form that asks for pounds. Type 2.5, unit kg — 5.51 lb, ready to write on the form.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Unit converter <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["percentage-calculator", "age-calculator", "emi-calculator"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
