import { useState } from 'react';
import './styles.css';
import { useTheme } from './useTheme.js';
import villa from './assets/villa.jpg';
import mtn from './assets/mountain.jpg';
import logoDark from './assets/logo.svg';
import logoLight from './assets/logo-light.svg';
const IMG={villa,mtn};

const go=id=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
const Arrow=()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;

function Scene(){
  return(
  <svg viewBox="0 0 600 470" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9dccb"/><stop offset=".55" stopColor="#f2c99a"/><stop offset="1" stopColor="#f6dfc0"/></linearGradient>
      <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a39a95"/><stop offset="1" stopColor="#cdb9a6"/></linearGradient>
      <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d746f"/><stop offset="1" stopColor="#b59f8c"/></linearGradient>
      <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe3b0"/><stop offset="1" stopColor="#c98f55"/></linearGradient>
      <linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0cfa5"/><stop offset="1" stopColor="#c9b49b"/></linearGradient>
    </defs>
    <rect width="600" height="470" fill="url(#sky)"/>
    <circle cx="470" cy="150" r="46" fill="#fff4dc" opacity=".8"/>
    <path d="M0 250 L120 170 L190 215 L300 90 L420 220 L500 180 L600 240 L600 360 L0 360Z" fill="url(#m1)"/>
    <path d="M0 300 L90 245 L200 290 L330 200 L450 285 L600 230 L600 380 L0 380Z" fill="url(#m2)"/>
    <path d="M300 90 L270 140 L292 132 L305 160 L325 130 L345 140Z" fill="#fff" opacity=".55"/>
    <rect y="350" width="600" height="120" fill="url(#wt)"/>
    <ellipse cx="300" cy="372" rx="220" ry="9" fill="#fff" opacity=".35"/>
    <g>
      <ellipse cx="320" cy="246" rx="230" ry="26" fill="#ebe4da"/>
      <ellipse cx="320" cy="238" rx="230" ry="24" fill="#f6f1ea"/>
      <rect x="110" y="250" width="420" height="52" fill="url(#gl)" opacity=".95"/>
      <g stroke="#6b4a2c" strokeWidth="1.3" opacity=".55">{[150,210,270,330,390,450,500].map(x=><line key={x} x1={x} y1="250" x2={x} y2="302"/>)}</g>
      <ellipse cx="300" cy="304" rx="205" ry="14" fill="#efe8de"/>
      <rect x="150" y="310" width="360" height="46" fill="url(#gl)"/>
      <g stroke="#6b4a2c" strokeWidth="1.3" opacity=".5">{[210,290,370,450].map(x=><line key={x} x1={x} y1="310" x2={x} y2="356"/>)}</g>
      <rect x="150" y="356" width="360" height="8" fill="#e5ddd0"/>
      <rect x="360" y="326" width="70" height="14" rx="6" fill="#7c6551"/>
      <rect x="190" y="332" width="50" height="10" rx="5" fill="#8c5d3a"/>
    </g>
    <g fill="#5c5a35" opacity=".85"><circle cx="70" cy="280" r="26"/><circle cx="100" cy="270" r="20"/><rect x="66" y="290" width="6" height="60"/>
    <circle cx="545" cy="268" r="30"/><circle cx="520" cy="285" r="22"/><rect x="540" y="290" width="6" height="64"/></g>
    <path d="M0 470 L0 400 Q150 380 300 408 T600 396 L600 470Z" fill="#d7c4ad" opacity=".9"/>
  </svg>);
}

const projects=[
  {t:'The Horizon Villa',d:'A modern villa with an open courtyard and the pool placed to the north-east.',img:IMG.villa,pos:'50% 40%'},
  {t:'Lakeside Retreat',d:'A retreat plot chosen for water to the north-east and mountains to the south-west.',img:IMG.mtn,pos:'50% 55%'},
  {t:'The Pool House',d:'Open space, water and living areas balanced around the Brahmasthan.',img:IMG.villa,pos:'50% 85%'}];

