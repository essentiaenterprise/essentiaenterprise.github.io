
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>$('.intro')?.classList.add('done'),sessionStorage.getItem('ess')?60:1250),sessionStorage.setItem('ess','1'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
addEventListener('pointermove',e=>{const g=$('#glow');if(g)g.style.left=e.clientX+'px',g.style.top=e.clientY+'px';mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
let mx=0,my=0;
// Living neural-network canvas: connected data nodes around the AI core
const cv=$('#vortex');if(cv&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ctx=cv.getContext('2d');let W,H,parts=[],run=true,t=0;
 const cols=['#243F5E','#C8A26A','#E7C88B','#5E2326','#1A314D'];
 function size(){const d=Math.min(devicePixelRatio||1,1.6);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
  const n=W<640?90:170;parts=Array.from({length:n},(_,i)=>({a:Math.random()*6.28,r:40+Math.pow(Math.random(),.7)*Math.min(W,H)*.62,s:.0016+Math.random()*.004,z:Math.random(),c:cols[i%cols.length]}));}
 size();addEventListener('resize',size);
 new IntersectionObserver(e=>run=e[0].isIntersecting).observe(cv);
 (function draw(){requestAnimationFrame(draw);if(!run||document.hidden)return;t+=.016;ctx.clearRect(0,0,W,H);
  const cx=W*(W<980?.5:.74)+mx*26,cy=H*.48+my*20;
  const pts=parts.map(p=>{p.a+=p.s*(1.6-p.z);const rr=p.r+Math.sin(t*1.4+p.a*3)*10;
   return{x:cx+Math.cos(p.a)*rr*1.25,y:cy+Math.sin(p.a)*rr*.72,p}});
  ctx.lineWidth=1;
  for(let i=0;i<pts.length;i+=2)for(let j=i+2;j<Math.min(i+18,pts.length);j+=2){
   const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
   if(d<118){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
    ctx.strokeStyle='#243F5E';ctx.globalAlpha=(1-d/118)*.16;ctx.stroke();}}
  for(const{x,y,p}of pts){
   ctx.beginPath();ctx.arc(x,y,.8+p.z*2.4,0,6.28);ctx.fillStyle=p.c;ctx.globalAlpha=.2+p.z*.55;ctx.fill();
   ctx.beginPath();ctx.arc(x,y,5+p.z*9,0,6.28);ctx.fillStyle=p.c;ctx.globalAlpha=.035;ctx.fill();}
  ctx.globalAlpha=1;})();}
// Typing console
const lines=['essentia.plan("new venture")  →  roadmap in minutes','essentia.automate(workflow)  →  hours returned weekly','essentia.decide(data)  →  clarity before scale','essentia.build(future)  →  sustainable by design'];
const ty=$('#typed');if(ty){let li=0,ci=0,del=false;(function type(){const s=lines[li];ty.textContent=s.slice(0,ci);
 if(!del&&ci<s.length)ci++;else if(!del){del=true;return setTimeout(type,1900)}else if(ci>0)ci--;else{del=false;li=(li+1)%lines.length}
 setTimeout(type,del?18:42)})();}
// Counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const end=+e.target.dataset.count,st=performance.now();(function tick(n){const p=Math.min((n-st)/1400,1);
 e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)))+(p===1?e.target.dataset.suffix||'':'');if(p<1)requestAnimationFrame(tick)})(st)}),{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));
