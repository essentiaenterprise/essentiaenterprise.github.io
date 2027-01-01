// Essentia — Nolana-style motion: particle wave, reveal, bars, filters, mobile nav
const cv=document.getElementById('wave');
if(cv){const x=cv.getContext('2d');let t=0;const draw=()=>{const w=cv.width=cv.offsetWidth*devicePixelRatio,h=cv.height=cv.offsetHeight*devicePixelRatio;x.clearRect(0,0,w,h);
for(let r=0;r<9;r++)for(let i=0;i<90;i++){const px=i/89*w,py=h*.52+Math.sin(i*.32+t+r*.55)*(14+r*7)*devicePixelRatio+(r-4)*9*devicePixelRatio;
const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#3D5A80');g.addColorStop(.45,'#A61C24');g.addColorStop(.72,'#B81D24');g.addColorStop(1,'#D2C2B1');x.fillStyle=g;x.globalAlpha=.25+.65*(1-Math.abs(r-4)/5);
x.beginPath();x.arc(px,py,(1.1+Math.sin(i*.5+t)*.7)*devicePixelRatio,0,7);x.fill()}x.globalAlpha=1;t+=.022;requestAnimationFrame(draw)};draw()}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');
e.target.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(e.target)}}),{threshold:.14});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(o=>o.classList.remove('on'));b.classList.add('on');
document.querySelectorAll('[data-cat]').forEach(c=>c.style.display=(b.dataset.f==='all'||c.dataset.cat===b.dataset.f)?'':'none')});
const bg=document.querySelector('.burger'),mn=document.querySelector('.mnav');
if(bg)bg.onclick=()=>mn.classList.toggle('open');
// AI touch: rotating Essentia AI prompt typing
document.querySelectorAll('.ai-ask-text').forEach(el=>{const phrases=[el.dataset.ask,'Scan the signal, distil the essence…','Show what is live, honestly…','Turn complexity into a decision…'];let p=0,c=phrases[0].length,del=false;setInterval(()=>{const full=phrases[p];if(del){c--;if(c<=0){del=false;p=(p+1)%phrases.length}}else{c++;if(c>=full.length+14)del=true}el.textContent=full.slice(0,Math.max(0,Math.min(c,full.length)))},55)});

// intro1 — header state, progress, transitions, first-visit intro
const hdr=document.querySelector('header'),prog=document.querySelector('.scroll-progress span');
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 if(hdr)hdr.classList.toggle('scrolled',y>24);
 if(prog)prog.style.width=(h>0?Math.min(100,y/h*100):0)+'%'};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(bg&&mn){bg.onclick=()=>{const open=mn.classList.toggle('open');bg.classList.toggle('open',open);bg.setAttribute('aria-expanded',open)}};
