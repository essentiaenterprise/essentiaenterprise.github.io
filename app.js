
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* gate */
const gate=$('#gate');
if(gate){ if(sessionStorage.getItem('essentia-entered')){gate.remove()} else {document.body.classList.add('locked');
 const inp=$('#gateWord'),btn=$('#enterBtn');
 const open=()=>{sessionStorage.setItem('essentia-entered','1');gate.classList.add('open');document.body.classList.remove('locked');setTimeout(()=>gate.remove(),800)};
 const tryOpen=()=>{const v=(inp.value||'').trim().toUpperCase(); if(!v||v==='ESSENCE'||v==='ENTER'){open()} else {inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');$('#gateHint').textContent='Hint: the word is ESSENCE — or simply press Enter.'}};
 btn.onclick=tryOpen; inp.addEventListener('keydown',e=>{if(e.key==='Enter')tryOpen()});
 addEventListener('keydown',e=>{if(e.key==='Enter'&&document.body.classList.contains('locked')&&document.activeElement!==inp)open()});
 setTimeout(()=>inp.focus({preventScroll:true}),400);
 /* typing code */
 const lines=['const essence = await Essentia.boot();','agents.deploy({ goal: "intelligence" });','return essence.withHumanJudgment();'];
 let li=0,ci=0;const el=$('#gateTyped');
 (function type(){ if(!document.body.contains(el))return; const s=lines[li]; el.textContent=s.slice(0,++ci);
   if(ci>=s.length){setTimeout(()=>{li=(li+1)%lines.length;ci=0;type()},1900)} else setTimeout(type,42)})();
}}
/* hero typing */
const typed=$('#typed'); if(typed){const lines=['essentia.deploy --ai --sustainable','agents.plan("enterprise growth")','model.evaluate().withEssence()'];let li=0,ci=0;
 (function type(){const s=lines[li];typed.textContent=s.slice(0,++ci); if(ci>=s.length)setTimeout(()=>{li=(li+1)%lines.length;ci=0;type()},2100); else setTimeout(type,48)})();}
/* neural canvas */
const cv=$('#neural'); if(cv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const x=cv.getContext('2d');let W,H,pts=[],mx=.5,my=.5;
 const size=()=>{W=cv.width=cv.offsetWidth*devicePixelRatio;H=cv.height=cv.offsetHeight*devicePixelRatio;pts=Array.from({length:42},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*2+1}))};
 size();addEventListener('resize',size);let px=-9999,py=-9999;cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height;px=mx*W;py=my*H});cv.parentElement.addEventListener('pointerleave',()=>{px=py=-9999});
 (function draw(){x.clearRect(0,0,W,H);const cx=W/2+(mx-.5)*30,cy=H/2+(my-.5)*30;
  pts.forEach(p=>{const dx=px-p.x,dy=py-p.y,dd=Math.hypot(dx,dy);if(dd<W*.30&&dd>1){p.x+=dx/dd*1.6;p.y+=dy/dd*1.6} p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
   const d=Math.hypot(p.x-cx,p.y-cy); if(d<W*.42){x.strokeStyle=`rgba(36,63,94,${.28*(1-d/(W*.42))})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(cx,cy);x.stroke()}
   if(dd<W*.30){x.strokeStyle=`rgba(200,162,106,${.55*(1-dd/(W*.30))})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(px,py);x.stroke()} x.fillStyle='rgba(200,162,106,.9)';x.beginPath();x.arc(p.x,p.y,p.r*devicePixelRatio,0,7);x.fill()});
  requestAnimationFrame(draw)})();}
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

/* motion anim1: button glow tracking + page transitions */
$$('.btn,#enterBtn').forEach(b=>b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');b.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')},{passive:true}));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const veil=document.createElement('div');veil.id='pageVeil';veil.innerHTML='<i aria-hidden="true"></i>';document.body.appendChild(veil);
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||u.pathname===location.pathname&&u.hash)return;
  e.preventDefault();veil.style.setProperty('--vx',e.clientX+'px');veil.style.setProperty('--vy',e.clientY+'px');
  requestAnimationFrame(()=>veil.classList.add('on'));
  setTimeout(()=>location.href=u.href,560);
 });
 addEventListener('pageshow',()=>veil.classList.remove('on'));
}