// Magnetic buttons + card tilt (fine pointers only)
if(matchMedia('(pointer:fine)').matches){$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();
 b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.14}px,${(e.clientY-r.top-r.height/2)*.22}px)`});
 b.addEventListener('pointerleave',()=>b.style.transform='')});
 $$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();
  c.style.transform=`perspective(900px) rotateX(${-(e.clientY-r.top)/r.height*4+2}deg) rotateY(${(e.clientX-r.left)/r.width*4-2}deg) translateY(-6px)`}));
 $$('.card').forEach(c=>c.addEventListener('pointerleave',()=>c.style.transform=''));}

// ===== dynamism layer =====
document.body.classList.add('js');
addEventListener('scroll',()=>{document.body.classList.toggle('scrolled',scrollY>40);
 const t=document.getElementById('toTop');if(t)t.classList.toggle('show',scrollY>700)},{passive:true});
const toTop=document.createElement('button');toTop.id='toTop';toTop.textContent='↑';toTop.setAttribute('aria-label','Back to top');
toTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(toTop);
// spotlight tracking on cards/tiles
$$('.card,.prin,.tile').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();
 el.style.setProperty('--px',((e.clientX-r.left)/r.width*100)+'%');
 el.style.setProperty('--py',((e.clientY-r.top)/r.height*100)+'%')},{passive:true}));
// FAQ accordion
$$('.faq').forEach((f,i)=>{if(i===0)f.classList.add('open');
 f.addEventListener('click',()=>{const was=f.classList.contains('open');
  $$('.faq.open').forEach(o=>o.classList.remove('open'));if(!was)f.classList.add('open')})});
// gentle parallax on hero core + word
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  const c=$('.coreWrap');if(c)c.style.transform=`translate(${x*14}px,${y*10}px)`;
  const w=$('.heroWord');if(w)w.style.transform=`translate(${x*-18}px,${y*-8}px)`},{passive:true});}
// section entrance: stagger children of grids
$$('.bento,.prinGrid,.faqGrid,.galGrid,.articles,.stats').forEach(g=>{
 [...g.children].forEach((c,i)=>{c.classList.add('reveal');c.style.transitionDelay=(i%6)*80+'ms';io.observe(c)})});

// hover/tap on any animation -> elegant code-window explanation
const escCode=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const camelCode=t=>{const w=t.replace(/[^a-zA-Z0-9 ]/g,' ').split(/\s+/).filter(Boolean).slice(0,4);
 return w.map((x,i)=>i?x[0].toUpperCase()+x.slice(1):x[0].toLowerCase()+x.slice(1)).join('')||'essentiaVisual'};
$$('.viz,.tile').forEach(el=>{
 const svg=el.querySelector('svg');if(!svg)return;
 const title=(svg.getAttribute('aria-label')||'Essentia Intelligence').replace(/ animated artwork$/,'');
 const head=el.querySelector('h3')?.textContent.trim();
 const para=el.querySelector('p')?.textContent.trim();
 const tag=el.querySelector('.tag')?.textContent.trim();
 const desc=(para||tag||'A living visual of intelligence in motion — data, models and human judgment working as one system.').replace(/\s+/g,' ');
 const short=desc.length>118?desc.slice(0,115).trim()+'…':desc;
 const name=camelCode(title), file=name+'.ai';
 const note=document.createElement('div');note.className='animNote';note.setAttribute('aria-hidden','true');
 note.innerHTML=`<div class="codeBar"><i></i><b>${escCode(file)}</b><em>essentia · ai</em></div>
 <div class="codeBody">
  <div class="ln"><span class="no">1</span><span><span class="kw">const</span> <span class="fn">${escCode(name)}</span> = <span class="fn">essentia</span>.visual({</span></div>
  <div class="ln"><span class="no">2</span><span>&nbsp;&nbsp;title: <span class="str">"${escCode(head&&head!==title?title+' — '+head:title)}"</span>,</span></div>
  <div class="ln"><span class="no">3</span><span>&nbsp;&nbsp;meaning: <span class="str">"${escCode(short)}"</span></span></div>
  <div class="ln"><span class="no">4</span><span>}); <span class="cm">// hover to inspect</span><span class="cursor"></span></span></div>
 </div>`;
 const hint=document.createElement('i');hint.className='animHint';hint.textContent='INSPECT';
 el.append(hint,note);el.tabIndex=0;el.setAttribute('role','button');
 el.setAttribute('aria-label',title+': '+desc);
 el.addEventListener('click',e=>{const was=el.classList.contains('showNote');
  $$('.showNote').forEach(o=>o.classList.remove('showNote'));
  if(!was)el.classList.add('showNote')});
});
document.addEventListener('click',e=>{if(!e.target.closest('.viz,.tile'))
 $$('.showNote').forEach(o=>o.classList.remove('showNote'))});
