"use client";
/** Minimal safe markdown renderer for AI answers: headings, bold,
 * inline code, lists, paragraphs. No raw ** / ### shown to users. */
import React, { useEffect, useRef, useState } from "react";
function renderInline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={i} style={{ background: "var(--surface2, rgba(127,127,127,.15))", padding: "1px 5px", borderRadius: 4, fontSize: "0.92em" }}>{part.slice(1, -1)}</code>;
    return part;
  });
}


// Sandboxed srcDoc has an opaque origin: localStorage access throws and
// alert() is blocked without allow-modals. Shim = in-memory storage only
// (never allow-same-origin, which would defeat the sandbox). Games that
// save score/settings or alert("Game over") then work inside the preview.
const STORAGE_SHIM = `<script>(function(){function mem(){var d={};return{getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}["localStorage","sessionStorage"].forEach(function(n){try{var t=window[n];t.setItem("__ya_t","1");t.removeItem("__ya_t")}catch(e){try{Object.defineProperty(window,n,{value:mem(),configurable:true})}catch(_){}}})})();<\/script>`;
function withShim(html: string): string {
  if (/<head[^>]*>/i.test(html)) return html.replace(/<head[^>]*>/i, (m) => m + STORAGE_SHIM);
  if (/<html[^>]*>/i.test(html)) return html.replace(/<html[^>]*>/i, (m) => m + STORAGE_SHIM);
  return STORAGE_SHIM + html;
}

