import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import './App.css';

const github='https://github.com/bijoymg2023';
const thm='https://tryhackme.com/p/bijoymathewg';
const projects=[
 {id:'01',name:'Kryptify',type:'Security engineering',tag:'security',desc:'Client-side file integrity monitoring. Establish SHA-256 baselines and detect changes without transmitting file contents.',metric:'SHA-256',label:'Integrity verification',stack:'JavaScript / Web Crypto / HTML',repo:'kryptify'},
 {id:'02',name:'RESOFLY',type:'Embedded systems',tag:'engineering',desc:'Thermal search-and-rescue platform with Raspberry Pi, real-time alerts and a geospatial operator dashboard.',metric:'85%',label:'Detection in simulated trials',stack:'Raspberry Pi / IoT / PWA',repo:'RESOFLY'},
 {id:'03',name:'Rosetta Code',type:'Software engineering',tag:'engineering',desc:'AI-assisted Python and Java code translation with a web interface.',metric:'PY ↔ JAVA',label:'Language conversion',stack:'Node.js / Express / Gemini',repo:'Rosetta-Code'},
 {id:'04',name:'Expense Tracker',type:'Secure development',tag:'security',desc:'Multi-user application with bcrypt authentication, session management and a normalized database.',metric:'bcrypt',label:'Password hashing',stack:'Python / Flask / MySQL'}
];
const domains=[
 ['01','Offensive security','Web and network penetration testing, VAPT, enumeration and reporting.','Burp Suite · Nmap · Metasploit · SQLmap'],
 ['02','Defensive operations','SOC fundamentals, log analysis, incident response and security monitoring.','Wazuh · Splunk · Wireshark'],
 ['03','Identity & endpoints','Active Directory security, IAM fundamentals and Linux / Windows security.','Kali Linux · Windows · Linux'],
 ['04','Mobile & automation','Android application security practice and scripting for repeatable workflows.','Genymotion · Python · Bash · JavaScript']
];
const commands={help:'Available commands: whoami, skills, projects, labs, contact, clear',whoami:'Bijoy Mathew George | B.Tech CSE | Cybersecurity graduate focused on VAPT and SOC operations.',skills:'Offensive security / defensive operations / identity / mobile security',projects:'Kryptify · RESOFLY · Rosetta Code · Expense Tracker',labs:'TryHackMe · Hack The Box · PortSwigger · VulnHub · DIVA',contact:'LinkedIn: linkedin.com/in/bijoymg03 | GitHub: github.com/bijoymg2023'};
function Console(){
 const [lines,setLines]=useState(['Portfolio shell initialized. Type help to explore.']);
 const [input,setInput]=useState('');
 const log=useRef(null);
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[lines]);
 function run(e){e.preventDefault();const cmd=input.trim().toLowerCase();if(!cmd)return;setInput('');if(cmd==='clear'){setLines([]);return;}setLines(old=>[...old,'visitor@cyberops:~$ '+cmd,Object.hasOwn(commands,cmd)?commands[cmd]:'Unknown command. Type help.'].slice(-14));}
 return <div className="console panel"><div className="panelbar"><span>● ● ●</span><span>INTERACTIVE SHELL / LOCAL ONLY</span></div><div className="consolebody" ref={log} role="log" aria-live="polite">{lines.map((line,i)=><div key={i}>{line}</div>)}</div><form onSubmit={run}><label htmlFor="cmd">visitor@cyberops:~$</label><input id="cmd" value={input} onChange={e=>setInput(e.target.value)} autoComplete="off" spellCheck={false} placeholder="help"/><button type="submit">RUN ↵</button></form></div>
}
function Badge(){
 const host=useRef(null);
 useEffect(()=>{const node=host.current;const s=document.createElement('script');s.src='https://tryhackme.com/badge/t/a344c16cf1fb473e9875151a6ce2470ad4307e3c741f1678f910f8cc4b3997abed0a15ba7bbc3173411b649b65b6b1b3?theme=dark';s.async=true;node.appendChild(s);return()=>{node.replaceChildren()};},[]);
 return <div className="badgehost"><div ref={host} className="badgeframe"/><a href={thm} target="_blank" rel="noreferrer">Open TryHackMe profile ↗</a></div>
}
function Radar(){
 const [selected,setSelected]=useState(0);
 return <div className="radarbox panel"><div className="panelbar"><span>SECURITY DOMAIN MAP</span><span>{domains[selected][0]} / 04</span></div><div className="radar" aria-hidden="true"><div className="ring r1"/><div className="ring r2"/><div className="ring r3"/><div className="cross x"/><div className="cross y"/><div className="sweep"/><div className={"dot d1"+(selected===0?" selected":"")}/><div className={"dot d2"+(selected===1?" selected":"")}/><div className={"dot d3"+(selected===2?" selected":"")}/><div className={"dot d4"+(selected===3?" selected":"")}/><span className="radarcenter">BMG</span></div><div className="radarlegend">{["VAPT","SOC","AD","MOBILE"].map((label,i)=><button key={label} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{domains[i][0]} / {label}</button>)}</div><div className="radardetail" aria-live="polite"><strong>{domains[selected][1]}</strong><p>{domains[selected][2]}</p></div><small>Illustrative domain map · not live threat telemetry</small></div>}
