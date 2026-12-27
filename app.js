
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* gate */
const gate=$('#gate');
if(gate){ if(sessionStorage.getItem('essentia-entered')){gate.remove()} else {document.body.classList.add('locked');
 const inp=$('#gateWord'),btn=$('#enterBtn');
 const open=()=>{sessionStorage.setItem('essentia-entered','1');gate.classList.add('open');document.body.classList.remove('locked');setTimeout(()=>gate.remove(),800)};
 const tryOpen=()=>{const v=(inp.value||'').trim().toUpperCase(); if(!v||v==='ESSENCE'||v==='ENTER'){open()} else {inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');$('#gateHint').textContent='Hint: the word is ESSENCE — or simply press Enter.'}};
 btn.onclick=tryOpen; inp.addEventListener('keydown',e=>{if(e.key==='Enter')tryOpen()});
 addEventListener('keydown',e=>{if(e.key==='Enter'&&document.body.classList.contains('locked')&&document.activeElement!==inp)open()});
 setTimeout(()=>inp.focus(),400);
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
