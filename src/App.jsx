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
// A lightweight, orthographically projected globe. Connections are illustrative.
const globeLand=[
[[-168,66],[-145,72],[-125,71],[-100,74],[-78,72],[-60,58],[-53,48],[-66,44],[-76,35],[-80,25],[-91,18],[-106,23],[-118,33],[-125,48],[-140,58],[-160,59]],
[[-97,18],[-87,20],[-82,10],[-77,8],[-80,5],[-85,11],[-91,15]],
[[-81,10],[-63,12],[-49,4],[-35,-7],[-40,-22],[-54,-34],[-67,-55],[-75,-45],[-73,-25],[-81,-5]],
[[-53,59],[-45,61],[-20,72],[-24,82],[-53,84],[-72,77],[-65,66]],
[[-11,36],[-10,44],[0,51],[9,55],[5,61],[19,71],[31,70],[40,62],[55,68],[80,75],[105,77],[130,72],[160,68],[180,66],[166,54],[147,45],[140,36],[124,26],[110,21],[106,8],[99,6],[98,21],[85,24],[78,8],[70,20],[61,25],[51,29],[44,38],[33,42],[28,36],[16,38],[4,43]],
[[-17,36],[9,37],[32,31],[43,12],[51,11],[42,-12],[34,-28],[19,-35],[9,-28],[1,-13],[-10,5],[-17,15]],
[[35,31],[47,30],[58,23],[51,13],[43,13]],
[[96,5],[105,6],[119,-3],[132,-4],[141,-9],[124,-10],[110,-7]],
[[113,-22],[115,-34],[132,-39],[151,-34],[154,-24],[145,-11],[129,-13]],
[[137,34],[143,44],[146,43],[142,35]],[[48,-13],[50,-18],[44,-26],[43,-19]],
[[166,-34],[177,-37],[172,-47],[166,-45]],[[-180,-72],[-120,-74],[-60,-68],[0,-72],[60,-69],[120,-73],[180,-72],[180,-89],[-180,-89]]
];
const globeCities=[
 {name:'New York',lon:-74,lat:40.7},{name:'London',lon:-.12,lat:51.5},{name:'Frankfurt',lon:8.68,lat:50.1},{name:'Dubai',lon:55.27,lat:25.2},{name:'Mumbai',lon:72.88,lat:19.1},{name:'Singapore',lon:103.82,lat:1.35},{name:'Tokyo',lon:139.69,lat:35.68},{name:'Sydney',lon:151.21,lat:-33.87},{name:'San Francisco',lon:-122.42,lat:37.77},{name:'São Paulo',lon:-46.63,lat:-23.55}
];
const globeRoutes=[[0,1],[1,2],[1,3],[2,4],[3,4],[4,5],[5,6],[5,7],[6,8],[8,0],[0,9],[9,1]];
function SecurityScene(){
 const canvas=useRef(null);
 const settings=useRef({rotate:true,lon:55,lat:12,drag:null,zoom:1,selected:-1,hover:-1});
 const [auto,setAuto]=useState(true);
 const [zoom,setZoom]=useState(1);
 const [selected,setSelected]=useState(-1);
 const screen=useRef([]);
 useEffect(()=>{
  const el=canvas.current,ctx=el.getContext('2d');if(!ctx)return;
  const rad=Math.PI/180;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  function vector(lon,lat){const a=lon*rad,b=lat*rad;return [Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)]}
  function inside(x,y,poly){let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit}return hit}
  const dots=[];for(let lat=-78;lat<=78;lat+=2.5){const step=2.5/Math.max(.25,Math.cos(lat*rad));for(let lon=-180;lon<180;lon+=step){if(globeLand.some(p=>inside(lon,lat,p)))dots.push(vector(lon,lat))}}
  const cities=globeCities.map(c=>vector(c.lon,c.lat));
  const routes=globeRoutes.map(([a,b])=>{const u=cities[a],v=cities[b],omega=Math.acos(Math.max(-1,Math.min(1,u.reduce((s,x,i)=>s+x*v[i],0)))),sin=Math.sin(omega);return Array.from({length:65},(_,i)=>{const t=i/64,k=1+.17*Math.sin(Math.PI*t);return u.map((x,j)=>k*(x*Math.sin((1-t)*omega)+v[j]*Math.sin(t*omega))/sin)})});
  let w=0,h=0,frame=0,last=0,time=0;
  function resize(){const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;el.width=Math.max(1,Math.round(w*dpr));el.height=Math.max(1,Math.round(h*dpr));ctx.setTransform(dpr,0,0,dpr,0,0)}
  const observer=new ResizeObserver(resize);observer.observe(el);resize();
  function draw(now){
   const dt=Math.min(.05,(now-(last||now))/1000);last=now;
   const s=settings.current;if(!reduced.matches){time+=dt;if(s.rotate&&!s.drag)s.lon+=dt*7}
   const cx=w/2,cy=h/2,R=Math.min(w,h)*.365*s.zoom;if(R<1){frame=requestAnimationFrame(draw);return}
   const a=s.lon*rad,b=s.lat*rad,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
   function project(v){const [x,y,z]=v,depth=x*ca+z*sa;return {x:cx+R*(z*ca-x*sa),y:cy-R*(y*cb-depth*sb),z:depth*cb+y*sb}}
   const light=document.documentElement.dataset.theme==='light';
   const color=light?'35,103,71':'166,230,197';
   const rgba=(alpha)=>'rgba('+color+','+alpha+')';
   ctx.clearRect(0,0,w,h);
   const glow=ctx.createRadialGradient(cx,cy,R*.75,cx,cy,R*1.36);glow.addColorStop(0,rgba(.11));glow.addColorStop(1,rgba(0));ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   ctx.save();ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.clip();
   const fill=ctx.createRadialGradient(cx-R*.36,cy-R*.4,0,cx,cy,R*1.12);fill.addColorStop(0,light?'#f2f8f0':'#182b24');fill.addColorStop(1,light?'#dce8df':'#0b1513');ctx.fillStyle=fill;ctx.fillRect(cx-R,cy-R,R*2,R*2);
   function gridLine(coords){ctx.beginPath();let active=false;for(const v of coords){const p=project(v);if(p.z>=0){if(active)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);active=true}else active=false}ctx.stroke()}
   ctx.strokeStyle=rgba(.15);ctx.lineWidth=.65;
   for(let lat=-60;lat<=60;lat+=30)gridLine(Array.from({length:121},(_,i)=>vector(i*3-180,lat)));
   for(let lon=-180;lon<180;lon+=30)gridLine(Array.from({length:61},(_,i)=>vector(lon,i*3-90)));
   for(const v of dots){const p=project(v);if(p.z<=0)continue;ctx.fillStyle=rgba(.30+p.z*.55);ctx.beginPath();ctx.arc(p.x,p.y,Math.max(.65,R*.009)*( .6+.4*p.z),0,Math.PI*2);ctx.fill()}
   ctx.restore();
   ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.strokeStyle=rgba(.65);ctx.lineWidth=1;ctx.stroke();
   routes.forEach((route,i)=>{
    const projected=route.map(project);ctx.beginPath();let active=false;
    for(const p of projected){if(p.z>0||Math.hypot(p.x-cx,p.y-cy)>R+1){if(active)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);active=true}else active=false}
    ctx.strokeStyle=rgba(.34);ctx.lineWidth=1;ctx.stroke();
    const index=Math.floor(((time*.31+i*.137)%1)*64),p=projected[index];if(p.z>0||Math.hypot(p.x-cx,p.y-cy)>R+1){ctx.beginPath();ctx.arc(p.x,p.y,2.2,0,Math.PI*2);ctx.fillStyle=rgba(.95);ctx.shadowColor=rgba(.8);ctx.shadowBlur=9;ctx.fill();ctx.shadowBlur=0}
   });
   screen.current=cities.map((v,i)=>{const p=project(v);if(p.z<=0)return null;const active=s.selected===i||s.hover===i;ctx.beginPath();ctx.arc(p.x,p.y,active?5:3,0,Math.PI*2);ctx.fillStyle=rgba(1);ctx.fill();ctx.beginPath();ctx.arc(p.x,p.y,active?10:6+Math.sin(time*2+i)*2,0,Math.PI*2);ctx.strokeStyle=rgba(active?.85:.35);ctx.stroke();if(active){ctx.font='11px monospace';ctx.fillStyle=light?'#17452d':'#e2ffed';ctx.textAlign=p.x>cx?'right':'left';ctx.fillText(globeCities[i].name,p.x+(p.x>cx?-12:12),p.y-10)}return p});
   frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(frame);observer.disconnect()};
 },[]);
 function nearest(e){const r=e.currentTarget.getBoundingClientRect();let best=-1,d=17;screen.current.forEach((p,i)=>{if(p){const n=Math.hypot(p.x-(e.clientX-r.left),p.y-(e.clientY-r.top));if(n<d){d=n;best=i}}});return best}
 function move(e){const s=settings.current;if(s.drag){const dx=e.clientX-s.drag.x,dy=e.clientY-s.drag.y;s.lon-=dx*.55;s.lat=Math.max(-75,Math.min(75,s.lat+dy*.45));s.drag.x=e.clientX;s.drag.y=e.clientY;s.drag.distance+=Math.hypot(dx,dy)}else{s.hover=nearest(e);e.currentTarget.style.cursor=s.hover>=0?'pointer':'grab'}}
 function choose(i){settings.current.selected=i;setSelected(i)}
 function end(e){const s=settings.current;if(s.drag&&s.drag.distance<6)choose(nearest(e));s.drag=null}
 function changeZoom(v){settings.current.zoom=v;setZoom(v)}
 function toggle(){settings.current.rotate=!auto;setAuto(!auto)}
 return <motion.div className="globe-scene" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
 <div className="globe-top"><span>GLOBAL / NETWORK</span><span>● SIMULATION</span></div>
 <canvas ref={canvas} className="globe-canvas" aria-label="Interactive three-dimensional network globe. Drag to rotate and select a city, or use the accessible city selector." onPointerDown={e=>{settings.current.drag={x:e.clientX,y:e.clientY,distance:0};e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={move} onPointerUp={end} onPointerCancel={()=>{settings.current.drag=null}} onPointerLeave={()=>{settings.current.hover=-1}}/>
 <div className="globe-toolbar"><button type="button" onClick={toggle} aria-pressed={auto}>{auto?'Pause':'Rotate'}</button><button type="button" aria-label="Zoom out" disabled={zoom<=.75} onClick={()=>changeZoom(Math.max(.75,zoom-.1))}>−</button><button type="button" aria-label="Zoom in" disabled={zoom>=1.15} onClick={()=>changeZoom(Math.min(1.15,zoom+.1))}>+</button><button type="button" onClick={()=>{settings.current.lon=55;settings.current.lat=12;changeZoom(1);choose(-1)}}>Reset</button></div>
 <div className="globe-footer"><label htmlFor="globe-city">Explore a hub</label><select id="globe-city" value={selected} onChange={e=>{const i=Number(e.target.value);choose(i);if(i>=0){settings.current.lon=globeCities[i].lon;settings.current.lat=globeCities[i].lat;settings.current.rotate=false;setAuto(false)}}}><option value="-1">Select city</option>{globeCities.map((c,i)=><option key={c.name} value={i}>{c.name}</option>)}</select></div>
 <p className="globe-caption">Drag to rotate · Select a hub · Illustrative connections</p>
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