function App(){
 const [filter,setFilter]=useState('all');
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem('bmg-theme')||'system'}catch{return 'system'}});
 const [menu,setMenu]=useState(false);
 const [active,setActive]=useState('home');
 useEffect(()=>{
  const media=window.matchMedia('(prefers-color-scheme: dark)');
  const apply=()=>{document.documentElement.dataset.theme=theme==='system'?(media.matches?'dark':'light'):theme;};
  apply();media.addEventListener('change',apply);
  try{localStorage.setItem('bmg-theme',theme)}catch{/* storage unavailable */}
  return()=>media.removeEventListener('change',apply);
 },[theme]);
 useEffect(()=>{
  if(!('IntersectionObserver' in window))return;
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id)},{rootMargin:'-20% 0px -55% 0px'});
  document.querySelectorAll('main section[id]').forEach(el=>observer.observe(el));
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  const close=e=>{if(e.key==='Escape')setMenu(false)};
  window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);
 },[]);
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}},{threshold:.08});
  const nodes=document.querySelectorAll('.sectionhead,.domain,.lab,.strip,.contact,.console');
  nodes.forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add('reveal');observer.observe(el)}});
  return()=>{observer.disconnect();nodes.forEach(el=>el.classList.remove('reveal','revealed'))};
 },[]);
 const [clock,setClock]=useState(()=>new Date());
 useEffect(()=>{const timer=setInterval(()=>setClock(new Date()),1000);return()=>clearInterval(timer)},[]);
 return <MotionConfig reducedMotion="user"><div className="ops"><a className="skip" href="#main">Skip to content</a><header><a className="brand" href="#home"><span>◈</span> BMG<span>//</span>OPS</a><nav id="site-nav" className={menu?'nav-open':''} aria-label="Main navigation">{[['domains','Domains'],['projects','Projects'],['labs','Labs'],['credentials','Credentials'],['contact','Contact']].map(([id,label])=><a key={id} href={'#'+id} aria-current={active===id?'location':undefined} onClick={()=>setMenu(false)}>{label}</a>)}</nav><div className="headercontrols"><label className="themecontrol"><span className="sr-only">Color theme</span><select aria-label="Color theme" value={theme} onChange={e=>setTheme(e.target.value)}><option value="system">◐ Auto</option><option value="light">☀ Light</option><option value="dark">☾ Dark</option></select></label><button className="menutoggle" aria-expanded={menu} aria-controls="site-nav" onClick={()=>setMenu(v=>!v)}>{menu?'Close':'Menu'}</button></div></header><main id="main">
 <section id="home" className="hero"><div className="hero-copy"><div className="eyebrow"><i/> PORTFOLIO ONLINE <span> / </span> INDIA</div><h1>Security is<br/>a <em>mindset.</em></h1><p className="name">BIJOY MATHEW GEORGE</p><p className="intro">Computer Science & Engineering graduate exploring how systems break, how threats are detected, and how resilient software is built.</p><div className="actions"><a className="primary" href="#projects">Explore my work ↗</a><a className="secondary" href="#credentials">View credentials</a><a className="secondary" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a></div><div className="hero-meta"><span>VAPT / SOC / SECURITY ENGINEERING</span><span>{clock.toISOString().slice(11,19)} UTC</span></div></div><Radar/></section>
 <div className="strip"><div><strong>7.58</strong><span>B.Tech CGPA / 10</span></div><div><strong>05 mo.</strong><span>Offenso training</span></div><div><strong>400–500 ms</strong><span>RESOFLY dashboard latency</span></div><div><strong>2026</strong><span>CSE graduate</span></div></div>
 <section id="domains"><div className="sectionhead"><span>01 / CAPABILITIES</span><h2>Attack. Detect. Improve.</h2><p>My technical interests and hands-on practice areas.</p></div><div className="domain-grid">{domains.map(([num,title,desc,tools])=><article className="panel domain" key={num}><span className="index">{num} / FIELD</span><h3>{title}</h3><p>{desc}</p><div className="tools">{tools}</div></article>)}</div></section>
 <section id="projects"><div className="sectionhead"><span>02 / CASE FILES</span><h2>Built to solve.</h2><p>Engineering projects with measurable outcomes and security-conscious design.</p></div><div className="filters" aria-label="Project filters">{[['all','All work'],['security','Security'],['engineering','Engineering']].map(([id,label])=><button key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div><motion.div layout className="project-grid"><AnimatePresence initial={false} mode="popLayout">{projects.filter(p=>filter==='all'||p.tag===filter).map(p=><motion.article layout key={p.id} className="panel project" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}><div className="projecttop"><span>CASE / {p.id}</span><span>{p.type}</span></div><div className="metric"><strong>{p.metric}</strong><small>{p.label}</small></div><h3>{p.name}</h3><p>{p.desc}</p><div className="tools">{p.stack}</div>{p.repo&&<a href={github+'/'+p.repo} target="_blank" rel="noreferrer">Inspect repository ↗</a>}</motion.article>)}</AnimatePresence></motion.div></section>
 <section id="labs"><div className="sectionhead"><span>03 / TRAINING GROUND</span><h2>Practice in controlled environments.</h2><p>Authorized labs and intentionally vulnerable targets only.</p></div><div className="lab-grid"><article className="panel lab"><h3>TryHackMe</h3><p>Guided rooms, CTF challenges and practical cybersecurity learning.</p><Badge/></article><article className="panel lab"><h3>Lab environments</h3><div className="lablinks"><a href="https://www.hackthebox.com/">Hack The Box ↗</a><a href="https://portswigger.net/web-security">PortSwigger Academy ↗</a><a href="https://www.vulnhub.com/">VulnHub ↗</a><a href="https://vwad.owasp.org/app/diva-android/">DIVA Android ↗</a></div><p>VM practice: SickOs, PwnLab, DC-1, SolidState and other lab targets. Android practice using Genymotion.</p></article></div><Console/></section>
 <section id="credentials"><div className="sectionhead"><span>04 / BACKGROUND</span><h2>Training & credentials.</h2></div><div className="lab-grid"><article className="panel lab"><h3>Education & training</h3><div className="timeline"><div><small>2026</small><strong>Cybersecurity Professional Training (OCSP)</strong><p>Offenso Hacker Academy · five-month program</p></div><div><small>2022–2026</small><strong>B.Tech, Computer Science & Engineering</strong><p>Saintgits College of Engineering · APJ Abdul Kalam Technological University · 7.58 CGPA</p></div><div><small>JUN 2025</small><strong>Networking industrial training</strong><p>SCOPE INDIA & Suffix E Solutions · CCNA concepts</p></div></div></article><article className="panel lab"><h3>Professional development</h3><div className="timeline">{['Google Cybersecurity Professional Certificate — Coursera','Tata Cybersecurity Security Analyst Job Simulation — Forage','Mastercard Cybersecurity Job Simulation — Forage','Ethical Hacking Workshop — RedTeam Hacker Academy'].map(x=><div key={x}><strong>{x}</strong></div>)}</div></article></div></section>
 <section id="contact" className="contact panel"><span className="eyebrow">05 / ESTABLISH CONNECTION</span><h2>Let's talk security.</h2><p>Interested in entry-level cybersecurity opportunities, security engineering projects and practical collaboration.</p><div className="actions"><a className="primary" href="https://www.linkedin.com/in/bijoymg03/">LinkedIn ↗</a><a className="secondary" href={github}>GitHub ↗</a><a className="secondary" href={thm}>TryHackMe ↗</a></div></section></main><footer><span>© {clock.getFullYear()} BIJOY MATHEW GEORGE</span><span>BUILT WITH PURPOSE / HACK ETHICALLY</span><a href="#home">BACK TO TOP ↑</a></footer></div></MotionConfig>
}
export default App;
