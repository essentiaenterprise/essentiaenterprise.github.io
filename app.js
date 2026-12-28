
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



/* projects1 transitions: labelled veil between pages, calm entrance */
(function(){var v=document.getElementById('pageVeil');if(v&&!v.querySelector('b')){var b=document.createElement('b');b.textContent='EΣΣΞNTIλ ∞';b.style.cssText='position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font-family:Manrope,sans-serif;letter-spacing:.14em;color:#0C1A2C;font-size:20px';v.appendChild(b)}})();









/* rich3 intro scramble: symbols, numbers and technical letters inside the name, settling once */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var word=$('#fxWord');if(!word)return;
 var TARGET='EΣΣΞNTIλ ∞',FINAL='EΣΣΞNTIλ <em>∞</em>';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλ∞ΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
 var frames=58,frame=0;
 word.classList.add('scrambling');
 var timer=setInterval(function(){
  frame++;
  var lock=Math.floor(Math.pow(frame/frames,1.55)*TARGET.length),out='';
  for(var i=0;i<TARGET.length;i++){
   if(TARGET[i]===' '){out+=' ';continue}
   out+= i<lock ? TARGET[i] : glyphs[Math.floor(Math.random()*glyphs.length)];
  }
  word.textContent=out;
  if(frame>=frames){clearInterval(timer);word.innerHTML=FINAL;word.classList.remove('scrambling');word.classList.add('settled')}
 },46);
})();


/* rich3 intro scramble: symbols, numbers and technical letters inside the name, settling once */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var word=$('#fxWord');if(!word)return;
 var TARGET='EΣΣΞNTIλ ∞',FINAL='EΣΣΞNTIλ <em>∞</em>';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλ∞ΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
 var frames=58,frame=0;
 word.classList.add('scrambling');
 var timer=setInterval(function(){
  frame++;
  var lock=Math.floor(Math.pow(frame/frames,1.55)*TARGET.length),out='';
  for(var i=0;i<TARGET.length;i++){
   if(TARGET[i]===' '){out+=' ';continue}
   out+= i<lock ? TARGET[i] : glyphs[Math.floor(Math.random()*glyphs.length)];
  }
  word.textContent=out;
  if(frame>=frames){clearInterval(timer);word.innerHTML=FINAL;word.classList.remove('scrambling');word.classList.add('settled')}
 },46);
})();


/* rich3 intro scramble: symbols, numbers and technical letters inside the name, settling once */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var word=$('#fxWord');if(!word)return;
 var TARGET='EΣΣΞNTIλ ∞',FINAL='EΣΣΞNTIλ <em>∞</em>';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλ∞ΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
 var frames=58,frame=0;
 word.classList.add('scrambling');
 var timer=setInterval(function(){
  frame++;
  var lock=Math.floor(Math.pow(frame/frames,1.55)*TARGET.length),out='';
  for(var i=0;i<TARGET.length;i++){
   if(TARGET[i]===' '){out+=' ';continue}
   out+= i<lock ? TARGET[i] : glyphs[Math.floor(Math.random()*glyphs.length)];
  }
  word.textContent=out;
  if(frame>=frames){clearInterval(timer);word.innerHTML=FINAL;word.classList.remove('scrambling');word.classList.add('settled')}
 },46);
})();


/* rich3 intro scramble: symbols, numbers and technical letters inside the name, settling once */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var word=$('#fxWord');if(!word)return;
 var TARGET='EΣΣΞNTIλ ∞',FINAL='EΣΣΞNTIλ <em>∞</em>';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλ∞ΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
 var frames=58,frame=0;
 word.classList.add('scrambling');
 var timer=setInterval(function(){
  frame++;
  var lock=Math.floor(Math.pow(frame/frames,1.55)*TARGET.length),out='';
  for(var i=0;i<TARGET.length;i++){
   if(TARGET[i]===' '){out+=' ';continue}
   out+= i<lock ? TARGET[i] : glyphs[Math.floor(Math.random()*glyphs.length)];
  }
  word.textContent=out;
  if(frame>=frames){clearInterval(timer);word.innerHTML=FINAL;word.classList.remove('scrambling');word.classList.add('settled')}
 },46);
})();


/* rich3 intro scramble: symbols, numbers and technical letters inside the name, settling once */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var word=$('#fxWord');if(!word)return;
 var TARGET='EΣΣΞNTIλ ∞',FINAL='EΣΣΞNTIλ <em>∞</em>';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλ∞ΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
 var frames=58,frame=0;
 word.classList.add('scrambling');
 var timer=setInterval(function(){
  frame++;
  var lock=Math.floor(Math.pow(frame/frames,1.55)*TARGET.length),out='';
  for(var i=0;i<TARGET.length;i++){
   if(TARGET[i]===' '){out+=' ';continue}
   out+= i<lock ? TARGET[i] : glyphs[Math.floor(Math.random()*glyphs.length)];
  }
  word.textContent=out;
  if(frame>=frames){clearInterval(timer);word.innerHTML=FINAL;word.classList.remove('scrambling');word.classList.add('settled')}
 },46);
})();

