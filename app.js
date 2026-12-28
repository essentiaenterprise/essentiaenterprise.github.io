
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* gate */
const gate=$('#gate');
if(gate){ if(sessionStorage.getItem('essentia-entered')){gate.remove()} else {document.body.classList.add('locked');
 const inp=$('#gateWord'),btn=$('#enterBtn');
 const open=()=>{sessionStorage.setItem('essentia-entered','1');gate.classList.add('open');document.body.classList.remove('locked');setTimeout(()=>gate.remove(),1120)};
 const tryOpen=()=>{const v=(inp.value||'').trim().toUpperCase(); if(!v||v==='ESSENCE'||v==='ENTER'){open()} else {inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');$('#gateHint').textContent='Hint: the word is ESSENCE — or simply press Enter.'}};
 btn.onclick=tryOpen; inp.addEventListener('keydown',e=>{if(e.key==='Enter')tryOpen()});
 addEventListener('keydown',e=>{if(e.key==='Enter'&&document.body.classList.contains('locked')&&document.activeElement!==inp)open()});
 setTimeout(()=>inp.focus({preventScroll:true}),400);
 /* typing code */
 const lines=['const essence = await Essentia.boot();','agents.deploy({ goal: "intelligence" });','return essence.withHumanJudgment();'];
 let li=0,ci=0;const el=$('#gateTyped');
 (function type(){ if(!document.body.contains(el))return; const s=lines[li]; el.textContent=s.slice(0,++ci);
   if(ci>=s.length){setTimeout(()=>{li=(li+1)%lines.length;ci=0;type()},2400)} else setTimeout(type,34+Math.random()*46)})();
}}
/* hero typing */
const typed=$('#typed'); if(typed){const lines=['essentia.deploy --ai --sustainable','agents.plan("enterprise growth")','model.evaluate().withEssence()'];let li=0,ci=0;
 (function type(){const s=lines[li];typed.textContent=s.slice(0,++ci); if(ci>=s.length)setTimeout(()=>{li=(li+1)%lines.length;ci=0;type()},2100); else setTimeout(type,48)})();}
/* reveal + progress */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.08});$$('.reveal').forEach(el=>io.observe(el));
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
/* viz tap */
$$('.viz').forEach(v=>v.addEventListener('click',e=>{const was=v.classList.contains('open');$$('.viz.open').forEach(o=>o.classList.remove('open'));if(!was)v.classList.add('open')}));
/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=+e.target.dataset.count;let cur=0;const step=Math.max(1,Math.round(end/50));const iv=setInterval(()=>{cur+=step;if(cur>=end){cur=end;clearInterval(iv)}e.target.textContent=cur},24)}),{threshold:.4});
$$('[data-count]').forEach(el=>cio.observe(el));
/* palette */
const pal=$('#palette'),pin=$('#palInput');
const openPal=()=>{pal.classList.add('open');pin.value='';filterPal('');setTimeout(()=>pin.focus(),50)};
const closePal=()=>pal.classList.remove('open');
function filterPal(q){$$('#palList a').forEach(a=>a.style.display=a.textContent.toLowerCase().includes(q.toLowerCase())?'flex':'none')}
$('#cmdBtn')?.addEventListener('click',openPal);pin?.addEventListener('input',()=>filterPal(pin.value));
pal?.addEventListener('click',e=>{if(e.target===pal)closePal()});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPal()} if(e.key==='Escape')closePal()});

/* page transitions (fixed sweep, independent of cursor) */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const veil=document.createElement('div');veil.id='pageVeil';veil.innerHTML='<i aria-hidden="true"></i>';document.body.appendChild(veil);
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||u.pathname===location.pathname&&u.hash)return;
  e.preventDefault();veil.style.setProperty('--vx','50%');veil.style.setProperty('--vy','50%');
  requestAnimationFrame(()=>veil.classList.add('on'));
  setTimeout(()=>location.href=u.href,470);
 });
 addEventListener('pageshow',()=>veil.classList.remove('on'));
}

/* header shrink on scroll */
const hdr=document.querySelector('header');
addEventListener('scroll',()=>hdr?.classList.toggle('scrolled',scrollY>40),{passive:true});

