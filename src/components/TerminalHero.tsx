"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ════════════════════════════════════════════
   SceneCanvas — right panel animation
   Light theme: warm white bg, gold + navy
   Effects: hex grid, particles, bezier flows,
            ripple rings, shooting stars
════════════════════════════════════════════ */
function SceneCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext("2d"); if (!ctx) return;
    let raf: number, W = 0, H = 0;
    const mouse = { x: 0.5, y: 0.5 };

    const resize = () => {
      W = c.offsetWidth; H = c.offsetHeight;
      c.width = W * devicePixelRatio; c.height = H * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);
    const onMouseMove = (e: MouseEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = (e.clientX - r.left) / r.width;
      mouse.y = (e.clientY - r.top)  / r.height;
    };
    c.addEventListener("mousemove", onMouseMove);

    /* particles */
    type PC = "g"|"n"; // gold | navy
    interface P { x:number;y:number;vx:number;vy:number;r:number;ph:number;ps:number;op:number;c:PC }
    const pts: P[] = Array.from({length:60},()=>({
      x:Math.random(), y:Math.random(),
      vx:(Math.random()-.5)*.00025, vy:(Math.random()-.5)*.00025,
      r:Math.random()*2.8+1, ph:Math.random()*Math.PI*2,
      ps:Math.random()*.02+.008, op:Math.random()*.35+.12,
      c:Math.random()>.38?"g":"n",
    }));

    /* bezier flow lines */
    interface FL { p:[number,number,number,number,number,number,number,number]; ph:number; c:PC }
    const flows: FL[] = Array.from({length:7},()=>({
      p:[Math.random(),Math.random(),Math.random(),Math.random(),
         Math.random(),Math.random(),Math.random(),Math.random()] as [number,number,number,number,number,number,number,number],
      ph:Math.random()*Math.PI*2, c:Math.random()>.5?"g":"n",
    }));

    /* ripple rings */
    interface RG { x:number;y:number;r:number;maxR:number;op:number;spd:number }
    const rings: RG[] = Array.from({length:5},()=>({
      x:.5,y:.5,r:0,maxR:160+Math.random()*80,op:0,spd:.5+Math.random()*.4
    }));
    let ringT = 0;

    /* shooting stars */
    interface SS { x:number;y:number;ang:number;spd:number;len:number;life:number;max:number;on:boolean }
    const stars: SS[] = Array.from({length:5},()=>({
      x:0,y:0,ang:Math.PI*.22+(Math.random()-.5)*.3,
      spd:.003+Math.random()*.003,len:.07+Math.random()*.07,
      life:0,max:50+Math.random()*70,on:false,
    }));
    let starT = 0;

    let t = 0;
    const draw = () => {
      const w=W, h=H;
      ctx.clearRect(0,0,w,h);

      /* background */
      const bg = ctx.createLinearGradient(0,0,w,h);
      bg.addColorStop(0,"#FAFAF7"); bg.addColorStop(.5,"#F4F3EE"); bg.addColorStop(1,"#FAFAF7");
      ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);

      /* mouse glow */
      const mg = ctx.createRadialGradient(mouse.x*w,mouse.y*h,0,mouse.x*w,mouse.y*h,240);
      mg.addColorStop(0,"rgba(201,162,39,0.11)"); mg.addColorStop(1,"transparent");
      ctx.fillStyle=mg; ctx.fillRect(0,0,w,h);

      /* ambient orbs */
      [
        {x:.18+Math.sin(t*.0004)*.07, y:.22+Math.cos(t*.0003)*.05, r:260, c:"rgba(201,162,39,0.14)"},
        {x:.82+Math.cos(t*.0003)*.06, y:.68+Math.sin(t*.0004)*.07, r:290, c:"rgba(30,58,95,0.09)"},
        {x:.5+Math.sin(t*.0005)*.05,  y:.87+Math.cos(t*.0006)*.04, r:190, c:"rgba(201,162,39,0.1)"},
      ].forEach(o=>{
        const g=ctx.createRadialGradient(o.x*w,o.y*h,0,o.x*w,o.y*h,o.r);
        g.addColorStop(0,o.c); g.addColorStop(1,"transparent");
        ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
      });

      /* hex grid */
      const sz=46;
      const gc=Math.ceil(w/(sz*1.5))+2, gr=Math.ceil(h/(sz*Math.sqrt(3)))+2;
      ctx.lineWidth=.4;
      for(let ci=-1;ci<gc;ci++){
        for(let ri=-1;ri<gr;ri++){
          const hx=ci*sz*1.5, hy=ri*sz*Math.sqrt(3)+(ci%2===0?0:sz*Math.sqrt(3)*.5);
          const dist=Math.sqrt(Math.pow(hx/w-mouse.x,2)+Math.pow(hy/h-mouse.y,2));
          const prox=Math.max(0,1-dist/.3);
          const pulse=Math.sin(t*.012+ci*.4+ri*.3)*.5+.5;
          ctx.strokeStyle=`rgba(30,58,95,${.035+prox*.09+pulse*.015})`;
          ctx.beginPath();
          for(let i=0;i<6;i++){
            const a=(Math.PI/3)*i-Math.PI/6;
            const px=hx+sz*.9*Math.cos(a), py=hy+sz*.9*Math.sin(a);
            i===0?ctx.moveTo(px,py):ctx.lineTo(px,py);
          }
          ctx.closePath(); ctx.stroke();
        }
      }

      /* bezier flow lines + travelling dot */
      flows.forEach(fl=>{
        const wave=Math.sin(t*.008+fl.ph)*.04;
        const [x0,y0,x1,y1,x2,y2,x3,y3]=fl.p;
        const a=.055+Math.sin(t*.006+fl.ph)*.025;
        ctx.beginPath();
        ctx.moveTo(x0*w,y0*h);
        ctx.bezierCurveTo((x1+wave)*w,y1*h,(x2-wave)*w,y2*h,x3*w,y3*h);
        ctx.strokeStyle=fl.c==="g"?`rgba(201,162,39,${a})`:`rgba(30,58,95,${a*.65})`;
        ctx.lineWidth=1; ctx.stroke();
        /* dot */
        const pg=(((t*.005+fl.ph)%(Math.PI*2))/(Math.PI*2));
        const bx=(1-pg)**3*x0*w+3*(1-pg)**2*pg*(x1+wave)*w+3*(1-pg)*pg**2*(x2-wave)*w+pg**3*x3*w;
        const by=(1-pg)**3*y0*h+3*(1-pg)**2*pg*y1*h+3*(1-pg)*pg**2*y2*h+pg**3*y3*h;
        ctx.beginPath(); ctx.arc(bx,by,2.2,0,Math.PI*2);
        ctx.fillStyle=fl.c==="g"?"rgba(201,162,39,0.65)":"rgba(30,58,95,0.4)"; ctx.fill();
      });

      /* ripple rings */
      ringT++;
      if(ringT>85){ ringT=0; const idle=rings.find(r=>r.op===0); if(idle){idle.x=.1+Math.random()*.8;idle.y=.1+Math.random()*.8;idle.r=0;idle.op=.55;} }
      rings.forEach(rg=>{
        if(rg.op<=0)return;
        rg.r+=rg.spd; rg.op-=.004;
        if(rg.r>rg.maxR)rg.op=0;
        ctx.beginPath(); ctx.arc(rg.x*w,rg.y*h,rg.r,0,Math.PI*2);
        ctx.strokeStyle=`rgba(201,162,39,${Math.max(0,rg.op)})`; ctx.lineWidth=1.2; ctx.stroke();
      });

      /* shooting stars */
      starT++;
      if(starT>130){ starT=0; const idle=stars.find(s=>!s.on); if(idle){idle.x=Math.random()*.5;idle.y=Math.random()*.4;idle.life=0;idle.on=true;} }
      stars.forEach(s=>{
        if(!s.on)return;
        s.life++;
        const pg=s.life/s.max;
        const a=pg<.3?pg/.3*.7:pg>.7?(1-(pg-.7)/.3)*.7:.7;
        const sx=(s.x+s.spd*pg*Math.cos(s.ang))*w;
        const sy=(s.y+s.spd*pg*Math.sin(s.ang))*h;
        const tx=(s.x+s.len*Math.cos(s.ang)+s.spd*pg*Math.cos(s.ang))*w;
        const ty=(s.y+s.len*Math.sin(s.ang)+s.spd*pg*Math.sin(s.ang))*h;
        const sg=ctx.createLinearGradient(sx,sy,tx,ty);
        sg.addColorStop(0,`rgba(201,162,39,${a})`); sg.addColorStop(1,"transparent");
        ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(tx,ty);
        ctx.strokeStyle=sg; ctx.lineWidth=1.8; ctx.stroke();
        if(s.life>=s.max)s.on=false;
      });

      /* particles + mouse attraction + connections */
      ctx.shadowBlur=0;
      pts.forEach(p=>{
        const dx=mouse.x-p.x, dy=mouse.y-p.y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<.22){p.vx+=dx*.0000025;p.vy+=dy*.0000025;}
        p.vx*=.998;p.vy*=.998;
        p.x+=p.vx;p.y+=p.vy;p.ph+=p.ps;
        if(p.x<0)p.x=1;if(p.x>1)p.x=0;
        if(p.y<0)p.y=1;if(p.y>1)p.y=0;
        const a=Math.max(0,p.op+Math.sin(p.ph)*.12);
        const px=p.x*w, py=p.y*h, pr=p.r+Math.sin(p.ph*1.3)*.4;
        ctx.beginPath(); ctx.arc(px,py,pr,0,Math.PI*2);
        ctx.fillStyle=p.c==="g"?`rgba(201,162,39,${a})`:`rgba(30,58,95,${a*.7})`;
        ctx.fill();
      });
      /* connections */
      for(let i=0;i<pts.length;i++){
        for(let j=i+1;j<pts.length;j++){
          const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y;
          const d=Math.sqrt(dx*dx+dy*dy);
          if(d<.16){
            const a=(1-d/.16)*.16;
            ctx.beginPath();
            ctx.moveTo(pts[i].x*w,pts[i].y*h);
            ctx.lineTo(pts[j].x*w,pts[j].y*h);
            ctx.strokeStyle=pts[i].c==="g"||pts[j].c==="g"
              ?`rgba(201,162,39,${a})`:`rgba(30,58,95,${a*.6})`;
            ctx.lineWidth=.6; ctx.stroke();
          }
        }
      }

      t++; raf=requestAnimationFrame(draw);
    };
    draw();
    return ()=>{
      cancelAnimationFrame(raf);
      window.removeEventListener("resize",resize);
      c.removeEventListener("mousemove",onMouseMove);
    };
  },[]);
  return <canvas ref={ref} style={{width:"100%",height:"100%",display:"block"}}/>;
}