/* visual4 aurora background + frameless animated AI visuals with code explanations */
(function(){
 if(!document.querySelector('.orgAurora')){var a=document.createElement('div');a.className='orgAurora';a.setAttribute('aria-hidden','true');a.innerHTML='<i></i><i></i><i></i>';document.body.prepend(a)}
 var kinds=[
  {name:'neural.core',desc:'Nodes exchange signals; intelligence emerges from connection.',svg:'<path class="vLine" d="M18 88 C55 30 82 96 112 44 S160 26 176 62"/><path class="vLine gold" d="M18 34 C60 78 96 18 132 70 S168 92 178 40"/><circle class="vNode navy" cx="18" cy="88" r="6"/><circle class="vNode" cx="70" cy="58" r="7"/><circle class="vNode wine" cx="112" cy="44" r="6"/><circle class="vNode" cx="150" cy="72" r="7"/><circle class="vNode navy" cx="176" cy="40" r="5"/>'},
  {name:'orbit.system',desc:'Projects orbit one essence; learning travels between rooms.',svg:'<ellipse class="vOrbit" cx="95" cy="59" rx="82" ry="34"/><ellipse class="vOrbit rev" cx="95" cy="59" rx="62" ry="48"/><circle class="vNode" cx="95" cy="59" r="11"/><circle class="vNode navy" cx="177" cy="59" r="6"/><circle class="vNode wine" cx="52" cy="24" r="5"/><circle class="vNode" cx="128" cy="98" r="5"/>'},
  {name:'signal.radar',desc:'Scanning the horizon for tools worth discovering early.',svg:'<circle class="vOrbit" cx="95" cy="59" r="24"/><circle class="vOrbit rev" cx="95" cy="59" r="42"/><circle class="vOrbit" cx="95" cy="59" r="56"/><path class="vSweep" d="M95 59 L95 3 A56 56 0 0 1 134 19 Z"/><circle class="vNode wine" cx="95" cy="59" r="6"/><circle class="vNode" cx="126" cy="36" r="5"/><circle class="vNode navy" cx="64" cy="82" r="5"/>'},
  {name:'data.flow',desc:'Evidence flows in; decisions flow out, clearer each cycle.',svg:'<rect class="vBar" x="28" y="62" width="13" height="42" rx="6"/><rect class="vBar gold" x="56" y="44" width="13" height="60" rx="6" style="animation-delay:.4s"/><rect class="vBar wine" x="84" y="70" width="13" height="34" rx="6" style="animation-delay:.8s"/><rect class="vBar" x="112" y="32" width="13" height="72" rx="6" style="animation-delay:1.2s"/><rect class="vBar gold" x="140" y="52" width="13" height="52" rx="6" style="animation-delay:1.6s"/><path class="vLine gold" d="M20 58 C60 30 104 74 172 24"/>'},
  {name:'agents.mesh',desc:'Agents hand work to each other around one goal.',svg:'<path class="vLine" d="M95 22 L40 52 L95 86 L150 52 Z M40 52 H150 M95 22 V86"/><circle class="vNode wine" cx="95" cy="22" r="6"/><circle class="vNode" cx="40" cy="52" r="6"/><circle class="vNode navy" cx="150" cy="52" r="6"/><circle class="vNode" cx="95" cy="86" r="7"/><circle class="vNode navy" cx="95" cy="54" r="5"/>'},
  {name:'model.layers',desc:'Transformer layers refine meaning step by step.',svg:'<path class="vLine gold" d="M35 28 H155 M45 48 H145 M55 68 H135 M65 88 H125"/><circle class="vNode" cx="35" cy="28" r="5"/><circle class="vNode navy" cx="145" cy="48" r="5"/><circle class="vNode wine" cx="55" cy="68" r="5"/><circle class="vNode" cx="125" cy="88" r="5"/><path class="vLine" d="M95 18 V100"/>'},
  {name:'vector.space',desc:'Knowledge mapped as vectors, retrieved by meaning.',svg:'<path class="vLine" d="M25 100 L95 18 L168 100 M95 18 V100 M52 70 H140"/><circle class="vNode wine" cx="95" cy="18" r="6"/><circle class="vNode" cx="52" cy="70" r="5"/><circle class="vNode navy" cx="140" cy="70" r="5"/><circle class="vNode" cx="95" cy="100" r="6"/><circle class="vNode navy" cx="74" cy="46" r="4"/><circle class="vNode" cx="118" cy="46" r="4"/>'},
  {name:'training.loop',desc:'Train, evaluate, adjust — the loop that learns.',svg:'<path class="vLine gold" d="M150 34 A52 34 0 1 0 158 74"/><path class="vLine wine" d="M158 58 L158 78 L138 70"/><circle class="vNode navy" cx="95" cy="59" r="8"/><path class="vLine" d="M62 92 C80 78 112 78 130 92"/>'},
  {name:'command.shell',desc:'One clear command; the system answers with work.',svg:'<path class="vLine gold" d="M34 34 L62 54 L34 74"/><path class="vLine" d="M76 78 H142"/><circle class="vNode wine" cx="158" cy="78" r="5"/><circle class="vNode" cx="34" cy="34" r="4"/><circle class="vNode navy" cx="34" cy="74" r="4"/>'},
  {name:'project.map',desc:'Every project placed, classified and connected.',svg:'<path class="vLine" d="M30 88 C58 40 84 96 108 48 C126 14 150 34 166 26"/><circle class="vNode navy" cx="30" cy="88" r="6"/><circle class="vNode" cx="78" cy="72" r="6"/><circle class="vNode wine" cx="108" cy="48" r="6"/><circle class="vNode" cx="166" cy="26" r="6"/><path class="vLine gold" d="M30 88 L78 72 L108 48 L166 26"/>'},
  {name:'trust.shield',desc:'Trust checked before anything is promoted.',svg:'<path class="vLine gold" d="M95 16 C116 28 138 30 152 26 C152 66 132 92 95 106 C58 92 38 66 38 26 C52 30 74 28 95 16 Z"/><path class="vLine wine" d="M72 58 L90 76 L122 40"/>'},
  {name:'vision.compass',desc:'Direction first: essence points the way.',svg:'<circle class="vOrbit" cx="95" cy="59" r="44"/><path class="vLine wine" d="M95 59 L122 30 L104 68 Z"/><path class="vLine gold" d="M95 59 L68 88 L86 50 Z"/><circle class="vNode navy" cx="95" cy="59" r="6"/>'},
  {name:'book.pages',desc:'Writing that thinks slowly, so systems act wisely.',svg:'<path class="vLine" d="M95 30 C76 18 52 16 34 24 V92 C52 84 76 86 95 98 C114 86 138 84 156 92 V24 C138 16 114 18 95 30 Z M95 30 V98"/><path class="vLine gold" d="M46 42 C60 37 76 38 86 44 M104 44 C116 38 132 37 144 42 M46 62 C60 57 76 58 86 64 M104 64 C116 58 132 57 144 62"/>'},
  {name:'sustainable.wave',desc:'Light systems, flowing without waste.',svg:'<path class="vLine gold" d="M14 44 C44 20 66 68 96 44 C126 20 148 68 178 44"/><path class="vLine" d="M14 68 C44 44 66 92 96 68 C126 44 148 92 178 68"/><path class="vLine wine" d="M14 90 C44 70 66 110 96 90 C126 70 148 110 178 90"/><circle class="vNode" cx="96" cy="44" r="5"/>'},
  {name:'essence.loop',desc:'Distil, design, build, prove — then begin again, wiser.',svg:'<path class="vLine gold" d="M95 59 C55 14 14 44 34 78 C52 108 88 84 95 59 C102 34 138 10 156 42 C172 70 132 104 95 59"/><circle class="vNode wine" cx="95" cy="59" r="7"/><circle class="vNode" cx="34" cy="78" r="5"/><circle class="vNode navy" cx="156" cy="42" r="5"/>'}
 ];
 var pageSeed=[...location.pathname].reduce(function(a,c){return a+c.charCodeAt(0)},0);function viz(i,title){var k=kinds[(i*2+pageSeed)%kinds.length];var d=document.createElement('div');d.className='orgViz';d.tabIndex=0;d.setAttribute('role','img');d.setAttribute('aria-label',k.name+' — '+k.desc);
  d.innerHTML='<svg viewBox="0 0 190 118" aria-hidden="true">'+k.svg+'</svg><span class="vizTip"><b>// '+k.name+'</b>section: "'+title+'"<br>'+k.desc+'</span>';
  d.addEventListener('click',function(){d.classList.toggle('open')});return d}
 document.querySelectorAll('.orgDivision').forEach(function(sec,i){var head=sec.querySelector('.orgDivHead');if(!head||head.querySelector('.orgViz'))return;var t=(sec.querySelector('h2')||{}).textContent||'Essentia';head.appendChild(viz(i,t.trim()));head.classList.add('hasViz')});
 var hero=document.querySelector('.orgHero');if(hero&&!hero.querySelector('.heroViz')){var hv=viz(1,'Essentia');hv.classList.add('heroViz');hv.removeAttribute('tabindex');hero.appendChild(hv)}
})();