function Hero(){
  const [i,setI]=useState(0);const p=projects[i];
  const step=n=>setI((i+n+projects.length)%projects.length);
  return(<>
  <div className="hero" id="home">
    <div className="rail"><i className="on">⌂</i><i>▦</i><i>❖</i><i>♡</i><i>✉</i><img className="rthumb" src={IMG.mtn} alt=""/><div className="rlabel"><span className="circ" style={{width:38,height:38}}>▶</span>Watch<br/>Showreel</div></div>
    <div>
      <div className="eyebrow">Homes — Offices — Land</div>
      <h1>Spaces That<br/><em>Harmonise</em></h1>
      <p className="lead">We bring the ancient science of Vaastu Shastra to modern living, aligning your space with direction, light and the five elements.</p>
      <div className="row">
        <button className="btn" onClick={()=>go('services')}>Explore Services <Arrow/></button>
        <button className="btn ghost" onClick={()=>go('directions')}><span className="circ">▶</span> See the directions</button>
      </div>
    </div>
    <div className="tags">Balanced<br/>Sustainable<br/>Intentional<br/>Timeless</div>
  </div>
  <div className="bottom">
    <div className="card feat">
      <div className="thumb"><img src={p.img} alt="" style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:p.pos,position:'absolute',inset:0}}/><span className="avs"><span className="av">R</span><span className="av">K</span><span className="av">+</span></span></div>
      <div style={{flex:1,display:'flex',flexDirection:'column'}}>
        <div style={{display:'flex',justifyContent:'space-between'}}><small>Featured project</small><small>0{i+1} / 0{projects.length}</small></div>
        <h3>{p.t}</h3><p>{p.d}</p>
        <span style={{fontSize:12,marginBottom:10}}>View project →</span><div style={{marginTop:'auto',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span className="dashes">{projects.map((_,k)=><i key={k} className={k===i?'on':''}/>)}</span>
          <span style={{display:'flex',gap:8}}><button className="circ" style={{width:38,height:38}} onClick={()=>step(-1)} aria-label="Previous">←</button><button className="circ" style={{width:38,height:38,background:'var(--dark)',color:'var(--darkink)'}} onClick={()=>step(1)} aria-label="Next">→</button></span>
        </div>
      </div>
    </div>
    <div className="card stats" style={{padding:'22px 10px'}}>
      <div>◈<b>250+</b><span>Spaces Corrected</span></div>
      <div>☺<b>120+</b><span>Happy Families</span></div>
      <div>◎<b>15+</b><span>Cities Served</span></div>
    </div>
    <div className="card cta"><div style={{display:'flex',justifyContent:'space-between'}}><img className="cthumb" src={IMG.mtn} alt=""/><span className="circ cta-arrow" aria-hidden="true">↗</span></div><div><h4>Bring Harmony to Your Space</h4><p>Let’s create a place that feels like home.</p></div>
      <button className="btn" onClick={()=>go('contact')}>Book a visit <Arrow/></button></div>
  </div></>);
}

const services=[['Residential Vaastu','Room-by-room analysis of your home, with practical, non-demolition remedies.'],['Commercial Vaastu','Layouts for offices, shops and factories that support focus and growth.'],['Plot & Land Selection','Soil, slope, shape and road position reviewed before you buy.'],['Vaastu Planning','Plans reviewed with your architect, from foundation to interiors.']];
const dirs=[['North','Kubera · Water','Wealth and opportunity. Keep it light, open and uncluttered.',0],['North-East','Ishanya · Water','The most sacred corner. Ideal for the pooja room and clean, open space.',45],['East','Indra · Air','Morning sun and new beginnings. Welcome light and good health here.',90],['South-East','Agni · Fire','Home of fire. The right place for the kitchen.',135],['South','Yama · Earth','Stability and rest. Favour heavier furniture and walls.',180],['South-West','Nairutya · Earth','Strength and grounding. Best for the master bedroom.',225],['West','Varuna · Space','Gains and children. Suits dining or study areas.',270],['North-West','Vayu · Air','Movement and change. Good for guests and storage.',315]];

function Directions(){
  const [s,setS]=useState(1);
  const pt=(a,r)=>[200+r*Math.sin(a*Math.PI/180),200-r*Math.cos(a*Math.PI/180)];
  return(
  <section id="directions"><div className="dirs">
    <svg viewBox="0 0 400 400">
      <circle cx="200" cy="200" r="185" fill="none" stroke="var(--line)"/>
      <circle cx="200" cy="200" r="120" fill="none" stroke="var(--line)"/>
      {Array.from({length:9}).map((_,k)=><g key={k} stroke="var(--line)"><line x1={50+k*37.5} y1="50" x2={50+k*37.5} y2="350"/><line x1="50" y1={50+k*37.5} x2="350" y2={50+k*37.5}/></g>)}
      <rect x="162.5" y="162.5" width="75" height="75" fill="var(--accent)" opacity=".18"/>
      {dirs.map((d,k)=>{const [x,y]=pt(d[3],150);const on=k===s;return(
        <g key={k} onClick={()=>setS(k)} style={{cursor:'pointer'}}>
          <circle cx={x} cy={y} r={on?26:20} fill={on?'var(--accent)':'var(--panel)'} stroke="var(--line)"/>
          <text x={x} y={y+4} textAnchor="middle" fontSize="11" fill={on?'var(--on-accent)':'var(--ink)'}>{d[0].split('-').map(w=>w[0]).join('')}</text>
        </g>);})}
      <text x="200" y="205" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontSize="15" fill="var(--ink)">Brahmasthan</text>
    </svg>
    <div>
      <div className="eyebrow">The eight directions</div>
      <h2 className="serif" style={{fontWeight:400,fontSize:'clamp(34px,4vw,54px)',margin:'10px 0 24px',lineHeight:1}}>Every direction has a purpose</h2>
      <div className="dl">{dirs.map((d,k)=>(<div key={k}><button className={k===s?'on':''} onClick={()=>setS(k)}><span>{d[0]}</span><span style={{color:'var(--mute)',fontSize:12}}>{d[1]}</span></button>{k===s&&<div className="d">{d[2]}</div>}</div>))}</div>
    </div>
  </div></section>);
}