document.querySelectorAll('.to-top').forEach(b=>b.onclick=()=>scrollTo({top:0,behavior:'smooth'}));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const overlay=document.createElement('div');overlay.className='page-transition';overlay.setAttribute('aria-hidden','true');
overlay.innerHTML='<b class="logo-word" aria-label="Essentia"><span class="lw l0">E</span><span class="lw">Σ</span><span class="lw">Σ</span><span class="lw">Ξ</span><span class="lw">N</span><span class="lw">T</span><span class="lw">I</span><span class="lw">λ</span></b>';
document.documentElement.appendChild(overlay);
document.querySelectorAll('a[href]').forEach(a=>a.addEventListener('click',e=>{
 const href=a.getAttribute('href');if(reduced||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
 if(!href||href.startsWith('#')||href.startsWith('mailto:')||href.startsWith('tel:'))return;
 let url;try{url=new URL(a.href,location.href)}catch(_){return}
 if(url.origin!==location.origin||url.href===location.href)return;
 e.preventDefault();overlay.classList.add('go');setTimeout(()=>location.href=url.href,500);setTimeout(()=>overlay.classList.remove('go'),1600)}));
addEventListener('pageshow',()=>overlay.classList.remove('go'));
// Nice intro: first opening of the home page only, skippable, never on refresh/new pages after seen
try{
 const isHome=/^\/(index\.html)?$/.test(location.pathname);
 if(isHome&&!localStorage.getItem('essentia-intro-seen')){
  const intro=document.createElement('div');intro.className='intro-overlay';intro.setAttribute('role','dialog');intro.setAttribute('aria-label','Essentia intro');
  intro.innerHTML='<div><div class="intro-orb"></div><div class="intro-name"><span class="l0">E</span><span data-scramble>ΣΣΞNTIλ</span></div><div class="intro-sub">ENTERPRISE</div><p class="intro-line">Intelligence, engineered — distilled to its essence.</p><div class="intro-actions"><button class="btn btn-w" type="button" data-enter>Enter with essence <span class="ar">→</span></button><a class="btn btn-o" href="intro/">Watch the intro</a></div></div>';
  document.documentElement.appendChild(intro);document.body.style.overflow='hidden';
  const target=intro.querySelector('[data-scramble]'),word='ΣΣΞNTIλ',chars='ΣΞλ01#✦';
  if(!reduced){let frame=0;const tick=setInterval(()=>{frame++;target.textContent=word.split('').map((ch,i)=>i<frame/3?ch:chars[Math.floor(Math.random()*chars.length)]).join('');
   if(frame>24){clearInterval(tick);target.textContent=word}},55)}
  const close=()=>{localStorage.setItem('essentia-intro-seen','1');intro.classList.add('done');document.body.style.overflow='';setTimeout(()=>intro.remove(),700)};
  intro.querySelector('[data-enter]').onclick=close;
  intro.querySelector('a').addEventListener('click',()=>localStorage.setItem('essentia-intro-seen','1'));
  setTimeout(()=>{if(document.documentElement.contains(intro))close()},6500);
 }
}catch(_){}

// deep1 — dropdown touch, concept transition, intro exit
document.querySelectorAll('.dd-btn').forEach(b=>b.addEventListener('click',e=>{const d=b.parentElement,was=d.classList.contains('open');document.querySelectorAll('.dd.open').forEach(o=>{o.classList.remove('open');o.querySelector('.dd-btn')?.setAttribute('aria-expanded','false')});if(!was){d.classList.add('open');b.setAttribute('aria-expanded','true')}}));
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))document.querySelectorAll('.dd.open').forEach(o=>{o.classList.remove('open');o.querySelector('.dd-btn')?.setAttribute('aria-expanded','false')})});
const pt=document.querySelector('.page-transition');
if(pt&&!pt.querySelector('.pt-concept')){const c=document.createElement('span');c.className='pt-concept';c.textContent='Distil · Essence · Decision';pt.appendChild(c)}
document.querySelectorAll('a[href$="intro/"],a[href="../intro/"],a[href="../../intro/"]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.removeItem('essentia-intro-seen')}catch(_){}}));
const enterBtn=document.querySelector('.intro-page .btn, .intro-inner .btn');
if(enterBtn&&location.pathname.includes('/intro')){enterBtn.addEventListener('click',e=>{if(reduced)return;e.preventDefault();document.querySelector('.intro-inner')?.classList.add('intro-leaving');try{localStorage.setItem('essentia-intro-seen','1')}catch(_){}setTimeout(()=>location.href=enterBtn.href,780)})}

// Automatic footer year: © year updates every year (2026 -> 2027 -> ...)
(function(){var y=new Date().getFullYear();document.querySelectorAll('footer').forEach(function(f){var w=document.createTreeWalker(f,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.nodeValue.indexOf('©')>-1){n.nodeValue=n.nodeValue.replace(/©\s*20\d\d/,'© '+y);}}});})();

(function(){function fixYear(){var y=new Date().getFullYear();var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=w.nextNode()){if(n.nodeValue.indexOf('©')>-1)n.nodeValue=n.nodeValue.replace(/©\s*20\d\d/,'© '+y);}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fixYear);else fixYear();})();

(function(){function fix(){var y=new Date().getFullYear();document.querySelectorAll('body *').forEach(function(el){if(el.children.length===0&&el.textContent.indexOf('©')>-1){el.textContent=el.textContent.replace(/©\s*20\d\d/,'© '+y);}});}fix();setTimeout(fix,500);setTimeout(fix,2000);})();
