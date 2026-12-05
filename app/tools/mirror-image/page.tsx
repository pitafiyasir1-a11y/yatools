import MirrorImageClient from "./ToolClient";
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
  slug: "mirror-image",
  name: "Mirror Image",
  tagline: "Flip any photo horizontally or vertically.",
  description:
    "Mirror an image online for free. Flip photos horizontally or vertically with a live preview — great for fixing selfies and creating symmetric edits.",
  category: "Everyday Utilities",
  keyword: "mirror image online",
  badge: "Free",
  badgeColor: "green",
  api: null,
  related: ["invert-image", "image-cropper", "image-resizer"],
};

function softwareAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mirror Image — YATools",
    url: `${SITE.url}/tools/mirror-image`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: "Mirror images free online — flip photos horizontally or vertically with a live preview. Fix selfies, create symmetry art. No sign-up. Try it free now!",
  };
}

export const metadata = pageMeta({
  title: "Mirror Image Online - Flip Photos Horizontally Free",
  description:
    "Mirror images free online — flip photos horizontally or vertically with a live preview. Fix selfies, create symmetry art. No sign-up. Try it free now!",
  path: "/tools/mirror-image",
  keywords: [
    "mirror image online",
    "mirror photo",
    "flip image",
    "mirror image horizontally",
    "flip photo online",
  ],
});

const faqs = [
  {
    q: "What's the difference between horizontal and vertical mirroring?",
    a: "Horizontal mirroring swaps left and right — the way a bathroom mirror flips you. Vertical flipping swaps top and bottom, like turning the photo upside down and back. Pick Both to do the two at once, which is exactly the same as rotating the image 180°.",
  },
  {
    q: "Why is my selfie backwards?",
    a: "Front cameras show you a mirrored preview while you pose, because that feels natural — like looking in a mirror. Many phones then save the photo the same mirrored way, so any text on your shirt reads backwards and your parting is on the wrong side. One horizontal flip puts everything back the way the world actually sees you.",
  },
  {
    q: "Does mirroring reduce image quality?",
    a: "No. The flip is a pure pixel rearrangement at the original resolution — dimensions and sharpness are untouched, and no colour is changed. Only the format you choose for download affects the file: PNG is lossless, JPG re-encodes at 92% quality.",
  },
  {
    q: "What happens if I mirror an image twice?",
    a: "You get the original back — mirroring is fully reversible. Flip horizontally twice and every pixel returns to its starting place. Combining a horizontal and a vertical flip equals a 180-degree rotation, a handy trick when a photo needs turning upside down.",
  },
  {
    q: "Does mirroring work on PNGs with transparency?",
    a: "Yes. Transparent areas stay transparent — mirroring only rearranges pixels horizontally or vertically, so logos and cutouts with alpha channels flip cleanly. Download as PNG to keep that transparency; JPG has no transparency support, so it can't preserve it.",
  },
  {
    q: "Can mirroring fix a screenshot with backwards text?",
    a: "Yes — that is one of the best uses for it. Screenshots taken in a mirror, or frames grabbed from a mirrored video call, read backwards. A horizontal flip makes the text readable again without retyping anything.",
  },
  {
    q: "Can anyone else see the photo I flip?",
    a: "No. The flip happens entirely in your browser with the canvas engine. Your photo never leaves your device, nothing is uploaded, and nothing is stored — safe for personal pictures you would not share with a server.",
  },

];

