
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
  setTimeout(()=>location.href=u.href,360);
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
/* logo12: header symbol is the Essence Wave Sigil (CSS background), symbol only */

/* mobile2: keep active nav item visible in scrollable header */
(function(){var nav=document.querySelector('nav.main'),on=nav&&nav.querySelector('a.on');
 if(nav&&on&&innerWidth<=900){requestAnimationFrame(function(){nav.scrollLeft=Math.max(0,on.offsetLeft-nav.clientWidth/2+on.offsetWidth/2)})}})();


/* renewal1: staggered reveals (no cursor tracking anywhere) */
(function(){var groups={};$$('.reveal').forEach(function(el){var p=el.parentElement;var k=p?(p.className||p.tagName):'x';groups[k]=(groups[k]||0)+1;el.style.transitionDelay=Math.min((groups[k]-1)%6,5)*70+'ms'})})();



/* projects1 transitions: labelled veil between pages, calm entrance */
(function(){var v=document.getElementById('pageVeil');if(v&&!v.querySelector('b')){var b=document.createElement('b');b.innerHTML='EΣΣΞNTI<span style="color:#C2A164">λ</span><small>ENTERPRISE</small>';b.style.cssText='position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);font-family:Manrope,sans-serif;letter-spacing:.14em;color:#1B2A3A;font-size:20px';v.appendChild(b)}})();