function Contact(){
  const [sent,setSent]=useState(false);const [f,setF]=useState({n:'',p:'',m:''});const mail='mailto:rbkvastuadvisor@gmail.com?subject='+encodeURIComponent('Vaastu consultation request')+'&body='+encodeURIComponent(f.m+'\n\nName: '+f.n+'\nContact: '+f.p);
  return(
  <section id="contact"><div className="contact">
    <div><div className="eyebrow">Start a project</div>
      <h2>Let’s make your space feel right</h2>
      <p className="contact-copy">Share a few details and a floor plan, and Rajabhasha Kittur will arrange a consultation on-site or online.</p><div style={{marginTop:28,display:'grid',gap:10,fontSize:15}}><div className="serif" style={{fontSize:24}}>Rajabhasha Kittur <span className="contact-role" style={{fontSize:13,fontFamily:'Inter'}}>· Vastu Advisor</span></div><a className="contact-link" href="tel:+919902792053">☎ &nbsp;+91 99027 92053</a><a className="contact-link" href="mailto:rbkvastuadvisor@gmail.com">✉ &nbsp;rbkvastuadvisor@gmail.com</a></div></div>
    <div>{sent?<h2 style={{fontSize:32}}>Thank you. We’ll be in touch soon.</h2>:<>
      <input placeholder="Your name" value={f.n} onChange={e=>setF({...f,n:e.target.value})}/><input placeholder="Phone or email" value={f.p} onChange={e=>setF({...f,p:e.target.value})}/>
      <textarea rows="4" placeholder="Tell us about your home, office or plot" value={f.m} onChange={e=>setF({...f,m:e.target.value})}/>
      <a className="btn" style={{textDecoration:'none'}} href={mail} target="_top" onClick={()=>setSent(true)}>Request consultation <Arrow/></a></>}</div>
  </div></section>);
}

function ThemeToggle({isDark,onToggle}){
  const label=isDark?'Switch to light mode':'Switch to dark mode';
  return(
    <button type="button" className="circ theme-toggle" onClick={onToggle} aria-label={label} aria-pressed={isDark} title={label}>
      <svg className="t-icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5"/>
        <path d="M12 2.5v2.2M12 19.3v2.2M4.93 4.93l1.55 1.55M17.52 17.52l1.55 1.55M2.5 12h2.2M19.3 12h2.2M4.93 19.07l1.55-1.55M17.52 6.48l1.55-1.55"/>
      </svg>
      <svg className="t-icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.2 14.2A8.2 8.2 0 0 1 9.8 3.8a8.4 8.4 0 1 0 10.4 10.4Z"/>
      </svg>
    </button>
  );
}

function App(){
  const links=[['Home','home'],['Services','services'],['Directions','directions'],['Contact','contact']];
  const {resolvedTheme,toggleTheme}=useTheme();
  const isDark=resolvedTheme==='dark';
  return(
  <div className="stage"><img className="sbg" src={IMG.mtn} alt=""/><div className="panel"><div className="herowrap"><div className="hbg"><img className="m" src={IMG.mtn} alt="Mountains reflected in a still lake at sunrise"/><img className="v" src={IMG.villa} alt="Modern villa beside a pool at dusk"/><div className="wash"></div></div>
    <nav>
      <a className="logo" href="#home" onClick={e=>{e.preventDefault();go('home');}}><img className="logo-img" src={isDark?logoLight:logoDark} alt="16V Vastu Consultancy"/></a>
      <div className="pill">{links.map((l,k)=><a key={l[0]} href={'#'+l[1]} className={k===0?'on':''} onClick={e=>{e.preventDefault();go(l[1]);}}>{l[0]}</a>)}</div>
      <div className="nav-actions"><span className="circ" aria-hidden="true">⌕</span><ThemeToggle isDark={isDark} onToggle={toggleTheme}/><button className="btn nav-cta" onClick={()=>go('contact')}>Book a Visit <span className="c"><Arrow/></span></button></div>
    </nav><Hero/></div><div className="rest">
    <section id="services">
      <div className="sh"><div><div className="eyebrow">What we do</div><h2>Services</h2></div><p className="lead">Practical Vaastu guidance, rooted in tradition and adapted to the way you live today.</p></div>
      <div className="grid4">{services.map((s,k)=><div className="svc" key={k}><span className="n">0{k+1}</span><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div>
    </section>
    <Directions/>
    <Contact/>
    <footer>© 2026 16V Vastu Consultancy · Rajabhasha Kittur · 9902792053</footer></div></div></div>);
}
export default App;
