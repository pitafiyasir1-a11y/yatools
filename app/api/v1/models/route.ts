import { listAiModels } from "@/lib/ai-models";
export const runtime = "nodejs";
export async function GET() {
  const models = (await listAiModels()).map((m) => ({
    id: m.label, label: m.label, pricePerRequest: m.pricePerRequest,
    priceNote: m.priceNote, priceLabel: m.priceLabel, free: m.free,
    coding: m.coding, selectable: m.selectable,
    ...(m.tokenPrice ? { tokenPrice: m.tokenPrice } : {}),
  }));
  return Response.json({ ok: true, data: { models, updatedAt: new Date().toISOString() } },
    { headers: { "cache-control": "public, max-age=300" } });
}
