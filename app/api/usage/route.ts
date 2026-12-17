import { NextResponse } from "next/server";
import { TOOLS } from "@/lib/site";
import { AI_PERSONAS } from "@/lib/ai-personas";
import { recordPage } from "@/lib/usage";
export const runtime = "nodejs";
const allowed = new Set([...TOOLS.map((t) => `/tools/${t.slug}`), ...AI_PERSONAS.map((p) => `/ai/${p.slug}`), "/"]);
/* Anonymous page-view counter: known tool/GPT paths only, nothing else stored. */
export async function POST(req: Request) {
  try { const { path } = await req.json(); if (typeof path === "string" && allowed.has(path)) await recordPage(path); } catch {}
  return new NextResponse(null, { status: 204 });
}
