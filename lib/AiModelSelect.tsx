"use client";
import { useEffect, useState } from "react";
type M = { id: string; label: string; provider: string; free: boolean; priceLabel?: string };
/** Shared model selector: same live /api/v1/models list everywhere.
 * Free first, then cheapest; token models show real per-1M prices. */
export default function AiModelSelect({ value, onChange, id }: { value: string; onChange: (v: string) => void; id: string }) {
  const [models, setModels] = useState<M[]>([]);
  useEffect(() => { fetch("/api/v1/models").then((r) => r.json()).then((j) => setModels(j?.data?.models || [])).catch(() => {}); }, []);
  return (
    <div className="mt-5">
      <label className="field-label" htmlFor={id}>AI model (free first, cheapest next — updates automatically)</label>
      <select id={id} className="select" style={{ fontSize: 16, minHeight: 48 }} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="auto">Auto — recommended (cheapest free model)</option>
        {models.map((m) => <option key={m.id} value={m.id}>{m.label} · {m.provider} · {m.priceLabel || (m.free ? "FREE" : "")}</option>)}
      </select>
    </div>
  );
}