/* ════════════════════════════════════════════
   TERMINAL DATA
════════════════════════════════════════════ */
type LT = "cmd"|"ok"|"gold"|"dim"|"hint"|"output"|"error"|"section"|"kv";
const C: Record<LT,string> = {
  cmd:"#92740D", ok:"#059669", gold:"#C9A227", dim:"#CBD5E1",
  hint:"#94A3B8", output:"#334155", error:"#DC2626", section:"#1E3A5F", kv:"#64748B",
};
interface OL { text:string; type:LT }

const CMDS: Record<string,OL[]> = {
  whoami:[
    {text:"",type:"dim"},
    {text:"  Name        Muhammad Aqib",type:"output"},
    {text:"  Role        Full Stack & AI Engineer",type:"gold"},
    {text:"  Location    Kot Addu, Pakistan",type:"kv"},
    {text:"  Remote      Available worldwide",type:"kv"},
    {text:"  Email       aqibm8123@gmail.com",type:"kv"},
    {text:"  Exp.        3+ years",type:"kv"},
    {text:"  Status      Open to work ✓",type:"ok"},
    {text:"",type:"dim"},
  ],
  skills:[
    {text:"",type:"dim"},
    {text:"  // Frontend",type:"section"},
    {text:"  React  Next.js  TypeScript  Tailwind CSS",type:"output"},
    {text:"",type:"dim"},
    {text:"  // Backend",type:"section"},
    {text:"  Node.js  Python  FastAPI  PostgreSQL",type:"output"},
    {text:"",type:"dim"},
    {text:"  // AI & ML",type:"section"},
    {text:"  LangChain  OpenAI  Claude  Gemini  RAG",type:"output"},
    {text:"",type:"dim"},
    {text:"  // DevOps",type:"section"},
    {text:"  Docker  Vercel  AWS  CI/CD",type:"output"},
    {text:"",type:"dim"},
  ],
  projects:[
    {text:"",type:"dim"},
    {text:"  // Featured Projects",type:"section"},
    {text:"",type:"dim"},
    {text:"  [01]  SaaS AI Platform",type:"gold"},
    {text:"        Next.js · LangChain · Stripe",type:"kv"},
    {text:"",type:"dim"},
    {text:"  [02]  Workflow Automation",type:"gold"},
    {text:"        Python · FastAPI · n8n",type:"kv"},
    {text:"",type:"dim"},
    {text:"  [03]  E-Commerce Suite",type:"gold"},
    {text:"        React · Node.js · PostgreSQL",type:"kv"},
    {text:"",type:"dim"},
    {text:"  [04]  AI Chatbot Builder",type:"gold"},
    {text:"        OpenAI · Vector DB · RAG",type:"kv"},
    {text:"",type:"dim"},
    {text:"  → type exit  then scroll to #projects",type:"hint"},
    {text:"",type:"dim"},
  ],
  experience:[
    {text:"",type:"dim"},
    {text:"  // Work History",type:"section"},
    {text:"",type:"dim"},
    {text:"  2024 – present  Freelance AI Engineer",type:"gold"},
    {text:"  Global clients · SaaS & AI products",type:"kv"},
    {text:"",type:"dim"},
    {text:"  2023 – 2024    Full Stack Developer",type:"gold"},
    {text:"  SaaS platforms · React ecosystem",type:"kv"},
    {text:"",type:"dim"},
    {text:"  2022 – 2023    Frontend Developer",type:"gold"},
    {text:"  React · Next.js · TypeScript",type:"kv"},
    {text:"",type:"dim"},
    {text:"  🎓  MNS University, Multan",type:"output"},
    {text:"",type:"dim"},
  ],
  contact:[
    {text:"",type:"dim"},
    {text:"  // Contact Info",type:"section"},
    {text:"",type:"dim"},
    {text:"  Email      aqibm8123@gmail.com",type:"output"},
    {text:"  WhatsApp   +92 337 5013984",type:"output"},
    {text:"  LinkedIn   muhammad-aqib-715397408",type:"output"},
    {text:"  GitHub     MuhammadAqib2310",type:"output"},
    {text:"",type:"dim"},
    {text:"  → type hire  to reach out now",type:"hint"},
    {text:"",type:"dim"},
  ],
  hire:[
    {text:"",type:"dim"},
    {text:"  Connecting...",type:"gold"},
    {text:"  ✓ Opening contact section",type:"ok"},
    {text:"",type:"dim"},
  ],
  help:[
    {text:"",type:"dim"},
    {text:"  // Commands",type:"section"},
    {text:"",type:"dim"},
    {text:"  whoami       About me",type:"output"},
    {text:"  skills       Tech stack",type:"output"},
    {text:"  projects     My work",type:"output"},
    {text:"  experience   Work history",type:"output"},
    {text:"  contact      Contact info",type:"output"},
    {text:"  hire         Work with me",type:"output"},
    {text:"  clear        Clear screen",type:"output"},
    {text:"  exit         Visual mode",type:"output"},
    {text:"",type:"dim"},
    {text:"  Tip: ↑/↓ history  |  Tab autocomplete",type:"hint"},
    {text:"",type:"dim"},
  ],
  clear:[],
  exit:[
    {text:"",type:"dim"},
    {text:"  Switching to visual mode...",type:"gold"},
    {text:"",type:"dim"},
  ],
};

