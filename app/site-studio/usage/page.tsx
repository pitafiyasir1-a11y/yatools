import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { usageSnapshot } from "@/lib/usage";
export const dynamic = "force-dynamic";
export const metadata = { title: "Usage — YATools", robots: { index: false, follow: false, nocache: true } };
export default async function UsagePage() {
  if (!(await isAdminAuthenticated())) redirect("/site-studio");
  const u = usageSnapshot();
  const aiRows = Object.entries(u.ai);
  const totals = aiRows.reduce((a, [, b]) => ({ requests: a.requests + b.requests, ok: a.ok + b.ok, errors: a.errors + b.errors, tin: a.tin + b.estTokensIn, tout: a.tout + b.estTokensOut, cache: a.cache + b.cacheHits }), { requests: 0, ok: 0, errors: 0, tin: 0, tout: 0, cache: 0 });
  const pages = Object.entries(u.pages).sort((a, b) => b[1] - a[1]).slice(0, 30);
  const models = Object.entries(u.models).sort((a, b) => b[1] - a[1]);
  const card = { padding: 20 } as const;
  const big = { fontSize: "1.9rem", fontWeight: 800, margin: "4px 0" } as const;
  return (
    <div className="wrap" style={{ paddingTop: 40, paddingBottom: 80, maxWidth: 1060 }}>
      <p className="eyebrow"><span className="dot" aria-hidden="true" /> Private — only you</p>
      <h1 className="hero-title" style={{ margin: "10px 0 8px" }}>Usage <em>dashboard</em></h1>
      <p style={{ color: "var(--muted)" }}>Counting since {new Date(u.startedAt).toLocaleString("en-PK", { timeZone: "Asia/Karachi" })} PKT (this server instance; resets on redeploy). No prompts, IPs or user data stored. Tokens are estimates (chars ÷ 4). Long-term traffic: GA4, Clarity and Vercel Analytics.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14, margin: "22px 0" }}>
        <div className="card" style={card}>AI requests<p style={big}>{totals.requests}</p>{totals.ok} ok · {totals.errors} errors</div>
        <div className="card" style={card}>Est. tokens in<p style={big}>{totals.tin.toLocaleString()}</p>prompt side</div>
        <div className="card" style={card}>Est. tokens out<p style={big}>{totals.tout.toLocaleString()}</p>answer side</div>
        <div className="card" style={card}>Cache hits<p style={big}>{totals.cache}</p>free repeats</div>
        <div className="card" style={card}>Tool/GPT views<p style={big}>{pages.reduce((a, [, n]) => a + n, 0)}</p>top 30 below</div>
      </div>
      <h2 className="sec-title" style={{ fontSize: "1.4rem" }}>AI by type</h2>
      <div className="card" style={{ padding: 8, marginBottom: 26, overflowX: "auto" }}>
        <table className="param-table"><thead><tr><th>Type</th><th>Requests</th><th>OK</th><th>Errors</th><th>Tokens in~</th><th>Tokens out~</th><th>Avg time</th><th>Last</th></tr></thead>
        <tbody>{aiRows.map(([k, b]) => <tr key={k}><td><strong>{k}</strong></td><td>{b.requests}</td><td>{b.ok}</td><td>{b.errors}</td><td>{b.estTokensIn.toLocaleString()}</td><td>{b.estTokensOut.toLocaleString()}</td><td>{b.requests ? (b.totalMs / b.requests / 1000).toFixed(1) + "s" : "-"}</td><td>{b.lastAt ? new Date(b.lastAt).toLocaleTimeString("en-PK", { timeZone: "Asia/Karachi" }) : "-"}</td></tr>)}</tbody></table>
        {aiRows.length === 0 && <p style={{ padding: 16 }}>No AI requests counted yet on this instance.</p>}
      </div>
      <h2 className="sec-title" style={{ fontSize: "1.4rem" }}>Models used</h2>
      <div className="card" style={{ padding: 20, marginBottom: 26 }}>{models.length ? models.map(([m, n]) => <p key={m} style={{ margin: "6px 0" }}><strong>{m}</strong> — {n}</p>) : "None yet."}</div>
      <h2 className="sec-title" style={{ fontSize: "1.4rem" }}>Top tool / GPT pages</h2>
      <div className="card" style={{ padding: 20 }}>{pages.length ? pages.map(([p, n]) => <p key={p} style={{ margin: "6px 0" }}><strong>{n}</strong> · {p}</p>) : "No views counted yet."}</div>
      <p style={{ marginTop: 22 }}><a className="btn" href="/site-studio">← Blog manager</a></p>
    </div>
  );
}
