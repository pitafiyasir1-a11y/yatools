/** Browser helper: shared dynamic AI cascade first (/api/v1/ai,
 * free→cheapest models), Pollinations direct on user's own IP last. */
export async function aiText(prompt: string): Promise<string> {
  try {
    const res = await fetch("/api/v1/ai", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, model: "auto" }),
    });
    const j = await res.json().catch(() => null);
    const text = j?.data?.text?.trim();
    if (res.ok && text && !/free limit reached/i.test(text)) return text;
  } catch { /* fall through */ }
  const res = await fetch("https://text.pollinations.ai/", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
  });
  if (!res.ok) throw new Error(`AI service returned ${res.status}. Please try again in a moment.`);
  return (await res.text()).trim();
}
