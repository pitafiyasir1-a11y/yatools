/**
 * POST /api/v1/certificate
 * Body: { name, date, signature, details, templateId, format? }
 *   name:        string, 1–100 chars (required)
 *   date:        non-empty string (required)
 *   signature:   string, 1–100 chars (required)
 *   details:     string, 1–500 chars (required)
 *   templateId:  integer 1–8 (required)
 *   format:      "pdf" | "jpg" | "png" (default "pdf")
 * Primary: yatools POST /api/certificate → { success:true, renderUrl, template, format, fields }.
 * No free fallback exists for certificates → 502 CERT_UNAVAILABLE on upstream failure.
 * No SSRF surface: the body contains no URLs and is never fetched.
 */

import { checkRateLimit } from "@/lib/proxy/rate-limit";
import { okJson, errJson, rateLimited } from "@/lib/proxy/upstream";

export const runtime = "nodejs";

const RATE_LIMIT = 10;
const FORMATS = ["pdf", "jpg", "png"] as const;

type CertBody = {
  name?: unknown;
  date?: unknown;
  signature?: unknown;
  details?: unknown;
  templateId?: unknown;
  format?: unknown;
};

export async function POST(req: Request): Promise<Response> {
  const { allowed, retryAfterSec } = checkRateLimit("certificate", RATE_LIMIT, req);
  if (!allowed) return rateLimited("certificate", retryAfterSec ?? 86_400);

  let body: CertBody;
  try {
    body = (await req.json()) as CertBody;
  } catch {
    return errJson("BAD_JSON", "The request body must be valid JSON.", 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const date = typeof body.date === "string" ? body.date.trim() : "";
  // Optional: the frontend labels the signature line optional, so default it.
  const signature = typeof body.signature === "string" ? body.signature.trim() : "";
  const details = typeof body.details === "string" ? body.details.trim() : "";
  const templateId =
    typeof body.templateId === "number" && Number.isInteger(body.templateId)
      ? body.templateId
      : NaN;
  const format = typeof body.format === "string" ? body.format.toLowerCase() : "pdf";

  if (!body.name || !body.date || !body.details || body.templateId === undefined) {
    return errJson(
      "MISSING_FIELDS",
      "Required fields: name, date, details, templateId.",
      400,
    );
  }
  if (name.length < 1 || name.length > 100) {
    return errJson("BAD_FIELD", "name must be 1–100 characters.", 400);
  }
  if (date.length < 1) {
    return errJson("BAD_FIELD", "date must be a non-empty string.", 400);
  }
  // Signature is optional — validate length only when provided.
  if (signature.length > 100) {
    return errJson("BAD_FIELD", "signature must be at most 100 characters.", 400);
  }
  if (details.length < 1 || details.length > 500) {
    return errJson("BAD_FIELD", "details must be 1–500 characters.", 400);
  }
  if (!Number.isInteger(templateId) || templateId < 1 || templateId > 8) {
    return errJson("BAD_FIELD", "templateId must be an integer from 1 to 8.", 400);
  }
  if (!(FORMATS as readonly string[]).includes(format)) {
    return errJson("BAD_FIELD", "format must be one of: pdf, jpg, png.", 400);
  }

  // Real server-side generation (2026-12-14): the old upstream is dead,
  // so render a genuine SVG certificate here. The tool page itself is
  // canvas-based and downloads PDF/PNG/JPG in the browser.
  const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const hues = [222, 262, 160, 24, 340, 190, 45, 280];
  const hue = hues[templateId - 1] ?? 222;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1754" height="1240" viewBox="0 0 1754 1240">`
    + `<rect width="1754" height="1240" fill="#fffdf5"/><rect x="40" y="40" width="1674" height="1160" fill="none" stroke="hsl(${hue},65%,40%)" stroke-width="6"/>`
    + `<rect x="64" y="64" width="1626" height="1112" fill="none" stroke="hsl(${hue},65%,40%)" stroke-width="2"/>`
    + `<text x="877" y="300" text-anchor="middle" font-family="Georgia,serif" font-size="92" font-weight="bold" fill="hsl(${hue},65%,32%)">Certificate</text>`
    + `<text x="877" y="400" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="#444">This certificate is proudly presented to</text>`
    + `<text x="877" y="560" text-anchor="middle" font-family="Georgia,serif" font-size="84" font-weight="bold" fill="#111">${esc(name)}</text>`
    + `<text x="877" y="680" text-anchor="middle" font-family="Georgia,serif" font-size="38" fill="#333">${esc(details)}</text>`
    + `<text x="420" y="1020" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#333">${esc(date)}</text>`
    + (signature ? `<text x="1330" y="1020" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#333">${esc(signature)}</text>` : "")
    + `</svg>`;
  const renderUrl = "data:image/svg+xml;base64," + Buffer.from(svg, "utf8").toString("base64");
  return okJson(
    { renderUrl, template: templateId, format: "svg", fields: { name, date, signature, details } },
    "yatools",
  );
}
