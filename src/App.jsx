import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll } from 'framer-motion';
import './App.css';

const github='https://github.com/bijoymg2023';
const linkedin='https://www.linkedin.com/in/bijoymg03/';
const thm='https://tryhackme.com/p/bijoymathewg';
const assets='https://raw.githubusercontent.com/bijoymg2023/bijoymg2023/main/assets/featured/';
const projects=[
 {name:'Kryptify',type:'Security engineering',category:'Security',description:'A browser-based file integrity monitor that establishes SHA-256 baselines and detects file modifications without uploading file contents.',stack:['JavaScript','Web Crypto','SHA-256'],repo:'kryptify',image:'kryptify.png',imageLight:'kryptify-light.png',metric:'Local-only processing'},
 {name:'RESOFLY',type:'Embedded systems / IoT',category:'Engineering',description:'A Raspberry Pi thermal search-and-rescue system with real-time alerts and a geospatial operator dashboard.',stack:['Raspberry Pi','IoT','PWA'],repo:'RESOFLY',image:'resofly.png',imageLight:'resofly-light.png',metric:'85% detection in simulated trials · 400–500 ms dashboard latency'},
 {name:'Rosetta Code',type:'AI-assisted development',category:'Engineering',description:'A web application that translates Python and Java code using the Gemini API.',stack:['Node.js','Express','Gemini'],repo:'Rosetta-Code',image:'Rosetta_Code.png',imageLight:'Rosetta-Code-light.png',metric:'Python ↔ Java'},
];
const skills=[
 {title:'Offensive security',desc:'Web and network penetration testing, vulnerability assessment and reporting.',tools:['Burp Suite','Nmap','Metasploit','SQLmap','Gobuster','Hydra','John the Ripper']},
 {title:'Defensive security',desc:'SOC fundamentals, security monitoring, log analysis and incident response.',tools:['Wazuh','Splunk','Wireshark','File integrity monitoring']},
 {title:'Systems & identity',desc:'Active Directory security, IAM fundamentals, networking and operating systems.',tools:['Kali Linux','Linux','Windows','TCP/IP','DNS','VLANs']},
 {title:'Mobile & development',desc:'Android security practice, scripting and application development.',tools:['Genymotion','Python','Bash','JavaScript','C','SQL','Docker','Git']}
];
const training=[
 ['2026','Cybersecurity Professional Training (OCSP)','Offenso Hacker Academy · Thiruvananthapuram','Five months of structured cybersecurity training with practical security laboratories.'],
 ['Jun 2025','Industrial Training — Networking','SCOPE INDIA & Suffix E Solutions','CCNA concepts, subnetting, VLANs, routing and network troubleshooting.']
];
const credentials=['Google Cybersecurity Professional Certificate — Coursera','Tata Cybersecurity Security Analyst Job Simulation — Forage','Mastercard Cybersecurity Job Simulation — Forage','Ethical Hacking Workshop — RedTeam Hacker Academy'];
const navigation=[['about','About'],['skills','Skills'],['projects','Projects'],['labs','Labs'],['experience','Experience'],['certifications','Certifications'],['contact','Contact']];
function External({href,children,className}){return <a className={className} href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>}
function Section({id,num,title,description,children}){
 return <section id={id} className="section"><motion.div className="section-label" initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}><span>{num} /</span><h2>{title}</h2>{description&&<p>{description}</p>}</motion.div><div className="section-content">{children}</div></section>
}
function TryHackMeStats(){
 const [data,setData]=useState(()=>{try{const cached=JSON.parse(localStorage.getItem('bmg-thm-stats-v1')||'null');if(cached?.stats&&cached.updatedAt)return cached}catch{/* storage unavailable */}return null});
 const [state,setState]=useState('loading');
 const [attempt,setAttempt]=useState(0);
 useEffect(()=>{
  const controller=new AbortController();
  let active=true;
  async function refresh(){
   try {
    const response=await fetch('/api/tryhackme',{signal:controller.signal});
    if(!response.ok)throw new Error('Unavailable');
    const result=await response.json();
    if(!result.stats)throw new Error('Invalid response');
    if(active){setData(result);setState('ready');try{localStorage.setItem('bmg-thm-stats-v1',JSON.stringify(result))}catch{/* storage unavailable */}}
   } catch {
    if(!active)return;
    try{const cached=JSON.parse(localStorage.getItem('bmg-thm-stats-v1')||'null');if(cached?.stats&&cached.updatedAt)setData(cached)}catch{/* no cached stats */}
    setState('unavailable');
   }
  }
  refresh();
  const timer=setInterval(refresh,15*60*1000);
  return()=>{active=false;controller.abort();clearInterval(timer)};
 },[attempt]);
 const stats=data?.stats||{rooms:41,percentile:15,streak:2};
 const snapshot=!data;
 const fields=[['rooms','Rooms completed','01'],['rank','Global rank','02'],['percentile','Worldwide percentile','03'],['points','Total points','04'],['badges','Badges earned','05'],['level','Level','06'],['streak',snapshot?'Recorded streak':'Current streak','07'],['league','League','08']];
 const format=(key,value)=>value==null?'—':key==='rank'?'#'+value.toLocaleString():key==='percentile'?'Top '+value+'%':key==='streak'?value+' days':key==='league'?String(value).replace(/^./,c=>c.toUpperCase()):typeof value==='number'?value.toLocaleString():String(value);
 return <div className="thm-native">
 <div className="thm-native-header"><span className="meta">PROFILE TELEMETRY / @bijoymathewg</span><span className="thm-sync" data-state={state}><i/>{state==='ready'?'Synced':state==='loading'?'Connecting':data?'Cached':'Snapshot'}</span></div>
 <div className="thm-native-grid" aria-busy={state==='loading'}>{fields.filter(([key])=>stats[key]!=null).map(([key,label,id])=><div className="thm-stat" key={key}><span className="thm-stat-id">{id} /</span><strong>{format(key,stats[key])}</strong><span>{label}</span></div>)}</div>
 <div className="thm-native-footer"><div aria-live="polite"><p>{state==='unavailable'?(data?'Showing last successful sync. TryHackMe is currently unavailable.':'Live sync unavailable. Showing the last manually recorded profile snapshot (7 Dec 2026).'):state==='loading'?(snapshot?'Showing recorded snapshot while retrieving live statistics…':'Retrieving public profile statistics…'):'Automatically refreshed from the public profile.'}</p>{data?.updatedAt&&<small>Last synced: {new Date(data.updatedAt).toLocaleString()}</small>}</div><button type="button" onClick={()=>{setState('loading');setAttempt(n=>n+1)}} disabled={state==='loading'}>Refresh ↻</button></div>
 <External className="thm-profile-link" href={thm}>View full TryHackMe profile</External>
 </div>
}
function Shell(){
 const [open,setOpen]=useState(false);
 const [lines,setLines]=useState(['[OK] Portfolio terminal initialized.','Type help to explore available commands.']);
 const [input,setInput]=useState('');
 const log=useRef(null);
 const responses={help:'Commands: whoami, skills, projects, labs, contact, clear',whoami:'Bijoy Mathew George | B.Tech CSE | Cybersecurity enthusiast',skills:'VAPT / SOC / Active Directory / Mobile security',projects:'Kryptify / RESOFLY / Rosetta Code',labs:'TryHackMe — https://tryhackme.com/p/bijoymathewg',contact:'github.com/bijoymg2023 | linkedin.com/in/bijoymg03'};
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[lines]);
 function run(e){e.preventDefault();const cmd=input.trim().toLowerCase();if(!cmd)return;setInput('');if(cmd==='clear'){setLines([]);return}setLines(old=>[...old,'$ '+cmd,Object.hasOwn(responses,cmd)?responses[cmd]:'Unknown command. Try help.'].slice(-60))}
 return <div className="shell terminal-window" data-open={open}>
 <button type="button" className="terminal-toggle" aria-expanded={open} aria-controls="terminal-body" onClick={()=>setOpen(v=>!v)}>
 <span className="terminal-title"><span className="terminal-symbol" aria-hidden="true">&gt;_</span><span><strong>Interactive terminal</strong><small>bijoy@portfolio:~</small></span></span><span className="terminal-toggle-end"><span>{open?'Collapse':'Launch terminal'}</span><span className="terminal-chevron" aria-hidden="true">⌄</span></span>
 </button>
 <div id="terminal-body" className="terminal-expand" inert={!open}>
 <div className="terminal-clip"><div className="terminal-content">
 <div className="terminal-toolbar"><span className="terminal-lights" aria-hidden="true"><i/><i/><i/></span><span>PORTFOLIO SHELL / LOCAL</span><button type="button" onClick={()=>setLines([])}>Clear</button></div>
 <div className="shell-output" role="log" aria-live="polite" ref={log}>{lines.map((line,i)=><div key={i}>{line}</div>)}</div>
 <form onSubmit={run}><label htmlFor="command">visitor@portfolio:~$</label><input id="command" aria-label="Terminal command" value={input} onChange={e=>setInput(e.target.value)} placeholder="help" autoComplete="off" spellCheck={false}/><button type="submit">Run ↵</button></form>
 <div className="terminal-hints">{['help','whoami','skills','projects','labs','contact'].map(cmd=><button type="button" key={cmd} onClick={()=>{setLines(old=>[...old,'$ '+cmd,responses[cmd]].slice(-60))}}>{cmd}</button>)}</div>
 </div></div></div></div>
}
function ThemeToggle({theme,setTheme}){
 const options=[['system','Auto'],['light','Light'],['dark','Dark']];
 return <div className="theme-toggle" role="group" aria-label="Color theme" data-selected={theme}>
 <span className="theme-thumb" aria-hidden="true"/>
 {options.map(([value,label])=><button key={value} type="button" aria-label={label+' theme'} title={label+' theme'} aria-pressed={theme===value} onClick={()=>setTheme(value)}>
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{value==='light'?<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>:value==='dark'?<path d="M20.5 14.4A8.7 8.7 0 0 1 9.6 3.5 8.8 8.8 0 1 0 20.5 14.4Z"/>:<><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>}</svg>
 </button>)}</div>
}
function ProjectImage({project,resolvedTheme}){
 const [ready,setReady]=useState({light:false,dark:false});
 const [failed,setFailed]=useState({light:false,dark:false});
 const [visible,setVisible]=useState(resolvedTheme);
 useEffect(()=>{
  if(ready[resolvedTheme])setVisible(resolvedTheme);
  else if(failed[resolvedTheme]&&ready[resolvedTheme==='light'?'dark':'light'])setVisible(resolvedTheme==='light'?'dark':'light');
 },[resolvedTheme,ready,failed]);
 return <div className="project-visual project-crossfade" role="img" aria-label={project.name+' project preview'}>
 {['dark','light'].map(mode=><img key={mode} className={'project-layer '+(mode==='light'?'layer-light':'layer-dark')} data-visible={visible===mode&&ready[mode]} src={assets+(mode==='light'?project.imageLight:project.image)} alt="" aria-hidden="true" loading="eager" decoding="async" onLoad={e=>{const img=e.currentTarget;const done=()=>setReady(prev=>({...prev,[mode]:true}));if(img.decode)img.decode().then(done,done);else done()}} onError={()=>setFailed(prev=>({...prev,[mode]:true}))}/>)}
 {!ready.dark&&!ready.light&&<span className="project-loading">{project.name}</span>}
 </div>
}
const rainGlyphs='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&@<>*+-アイウエオカキクケコサシスセソタチツテト';
function CyberRain(){
 const canvas=useRef(null);
 useEffect(()=>{
  const el=canvas.current,ctx=el.getContext('2d');
  if(!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let width=0,height=0,streams=[],raf=0,last=0,font=16,spacing=18;
  const randomGlyph=()=>rainGlyphs[Math.floor(Math.random()*rainGlyphs.length)];
  function resize(){
   width=window.innerWidth;height=window.innerHeight;
   const dpr=Math.min(window.devicePixelRatio||1,1.5);
   el.width=Math.round(width*dpr);el.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
   font=width<600?14:17;spacing=font+3;
   const gap=Math.max(font+5,Math.ceil(width/95));
   streams=Array.from({length:Math.ceil(width/gap)},(_,i)=>({
    x:i*gap+2,y:Math.random()*(height+300)-100,speed:45+Math.random()*85,
    glyphs:Array.from({length:12+Math.floor(Math.random()*15)},randomGlyph),age:0
   }));
  }
  function draw(now){
   const dt=last?Math.min((now-last)/1000,.05):0;last=now;
   ctx.clearRect(0,0,width,height);ctx.font='600 '+font+'px monospace';ctx.textBaseline='top';
   for(const stream of streams){
    stream.y+=stream.speed*dt;stream.age+=dt;
    if(stream.age>.10){stream.age=0;const i=Math.floor(Math.random()*stream.glyphs.length);stream.glyphs[i]=randomGlyph()}
    if(stream.y-stream.glyphs.length*spacing>height){stream.y=-Math.random()*240;stream.speed=45+Math.random()*85}
    for(let i=0;i<stream.glyphs.length;i++){
     const y=stream.y-i*spacing;if(y< -spacing||y>height)continue;
     ctx.globalAlpha=i===0?1:i<3?.90:Math.max(.08,Math.pow(1-i/stream.glyphs.length,1.35)*.85);
     ctx.fillStyle=i===0?'#ffffff':i<3?'#e0e0e0':'#bcbcbc';ctx.fillText(stream.glyphs[i],stream.x,y);
    }
   }
   ctx.globalAlpha=1;
   if(!document.hidden&&!reduced.matches)raf=requestAnimationFrame(draw);
  }
  function stop(){cancelAnimationFrame(raf);raf=0;last=0}
  function start(){stop();if(!document.hidden&&!reduced.matches)raf=requestAnimationFrame(draw);else ctx.clearRect(0,0,width,height)}
  function onResize(){resize();start()}
  resize();start();
  window.addEventListener('resize',onResize,{passive:true});document.addEventListener('visibilitychange',start);reduced.addEventListener('change',start);
  return()=>{stop();window.removeEventListener('resize',onResize);document.removeEventListener('visibilitychange',start);reduced.removeEventListener('change',start)};
 },[]);
 return <div className="cyber-rain" aria-hidden="true"><canvas ref={canvas}/></div>
}
function SecurityScene(){
 const canvas=useRef(null);
 const field=useRef({x:0,y:0,active:false,pressed:false,pulse:0,strength:.68});
 const [strength,setStrength]=useState(68);
 useEffect(()=>{
  const el=canvas.current, ctx=el.getContext('2d');
  if(!ctx)return;
  let width=0,height=0,frame=0,last=0,clock=0,mx=0,my=0,force=0;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const points=Array.from({length:58},(_,i)=>{
   const z=1-2*(i+.5)/58, a=i*2.3999632297, r=Math.sqrt(1-z*z);
   return [r*Math.cos(a),r*Math.sin(a),z,i];
  });
  function resize(){
   const rect=el.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
   width=rect.width;height=rect.height;el.width=Math.max(1,Math.round(width*dpr));el.height=Math.max(1,Math.round(height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  const observer=new ResizeObserver(resize);observer.observe(el);resize();
  function draw(now){
   const dt=Math.min(.05,(now-(last||now))/1000);last=now;
   if(!reduced.matches)clock+=dt;
   const f=field.current, ease=1-Math.exp(-dt*9);
   mx+=(f.x-mx)*ease;my+=(f.y-my)*ease;
   force+=((f.active?f.strength*(f.pressed?1.55:1):0)-force)*ease;
   f.pulse*=Math.exp(-dt*2.7);
   ctx.clearRect(0,0,width,height);
   const cx=width/2,cy=height/2,R=Math.min(width,height)*.255;
   if(R<1){frame=requestAnimationFrame(draw);return}
   const color=getComputedStyle(el).color;
   const angle=clock*.17;
   const body=ctx.createRadialGradient(cx+mx*R*.18-R*.38,cy+my*R*.18-R*.48,R*.02,cx,cy,R*1.16);
   body.addColorStop(0,'#f4fff9');body.addColorStop(.08,'#b1c6be');body.addColorStop(.23,'#394b45');body.addColorStop(.48,'#101b19');body.addColorStop(.67,'#273b33');body.addColorStop(.79,'#879f91');body.addColorStop(.88,'#1b2c26');body.addColorStop(1,'#080f0d');
   const spikes=points.map(([x,y,z,i])=>{
    const X=x*Math.cos(angle)+z*Math.sin(angle),Z=z*Math.cos(angle)-x*Math.sin(angle);
    const dx=mx-X,dy=my-y, influence=Math.exp(-(dx*dx+dy*dy)*2.5)*force;
    const length=R*(.20+.16*Math.sin(i*2.3+clock*1.7)**2+influence*.86+f.pulse*.42);
    return {x:X,y,z:Z,length,i};
   }).sort((a,b)=>a.z-b.z);
   function spike(p){
    const x=p.x,y=p.y,z=p.z, mag=Math.hypot(x,y);
    if(mag<.045)return;
    const ux=x/mag,uy=y/mag, nx=-uy,ny=ux;
    const root=R*(.91+Math.max(0,z)*.04), spread=R*(.10+.045*Math.max(0,z));
    const bx=cx+x*root,by=cy+y*root;
    const lean=force*.13,tx=cx+x*(R+p.length)+mx*p.length*lean,ty=cy+y*(R+p.length)+my*p.length*lean;
    const g=ctx.createLinearGradient(bx+nx*spread,by+ny*spread,bx-nx*spread,by-ny*spread);
    g.addColorStop(0,'#0a1512');g.addColorStop(.24,'#3a5147');g.addColorStop(.43,'#bed8ca');g.addColorStop(.53,'#6d8b7c');g.addColorStop(.72,'#21352c');g.addColorStop(1,'#080e0c');
    ctx.beginPath();ctx.moveTo(bx+nx*spread,by+ny*spread);
    ctx.bezierCurveTo(bx+nx*spread*.3+ux*p.length*.3,by+ny*spread*.3+uy*p.length*.3,tx+nx*spread*.08,ty+ny*spread*.08,tx,ty);
    ctx.bezierCurveTo(tx-nx*spread*.08,ty-ny*spread*.08,bx-nx*spread*.28+ux*p.length*.3,by-ny*spread*.28+uy*p.length*.3,bx-nx*spread,by-ny*spread);
    ctx.closePath();ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle='rgba(160,224,192,.22)';ctx.lineWidth=.6;ctx.stroke();
   }
   const halo=ctx.createRadialGradient(cx,cy,R*.4,cx,cy,R*1.95);
   halo.addColorStop(0,'rgba(83,174,132,.16)');halo.addColorStop(1,'rgba(83,174,132,0)');
   ctx.fillStyle=halo;ctx.fillRect(0,0,width,height);
   spikes.filter(p=>p.z<0).forEach(spike);
   ctx.beginPath();
   for(let i=0;i<=180;i++){
    const a=i/180*Math.PI*2;
    const ripple=1+.028*Math.sin(a*7+clock*1.8)+.025*Math.cos(a*11-clock)+force*.10*Math.exp(-((Math.cos(a)-mx)**2+(Math.sin(a)-my)**2)*2.8);
    const x=cx+Math.cos(a)*R*ripple,y=cy+Math.sin(a)*R*ripple;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   ctx.closePath();ctx.fillStyle=body;ctx.fill();
   spikes.filter(p=>p.z>=0).forEach(spike);
   ctx.save();ctx.globalAlpha=.20+force*.20;ctx.strokeStyle=color;ctx.lineWidth=.65;
   for(let i=0;i<3;i++){ctx.beginPath();ctx.ellipse(cx,cy+R*1.58,R*(.75+i*.24),R*(.12+i*.055),0,0,Math.PI*2);ctx.stroke()}
   ctx.restore();
   if(f.active){
    const px=cx+mx*R*1.8,py=cy+my*R*1.8;
    ctx.save();ctx.strokeStyle=color;ctx.globalAlpha=.55;ctx.lineWidth=.8;
    ctx.beginPath();ctx.arc(px,py,9+force*5,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.moveTo(px-17,py);ctx.lineTo(px-12,py);ctx.moveTo(px+12,py);ctx.lineTo(px+17,py);ctx.moveTo(px,py-17);ctx.lineTo(px,py-12);ctx.moveTo(px,py+12);ctx.lineTo(px,py+17);ctx.stroke();ctx.restore();
   }
   frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(frame);observer.disconnect()};
 },[]);
 function move(e){
  const rect=e.currentTarget.getBoundingClientRect();
  field.current.x=Math.max(-1,Math.min(1,(e.clientX-rect.left-rect.width/2)/(Math.min(rect.width,rect.height)*.46)));
  field.current.y=Math.max(-1,Math.min(1,(e.clientY-rect.top-rect.height/2)/(Math.min(rect.width,rect.height)*.46)));
  field.current.active=true;
 }
 function release(){field.current.pressed=false;field.current.active=false}
 function pulse(){field.current.pulse=1}
 return <motion.div className="ferro-scene" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
  <div className="ferro-top"><span>FIELD STUDY / 01</span><span>FERROFLUID</span></div>
  <canvas className="ferro-canvas" ref={canvas} aria-label="Interactive metallic ferrofluid sculpture. Move or drag to deform the surface, or use the controls below." onPointerMove={move} onPointerDown={e=>{move(e);field.current.pressed=true;pulse();e.currentTarget.setPointerCapture(e.pointerId)}} onPointerUp={release} onPointerCancel={release} onPointerLeave={release}/>
  <div className="ferro-controls"><div><label htmlFor="field-strength">Magnetic field <span>{strength}%</span></label><input id="field-strength" type="range" min="0" max="100" value={strength} onChange={e=>{const v=Number(e.target.value);setStrength(v);field.current.strength=v/100;field.current.active=true;field.current.x=.65;field.current.y=-.45}}/></div><button type="button" onClick={pulse}>Pulse ↗</button></div>
  <p className="ferro-caption">Move to attract · Press and drag to amplify</p>
 </motion.div>
}
function App(){
 const [theme,setTheme]=useState(()=>{try{const value=localStorage.getItem('bmg-theme');return ['dark','light','system'].includes(value)?value:'system'}catch{return 'system'}});
 const [resolvedTheme,setResolvedTheme]=useState(()=>document.documentElement.dataset.theme==='light'?'light':'dark');
 const [menu,setMenu]=useState(false);
 const [active,setActive]=useState('home');
 const [filter,setFilter]=useState('All');
 const {scrollYProgress}=useScroll();
 useEffect(()=>{const media=window.matchMedia('(prefers-color-scheme: dark)');const apply=()=>{const next=theme==='system'?(media.matches?'dark':'light'):theme;document.documentElement.dataset.theme=next;setResolvedTheme(next)};apply();media.addEventListener('change',apply);try{localStorage.setItem('bmg-theme',theme)}catch{/* unavailable */}return()=>media.removeEventListener('change',apply)},[theme]);
 useEffect(()=>{if(!('IntersectionObserver' in window))return;const obs=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setActive(e.target.id)},{rootMargin:'-15% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(e=>obs.observe(e));return()=>obs.disconnect()},[]);
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[]);
 return <MotionConfig reducedMotion="user"><div className="site">
 <CyberRain/>
 <a href="#main" className="skip">Skip to content</a>
 <header className="header"><div className="header-inner"><a href="#home" className="wordmark" aria-label="Bijoy Mathew George home">bijoy<span>.</span><small> / portfolio</small></a><nav id="site-nav" className={menu?'open':''} aria-label="Main navigation">{navigation.map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>setMenu(false)}>{label}</a>)}</nav><div className="header-actions"><ThemeToggle theme={theme} setTheme={setTheme}/><button className="menu" aria-controls="site-nav" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?'Close':'Menu'}</button></div></div><motion.div className="progress" style={{scaleX:scrollYProgress}}/></header>
 <main id="main" className="container">
 <section id="home" className="hero"><div className="hero-copy"><motion.div className="kicker" initial={{opacity:0}} animate={{opacity:1}}>CYBERSECURITY / COMPUTER SCIENCE</motion.div><motion.h1 initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.55}}>Bijoy Mathew<br/>George<span>.</span></motion.h1><motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.12,duration:.5}}><p className="hero-role">Cybersecurity enthusiast & CSE graduate.</p><p className="hero-description">Exploring offensive security, security monitoring and the engineering behind resilient systems.</p><div className="buttons"><a className="button primary" href="#projects">Explore my work <span>↓</span></a><a className="button secondary" href="/resume.pdf" target="_blank" rel="noreferrer">View résumé ↗</a></div><div className="socials"><External href={github}>GitHub</External><External href={linkedin}>LinkedIn</External><External href={thm}>TryHackMe</External></div></motion.div></div><SecurityScene/></section>
 <section className="terminal-section" aria-label="Interactive portfolio terminal"><Shell/></section>
 <Section id="about" num="01" title="About me"><div className="about-copy"><p className="lead">I approach cybersecurity from both sides: understanding how applications and systems can fail, and how they can be protected.</p><p>I'm a Computer Science and Engineering graduate with hands-on training in penetration testing, networking, Linux and security fundamentals. My interests include VAPT, SOC operations, Active Directory security and mobile application security. I enjoy building practical tools and working in controlled security labs.</p><div className="facts"><div><strong>7.58 / 10</strong><span>B.Tech CGPA</span></div><div><strong>2026</strong><span>Graduation year</span></div><div><strong>5 months</strong><span>Cybersecurity training</span></div></div></div></Section>
 <Section id="skills" num="02" title="Skills & interests" description="Areas of practical learning and the tools I work with."><div className="skills-grid">{skills.map((s,i)=><motion.article className="skill" key={s.title} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:(i%2)*.07}}><span className="skill-index">0{i+1}</span><h3>{s.title}</h3><p>{s.desc}</p><div className="tags">{s.tools.map(t=><span key={t}>{t}</span>)}</div></motion.article>)}</div></Section>
 <Section id="projects" num="03" title="Selected projects" description="Security-focused tools and engineering work."><div className="filters" aria-label="Filter projects">{['All','Security','Engineering'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><motion.div layout className="project-list"><AnimatePresence initial={false} mode="popLayout">{projects.filter(p=>filter==='All'||p.category===filter).map(p=><motion.article layout key={p.name} className="project" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-6}} transition={{duration:.24}}><ProjectImage project={p} resolvedTheme={resolvedTheme}/><div className="project-copy"><span className="meta">{p.type}</span><h3>{p.name}</h3><p>{p.description}</p><div className="project-metric">{p.metric}</div><div className="tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div>{p.repo&&<External className="project-link" href={github+'/'+p.repo}>Source code</External>}</div></motion.article>)}</AnimatePresence></motion.div></Section>
 <Section id="labs" num="04" title="Security labs" description="Hands-on cybersecurity practice."><div className="lab-feature thm-feature"><div className="thm-intro"><span className="meta">PRACTICAL LEARNING</span><h3>TryHackMe</h3><p>Guided rooms, CTF challenges and hands-on cybersecurity practice.</p></div><TryHackMeStats/></div></Section>
 
 <Section id="experience" num="05" title="Training & education"><h3 className="subheading">Professional training</h3><div className="timeline">{training.map(([date,title,org,desc])=><article key={title}><span className="meta">{date}</span><div><h3>{title}</h3><p className="org">{org}</p><p>{desc}</p></div></article>)}</div><h3 className="subheading education-heading">Education</h3><div className="timeline"><article><span className="meta">2022–2026</span><div><h3>B.Tech — Computer Science & Engineering</h3><p className="org">Saintgits College of Engineering, Kottayam</p><p>APJ Abdul Kalam Technological University (KTU) · CGPA 7.58/10 · Cyber Security Club (2024)</p></div></article><article><span className="meta">2022</span><div><h3>Higher Secondary Education — Science</h3><p className="org">Gulf Indian School, Kuwait</p><p>Final grade: 91.4%</p></div></article></div></Section>
 <Section id="certifications" num="06" title="Certifications & development"><div className="credentials">{credentials.map((c,i)=><div key={c}><span className="credential-index">0{i+1}</span><strong>{c}</strong></div>)}</div></Section>
 <Section id="contact" num="07" title="Get in touch"><div className="contact"><h3>Let's connect.</h3><p>Open to entry-level cybersecurity opportunities, technical collaboration and conversations about security.</p><div className="buttons"><External className="button primary" href={linkedin}>Connect on LinkedIn</External><External className="button secondary" href={github}>GitHub</External><a className="button secondary" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a></div></div></Section>
 </main><footer className="container footer"><span>© {new Date().getFullYear()} Bijoy Mathew George</span><a href="#home">Back to top ↑</a></footer></div></MotionConfig>
}
export default App;
