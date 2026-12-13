/** Minimal safe markdown renderer for AI answers: headings, bold,
 * inline code, lists, paragraphs. No raw ** / ### shown to users. */
import React from "react";
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i} style={{ background: "var(--surface2, rgba(127,127,127,.15))", padding: "1px 5px", borderRadius: 4, fontSize: "0.92em" }}>{part.slice(1, -1)}</code>;
    return part;
  });
}
export function AiMarkdown({ text }: { text: string }) {
  const blocks: React.ReactNode[] = []; let list: string[] = []; let k = 0;
  const flush = () => { if (list.length) { const items = list; list = []; blocks.push(<ul key={k++} style={{ margin: "6px 0 12px", paddingLeft: 22, lineHeight: 1.7 }}>{items.map((it, i) => <li key={i}>{renderInline(it)}</li>)}</ul>); } };
  for (const raw of text.replace(/```[a-zA-Z]*\n?/g, "").split("\n")) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (h) { flush(); blocks.push(<h4 key={k++} style={{ fontWeight: 700, margin: "14px 0 6px", fontSize: 16 }}>{renderInline(h[1])}</h4>); continue; }
    const li = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (li) { list.push(li[1]); continue; }
    flush(); blocks.push(<p key={k++} style={{ margin: "0 0 10px", lineHeight: 1.7 }}>{renderInline(line)}</p>);
  }
  flush();
  return <div>{blocks}</div>;
}
