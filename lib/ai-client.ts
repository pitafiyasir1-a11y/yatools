/** Browser helper: shared dynamic AI cascade first (/api/v1/ai,
 * free->cheapest->hidden token backup, silent auto-switch on
 * timeout/error), Pollinations direct on user's own IP last.
 * Never surface a raw status code to the user. */
const FRIENDLY = "The free AI is busy right now. Please wait a moment and try again.";
async function viaCascade(prompt: string): Promise<string | null> {
  try {
    const res = await fetch("/api/v1/ai", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, model: "auto" }),
    });
    const j = await res.json().catch(() => null);
    const text = j?.data?.text?.trim();
    if (res.ok && text && !/free limit reached/i.test(text)) return text;
  } catch { /* fall through */ }
  return null;
}
export async function aiText(prompt: string): Promise<string> {
  // Cascade already auto-switches models server-side; one retry covers
  // a transient flap before falling to Pollinations on the user's IP.
  const first = await viaCascade(prompt);
  if (first) return first;
  const second = await viaCascade(prompt);
  if (second) return second;
  try {
    const res = await fetch("https://text.pollinations.ai/", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", content: prompt }] }),
    });
    if (res.ok) {
      const text = (await res.text()).trim();
      if (text && !/free limit reached/i.test(text)) return text;
    }
  } catch { /* friendly error below */ }
  throw new Error(FRIENDLY);
}