/* rich3 intro scramble: symbols, numbers and technical letters inside the name, settling once */
(function(){var g=$('#gate');if(!g||!g.classList.contains('fxGate'))return;
 var word=$('#fxWord');if(!word)return;
 var TARGET='EΣΣΞNTIλ',FINAL='EΣΣΞNTIλ';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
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
 var TARGET='EΣΣΞNTIλ',FINAL='EΣΣΞNTIλ';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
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
 var TARGET='EΣΣΞNTIλ',FINAL='EΣΣΞNTIλ';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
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
 var TARGET='EΣΣΞNTIλ',FINAL='EΣΣΞNTIλ';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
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
 var TARGET='EΣΣΞNTIλ',FINAL='EΣΣΞNTIλ';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){word.innerHTML=FINAL;word.classList.add('settled');return}
 var glyphs='ΣΞλΦΩΨΔΘΛΠ0123456789#<>/_=+*ABCDEFNTIS';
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

/* ===== neuralbg6: AI neural-network background =====
   Drifting nodes, distance-based connections, travelling data pulses.
   Navy / gold / burgundy on ivory. Nothing follows the cursor. */
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLS = [
    {c:'36,63,94',  w:.52},   /* royal navy  */
    {c:'200,162,106',w:.30},  /* gold        */
    {c:'94,35,38',  w:.18}    /* burgundy    */
  ];
  function pickCol(){var r=Math.random(),a=0;for(var i=0;i<COLS.length;i++){a+=COLS[i].w;if(r<a)return COLS[i].c}return COLS[0].c}
  function makeNet(canvas, density, linkDist, alpha){
    var ctx = canvas.getContext('2d');
    var W=0,H=0,nodes=[],pulses=[],raf=0,running=true,t=0;
    function resize(){
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(devicePixelRatio||1, 1.5);
      W = Math.max(1,r.width); H = Math.max(1,r.height);
      canvas.width = W*dpr; canvas.height = H*dpr;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      var n = Math.round(Math.min(110, Math.max(34, W*H/density)));
      nodes = [];
      for(var i=0;i<n;i++){
        var hub = Math.random()<.09;
        nodes.push({
          x:Math.random()*W, y:Math.random()*H,
          vx:(Math.random()-.5)*.22, vy:(Math.random()-.5)*.22,
          r: hub? 2.6+Math.random()*1.4 : 1.1+Math.random()*1.5,
          col:pickCol(), hub:hub, ph:Math.random()*6.283
        });
      }
      pulses = [];
    }
    function spawnPulse(){
      if(pulses.length>26 || nodes.length<2) return;
      var a = nodes[(Math.random()*nodes.length)|0];
      var best=null,bd=1e9;
      for(var i=0;i<nodes.length;i++){var b=nodes[i];if(b===a)continue;
        var dx=b.x-a.x,dy=b.y-a.y,d=dx*dx+dy*dy;
        if(d<bd && d<linkDist*linkDist){bd=d;best=b}}
      if(best) pulses.push({a:a,b:best,p:0,sp:.006+Math.random()*.010,col:Math.random()<.6?'200,162,106':a.col});
    }
    function frame(){
      if(!running) return;
      t += .016;
      ctx.clearRect(0,0,W,H);
      var i,j,a,b,dx,dy,d;
      for(i=0;i<nodes.length;i++){a=nodes[i];
        a.x+=a.vx; a.y+=a.vy;
        if(a.x<-20)a.x=W+20; if(a.x>W+20)a.x=-20;
        if(a.y<-20)a.y=H+20; if(a.y>H+20)a.y=-20;
      }
      /* connections */
      ctx.lineWidth = 1;
      for(i=0;i<nodes.length;i++){a=nodes[i];
        for(j=i+1;j<nodes.length;j++){b=nodes[j];
          dx=b.x-a.x; dy=b.y-a.y; d=dx*dx+dy*dy;
          if(d<linkDist*linkDist){
            var o=(1-Math.sqrt(d)/linkDist)*.34*alpha;
            ctx.strokeStyle='rgba(62,109,156,'+o.toFixed(3)+')';
            ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
          }
        }
      }
      /* data pulses travelling along links */
      if(Math.random()<.30) spawnPulse();
      for(i=pulses.length-1;i>=0;i--){var pu=pulses[i];pu.p+=pu.sp;
        if(pu.p>=1){pulses.splice(i,1);continue}
        var x=pu.a.x+(pu.b.x-pu.a.x)*pu.p, y=pu.a.y+(pu.b.y-pu.a.y)*pu.p;
        var fade=Math.sin(pu.p*Math.PI);
        var g=ctx.createRadialGradient(x,y,0,x,y,9);
        g.addColorStop(0,'rgba('+pu.col+','+(.85*fade*alpha)+')');
        g.addColorStop(1,'rgba('+pu.col+',0)');
        ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,9,0,6.283);ctx.fill();
        ctx.fillStyle='rgba('+pu.col+','+(.95*fade*alpha)+')';
        ctx.beginPath();ctx.arc(x,y,1.8,0,6.283);ctx.fill();
      }
      /* nodes with soft breathing glow */
      for(i=0;i<nodes.length;i++){a=nodes[i];
        var br=.75+.25*Math.sin(t*1.4+a.ph);
        if(a.hub){
          var hg=ctx.createRadialGradient(a.x,a.y,0,a.x,a.y,16);
          hg.addColorStop(0,'rgba('+a.col+','+(.30*br*alpha)+')');
          hg.addColorStop(1,'rgba('+a.col+',0)');
          ctx.fillStyle=hg;ctx.beginPath();ctx.arc(a.x,a.y,16,0,6.283);ctx.fill();
          ctx.strokeStyle='rgba('+a.col+','+(.45*br*alpha)+')';
          ctx.beginPath();ctx.arc(a.x,a.y,a.r+4.5+Math.sin(t*1.4+a.ph)*1.2,0,6.283);ctx.stroke();
        }
        ctx.fillStyle='rgba('+a.col+','+((a.hub?.95:.72)*br*alpha)+')';
        ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill();
      }
      if(!reduce) raf=requestAnimationFrame(frame);
    }
    resize();
    frame(); /* one frame always (static under reduced-motion) */
    var rto; addEventListener('resize',function(){clearTimeout(rto);rto=setTimeout(function(){resize();if(reduce)frame()},180)});
    document.addEventListener('visibilitychange',function(){
      if(document.hidden){running=false;cancelAnimationFrame(raf)}
      else if(!reduce && canvas.isConnected){running=true;raf=requestAnimationFrame(frame)}
    });
    return {stop:function(){running=false;cancelAnimationFrame(raf)}};
  }
  /* site-wide background */
  var site=document.createElement('canvas');
  site.id='neuralBg'; site.setAttribute('aria-hidden','true');
  document.body.prepend(site);
  makeNet(site, 42000, 118, .55);
  /* intro gate background (stronger, denser) */
  var gate=document.getElementById('gate');
  if(gate){
    var gc=document.createElement('canvas');
    gc.className='neuralGate'; gc.setAttribute('aria-hidden','true');
    var inner=gate.querySelector('.fxInner');
    gate.insertBefore(gc, inner||null);
    var net=makeNet(gc, 22000, 132, .85);
    new MutationObserver(function(){ if(!gate.isConnected) net.stop(); })
      .observe(document.body,{childList:true});
  }
})();
/* neuralbg6-end */

