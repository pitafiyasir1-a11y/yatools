import { listAiModels } from "@/lib/ai-models";
export const runtime = "nodejs";
export async function GET() {
  const models = await listAiModels();
  return Response.json({ ok: true, data: { models, updatedAt: new Date().toISOString() } },
    { headers: { "cache-control": "public, max-age=300" } });
}
