"use client";
import { useState } from "react";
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
  const [lang,setLang]=useState("html"); const [code,setCode]=useState(SNAKE); const [show,setShow]=useState(0);
  return (<section className="card p-5 md:p-7">
    <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Language">
      {Object.keys(EXAMPLES).map(l=><button key={l} className={l===lang?"btn btn-primary":"btn"} style={{minHeight:44}} onClick={()=>{setLang(l);setCode(EXAMPLES[l]);setShow(0);}}>{l==="html"?"HTML":l==="javascript"?"JavaScript":l==="typescript"?"TypeScript":l==="python"?"Python":l==="sql"?"SQL":l==="lua"?"Lua":"CSS"}</button>)}
    </div>
    <label className="font-bold block mb-2" htmlFor="code-input">Your code — paste any code, no length limit in the box</label>
    <textarea id="code-input" value={code} onChange={e=>setCode(e.target.value)} rows={16} spellCheck={false}
      style={{width:"100%",fontFamily:"monospace",fontSize:14,padding:12,borderRadius:10,border:"2px solid var(--line)",background:"var(--surface)",color:"var(--text)"}} />
    <div className="flex flex-wrap gap-2 mt-4">
      <button className="btn btn-primary" style={{minHeight:48,fontSize:16}} onClick={()=>setShow(s=>s+1)}>▶ Compile &amp; Run</button>
      <button className="btn" style={{minHeight:48}} onClick={()=>navigator.clipboard?.writeText(code)}>Copy code</button>
      <a className="btn" style={{minHeight:48}} href="/tools/ai-code-generator">Generate code with AI</a>
    </div>
    {show>0 && <div key={show}><CodeBlock autoRun code={code} lang={lang} ext={lang==="python"?"py":lang==="javascript"?"js":lang==="typescript"?"ts":lang} /></div>}
    <p className="mt-4 text-sm">Press <strong>▶ Run</strong> inside the code box too. HTML games (like Snake above) play live. Python, TypeScript, SQL and Lua run in your browser — nothing is uploaded. Java, C++, PHP, Ruby, Go and Rust cannot compile in a browser honestly, so copy/download those.</p>
  </section>);
}