/* ===== hero7: animated wordmark + essence artwork (home only) ===== */
(function(){
  if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
  var hero=document.querySelector('.orgHero'); if(!hero||hero.querySelector('.heroName'))return;
  var name=document.createElement('div'); name.className='heroName';
  name.setAttribute('aria-label','EΣΣΞNTIλ Enterprise');
  var letters=[['E',''],['Σ','royal'],['Σ',''],['Ξ','wine'],['N',''],['T','royal'],['I',''],['λ','gold']];
  letters.forEach(function(L,i){
    var s=document.createElement('span');s.className='hn '+L[1];s.textContent=L[0];
    s.style.animationDelay=(i*.09)+'s,'+(1+i*.14)+'s';name.appendChild(s);
  });
  var wrap=document.createElement('div');wrap.className='heroLockup';var lockText=document.createElement('span');lockText.className='heroLockText';lockText.appendChild(name);wrap.appendChild(lockText);
  var ent=document.createElement('span');ent.className='hnEnt';ent.textContent='ENTERPRISE';
  lockText.appendChild(ent);
  var h1=hero.querySelector('h1');
  hero.insertBefore(wrap,h1);
})();
/* hero7-end */

/* ===== heroes8: unique hero per page + title animation + intro AI orbit bg ===== */
(function(){
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var INK='#1B2A3A',PET='#2C4E6E',ROY='#3E6D9C',GOLD='#C2A164',CH='#E3C98F',WINE='#335E84';
 function node(x,y,r,c,d){return '<circle class="phNode" cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(d?' style="animation-delay:'+d+'s"':'')+'/>'}
 function ring(r,c,cls,w){return '<circle class="'+(cls||'')+'" cx="200" cy="200" r="'+r+'" fill="none" stroke="'+c+'" stroke-width="'+(w||1.4)+'" stroke-dasharray="3 9" opacity=".65"/>'}
 var ART={
 /* AI Vision: transformer core — stacked layers feeding a neural heart */
 '/ai-vision/':'<g class="phFloat">'+
   '<path class="phDash" d="M70 300 H330 M92 252 H308 M114 204 H286 M136 156 H264" fill="none" stroke="'+ROY+'" stroke-width="2"/>'+
   '<path class="phDash" d="M200 330 V84" fill="none" stroke="'+GOLD+'" stroke-width="2"/>'+
   node(70,300,7,ROY)+node(330,300,7,GOLD,.6)+node(92,252,6,WINE,1.1)+node(308,252,6,ROY,1.6)+
   node(114,204,6,GOLD,.4)+node(286,204,6,WINE,2)+node(136,156,6,ROY,.9)+node(264,156,6,GOLD,1.4)+
   '<g class="phSpinR">'+ring(150,GOLD)+'</g>'+
   '<circle class="phPulse" cx="200" cy="96" r="20" fill="'+CH+'"/><circle cx="200" cy="96" r="9" fill="#F8FAFC"/>'+
   node(200,330,8,WINE,2.4)+'</g>',
 /* Projects: constellation map of project rooms around one essence */
 '/projects/':'<g class="phSpinR">'+ring(158,ROY)+ring(112,GOLD)+'</g>'+
   '<path class="phDash" d="M200 200 L200 52 M200 200 L328 140 M200 200 L292 306 M200 200 L108 306 M200 200 L72 140" fill="none" stroke="'+ROY+'" stroke-width="1.8"/>'+
   '<g class="phFloat">'+node(200,52,13,GOLD)+node(328,140,11,ROY,.7)+node(292,306,11,WINE,1.3)+node(108,306,11,ROY,1.9)+node(72,140,11,GOLD,2.5)+'</g>'+
   '<circle class="phPulse" cx="200" cy="200" r="24" fill="'+CH+'"/><circle cx="200" cy="200" r="11" fill="#F8FAFC"/>'+
   '<text x="200" y="207" text-anchor="middle" font-size="21" fill="'+INK+'" font-weight="800">∞</text>',
 /* Solutions: agent workflow pipeline with travelling check */
 '/solutions/':'<g class="phFloat">'+
   '<path class="phDash" d="M56 268 C120 268 120 132 184 132 C248 132 248 268 312 268" fill="none" stroke="'+ROY+'" stroke-width="2.4"/>'+
   '<circle cx="56" cy="268" r="27" fill="none" stroke="'+ROY+'" stroke-width="3"/>'+
   '<circle cx="184" cy="132" r="27" fill="none" stroke="'+GOLD+'" stroke-width="3"/>'+
   '<circle cx="312" cy="268" r="27" fill="none" stroke="'+WINE+'" stroke-width="3"/>'+
   node(56,268,8,ROY)+node(184,132,8,GOLD,.8)+node(312,268,8,WINE,1.6)+
   '<path d="M292 268 L306 282 L334 248" fill="none" stroke="'+WINE+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<path class="phDash" d="M84 330 H316" fill="none" stroke="'+GOLD+'" stroke-width="2"/>'+
   node(120,330,5,GOLD,.4)+node(200,330,5,ROY,1.2)+node(280,330,5,WINE,2)+'</g>',
 /* Insights: open book with signal waves rising */
 '/insights/':'<g class="phFloat">'+
   '<path d="M200 150 C168 128 122 124 84 138 V300 C122 286 168 290 200 312 C232 290 278 286 316 300 V138 C278 124 232 128 200 150 Z M200 150 V312" fill="rgba(255,255,255,.55)" stroke="'+ROY+'" stroke-width="2.6" stroke-linejoin="round"/>'+
   '<path class="phDash" d="M104 178 C132 168 164 170 186 182 M104 216 C132 206 164 208 186 220 M104 254 C132 244 164 246 186 258" fill="none" stroke="'+GOLD+'" stroke-width="2.4"/>'+
   '<path class="phDash" d="M214 182 C236 170 268 168 296 178 M214 220 C236 208 268 206 296 216 M214 258 C236 246 268 244 296 254" fill="none" stroke="'+WINE+'" stroke-width="2.4"/>'+
   '<path class="phDash" d="M138 104 C166 78 190 118 214 92 C232 72 252 92 268 76" fill="none" stroke="'+GOLD+'" stroke-width="2.6"/>'+
   node(138,104,6,GOLD)+node(214,92,6,WINE,.8)+node(268,76,6,ROY,1.6)+'</g>',
 /* Essence: lambda intertwined with infinity through concentric essence rings */
 '/essence/':'<g class="phSpin">'+ring(164,GOLD,'',1.6)+'</g><g class="phSpinR">'+ring(126,ROY)+ring(88,WINE)+'</g>'+
   '<path class="phDash" d="M52 322 C130 250 96 150 200 200 C304 250 270 150 348 78" fill="none" stroke="'+GOLD+'" stroke-width="3.2" stroke-linecap="round"/>'+
   node(52,322,7,WINE)+node(348,78,7,ROY,1.2)+
   '<circle class="phPulse" cx="200" cy="200" r="30" fill="'+CH+'"/><circle cx="200" cy="200" r="14" fill="#F8FAFC"/>'+
   '<text x="200" y="209" text-anchor="middle" font-size="26" fill="'+INK+'" font-weight="800">λ</text>',
 /* Connect: two signal arcs meeting, conversation nodes */
 '/connect/':'<g class="phFloat">'+
   '<path class="phDash" d="M92 268 A128 128 0 0 1 92 132" fill="none" stroke="'+ROY+'" stroke-width="3"/>'+
   '<path class="phDash" d="M308 132 A128 128 0 0 1 308 268" fill="none" stroke="'+WINE+'" stroke-width="3"/>'+
   '<path class="phDash" d="M122 244 A92 92 0 0 1 122 156 M278 156 A92 92 0 0 1 278 244" fill="none" stroke="'+GOLD+'" stroke-width="2.4"/>'+
   node(92,200,13,ROY)+node(308,200,13,WINE,.9)+
   '<circle class="phPulse" cx="200" cy="200" r="19" fill="'+CH+'"/><circle cx="200" cy="200" r="8.5" fill="#F8FAFC"/>'+
   node(200,84,6,GOLD,.5)+node(200,316,6,ROY,1.4)+'</g>',
 /* Intro page hero: Essence Wave Sigil with code brackets */
 '/intro/':'<g class="phSpin">'+ring(150,GOLD)+'</g>'+
   '<path d="M128 128 L76 200 L128 272 M272 128 L324 200 L272 272" fill="none" stroke="'+ROY+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+
   '<circle class="phPulse" cx="200" cy="200" r="24" fill="'+CH+'"/><circle cx="200" cy="200" r="11" fill="#F8FAFC"/>'+
   node(200,50,6,GOLD)+node(200,350,6,WINE,1.1)+node(50,200,5,ROY,.6)+node(350,200,5,GOLD,1.7)
 };
 var hero=document.querySelector('.orgHero');
 var art=ART[location.pathname];
 if(hero&&art&&!hero.querySelector('.pageHeroArt')){
   var d=document.createElement('div');d.className='pageHeroArt';d.setAttribute('aria-hidden','true');
   d.innerHTML='<svg viewBox="0 0 400 400">'+art+'</svg>';
   hero.appendChild(d);hero.classList.add('hasPageArt');
 }
 /* title animation: split h1 + division h2 words, reveal on view */
 function split(el){
   if(!el||el.dataset.tw)return; el.dataset.tw='1';
   var idx=0;
   (function walk(n){
     [...n.childNodes].forEach(function(c){
       if(c.nodeType===3){
         var frag=document.createDocumentFragment();
         c.textContent.split(/(\s+)/).forEach(function(w){
           if(!w)return;
           if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(' '));return}
           var s=document.createElement('span');s.className='tw';s.textContent=w;
           s.style.transitionDelay=(idx++*0.09)+'s';frag.appendChild(s);
         });
         n.replaceChild(frag,c);
       }else if(c.nodeType===1&&c.tagName!=='BR'){walk(c)}
     });
   })(el);
 }
 var titles=[];
 document.querySelectorAll('.orgHero h1').forEach(function(h){split(h);titles.push(h)});
 document.querySelectorAll('.orgDivision').forEach(function(sec){
   var h=sec.querySelector('h2'); if(h){split(h);titles.push(sec)}
 });
 if(reduce||!('IntersectionObserver' in window)){
   titles.forEach(function(t){t.classList.add('twIn')});
 }else{
   var io=new IntersectionObserver(function(es){
     es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('twIn');io.unobserve(e.target)}});
   },{threshold:.25});
   titles.forEach(function(t){io.observe(t)});
   setTimeout(function(){document.querySelectorAll('.orgHero h1').forEach(function(h){h.classList.add('twIn')})},350);
 }
 /* intro background: agent-orbit constellation (distinct from site neural mesh) */
 var gate=document.getElementById('gate');
 if(gate&&!gate.querySelector('.aiOrbitBg')){
   var cv=document.createElement('canvas');cv.className='aiOrbitBg';cv.setAttribute('aria-hidden','true');
   var inner=gate.querySelector('.fxInner');gate.insertBefore(cv,inner||null);
   var ctx=cv.getContext('2d'),W=0,H=0,raf=0,running=true,t=Math.random()*10;
   var COLS=['36,63,94','200,162,106','94,35,38'];
   var orbits=[
     {rx:.42,ry:.20,tilt:-.32,sp:.055,n:9},
     {rx:.34,ry:.30,tilt:.24,sp:-.04,n:7},
     {rx:.50,ry:.36,tilt:-.12,sp:.028,n:11},
     {rx:.24,ry:.14,tilt:.5,sp:-.075,n:5}
   ];
   var agents=[];
   orbits.forEach(function(o,oi){
     for(var i=0;i<o.n;i++)agents.push({o:o,ph:(i/o.n)*6.283+oi*1.3,col:COLS[(i+oi)%3],r:1.6+((i*7+oi*3)%3),hub:i===0});
   });
   var pulses=[];
   function resize(){
     var r=cv.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5);
     W=Math.max(1,r.width);H=Math.max(1,r.height);
     cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
   }
   function pos(a){
     var o=a.o,ang=a.ph+t*o.sp*6.283;
     var x=Math.cos(ang)*o.rx*Math.min(W,1200),y=Math.sin(ang)*o.ry*H;
     var ct=Math.cos(o.tilt),st=Math.sin(o.tilt);
     return {x:W/2+x*ct-y*st,y:H*0.46+x*st+y*ct,depth:(Math.sin(ang)+1)/2};
   }
   function frame(){
     if(!running)return;
     t+=.016;ctx.clearRect(0,0,W,H);
     var cx=W/2,cy=H*0.46;
     /* faint orbit paths */
     orbits.forEach(function(o,oi){
       ctx.save();ctx.translate(cx,cy);ctx.rotate(o.tilt);
       ctx.strokeStyle='rgba('+(oi%2?'200,162,106':'36,63,94')+',.16)';
       ctx.lineWidth=1;ctx.setLineDash([2,7]);ctx.lineDashOffset=-t*14*(oi%2?-1:1);
       ctx.beginPath();ctx.ellipse(0,0,o.rx*Math.min(W,1200),o.ry*H,0,0,6.283);ctx.stroke();
       ctx.restore();
     });
     ctx.setLineDash([]);
     /* links from agents to centre essence */
     var pts=agents.map(pos);
     pts.forEach(function(p,i){
       var a=agents[i];
       if(a.hub){
         ctx.strokeStyle='rgba('+a.col+',.20)';ctx.lineWidth=1;
         ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(p.x,p.y);ctx.stroke();
       }
     });
     /* pulses travelling inward to the essence */
     if(Math.random()<.10&&pulses.length<14){
       var i=(Math.random()*agents.length)|0;
       pulses.push({p:0,sp:.008+Math.random()*.01,from:pts[i],col:agents[i].col});
     }
     for(var i=pulses.length-1;i>=0;i--){var pu=pulses[i];pu.p+=pu.sp;
       if(pu.p>=1){pulses.splice(i,1);continue}
       var e=pu.p*pu.p*(3-2*pu.p);
       var x=pu.from.x+(cx-pu.from.x)*e,y=pu.from.y+(cy-pu.from.y)*e;
       var fade=Math.sin(pu.p*Math.PI);
       var g=ctx.createRadialGradient(x,y,0,x,y,11);
       g.addColorStop(0,'rgba('+pu.col+','+(.9*fade)+')');g.addColorStop(1,'rgba('+pu.col+',0)');
       ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,11,0,6.283);ctx.fill();
     }
     /* agents on orbits, depth-scaled */
     pts.forEach(function(p,i){
       var a=agents[i],r=a.r*(0.65+p.depth*0.8),al=.35+p.depth*.6;
       if(a.hub){
         var hg=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,18);
         hg.addColorStop(0,'rgba('+a.col+',.34)');hg.addColorStop(1,'rgba('+a.col+',0)');
         ctx.fillStyle=hg;ctx.beginPath();ctx.arc(p.x,p.y,18,0,6.283);ctx.fill();
       }
       ctx.fillStyle='rgba('+a.col+','+al.toFixed(3)+')';
       ctx.beginPath();ctx.arc(p.x,p.y,r,0,6.283);ctx.fill();
     });
     /* breathing essence core glow */
     var br=.8+.2*Math.sin(t*1.6);
     var cg=ctx.createRadialGradient(cx,cy,0,cx,cy,190*br);
     cg.addColorStop(0,'rgba(227,201,143,.30)');cg.addColorStop(1,'rgba(227,201,143,0)');
     ctx.fillStyle=cg;ctx.beginPath();ctx.arc(cx,cy,190*br,0,6.283);ctx.fill();
     if(!reduce)raf=requestAnimationFrame(frame);
   }
   resize();frame();
   var rto;addEventListener('resize',function(){clearTimeout(rto);rto=setTimeout(function(){resize();if(reduce)frame()},180)});
   document.addEventListener('visibilitychange',function(){
     if(document.hidden){running=false;cancelAnimationFrame(raf)}
     else if(!reduce&&cv.isConnected){running=true;raf=requestAnimationFrame(frame)}
   });
   new MutationObserver(function(){if(!gate.isConnected){running=false;cancelAnimationFrame(raf)}})
     .observe(document.body,{childList:true});
 }
})();
/* heroes8-end */