export function CodeBlock({ code, lang, ext, autoRun, hideCode }: { code: string; lang: string; ext: string; autoRun?: boolean; hideCode?: boolean }) {
  const [run, setRun] = useState(false); const [runKey,setRunKey]=useState(0); const [out, setOut] = useState("");
  const _lm: Record<string,string> = {"html/css":"html",js:"javascript",ts:"typescript",py:"python","c++":"cpp","c#":"csharp",sh:"bash",shell:"bash",rb:"ruby",rs:"rust",kt:"kotlin",jsx:"react",tsx:"react"};
  const _ll = lang.toLowerCase().trim(); lang = _lm[_ll] || _ll;
  const runnable = ["html","javascript","typescript","css","python","sql","lua"].includes(lang);
  const _js = code.replace(/^#!.*\n/, "").replace(/<\/script>/g, "<\\/script>");
  const srcDoc = lang==="html" ? withShim(code) : lang==="css" ? `<style>${code}</style><p>CSS preview</p>` : `${STORAGE_SHIM}<body style="font-family:monospace;padding:12px"><pre id="out" style="white-space:pre-wrap;margin:0"></pre><script>const _o=document.getElementById("out");const _w=s=>{_o.textContent+=s};console.log=(...a)=>_w(a.join(" ")+"\\n");console.error=console.log;console.warn=console.log;var process={argv:["node","code.js"],env:{},exit:c=>{throw new Error("process.exit("+(c||0)+")")},stdout:{write:s=>_w(String(s))},stderr:{write:s=>_w(String(s))}};var module={exports:{}};var exports=module.exports;var __dirname="/";var __filename="/code.js";try{${_js}}catch(e){_w("Error: "+e.message+"\\n")}<\/script></body>`;
  async function runPython() {
    setRun(true); setOut("Loading Python…");
    try {
      const w = window as any;
      if (!w.loadPyodide) await new Promise<void>((res,rej)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";s.onload=()=>res();s.onerror=()=>rej(new Error("load"));document.head.appendChild(s);});
      if (!w.__py) w.__py = await w.loadPyodide();
      let buf=""; w.__py.setStdout({batched:(s:string)=>{buf+=s+"\n";}}); w.__py.setStderr({batched:(s:string)=>{buf+=s+"\n";}});
      await w.__py.runPythonAsync(code); setOut(buf || "(ran, no output)");
    } catch(e:any){ setOut("Error: "+(e?.message||e)); }
  }

  async function loadScript(src:string){const w=window as any; if(document.querySelector(`script[src="${src}"]`)) return; await new Promise<void>((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=()=>res();s.onerror=()=>rej(new Error("load failed"));document.head.appendChild(s);});}
  async function runCode(){
    const L=lang.toLowerCase();
    if(["html","css","javascript","js"].includes(L)){setRun(true);setRunKey(k=>k+1);return;}
    setRun(true); setOut("Loading runtime…");
    try{
      if(L==="python"||L==="py"){await runPython();return;}
      if(L==="typescript"||L==="ts"){
        await loadScript("https://cdn.jsdelivr.net/npm/@babel/standalone@7/babel.min.js");
        const js=(window as any).Babel.transform(code,{presets:["typescript"],filename:"code.ts"}).code;
        const logs:string[]=[]; const fn=new Function("console",js); fn({log:(...a:any[])=>logs.push(a.join(" "))});
        setOut(logs.join("\n")||"(ran, no output)"); return;
      }
      if(L==="sql"){
        await loadScript("https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.js");
        const SQL=await (window as any).initSqlJs({locateFile:(f:string)=>`https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/${f}`});
        const db=new SQL.Database(); const res=db.exec(code);
        setOut(res.length?res.map((r:any)=>r.columns.join(" | ")+"\n"+r.values.map((v:any[])=>v.join(" | ")).join("\n")).join("\n\n"):"(ran, no rows)"); return;
      }
      if(L==="lua"){
        await loadScript("https://cdn.jsdelivr.net/npm/fengari-web@0.1.4/dist/fengari-web.js");
        const logs:string[]=[]; const w=window as any;
        // fengari-web runs script tags; use its lua API if present
        if(w.fengari?.load){
          // Capture print() into a buffer and return it — fengari's
          // print goes to the browser console only, invisible to users.
          const wrapped = "local __out={} local __p=print print=function(...) local t={} for i=1,select('#',...) do t[#t+1]=tostring(select(i,...)) end __out[#__out+1]=table.concat(t,'\\t') end\n" + code + "\nreturn table.concat(__out,'\\n')";
          const fn=w.fengari.load(wrapped); const r=fn();
          setOut(r && String(r).trim() ? String(r) : "(ran, no output)");
        }
        else setOut("Lua runtime loaded; use Copy/Download if output unavailable.");
        return;
      }
    }catch(e:any){setOut("Error: "+(e?.message||e));}
  }
  const didAuto=useRef(false); useEffect(()=>{ if(autoRun && runnable && !didAuto.current){didAuto.current=true; runCode();} },[]); // eslint-disable-line
  return (<div style={{margin:"10px 0",border:"2px solid var(--line)",borderRadius:10,overflow:"hidden"}}>
    <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",padding:"6px 10px",background:"var(--surface2,rgba(127,127,127,.12))"}}>
      <span style={{fontSize:12,fontWeight:700}}>{lang}</span><span style={{flex:1}}/>
      {<button className="btn btn-primary" style={{minHeight:36,fontSize:13}} onClick={()=>{ if(hideCode){runCode();return;} try{localStorage.setItem("yatools-run-code",JSON.stringify({code,lang,at:Date.now()}));}catch{} window.open(`/tools/run-code-online?lang=${encodeURIComponent(lang)}&autorun=1`,"_blank"); }}>{hideCode?(runnable?(run?"▶ Run again":"▶ Run"):"Copy / Download below"):(runnable?"▶ Run in Compiler":"▶ Open in Compiler")}</button>}
      <button className="btn" style={{minHeight:36,fontSize:13}} onClick={()=>navigator.clipboard?.writeText(code)}>Copy code</button>
      <button className="btn" style={{minHeight:36,fontSize:13}} onClick={()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([code],{type:"text/plain"}));a.download=`yatools-code.${ext}`;a.click();}}>Download</button>
    </div>
    {!hideCode && <pre style={{margin:0,padding:12,overflowX:"auto",fontSize:13,lineHeight:1.55}}><code>{code}</code></pre>}
    {run && ["html","css","javascript","js"].includes(lang.toLowerCase()) && <iframe key={runKey} title="Code preview" sandbox="allow-scripts allow-modals" srcDoc={srcDoc} style={{width:"100%",height:"100%",minHeight:420,border:0,background:"#fff"}} />}
    {run && !["html","css","javascript","js"].includes(lang.toLowerCase()) && <pre style={{margin:0,padding:12,background:"#111",color:"#0f0",overflowX:"auto",fontSize:13}}>{out}</pre>}
    {!runnable && <p style={{margin:0,padding:"6px 10px",fontSize:12}}>Run in browser: HTML/CSS/JS/TypeScript/Python/SQL/Lua. This language (e.g. Java/C++/PHP/Ruby/Go/Rust): copy or download to run — no fake compile.</p>}
  </div>);
}
export function AiMarkdown({ text }: { text: string }) {
  const blocks: React.ReactNode[] = []; let list: string[] = []; let k = 0;
  const flush = () => { if (list.length) { const items = list; list = []; blocks.push(<ul key={k++} style={{ margin: "6px 0 12px", paddingLeft: 22, lineHeight: 1.7 }}>{items.map((it, i) => <li key={i}>{renderInline(it)}</li>)}</ul>); } };
  // Closed fences AND a still-open (streaming/cut) fence both become code blocks with Run.
  const parts = text.split(/```([a-zA-Z][a-zA-Z0-9#+/ -]*?)?[ \t]*\n([\s\S]*?)(?:```|$)/g);
  // parts: [text, lang, code, text, lang, code, ...]
  const segments: { code?: string; lang?: string; text?: string }[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) segments.push({ text: parts[i] });
    if (parts[i + 2] !== undefined) segments.push({ lang: parts[i + 1] || "txt", code: parts[i + 2].replace(/\n$/, "") });
  }
  for (const seg of segments) {
   if (seg.code !== undefined) { flush(); const code = seg.code; const lang = seg.lang && seg.lang!=="txt" ? seg.lang : /<!doctype html|<html|<div|<script/i.test(code) ? "html" : /^\s*(def |import |print\()/m.test(code) ? "python" : /function|const |=>/.test(code) ? "javascript" : "txt";
     const ext = ({python:"py",py:"py",javascript:"js",js:"js",typescript:"ts",ts:"ts",html:"html",css:"css",bash:"sh",sh:"sh",java:"java",php:"php",sql:"sql",json:"json",cpp:"cpp","c++":"cpp",csharp:"cs","c#":"cs",go:"go",rust:"rs",ruby:"rb",kotlin:"kt",swift:"swift",react:"jsx",lua:"lua"} as Record<string,string>)[lang] || "txt";
     blocks.push(<CodeBlock key={k++} code={code} lang={lang} ext={ext} />); continue; }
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
