"use client";
import { useEffect, useState } from "react";
import { CodeBlock } from "@/lib/ai-markdown";
const SNAKE = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Snake</title><style>body{font-family:sans-serif;text-align:center;background:#111;color:#fff}canvas{background:#1b2a24;border:2px solid #4caf50}</style></head><body><h2>Snake — Score: <span id="s">0</span></h2><canvas id="c" width="400" height="400"></canvas><p>Arrow keys / WASD. Eat food, avoid walls and yourself.</p><button onclick="reset()">Restart</button><script>
const cv=document.getElementById('c'),x=cv.getContext('2d');let snake,dir,food,score,alive,timer;
function reset(){snake=[{x:10,y:10}];dir={x:1,y:0};score=0;alive=true;place();clearInterval(timer);timer=setInterval(step,120);draw();}
function place(){food={x:Math.floor(Math.random()*20),y:Math.floor(Math.random()*20)};}
function step(){if(!alive)return;const h={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
if(h.x<0||h.y<0||h.x>=20||h.y>=20||snake.some(p=>p.x===h.x&&p.y===h.y)){alive=false;alert('Game over! Score '+score);return;}
snake.unshift(h);if(h.x===food.x&&h.y===food.y){score++;document.getElementById('s').textContent=score;place();}else snake.pop();draw();}
function draw(){x.fillStyle='#1b2a24';x.fillRect(0,0,400,400);x.fillStyle='red';x.fillRect(food.x*20,food.y*20,18,18);x.fillStyle='#4caf50';snake.forEach(p=>x.fillRect(p.x*20,p.y*20,18,18));}
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='arrowup'||k==='w')dir={x:0,y:-1};if(k==='arrowdown'||k==='s')dir={x:0,y:1};if(k==='arrowleft'||k==='a')dir={x:-1,y:0};if(k==='arrowright'||k==='d')dir={x:1,y:0};});
reset();</script></body></html>`;
const EXAMPLES: Record<string,string> = {
  html: SNAKE,
  javascript: "for (let i=1;i<=5;i++) console.log('Hello', i);",
  typescript: "const add=(a:number,b:number):number=>a+b; console.log(add(2,3));",
  python: "for i in range(1,6):\n    print('Hello', i)",
  sql: "CREATE TABLE t(name TEXT,score INT); INSERT INTO t VALUES('Yasir',100),('Ali',90); SELECT * FROM t ORDER BY score DESC;",
  lua: "for i=1,5 do print('Hello', i) end",
  css: "body{font-family:sans-serif} p{color:#0a7;font-size:28px;font-weight:bold}",
};
export default function ToolClient(){
  const [lang,setLang]=useState("html"); const [code,setCode]=useState(SNAKE); const [show,setShow]=useState(0); const [copied,setCopied]=useState(false);
  useEffect(()=>{ try{ const q=new URLSearchParams(location.search); const raw=localStorage.getItem("yatools-run-code"); if(raw){ const d=JSON.parse(raw); const l=String(d.lang||q.get("lang")||"html").toLowerCase().replace("js","javascript").replace("ts","typescript").replace("py","python"); if(d.code){ setLang(EXAMPLES[l]?l:"html"); setCode(String(d.code)); if(q.get("autorun")==="1") setShow(1); } } }catch{} },[]);
  const ext=lang==="python"?"py":lang==="javascript"?"js":lang==="typescript"?"ts":lang;
  return (<section className="card p-4 md:p-5" style={{width:"100%"}}>
    <div className="flex flex-wrap gap-2 mb-4 items-center" role="group" aria-label="Language">
      {Object.keys(EXAMPLES).map(l=><button key={l} className={l===lang?"btn btn-primary":"btn"} style={{minHeight:44}} onClick={()=>{setLang(l);setCode(EXAMPLES[l]);setShow(0);}}>{l==="html"?"HTML":l==="javascript"?"JavaScript":l==="typescript"?"TypeScript":l==="python"?"Python":l==="sql"?"SQL":l==="lua"?"Lua":"CSS"}</button>)}
      <span style={{flex:1}}/>
      <button className="btn btn-primary" style={{minHeight:48,fontSize:16,padding:"0 22px"}} onClick={()=>setShow(s=>s+1)}>▶ Compile &amp; Run</button>
      <button className="btn" style={{minHeight:48}} onClick={()=>{navigator.clipboard?.writeText(code);setCopied(true);setTimeout(()=>setCopied(false),1500);}}>{copied?"Copied ✓":"Copy"}</button>
      <button className="btn" style={{minHeight:48}} onClick={()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([code],{type:"text/plain"}));a.download=`yatools-code.${ext}`;a.click();}}>Download</button>
      <a className="btn" style={{minHeight:48}} href="/tools/ai-code-generator">AI Code Generator</a>
    </div>
    <div className="grid gap-4 lg:grid-cols-2" style={{alignItems:"stretch"}}>
      <div style={{minWidth:0}}>
        <label className="font-bold block mb-2" htmlFor="code-input">Code</label>
        <textarea id="code-input" value={code} onChange={e=>setCode(e.target.value)} spellCheck={false} aria-label="Your code"
          style={{width:"100%",height:"min(68vh,640px)",minHeight:380,fontFamily:"ui-monospace,monospace",fontSize:14,lineHeight:1.55,padding:14,borderRadius:12,border:"2px solid var(--line)",background:"var(--surface)",color:"var(--text)",resize:"vertical",boxSizing:"border-box"}} />
      </div>
      <div style={{minWidth:0,display:"flex",flexDirection:"column"}}>
        <span className="font-bold block mb-2">Output</span>
        <div style={{flex:1,minHeight:380,border:"2px solid var(--line)",borderRadius:12,overflow:"hidden",background:"var(--surface)"}}>
          {show>0
            ? <div key={show} style={{height:"100%"}}><CodeBlock autoRun hideCode code={code} lang={lang} ext={ext} /></div>
            : <div style={{height:"100%",minHeight:380,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",padding:24}}><p>Press <strong>▶ Compile &amp; Run</strong><br/>Output shows here. Code stays on the left — shown one time only.</p></div>}
        </div>
      </div>
    </div>
    <p className="mt-4 text-sm">HTML games (Snake above) play live. Python, TypeScript, SQL and Lua run in your browser — nothing uploaded. Java, C++, PHP, Ruby, Go and Rust: copy/download, no fake compile.</p>
  </section>);
}
