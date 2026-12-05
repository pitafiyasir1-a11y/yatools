import QrToolClient from "./ToolClient";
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

const tool = toolBySlug("qr-code-generator")!;

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "QR Code Generator — YATools",
    url: `${SITE.url}/tools/qr-code-generator`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Free QR code generator with no sign-up and no expiration — create scannable codes for links, text, Wi-Fi credentials, and more. Custom colors, styles, and high-res PNG download. Try now!",
  };
}

export const metadata = pageMeta({
  title: "Best Free QR Code Generator — No Sign Up, No Expiration",
  description:
    "Free QR code generator with no sign-up and no expiration — create scannable codes for links, text, Wi-Fi credentials, and more. Custom colors, styles, and high-res PNG download. Try now!",
  path: "/tools/qr-code-generator",
  keywords: [
    "best free qr code generator",
    "QR code generator",
    "create QR code",
    "QR maker",
    "QR code maker",
    "generate QR",
    "qr code generator free no expiration",
    "qr code generator free no sign up",
    "qr code generator with logo",
  ],
});

const faqs = [
  {
    q: "Do my QR codes expire?",
    a: "No. Your content is encoded straight into the code — a static QR code with nothing stored anywhere, so there is nothing to expire. It works as long as the link stays valid; change the destination and reprint.",
  },
  {
    q: "Can I add my logo to the QR code?",
    a: "Yes — upload any image and it is placed in the center on a white rounded backdrop, auto-sized to at most 20% of the code. Error correction auto-bumps to at least Medium (15%). Test-scan once before printing a batch.",
  },
  {
    q: "Do styled codes (dots, round eyes, colors) still scan?",
    a: "On modern phones, yes — dot and rounded modules and restyled corner eyes scan fine while contrast stays strong, and the tool warns you if your contrast ratio drops below 3. Inverted (light-on-dark) codes fail on many cameras, so stick to dark on light.",
  },
  {
    q: "Which error correction level should I choose?",
    a: "Error correction keeps a code scannable when part of it is damaged or covered. Low (7%) suits clean screens and prints; Medium (15%) is a good default and the minimum with a logo. Use Quartile (25%) or High (30%) for small codes or textured surfaces — higher levels make the code denser, so keep the content short.",
  },
  {
    q: "What is the quiet zone and how big should it be?",
    a: "The quiet zone is the blank margin scanners use to find the code — 4 modules is the standard and the default here. Below 4, codes may scan poorly on prints or at a distance.",
  },
  {
    q: "What download size should I pick?",
    a: "512 px suits screens, 1024 px covers most printing, 2048 px stays sharp on posters and signage. SVG is vector and scales infinitely — ideal for print. Note SVG exports don't carry the logo; download PNG if you added one.",
  },
  {
    q: "How do I make a QR code for my Wi-Fi?",
    a: "Choose the Wi-Fi mode and enter your network name (SSID), password, and security type. The code encodes the standard WIFI: payload, so guests scan once and join instantly — see our blog guide to QR codes for Wi-Fi.",
  },

];

export default function QrCodePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={webAppJsonLd({ ...tool, slug: "qr-code", name: "QR Code Generator" })}
      />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/qr-code" },
          { name: "QR Code Generator", path: "/tools/qr-code" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs
          trail={[
            { name: "Home", href: "/" },
            { name: "QR Code Generator" },
          ]}
        />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free QR Code <em>Generator</em> Online
            </>
          }
          tagline="A free QR code generator: create crisp, scannable codes for links, text, and Wi-Fi — custom styles, high-res download, no expiry."
        />

        <QrToolClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your text, URLs, and Wi-Fi passwords are never
          uploaded or stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>QR Code Generator</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A QR code generator turns links, text, and Wi-Fi credentials into scannable squares in seconds. Type a website address, a block of text, or your Wi-Fi name and password into this free online tool and get a crisp QR code to download as a high-resolution PNG or a scalable SVG. Cafes print them for menus, creators link them to portfolios, teachers share resources with a scan, and small businesses put them on packaging — anywhere typing a URL is too slow. The code updates live as you type.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Every code is generated entirely in your browser with a built-in encoder, so your data never leaves your device, and the codes never expire because the information is encoded directly in the image — no account, no short link, nothing stored. Style codes with custom colors, dot or rounded modules, and restyled corner eyes, then check the live preview and contrast warning before downloading. Styled codes scan as reliably as black-and-white when contrast stays strong and the quiet zone is preserved — pick a larger size for print, a smaller one for screens, and test-scan before a big print run.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you need to change where a printed code points after it is out in the world, a static code cannot help — the destination is baked into the image, so you would have to reprint. And to read a code on paper rather than make one, use the <a href="/tools/qr-scanner">QR Scanner</a> instead. For the Wi-Fi use case, see our guide on <a href="/blog/qr-code-generator-for-wifi">QR codes for Wi-Fi</a>.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>encode</em></>}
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
              t: "Content types",
              d: "Plain text, URLs, Wi-Fi (SSID, password, WPA/WEP/open, hidden networks), email, SMS, and phone numbers — each in its standard payload format.",
            },
            {
              t: "Downloads",
              d: "PNG at 512, 1024, or 2048 px for screens and print, or SVG vector for infinitely scalable output. SVG exports don't carry the logo — download PNG if you added one.",
            },
            {
              t: "Logos & error correction",
              d: "A center logo is auto-sized to at most 20% of the code, and error correction bumps to at least Medium (15%) when one is added. Levels: Low (7%), Medium (15%), Quartile (25%), High (30%).",
            },
            {
              t: "Content size",
              d: "A QR code holds only so many bytes, and the cap depends on the error correction level — higher correction means less room. If your text is too long, the tool shows the exact byte limit; shorten the content or drop a level.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>your code</em></>} />
        <Steps
          steps={[
            {
              title: "Enter your content",
              text: "Paste a URL, type plain text, or fill in the Wi-Fi, email, SMS, or phone fields. The QR code updates live as you type.",
            },
            {
              title: "Tune the design",
              text: "Pick square, rounded, or dot module styles, restyle the corner eyes, set custom colors with a live contrast check, adjust the quiet-zone margin, and drop your logo into the center — the preview updates instantly.",
            },
            {
              title: "Download & share",
              text: "Save as high-res PNG (up to 2048 px) for print and screens, or as SVG for infinitely scalable vector output. Test-scan with your phone first, especially after styling.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a QR code <em>helps</em></>}
          sub="One scan beats typing a long address."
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
              t: "Cafe Wi-Fi on the table",
              d: "A cafe owner prints one code on each table tent. Customers scan it and join the guest network instantly instead of asking staff for the password.",
            },
            {
              t: "Teacher sharing a worksheet",
              d: "A teacher puts a code on the whiteboard linking to the day's worksheet, and thirty students scan it to open the same PDF on their phones in seconds.",
            },
            {
              t: "Market stall taking orders",
              d: "A stall seller at a weekend bazaar prints a code on the price board that opens her WhatsApp chat. Shoppers scan it, send their order, and pay while she serves the next customer.",
            },
            {
              t: "Event check-in link",
              d: "An organizer prints a code on the event poster that opens the registration form. Attendees scan it from the poster and sign up on the spot, instead of remembering to do it later.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>QR code <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["qr-scanner", "url-encoder-decoder", "website-screenshot"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