export default function MirrorImagePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd data={webAppJsonLd(tool)} />
      <JsonLd data={softwareAppJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: "Mirror Image", path: "/tools/mirror-image" },
        ])}
      />
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <Breadcrumbs trail={[{ name: "Home", href: "/" }, { name: "Mirror Image" }]} />
        <ToolHero
          slug={tool.slug}
          badge={tool.badge}
          badgeColor={tool.badgeColor}
          title={
            <>
              Free Mirror <em>Image</em> Online
            </>
          }
          tagline="A free mirror-image tool: flip any photo horizontally or vertically — live preview, no sign-up, fully private."
        />

        <MirrorImageClient />
        <PrivacyNote>
          Everything runs 100% in your browser — your photo is never uploaded, processed, or
          stored anywhere.
        </PrivacyNote>
        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="About this tool" title={<>About the <em>Mirror Image</em></>} />
        <div style={{ maxWidth: 780 }}>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            A mirror image flips your photo like a reflection — horizontally for a left-right swap, vertically for a top-bottom flip, or both at once, which is the same as rotating 180°. Upload any picture to this free online tool, choose the direction, and the live preview shows the mirrored result beside the original before you download anything. The most common use is fixing selfies: front cameras often save the mirrored preview, so faces and shirt text look backwards — one horizontal flip restores reality. Find it alongside the other one-click edits in the <a href="/image-tools">image tools</a> collection.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: 14 }}>
            Mirroring only rearranges pixels, so no quality is lost and dimensions stay identical — a flipped PNG keeps its transparency, and a flipped JPG is simply re-encoded at 92% quality on download. The preview updates the moment you toggle direction, so you can compare both flips against the original. Everything happens in your browser: your photos are never uploaded or stored, making this safe for personal pictures you would not share with a server.
          </p>
          <p style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.75 }}>
            When NOT to use this: mirroring moves pixels around, it never changes their colours. If your photo faces the right way but the colours look wrong — a washed-out scan, a photo that needs the negative look — flipping it twice just hands you the same picture back. Recolour it instead with the <a href="/tools/invert-image">Invert Image</a> tool.
          </p>
        </div>


        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Formats & limits"
          title={<>What flipping <em>keeps</em> — and what it changes</>}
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
              t: "Input",
              d: "Any image your browser can open — PNG, JPG, WebP, GIF, BMP. There is no stated file-size limit; very large images just use more browser memory while they flip.",
            },
            {
              t: "Flip modes",
              d: "Three choices: horizontal (left ↔ right), vertical (top ↕ bottom), or both at once — which is exactly a 180° rotation.",
            },
            {
              t: "Output: PNG",
              d: "Lossless, and transparent areas stay transparent — logos and cutouts with alpha channels flip cleanly.",
            },
            {
              t: "Output: JPG",
              d: "Smaller files, re-encoded at 92% quality. JPG has no transparency support, so pick PNG for anything with a transparent background.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="How it works" title={<>Three steps to a <em>perfect flip</em></>} />
        <Steps
          steps={[
            {
              title: "Upload a photo",
              text: "Drag and drop any image or click to browse. The original appears instantly next to the live mirrored preview.",
            },
            {
              title: "Pick a flip direction",
              text: "Choose horizontal, vertical, or both. The preview updates live, so you see exactly what you'll download.",
            },
            {
              title: "Download it",
              text: "Grab the mirrored photo as PNG for a lossless copy or JPG for a smaller file — at the original resolution.",
            },
          ]}
        />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead
          label="Use cases"
          title={<>When <em>mirroring</em> comes in handy</>}
          sub="A simple flip fixes more everyday annoyances than you'd think."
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
              t: "A selfie with backwards shirt text",
              d: "A graduate's front-camera photo has her university name reading backwards across her shirt. One horizontal flip later, the text reads correctly and the photo is ready to post.",
            },
            {
              t: "An iron-on T-shirt transfer",
              d: "Iron-on transfers must be printed mirrored, or the design lands backwards on the shirt. A crafter mirrors the artwork here first, prints it, and the finished shirt reads perfectly.",
            },
            {
              t: "A symmetrical logo draft",
              d: "A designer building a logo mirrors one half of a hand-drawn mark to check it is perfectly symmetrical — the flipped copy exposes every wobble the eye missed in the original.",
            },
            {
              t: "A mirrored video-call screenshot",
              d: "A teacher grabs a whiteboard frame from a recorded video call, but the writing reads backwards because the call mirrored the camera. A horizontal flip makes the notes readable for the class handout.",
            },
          ].map((c) => (
            <div key={c.t} className="card" style={{ padding: 20 }}>
              <h3 style={{ fontWeight: 800, fontSize: "1rem", marginBottom: 8 }}>{c.t}</h3>
              <p style={{ color: "var(--text2)", fontSize: "0.9rem", lineHeight: 1.65 }}>{c.d}</p>
            </div>
          ))}
        </div>

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="FAQ" title={<>Mirroring <em>questions</em></>} />
        <FaqList faqs={faqs} />

        <hr className="sec-rule" style={{ margin: "44px 0" }} />
        <SectionHead label="Keep exploring" title={<>Related <em>tools</em></>} />
        <RelatedTools slugs={["invert-image", "image-cropper", "image-resizer"]} />

        <div style={{ marginTop: 48 }}>
          <ApiCta />
        </div>
      </div>
    </>
  );
}