/* ===== motion22: creative hero, projects rail + indexes ===== */
(function(){
 var hero=document.querySelector('.orgHero');
 if(hero&&location.pathname==='/'&&!hero.querySelector('.heroCreative')){
  var d=document.createElement('div');d.className='heroCreative';d.setAttribute('aria-hidden','true');
  d.innerHTML='<svg viewBox="0 0 400 400"><defs><radialGradient id="hcCore"><stop offset="0" stop-color="#F8FAFC"/><stop offset=".55" stop-color="#E3C98F"/><stop offset="1" stop-color="#C2A164" stop-opacity=".15"/></radialGradient></defs>'
  +'<g class="hcSpin"><circle cx="200" cy="200" r="158" fill="none" stroke="#3E6D9C" stroke-width="1.6" stroke-dasharray="3 11" opacity=".65"/><circle cx="200" cy="42" r="8" fill="#C2A164"/><circle cx="337" cy="279" r="7" fill="#335E84"/><circle cx="63" cy="279" r="7" fill="#3E6D9C"/></g>'
  +'<g class="hcSpinR"><circle cx="200" cy="200" r="116" fill="none" stroke="#C2A164" stroke-width="1.8" stroke-dasharray="4 9" opacity=".8"/><circle cx="316" cy="200" r="6" fill="#3E6D9C"/><circle cx="84" cy="200" r="6" fill="#C2A164"/></g>'
  +'<path class="hcDash" d="M62 292 C130 196 118 104 200 200 C282 296 270 104 338 108" fill="none" stroke="#335E84" stroke-width="3" stroke-linecap="round" opacity=".72"/>'
  +'<path class="hcDash" d="M54 150 C138 226 262 174 346 250" fill="none" stroke="#3E6D9C" stroke-width="2.4" stroke-linecap="round" opacity=".62"/>'
  +'<circle cx="200" cy="200" r="58" fill="url(#hcCore)"/><circle cx="200" cy="200" r="27" fill="#F8FAFC" opacity=".92"/>'
  +'<text x="200" y="216" text-anchor="middle" font-size="42" font-weight="800" fill="#1B2A3A">λ</text>'
  +'<circle class="hcNode" cx="116" cy="104" r="6" fill="#C2A164"/><circle class="hcNode" cx="292" cy="92" r="5" fill="#335E84" style="animation-delay:.8s"/><circle class="hcNode" cx="318" cy="302" r="6" fill="#3E6D9C" style="animation-delay:1.5s"/><circle class="hcNode" cx="88" cy="318" r="5" fill="#C2A164" style="animation-delay:2.1s"/></svg>'
  +'<span class="heroChip c1">AI CORE</span><span class="heroChip c2">PROJECTS</span><span class="heroChip c3">ESSENCE</span>';
  hero.appendChild(d);
 }
 if(location.pathname==='/projects/'){
  var map=document.querySelector('.orgMap');
  if(map&&!document.querySelector('.projRail')){
   var rail=document.createElement('nav');rail.className='projRail';rail.setAttribute('aria-label','Project categories');
   rail.innerHTML='<a href="#tools-repositories">Tools & Repositories</a><a href="#websites-platforms">Websites & Platforms</a><a href="#publications">Publications</a><a href="#in-formation">In Formation</a>';
   map.insertAdjacentElement('afterend',rail);
  }
  var n=0;
  document.querySelectorAll('.orgCard .orgCardImg').forEach(function(img){
   var card=img.closest('.orgCard');if(!card||card.querySelector('.projIndex'))return;n++;
   var b=document.createElement('span');b.className='projIndex';b.textContent=String(n).padStart(2,'0');card.appendChild(b);
  });
 }
})();
/* motion22-end */

/* world24-prefetch: warm next page before click */
(function(){var seen={};function warm(a){try{var u=new URL(a.href,location.href);if(u.origin!==location.origin||seen[u.pathname])return;seen[u.pathname]=1;var l=document.createElement('link');l.rel='prefetch';l.href=u.pathname;document.head.appendChild(l)}catch(e){}}
document.addEventListener('pointerover',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)warm(a)},{passive:true});
document.addEventListener('touchstart',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)warm(a)},{passive:true});})();

/* global26: smart layer (intro page untouched) */
(function(){if(location.pathname.indexOf('/intro')===0)return;document.body.classList.add('global26');
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(function(el){if(io)io.observe(el);else el.classList.add('in');});
var cio=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var end=+e.target.dataset.count,t0=null;function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1100,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);});},{threshold:.4}):null;
document.querySelectorAll('[data-count]').forEach(function(el){if(cio)cio.observe(el);else el.textContent=el.dataset.count;});
})();
/* global26-end */