/* ===== calm1: living points, particle logo, gentle cursor ===== */
/* copyright year: 2026 now, rolls over automatically every Jan 1 */
$$('.copyYear').forEach(el=>el.textContent=new Date().getFullYear());
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* header vortex logo formed from points: scatter -> gather into the vortex -> breathe */
(()=>{const host=document.querySelector('header .brand .logo');if(!host)return;
 const S=58,dpr=Math.min(devicePixelRatio||1,2);
 const cv=document.createElement('canvas');cv.width=S*dpr;cv.height=S*dpr;cv.setAttribute('aria-hidden','true');
 host.appendChild(cv);const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
 const cx=S/2,cy=S/2,COLORS=['#1A314D','#243F5E','#C8A26A','#E7C88B','#5E2326'];
 const targets=[];
 for(let arm=0;arm<3;arm++)for(let i=0;i<42;i++){const t=i/41,a=arm*2.094+t*4.4,r=2.5+t*20;
  targets.push({x:cx+Math.cos(a)*r,y:cy+Math.sin(a)*r*.92,c:COLORS[(arm+(t>.72?2:0))%COLORS.length],r:1+t*1.35})}
 targets.push({x:cx,y:cy,c:'#E7C88B',r:2.6});
 const pts=targets.map(t=>({...t,sx:cx+(Math.random()-.5)*54,sy:cy+(Math.random()-.5)*54,ph:Math.random()*6.28}));
 let start=performance.now();
 const ease=t=>1-Math.pow(1-t,3);
 const frame=now=>{const el=(now-start)/1000,cycle=10,ph=(el%cycle)/cycle;
  /* 0-.32 gather, .32-.82 hold+breathe, .82-1 soft scatter */
  let k;if(ph<.22)k=ease(ph/.22);else if(ph<.88)k=1;else k=1-ease((ph-.88)/.12)*.5;
  const rot=reducedMotion?0:Math.sin(now/2600)*.16+(ph>.22&&ph<.88?(ph-.22)*.45:0);
  x.clearRect(0,0,S,S);
  for(const p of pts){
   const tx=cx+(p.x-cx)*Math.cos(rot)-(p.y-cy)*Math.sin(rot);
   const ty=cy+(p.x-cx)*Math.sin(rot)+(p.y-cy)*Math.cos(rot);
   const breathe=reducedMotion?0:Math.sin(now/700+p.ph)*.7*k;
   const px=p.sx+(tx-p.sx)*k,py=p.sy+(ty-p.sy)*k+breathe*.4;
   x.globalAlpha=.35+.65*k;x.fillStyle=p.c;
   x.beginPath();x.arc(px,py,p.r*(0.7+0.45*k),0,6.29);x.fill()}
  x.globalAlpha=1;
  if(!reducedMotion)requestAnimationFrame(frame)};
 requestAnimationFrame(frame);
})();

/* mobile2: keep active nav item visible in scrollable header */
(function(){var nav=document.querySelector('nav.main'),on=nav&&nav.querySelector('a.on');
 if(nav&&on&&innerWidth<=900){requestAnimationFrame(function(){nav.scrollLeft=Math.max(0,on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2)})}})();


/* renewal1: staggered reveals (no cursor tracking anywhere) */
(function(){var groups={};$$('.reveal').forEach(function(el){var p=el.parentElement;var k=p?(p.className||p.tagName):'x';groups[k]=(groups[k]||0)+1;el.style.transitionDelay=Math.min((groups[k]-1)%6,5)*70+'ms'})})();

/* polish2 intro animation: synchronised counter, bar and scramble (same intro page) */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var num=$('#fxNum'),bar=$('#fxBarFill'),word=$('#fxWord');
 var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var DUR=reduced?10:1650,t0=performance.now();
 var easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 (function tick(now){var p=Math.min(1,(now-t0)/DUR),e=easeIO(p),v=Math.round(e*100);
  if(num)num.textContent=String(v).padStart(3,'0');
  if(bar){bar.style.width='100%';bar.style.transform='scaleX('+e+')'}
  if(p<1)requestAnimationFrame(tick)})(t0);
 if(word&&!reduced){var target='ESSENTIA',glyphs='ΣΞ∞01',start=performance.now()+420,last=0;
  (function scr(now){if(now-last<72){requestAnimationFrame(scr);return}last=now;
   var p=Math.min(1,Math.max(0,(now-start)/1180)),done=Math.floor(easeIO(p)*target.length),out='';
   for(var i=0;i<target.length;i++){var ch=i<done?target[i]:glyphs[(i*3+Math.floor(now/140))%glyphs.length];
    out+=(i===target.length-1&&done>=target.length)?'<em>'+ch+'</em>':ch}
   word.innerHTML=out;if(p<1)requestAnimationFrame(scr);else word.innerHTML='ESSENTI<em>A</em>'})(start)}
})();


/* projects1 transitions: labelled veil between pages, calm entrance */
(function(){var v=document.getElementById('pageVeil');if(v&&!v.querySelector('b')){var b=document.createElement('b');b.textContent='EΣΣΞNTIλ ∞';b.style.cssText='position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font-family:Manrope,sans-serif;letter-spacing:.14em;color:#0C1A2C;font-size:20px';v.appendChild(b)}})();
