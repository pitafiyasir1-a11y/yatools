import { TOOLS, TOP_TOOL_SLUGS, type ToolDef } from "./site";
import { AI_PERSONAS } from "./ai-personas";

/** Every public tool entry: 89 tools + 10 GPT pages = 99.
    Single list for All Tools grid, search, counts. Yasir 2026-12-13. */
export const GPT_TOOLS: ToolDef[] = AI_PERSONAS.map((p) => ({
  slug: p.slug,
  href: `/ai/${p.slug}`,
  name: p.name,
  tagline: `${p.tagline}. Free AI assistant, streaming answers, no sign-up.`,
  description: `${p.name} — ${p.tagline}. Free AI GPT assistant by YATools with streaming answers, code copy and download, no sign-up.`,
  category: "AI Tools",
  keyword: p.keyword,
  badge: "AI GPT",
  badgeColor: "purple",
  api: "/api/v1/ai",
  related: ["ai-chatbot", "ai-code-generator", "ai-writer"],
}));

/** Yasir order: TTS, AI Code, each GPT separate, then top tools, then rest. */
export const ALL_TOOLS: ToolDef[] = TOP_TOOL_SLUGS.flatMap((slug) =>
  slug === "ai-chatbot"
    ? [...GPT_TOOLS, ...TOOLS.filter((t) => t.slug === "ai-chatbot")]
    : TOOLS.filter((t) => t.slug === slug)
).concat(
  TOOLS.filter(
    (t) => !TOP_TOOL_SLUGS.includes(t.slug)
  )
);
export const ALL_TOOLS_COUNT = ALL_TOOLS.length; // 99