/* motion2: header shrink + magnetic buttons */
const hdr=document.querySelector('header');
addEventListener('scroll',()=>hdr?.classList.toggle('scrolled',scrollY>40),{passive:true});
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 $$('.btn,#enterBtn,.cmdBtn').forEach(b=>{
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.22-2}px)`},{passive:true});
  b.addEventListener('pointerleave',()=>b.style.transform='');
 });
}

/* ===== points1: living points, particle logo, gentle cursor ===== */
/* copyright year: 2026 now, rolls over automatically every Jan 1 */
$$('.copyYear').forEach(el=>el.textContent=new Date().getFullYear());
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer=matchMedia('(pointer:fine)').matches;
let cursorX=-9999,cursorY=-9999;
if(finePointer)addEventListener('pointermove',e=>{cursorX=e.clientX;cursorY=e.clientY},{passive:true});
addEventListener('pointerleave',()=>{cursorX=cursorY=-9999});

/* site-wide animated points background, gently drawn to the cursor */
if(!reducedMotion){
 const cv=document.createElement('canvas');cv.id='sitePoints';cv.setAttribute('aria-hidden','true');
 document.body.prepend(cv);
 const x=cv.getContext('2d');let W=0,H=0,pts=[],raf=0;
 const COLORS=['36,63,94','200,162,106','94,35,38','26,49,77'];
 const build=()=>{const dpr=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.max(34,Math.min(78,Math.round(W*H/26000)));
  pts=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.7+.8,c:COLORS[i%COLORS.length],ph:Math.random()*6.28}))};
 build();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(build,180)});
 const draw=t=>{x.clearRect(0,0,W,H);
  for(const p of pts){
   const dx=cursorX-p.x,dy=cursorY-p.y,dd=Math.hypot(dx,dy);
   if(dd<190&&dd>2){const f=(1-dd/190)*.045;p.x+=dx*f;p.y+=dy*f}
   p.x+=p.vx+Math.sin(t/2400+p.ph)*.05;p.y+=p.vy+Math.cos(t/2800+p.ph)*.05;
   if(p.x<-12)p.x=W+12;if(p.x>W+12)p.x=-12;if(p.y<-12)p.y=H+12;if(p.y>H+12)p.y=-12;
  }
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
   if(d<118){x.strokeStyle=`rgba(36,63,94,${.13*(1-d/118)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
  for(const p of pts){const dd=Math.hypot(cursorX-p.x,cursorY-p.y);
   if(dd<190){x.strokeStyle=`rgba(200,162,106,${.4*(1-dd/190)})`;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(cursorX,cursorY);x.stroke()}
   const tw=.55+.45*Math.sin(t/900+p.ph);
   x.fillStyle=`rgba(${p.c},${.34+.4*tw})`;x.beginPath();x.arc(p.x,p.y,p.r*(dd<190?1.5:1),0,6.29);x.fill()}
  raf=requestAnimationFrame(draw)};
 raf=requestAnimationFrame(draw);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(raf);else raf=requestAnimationFrame(draw)});
}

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
 let start=performance.now(),hover=false;
 host.closest('.brand')?.addEventListener('pointerenter',()=>{hover=true;start=performance.now()});
 host.closest('.brand')?.addEventListener('pointerleave',()=>hover=false);
 const ease=t=>1-Math.pow(1-t,3);
 const frame=now=>{const el=(now-start)/1000,cycle=hover?3.2:10,ph=(el%cycle)/cycle;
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

/* gentle cursor life: halo, hero parallax, nav glow/magnet, card tilt */
if(finePointer&&!reducedMotion){
 const halo=document.createElement('div');halo.id='cursorHalo';halo.setAttribute('aria-hidden','true');document.body.appendChild(halo);
 let hx=-9999,hy=-9999;
 (function follow(){hx+=(cursorX-hx)*.08;hy+=(cursorY-hy)*.08;
  halo.style.transform=`translate(${hx}px,${hy}px)`;
  halo.classList.toggle('on',cursorX>-100);
  requestAnimationFrame(follow)})();
 document.addEventListener('pointerover',e=>halo.classList.toggle('hot',!!e.target.closest('a,button,.viz')),{passive:true});
 /* hero logo parallax */
 $$('.hero').forEach(hero=>{const wrap=hero.querySelector('.coreWrap');if(!wrap)return;
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();
   wrap.style.setProperty('--px',(((e.clientX-r.left)/r.width-.5)*16)+'px');
   wrap.style.setProperty('--py',(((e.clientY-r.top)/r.height-.5)*12)+'px')},{passive:true});
  hero.addEventListener('pointerleave',()=>{wrap.style.setProperty('--px','0px');wrap.style.setProperty('--py','0px')})});
 /* nav buttons: glow follows cursor + slight magnet */
 $$('nav.main a').forEach(a=>{
  a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();
   a.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
   a.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
   a.style.setProperty('--tx',((e.clientX-r.left-r.width/2)*.08)+'px');
   a.style.setProperty('--ty',(((e.clientY-r.top-r.height/2)*.14)-2)+'px')},{passive:true});
  a.addEventListener('pointerleave',()=>{a.style.setProperty('--tx','0px');a.style.setProperty('--ty','0px')})});
 /* cards: soft tilt toward cursor */
 $$('.card,.tile,.prin,.art,.chan').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
   c.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*4)+'deg');
   c.style.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*4)+'deg')},{passive:true});
  c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
}

/* mobile2: keep active nav item visible in scrollable header */
(function(){var nav=document.querySelector('nav.main'),on=nav&&nav.querySelector('a.on');
 if(nav&&on&&innerWidth<=900){requestAnimationFrame(function(){nav.scrollLeft=Math.max(0,on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2)})}})();