const BOOT: {text:string;delay:number;type:LT}[] = [
  {text:"  $ portfolio --init",delay:0,type:"cmd"},
  {text:"",delay:120,type:"dim"},
  {text:"  ✓  Next.js 15  ·  React 19  ·  TypeScript",delay:300,type:"ok"},
  {text:"  ✓  Python  ·  FastAPI  ·  LangChain",delay:500,type:"ok"},
  {text:"  ✓  AI services connected",delay:700,type:"ok"},
  {text:"  ✓  Status: open to work",delay:880,type:"gold"},
  {text:"",delay:1020,type:"dim"},
  {text:"  Type  help  for all commands.",delay:1120,type:"hint"},
  {text:"",delay:1240,type:"dim"},
];

const COMPLETIONS = ["whoami","skills","projects","experience","contact","hire","help","clear","exit"];
interface TL { id:number; type:LT; text:string }
let _id=0; const uid=()=>++_id;

/* ════════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════════ */
export default function TerminalHero({onExit}:{onExit:()=>void}) {
  const [lines,     setLines]     = useState<TL[]>([]);
  const [input,     setInput]     = useState("");
  const [booted,    setBooted]    = useState(false);
  const [glitching, setGlitching] = useState(false);
  const [history,   setHistory]   = useState<string[]>([]);
  const [histIdx,   setHistIdx]   = useState(-1);
  const [blink,     setBlink]     = useState(true);
  const [clock,     setClock]     = useState("");
  const [focused,   setFocused]   = useState(false);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef  = useRef<HTMLInputElement>(null);

  useEffect(()=>{
    const tick=()=>setClock(new Date().toLocaleTimeString("en-US",{hour12:false}));
    tick(); const t=setInterval(tick,1000); return ()=>clearInterval(t);
  },[]);
  useEffect(()=>{
    const t=setInterval(()=>setBlink(v=>!v),520); return ()=>clearInterval(t);
  },[]);
  useEffect(()=>{
    const timers: ReturnType<typeof setTimeout>[]=[];
    setLines([
      {id:uid(),type:"dim",  text:""},
      {id:uid(),type:"gold", text:"  M.Aqib — Portfolio Terminal"},
      {id:uid(),type:"kv",   text:"  AI Engineer · Full Stack Developer · Pakistan"},
      {id:uid(),type:"dim",  text:""},
    ]);
    BOOT.forEach(({text,delay,type})=>{
      const t=setTimeout(()=>setLines(p=>[...p,{id:uid(),type,text}]),delay+300);
      timers.push(t);
    });
    const done=setTimeout(()=>{
      setBooted(true);
      setTimeout(()=>{inputRef.current?.focus();setFocused(true);},60);
    },1800);
    timers.push(done);
    return ()=>timers.forEach(clearTimeout);
  },[]);
  useEffect(()=>{
    if(outputRef.current) outputRef.current.scrollTop=outputRef.current.scrollHeight;
  },[lines]);

  const triggerExit=useCallback(()=>{setGlitching(true);setTimeout(onExit,650);},[onExit]);

  const runCommand=useCallback((raw:string)=>{
    const cmd=raw.trim().toLowerCase(); if(!cmd)return;
    setHistory(h=>[cmd,...h.slice(0,29)]); setHistIdx(-1);
    setLines(p=>[...p,{id:uid(),type:"cmd",text:`  $ ${raw.trim()}`}]);
    if(cmd==="clear"){setLines([]);return;}
    if(cmd==="exit"){
      setLines(p=>[...p,{id:uid(),type:"gold",text:"  Switching to visual mode..."},{id:uid(),type:"dim",text:""}]);
      setTimeout(triggerExit,450); return;
    }
    if(cmd==="hire"){
      setLines(p=>[...p,...CMDS.hire.map(l=>({id:uid(),type:l.type,text:l.text}))]);
      setTimeout(()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"}),700); return;
    }
    const result=CMDS[cmd];
    if(result!==undefined){
      setLines(p=>[...p,...result.map(l=>({id:uid(),type:l.type,text:l.text}))]);
    } else {
      setLines(p=>[...p,
        {id:uid(),type:"error",text:`  bash: ${cmd}: command not found`},
        {id:uid(),type:"hint", text:`  Type  help  to see available commands`},
        {id:uid(),type:"dim",  text:""},
      ]);
    }
  },[triggerExit]);

  const onKeyDown=(e:React.KeyboardEvent<HTMLInputElement>)=>{
    if(e.key==="Enter"){runCommand(input);setInput("");}
    else if(e.key==="ArrowUp"){e.preventDefault();const n=Math.min(histIdx+1,history.length-1);setHistIdx(n);setInput(history[n]??"");}
    else if(e.key==="ArrowDown"){e.preventDefault();const n=Math.max(histIdx-1,-1);setHistIdx(n);setInput(n===-1?"":history[n]);}
    else if(e.key==="Tab"){e.preventDefault();const m=COMPLETIONS.find(c=>c.startsWith(input.toLowerCase())&&c!==input.toLowerCase());if(m)setInput(m);}
  };

  const sideCmd=["whoami","skills","projects","experience","contact","hire"];
  const mobilePills=["whoami","skills","projects","contact","hire"];
  const stats=[{l:"Projects",v:"20+"},{l:"Exp.",v:"3yr+"},{l:"Clients",v:"15+"}];

  return (
    <motion.div
      initial={{opacity:0}}
      animate={{opacity:glitching?0:1}}
      transition={{duration:glitching?.4:.55}}
      className="fixed inset-0 z-[99990] flex flex-col"
      style={{background:"#FAFAF7",fontFamily:"ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,monospace"}}
      onClick={()=>{inputRef.current?.focus();setFocused(true);}}
    >
      {/* glitch strips */}
      <AnimatePresence>
        {glitching&&[...Array(6)].map((_,i)=>(
          <motion.div key={i} className="absolute inset-0 pointer-events-none"
            initial={{opacity:0}}
            animate={{opacity:[0,1,0,.8,0],x:[i%2===0?10:-10,0]}}
            transition={{duration:.1,delay:i*.055,repeat:4}}
            style={{background:i%2===0?"rgba(201,162,39,0.18)":"rgba(37,99,235,0.15)",
              mixBlendMode:"screen",clipPath:`inset(${8+i*13}% 0 ${3+i*6}% 0)`,zIndex:60}}/>
        ))}
      </AnimatePresence>

      {/* ── TITLEBAR ── */}
      <div className="relative flex-shrink-0 flex items-center px-4 gap-3"
        style={{height:"2.75rem",zIndex:20,background:"#F4F3EE",borderBottom:"1px solid rgba(30,58,95,0.1)"}}>
        <div className="flex items-center gap-1.5">
          <button onClick={triggerExit}
            className="w-3 h-3 rounded-full relative flex items-center justify-center group"
            style={{background:"#FF5F57"}}>
            <span className="absolute text-[7px] font-black opacity-0 group-hover:opacity-100" style={{color:"#7a0000"}}>✕</span>
          </button>
          <div className="w-3 h-3 rounded-full" style={{background:"#FFBD2E"}}/>
          <div className="w-3 h-3 rounded-full" style={{background:"#28C840"}}/>
        </div>
        <div className="flex items-center gap-1.5 h-full px-4 text-xs"
          style={{background:"#FAFAF7",borderLeft:"1px solid rgba(30,58,95,0.08)",borderRight:"1px solid rgba(30,58,95,0.08)",borderTop:"2px solid #C9A227",color:"#475569",marginTop:"2px"}}>
          <span style={{color:"#C9A227",fontSize:"0.65rem"}}>❯</span> bash
        </div>
        <div className="ml-auto flex items-center gap-4">
          <span className="hidden sm:flex items-center gap-1.5 text-xs" style={{color:"#94A3B8"}}>
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{background:"#10B981"}}/>
            open to work
          </span>
          <span className="text-xs tabular-nums" style={{color:"#94A3B8"}}>{clock}</span>
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="relative flex flex-1 overflow-hidden" style={{zIndex:5}}>

        {/* SIDEBAR desktop */}
        <motion.aside initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}}
          transition={{delay:.2,duration:.5,ease:[.22,1,.36,1]}}
          className="hidden lg:flex flex-col flex-shrink-0"
          style={{width:"215px",background:"rgba(244,243,238,0.97)",borderRight:"1px solid rgba(30,58,95,0.08)",
            padding:"1.5rem 1rem 1.25rem",overflowY:"auto",scrollbarWidth:"none"}}>

          {/* avatar */}
          <div className="flex flex-col items-center text-center mb-5">
            <div className="relative mb-3">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-black select-none"
                style={{background:"linear-gradient(135deg,#1E3A5F,#2563EB)",color:"#fff",fontSize:"1rem",
                  boxShadow:"0 0 0 2px rgba(201,162,39,0.5),0 8px 24px rgba(30,58,95,0.4)"}}>MA</div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-[2.5px]"
                style={{borderColor:"rgba(244,243,238,0.97)",background:"#10B981"}}>
                <div className="w-full h-full rounded-full animate-pulse" style={{background:"#6EE7B7",opacity:.7}}/>
              </div>
            </div>
            <p className="text-sm font-bold" style={{color:"#0F172A"}}>Muhammad Aqib</p>
            <p className="text-xs mt-1 font-medium" style={{color:"#C9A227"}}>AI & Full Stack Eng.</p>
            <p className="text-xs mt-1" style={{color:"#94A3B8"}}>📍 Pakistan</p>
          </div>

          {/* stats */}
          <div className="grid grid-cols-3 gap-1 mb-5">
            {stats.map(s=>(
              <div key={s.l} className="flex flex-col items-center rounded-xl py-2"
                style={{background:"rgba(30,58,95,0.04)",border:"1px solid rgba(30,58,95,0.08)"}}>
                <span className="text-sm font-black" style={{color:"#C9A227"}}>{s.v}</span>
                <span className="text-[0.57rem] mt-1 text-center" style={{color:"#94A3B8"}}>{s.l}</span>
              </div>
            ))}
          </div>

          <div style={{height:"1px",background:"rgba(30,58,95,0.08)",marginBottom:"1rem"}}/>
          <p className="text-[0.6rem] font-bold mb-2" style={{color:"#94A3B8",letterSpacing:"0.18em"}}>COMMANDS</p>
          <div className="flex flex-col gap-0.5 mb-5">
            {sideCmd.map(cmd=>(
              <button key={cmd}
                onClick={e=>{e.stopPropagation();runCommand(cmd);inputRef.current?.focus();setFocused(true);}}
                className="w-full text-left text-xs rounded-lg px-3 py-2 transition-all duration-150 flex items-center gap-2"
                style={{color:"#64748B",border:"1px solid transparent"}}
                onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.color="#1E3A5F";b.style.background="rgba(201,162,39,0.1)";b.style.borderColor="rgba(201,162,39,0.3)";}}
                onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.color="#64748B";b.style.background="transparent";b.style.borderColor="transparent";}}>
                <span style={{color:"#C9A227",fontWeight:700,flexShrink:0}}>$</span> {cmd}
              </button>
            ))}
          </div>

          <div style={{height:"1px",background:"rgba(30,58,95,0.08)",marginBottom:"1rem"}}/>
          <p className="text-[0.6rem] font-bold mb-2" style={{color:"#94A3B8",letterSpacing:"0.18em"}}>LINKS</p>
          <div className="flex flex-col gap-1 mb-5">
            {[
              {label:"GitHub",  href:"https://github.com/MuhammadAqib2310",                ico:"GH"},
              {label:"LinkedIn",href:"https://linkedin.com/in/muhammad-aqib-715397408",    ico:"in"},
              {label:"Email",   href:"mailto:aqibm8123@gmail.com",                         ico:"@" },
            ].map(l=>(
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs rounded-lg px-3 py-1.5 transition-all duration-150"
                style={{color:"#64748B",textDecoration:"none",border:"1px solid transparent"}}
                onMouseEnter={e=>{const a=e.currentTarget as HTMLAnchorElement;a.style.color="#1E3A5F";a.style.background="rgba(30,58,95,0.06)";a.style.borderColor="rgba(30,58,95,0.15)";}}
                onMouseLeave={e=>{const a=e.currentTarget as HTMLAnchorElement;a.style.color="#64748B";a.style.background="transparent";a.style.borderColor="transparent";}}
                onClick={e=>e.stopPropagation()}>
                <span className="w-5 h-5 rounded-md flex items-center justify-center text-[0.6rem] font-black flex-shrink-0"
                  style={{background:"rgba(30,58,95,0.06)",color:"#94A3B8"}}>{l.ico}</span>
                {l.label}
              </a>
            ))}
          </div>

          <div className="mt-auto">
            <button onClick={e=>{e.stopPropagation();triggerExit();}}
              className="w-full text-xs font-semibold rounded-xl py-2.5 transition-all duration-200 flex items-center justify-center gap-2"
              style={{background:"rgba(201,162,39,0.1)",border:"1px solid rgba(201,162,39,0.25)",color:"#C9A227"}}
              onMouseEnter={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="rgba(201,162,39,0.18)";b.style.borderColor="rgba(201,162,39,0.4)";b.style.boxShadow="0 0 20px rgba(201,162,39,0.15)";}}
              onMouseLeave={e=>{const b=e.currentTarget as HTMLButtonElement;b.style.background="rgba(201,162,39,0.1)";b.style.borderColor="rgba(201,162,39,0.25)";b.style.boxShadow="none";}}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Switch to Visual Mode
            </button>
          </div>
        </motion.aside>

        {/* TERMINAL PANE */}
        <div className="flex flex-col overflow-hidden"
          style={{width:"100%",maxWidth:"600px",flex:"0 0 auto",borderRight:"1px solid rgba(30,58,95,0.08)",minWidth:0}}
          onClick={e=>e.stopPropagation()}>

          {/* mobile bar */}
          <div className="lg:hidden flex items-center justify-between flex-shrink-0 px-4 py-2.5"
            style={{background:"#F4F3EE",borderBottom:"1px solid rgba(30,58,95,0.08)"}}>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs flex-shrink-0"
                style={{background:"linear-gradient(135deg,#1E3A5F,#2563EB)",color:"#fff",boxShadow:"0 0 0 1.5px rgba(201,162,39,0.4)"}}>MA</div>
              <div>
                <p className="text-xs font-bold" style={{color:"#0F172A"}}>Muhammad Aqib</p>
                <p className="text-[0.62rem]" style={{color:"#C9A227"}}>AI & Full Stack Engineer</p>
              </div>
            </div>
            <button onClick={e=>{e.stopPropagation();triggerExit();}}
              className="text-xs font-semibold rounded-lg px-3 py-1.5 active:scale-95 transition-transform"
              style={{background:"rgba(201,162,39,0.1)",border:"1px solid rgba(201,162,39,0.3)",color:"#C9A227",WebkitTapHighlightColor:"transparent"}}>
              Visual →
            </button>
          </div>

          {/* output */}
          <div ref={outputRef} className="flex-1 overflow-y-auto"
            style={{padding:"1.25rem 1.5rem .5rem",scrollbarWidth:"thin",scrollbarColor:"#CBD5E1 transparent",background:"#FAFAF7"}}>
            {lines.map(line=>(
              <motion.div key={line.id} initial={{opacity:0,y:2}} animate={{opacity:1,y:0}} transition={{duration:.1}}
                style={{
                  color:C[line.type], fontSize:"clamp(0.76rem,1.2vw,0.875rem)", lineHeight:1.85,
                  whiteSpace:"pre-wrap", wordBreak:"break-word",
                  fontWeight:line.type==="cmd"||line.type==="gold"?600:400,
                  fontStyle:line.type==="hint"?"italic":"normal",
                }}>
                {line.text||"\u00A0"}
              </motion.div>
            ))}
            <div style={{height:".5rem"}}/>
          </div>

          {/* input */}
          <div className="flex-shrink-0 px-4 py-3"
            style={{borderTop:"1px solid rgba(30,58,95,0.08)",background:"#F4F3EE"}}>
            {booted&&!glitching&&(
              <div className="flex items-center rounded-xl cursor-text"
                style={{
                  padding:".6rem .9rem",
                  background:focused?"rgba(201,162,39,0.08)":"#FFFFFF",
                  border:focused?"1px solid rgba(201,162,39,0.5)":"1px solid rgba(30,58,95,0.12)",
                  transition:"all .15s ease", gap:".25rem",
                  boxShadow:focused?"0 0 0 3px rgba(201,162,39,0.1)":"0 1px 4px rgba(30,58,95,0.06)",
                }}
                onClick={()=>{inputRef.current?.focus();setFocused(true);}}>
                <span style={{color:"#C9A227",fontWeight:700,flexShrink:0,fontSize:".82rem"}}>aqib</span>
                <span style={{color:"#CBD5E1",flexShrink:0,fontSize:".82rem"}}>@</span>
                <span style={{color:"#1E3A5F",fontWeight:600,flexShrink:0,fontSize:".82rem"}}>portfolio</span>
                <span style={{color:"#CBD5E1",flexShrink:0,fontSize:".82rem",margin:"0 4px"}}>:~$</span>
                <span style={{color:"#0F172A",flex:1,whiteSpace:"pre-wrap",wordBreak:"break-word",fontSize:".82rem",minWidth:0}}>{input}</span>
                <span style={{display:"inline-block",width:".5ch",height:"1.1em",
                  background:blink&&focused?"#C9A227":"transparent",
                  verticalAlign:"text-bottom",flexShrink:0,borderRadius:"1px",transition:"background .06s"}}/>
              </div>
            )}
            {booted&&(
              <p className="mt-2 text-xs" style={{color:"#94A3B8",paddingLeft:".25rem"}}>
                <span className="hidden lg:inline">↑/↓ history · Tab autocomplete · </span>
                type <span style={{color:"#C9A227"}}>help</span> for commands
              </p>
            )}
          </div>

          {/* mobile pills */}
          <AnimatePresence>
            {booted&&(
              <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                className="lg:hidden flex-shrink-0"
                style={{background:"#F4F3EE",borderTop:"1px solid rgba(30,58,95,0.08)",padding:".6rem 1rem"}}>
                <div className="flex items-center gap-2 overflow-x-auto" style={{scrollbarWidth:"none"}}>
                  {mobilePills.map(cmd=>(
                    <button key={cmd} onClick={e=>{e.stopPropagation();runCommand(cmd);}}
                      className="text-xs font-semibold rounded-lg flex-shrink-0 active:scale-95 transition-transform"
                      style={{padding:".4rem .9rem",background:"rgba(201,162,39,0.08)",border:"1px solid rgba(201,162,39,0.2)",color:"#C9A227",WebkitTapHighlightColor:"transparent"}}>
                      {cmd}
                    </button>
                  ))}
                  <div className="flex-shrink-0 h-5 w-px mx-1" style={{background:"rgba(30,58,95,0.1)"}}/>
                  <button onClick={e=>{e.stopPropagation();runCommand("help");}}
                    className="text-xs font-semibold rounded-lg flex-shrink-0 active:scale-95 transition-transform"
                    style={{padding:".4rem .9rem",background:"rgba(30,58,95,0.06)",border:"1px solid rgba(30,58,95,0.12)",color:"#1E3A5F",WebkitTapHighlightColor:"transparent"}}>
                    help
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT PANEL — animated canvas + info card */}
        <div className="hidden lg:flex flex-1 relative overflow-hidden" onClick={e=>e.stopPropagation()}>
          <SceneCanvas/>
          {/* left fade */}
          <div className="absolute inset-y-0 left-0 w-12 pointer-events-none"
            style={{background:"linear-gradient(to right,#FAFAF7,transparent)"}}/>

          {/* info card */}
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
            transition={{delay:.7,duration:.8,ease:[.22,1,.36,1]}}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            style={{padding:"2rem"}}>

            <div className="relative mb-5">
              <div className="w-24 h-24 rounded-3xl flex items-center justify-center font-black text-2xl select-none"
                style={{background:"linear-gradient(135deg,#1E3A5F,#2563EB)",color:"#fff",letterSpacing:"-0.03em",
                  boxShadow:"0 0 0 2px rgba(201,162,39,0.5),0 20px 40px rgba(30,58,95,0.2)"}}>MA</div>
              <div className="absolute pointer-events-none anim-spin-slow"
                style={{inset:"-8px",borderRadius:"28px",
                  background:"conic-gradient(from 0deg,#C9A227 0%,transparent 40%,#C9A227 70%,transparent 100%)",
                  WebkitMask:"radial-gradient(farthest-side,transparent calc(100% - 2px),black calc(100% - 2px))",
                  mask:"radial-gradient(farthest-side,transparent calc(100% - 2px),black calc(100% - 2px))"}}/>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                style={{borderColor:"#F4F3EE",background:"#10B981"}}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{background:"#6EE7B7"}}/>
              </div>
            </div>

            <h2 className="text-xl font-black text-center mb-0.5" style={{color:"#0F172A",letterSpacing:"-0.02em"}}>
              Muhammad Aqib
            </h2>
            <p className="text-sm font-semibold text-center mb-1" style={{color:"#C9A227"}}>AI & Full Stack Engineer</p>
            <p className="text-xs text-center mb-5" style={{color:"#94A3B8"}}>📍 Pakistan · Available Worldwide</p>

            <div className="flex items-center gap-2.5 mb-5">
              {[{l:"Projects",v:"20+"},{l:"Experience",v:"3yr+"},{l:"Clients",v:"15+"}].map(s=>(
                <div key={s.l} className="flex flex-col items-center rounded-2xl px-4 py-2.5"
                  style={{background:"rgba(255,255,255,0.75)",border:"1px solid rgba(30,58,95,0.1)",
                    backdropFilter:"blur(12px)",boxShadow:"0 2px 12px rgba(30,58,95,0.06)"}}>
                  <span className="text-base font-black" style={{color:"#C9A227"}}>{s.v}</span>
                  <span className="text-[0.6rem] mt-1" style={{color:"#94A3B8"}}>{s.l}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-1.5 max-w-xs mb-5">
              {["React","Next.js","Python","LangChain","FastAPI","OpenAI","TypeScript","Docker"].map(tag=>(
                <span key={tag} className="text-xs rounded-lg px-2.5 py-1 font-medium"
                  style={{background:"rgba(201,162,39,0.1)",border:"1px solid rgba(201,162,39,0.25)",color:"#92740D"}}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-full px-4 py-2"
              style={{background:"rgba(5,150,105,0.08)",border:"1px solid rgba(5,150,105,0.25)",backdropFilter:"blur(12px)"}}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{background:"#10B981"}}/>
              <span className="text-xs font-semibold" style={{color:"#059669"}}>Open to Work — Hire Me</span>
            </div>

            <p className="mt-3 text-xs" style={{color:"#CBD5E1",fontStyle:"italic"}}>← type commands in terminal</p>
          </motion.div>
        </div>
      </div>

      {/* STATUS BAR */}
      <div className="relative flex-shrink-0 flex items-center overflow-hidden"
        style={{height:"1.6rem",zIndex:20,background:"#C9A227"}}>
        <div className="flex items-center px-3 h-full flex-shrink-0" style={{background:"#1E3A5F"}}>
          <span className="text-xs font-bold" style={{color:"#fff",letterSpacing:"0.1em"}}>M.AQIB</span>
        </div>
        <div className="flex items-center gap-3 px-3 flex-1 overflow-hidden" style={{background:"rgba(0,0,0,0.22)"}}>
          <span className="text-xs font-semibold flex items-center gap-1.5 flex-shrink-0" style={{color:"rgba(0,0,0,0.8)"}}>
            <span className="w-1.5 h-1.5 rounded-full" style={{background:"#166534"}}/>
            open to work
          </span>
          <span className="hidden sm:inline text-xs" style={{color:"rgba(0,0,0,0.4)"}}>·</span>
          <span className="hidden sm:inline text-xs" style={{color:"rgba(0,0,0,0.6)"}}>bash UTF-8</span>
          <span className="hidden md:inline text-xs" style={{color:"rgba(0,0,0,0.4)"}}>·</span>
          <span className="hidden md:inline text-xs" style={{color:"rgba(0,0,0,0.6)"}}>📍 Pakistan</span>
        </div>
        <div className="flex items-center px-3 flex-shrink-0" style={{background:"rgba(0,0,0,0.15)"}}>
          <span className="text-xs font-semibold tabular-nums" style={{color:"rgba(0,0,0,0.65)"}}>{clock}</span>
        </div>
      </div>

      <input ref={inputRef} value={input}
        onChange={e=>setInput(e.target.value)} onKeyDown={onKeyDown}
        onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
        className="fixed opacity-0 pointer-events-none"
        style={{width:1,height:1,top:-100,left:-100}}
        aria-label="Terminal input"
        autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="send"/>
    </motion.div>
  );
}
