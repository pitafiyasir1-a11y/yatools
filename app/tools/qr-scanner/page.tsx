import QrScannerClient from "./ToolClient";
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
  SITE,
} from "@/lib/site";

const tool: ToolDef = {
  slug: "qr-scanner",
  name: "QR Code Scanner",
  tagline: "QR code scanner from image — scan a photo, screenshot or live camera, free online.",
  description:
    "Free QR code scanner from image: upload a photo or screenshot and decode the QR code instantly in your browser — private, no app, no sign-up. Live camera scanning supported too.",
  category: "Everyday Utilities",
  keyword: "qr code scanner from image",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["qr-code-generator", "image-to-text", "image-converter"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "QR Code Scanner — YATools",
    url: `${SITE.url}/tools/qr-scanner`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Free QR code scanner from image — upload a photo or screenshot and decode it instantly in your browser, private, no app needed. Live camera supported too. Try it free now!",
  };
}

export const metadata = pageMeta({
  title: "QR Code Scanner from Image — Scan QR Code Online Free",
  description:
    "Free QR code scanner from image online: upload a photo or screenshot and decode the QR code instantly in your browser — private, no app, no sign-up. Try it free now!",
  path: "/tools/qr-scanner",
  keywords: [
    "qr code scanner from image",
    "qr scanner from image online",
    "qr code scanner free",
    "scan qr code online from image",
    "scan qr code from image",
    "qr code scanner online",
    "QR scanner",
    "scan QR code",
    "decode QR",
    "online QR reader",
  ],
});

const faqs = [
  {
    q: "How do I scan a QR code online?",
    a: "Two ways: upload a photo or screenshot that contains the code, or switch to the Live camera tab and scan a frame. The decoded text appears instantly with a copy button.",
  },
  {
    q: "How does this QR code scanner from image work?",
    a: "Yes — upload a JPG, PNG or WebP photo or screenshot containing the code and it decodes instantly in your browser. Nothing is uploaded: decoding runs on your device, so it is free and private, no app needed.",
  },
  {
    q: "Do I need to install an app?",
    a: "No. This scanner runs entirely in your web browser — on phones, tablets, and desktops. On mobile, the camera tab works like a built-in scanner app.",
  },
  {
    q: "The code won't scan. What should I try?",
    a: "Get closer so the code fills a good part of the frame, hold steady, and make sure it's evenly lit with no glare. Damaged or very tiny codes scan better from a screenshot than a shaky photo — zoom in and screenshot it first.",
  },
  {
    q: "Can it scan barcodes too?",
    a: "No — this decodes QR codes only. Other barcode types (EAN, Code128, Data Matrix) are not supported, so upload only QR images. A barcode that looks like a QR code at a glance will simply return no result.",
  },
  {
    q: "Is my scanned data private?",
    a: "Completely. The image is decoded inside your browser with the jsQR library. Your camera feed and photos are never uploaded, recorded, or stored anywhere, and the camera stops the moment you leave the camera tab.",
  },
  {
    q: "What can I do with the decoded text?",
    a: "The decoded text or URL is shown in full with a one-click copy button. If it's a link, paste it into your browser; if it's Wi-Fi credentials or contact info, copy it into the right app. Links are shown for you to open deliberately rather than auto-launched.",
  },

];

export default function QrScannerPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools/qr-scanner" },
          { name: "QR Code Scanner", path: "/tools/qr-scanner" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "QR Code Scanner" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free QR Code <em>Scanner</em> Online
            </>
          }
          tagline="Scan QR code online from image: decode QR codes from a photo or screenshot — instant, private, no app."
        />

        <QrScannerClient />
        <PrivacyNote>
          Decoding runs 100% in your browser with jsQR. Your camera feed and images never leave your device.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>QR Code Scanner</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A QR code scanner reads the data hidden in those pixel squares — no app install required. Upload a photo containing a QR code or point your device's camera at one, and this free online tool decodes it instantly in your browser with the jsQR library, revealing the link, text, Wi-Fi credentials, or contact card inside. It is the fastest way to open a QR link on a desktop, where phone cameras cannot help, or to decode a code from a screenshot someone sent you. Our guide <a href="/blog/scan-qr-code-from-picture">how to scan a QR code from a picture</a> covers the image-upload flow in detail.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Decoding happens entirely on your device: the image is analyzed locally and nothing is uploaded, so scanning codes with personal or sensitive content stays private, and the camera stops the moment you leave the camera tab. The decoded text appears ready to copy, and links are shown for you to open deliberately rather than auto-launched — which matters when a code arrives in a suspicious email. One honest limit: this decodes QR codes only, not other barcode types like EAN, Code128, or Data Matrix. If a code will not scan, try a sharper photo, better lighting, or a tighter crop — damaged or extremely tiny codes defeat every scanner, and a screenshot zoomed in on the code often works where a shaky photo fails.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: if you need to create a code rather than read one, <a href="/tools/qr-code-generator">QR Code Generator</a> builds it for you — this scanner only decodes. And if the code in front of you is a barcode on a product rather than a square QR code, no setting here will read it.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What you can <em>scan</em></>}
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
              t: "Image upload",
              d: "JPG, PNG, WebP — photos, screenshots, downloads. Images are downscaled for decoding; QR codes don't need megapixels.",
            },
            {
              t: "Live camera",
              d: "Uses your device camera with your permission. Point at the code, hit “Scan this frame”, and the result appears instantly. Works best with the code filling a good part of the frame, steady and glare-free.",
            },
            {
              t: "QR codes only",
              d: "This decodes QR codes. Other barcode types (EAN, Code128, Data Matrix) are not supported — upload only QR images.",
            },
            {
              t: "Privacy",
              d: "No accounts, no uploads, no tracking of what you scan. The camera stops the moment you leave the camera tab.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to <em>decoded</em></>} />
        <Steps
          steps={[
            {
              title: "Pick your source",
              text: "Upload an image containing a QR code, or open the Live camera tab and grant camera permission.",
            },
            {
              title: "Scan",
              text: "Uploads decode automatically. With the camera, point at the code and hit “Scan this frame” when it's in view.",
            },
            {
              title: "Copy the result",
              text: "The decoded text or link appears instantly. Copy it with one click, or paste a URL straight into your browser.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When a scanner <em>helps</em></>}
          sub="Your phone camera app can't do all of these."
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
              t: "Codes in screenshots",
              d: "A friend sends a screenshot of a Wi-Fi QR code in a chat. Instead of printing it or pointing a second phone at the screen, she uploads the screenshot and copies the password straight out.",
            },
            {
              t: "Desktop scanning",
              d: "A QR code arrives by email on a laptop with no phone handy — or the code is on the phone's own screen. The live camera tab scans it from the laptop's webcam.",
            },
            {
              t: "Check before you scan",
              d: "A suspicious QR code arrives in an email claiming to be a parcel delivery. The owner decodes it here first and sees it points to a lookalike login page — and never opens it.",
            },
            {
              t: "Copy long URLs",
              d: "A conference poster hides a 90-character registration link behind a QR code. Decode once, copy exactly, and paste it into the browser — no typo-prone retyping.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>QR scanner <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["qr-code-generator", "image-to-text", "image-converter"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
