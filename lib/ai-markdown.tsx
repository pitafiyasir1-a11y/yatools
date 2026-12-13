"use client";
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
  const parts = text.split(/```([a-zA-Z]*)\n([\s\S]*?)```/g);
  // parts: [text, lang, code, text, lang, code, ...]
  const segments: { code?: string; lang?: string; text?: string }[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) segments.push({ text: parts[i] });
    if (parts[i + 2] !== undefined) segments.push({ lang: parts[i + 1] || "txt", code: parts[i + 2].replace(/\n$/, "") });
  }
  for (const seg of segments) {
   if (seg.code !== undefined) { flush(); const code = seg.code; const lang = seg.lang || "txt";
     const ext = ({python:"py",javascript:"js",typescript:"ts",html:"html",css:"css",bash:"sh",sh:"sh",java:"java",php:"php",sql:"sql",json:"json"} as Record<string,string>)[lang] || "txt";
     blocks.push(<div key={k++} style={{margin:"10px 0",border:"2px solid var(--line)",borderRadius:10,overflow:"hidden"}}>
       <div style={{display:"flex",gap:8,alignItems:"center",padding:"6px 10px",background:"var(--surface2,rgba(127,127,127,.12))"}}>
         <span style={{fontSize:12,fontWeight:700}}>{lang}</span><span style={{flex:1}}/>
         <button className="btn" style={{minHeight:36,fontSize:13}} onClick={()=>navigator.clipboard?.writeText(code)}>Copy code</button>
         <button className="btn" style={{minHeight:36,fontSize:13}} onClick={()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([code],{type:"text/plain"}));a.download=`yatools-code.${ext}`;a.click();}}>Download</button>
       </div>
       <pre style={{margin:0,padding:12,overflowX:"auto",fontSize:13,lineHeight:1.55}}><code>{code}</code></pre></div>);
     continue; }
   for (const raw of (seg.text || "").split("\n")) {
    const line = raw.trim();
    if (!line) { flush(); continue; }
    const h = line.match(/^#{1,6}\s+(.*)$/);
    if (h) { flush(); blocks.push(<h4 key={k++} style={{ fontWeight: 700, margin: "14px 0 6px", fontSize: 16 }}>{renderInline(h[1])}</h4>); continue; }
    const li = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (li) { list.push(li[1]); continue; }
    flush(); blocks.push(<p key={k++} style={{ margin: "0 0 10px", lineHeight: 1.7 }}>{renderInline(line)}</p>);
  }
  }
  flush();
  return <div>{blocks}</div>;
}
