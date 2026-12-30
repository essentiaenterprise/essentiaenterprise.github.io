(function(){
"use strict";
var yr=document.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();
// burger
var burger=document.getElementById('burger'),mnav=document.getElementById('mobileNav');
if(burger&&mnav)burger.addEventListener('click',function(){var o=mnav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
// bars
var bars=document.getElementById('bars');
if(bars){var h='';for(var i=0;i<36;i++)h+='<i style="animation-delay:'+((i%9)*0.13)+'s;animation-duration:'+(1.1+(i%5)*0.22)+'s"></i>';bars.innerHTML=h}
// typing
var t=document.getElementById('typed');
if(t){var phrases=['Ask Essentia anything…','Where is intelligence going?','Show me the six doors.','What do you believe?','Type ESSENCE to enter.'];
var pi=0,ci=0,del=false;
(function type(){var s=phrases[pi];t.textContent=s.slice(0,ci);
 if(!del){ci++;if(ci>s.length){del=true;return setTimeout(type,1500)}}
 else{ci--;if(ci===0){del=false;pi=(pi+1)%phrases.length}}
 setTimeout(type,del?26:58)})()}
// counters
document.querySelectorAll('[data-count]').forEach(function(el){var end=+el.dataset.count,v=0;
 function step(){v+=Math.max(1,Math.ceil(end/46));if(v>=end)v=end;el.textContent=v;if(v<end)requestAnimationFrame(step)}step()});
// reveal
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.08});
document.querySelectorAll('.reveal,.orgDivision').forEach(function(el){el.classList.add('reveal');io.observe(el)})}
// neural canvas
var cv=document.getElementById('net');
if(cv){var ctx=cv.getContext('2d'),W,H,pts=[],run=true;
 function size(){var r=cv.parentElement.getBoundingClientRect();W=cv.width=r.width*2;H=cv.height=r.height*2;
  pts=[];for(var i=0;i<52;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.55,vy:(Math.random()-.5)*.55,r:1.6+Math.random()*2.6,g:Math.random()<.22})}
 size();addEventListener('resize',size);
 if('IntersectionObserver' in window)new IntersectionObserver(function(es){run=es[0].isIntersecting}).observe(cv);
 (function draw(){requestAnimationFrame(draw);if(!run)return;ctx.clearRect(0,0,W,H);
  var i,j,a,b,dx,dy,d;
  for(i=0;i<pts.length;i++){a=pts[i];a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
  for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++){a=pts[i];b=pts[j];dx=a.x-b.x;dy=a.y-b.y;d=dx*dx+dy*dy;
   if(d<26000){ctx.strokeStyle='rgba(62,109,156,'+(.34*(1-d/26000))+')';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  for(i=0;i<pts.length;i++){a=pts[i];ctx.fillStyle=a.g?'#C2A164':'#3E6D9C';ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,7);ctx.fill()}
 })()}
// gate with fast scramble, settles once
var gate=document.getElementById('gate');
if(gate){
 var word=document.getElementById('gateWord'),target='EΣΣΞNTIλ',chars='ΣΞλ01<>/\\#*+=ABCXYZ';
 var frame=0,total=42;
 function render(s){word.innerHTML=s.replace(/λ$/,'<span class="lam">λ</span>')}
 (function scramble(){frame++;var settled=Math.floor(frame/total*target.length),out='';
  for(var i=0;i<target.length;i++)out+=i<settled?target[i]:chars[Math.floor(Math.random()*chars.length)];
  render(out);if(frame<total)setTimeout(scramble,45);else render(target)})();
 function enter(){gate.classList.add('hide');try{localStorage.setItem('essentia-entered','1')}catch(e){}
  setTimeout(function(){gate.remove()},700)}
 var btn=document.getElementById('enterBtn'),inp=document.getElementById('gateInput'),hint=document.getElementById('gateHint');
 if(btn)btn.addEventListener('click',enter);
 if(inp)inp.addEventListener('keydown',function(e){if(e.key==='Enter'){
   if(inp.value.trim().toUpperCase()==='ESSENCE'||inp.value.trim()==='')enter();
   else if(hint)hint.textContent='Type ESSENCE exactly, or tap Enter with essence.'}});
 gate.querySelectorAll('.gateDoors a').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('essentia-entered','1')}catch(e){}})});
 try{if(localStorage.getItem('essentia-entered')==='1'&&location.pathname!=='/intro/')gate.remove()}catch(e){}
}
})();

// ===== template52 animated background + topic scenes =====
(function(){
"use strict";
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// background moving lines removed at Badr order (template54)
var bg=document.getElementById('bg52');if(bg)bg.remove();
// topic scenes
document.querySelectorAll('canvas[data-scene]').forEach(function(cv){
 var type=cv.dataset.scene,ctx=cv.getContext('2d'),W,H,run=true,t=Math.random()*10;
 function size(){var r=cv.getBoundingClientRect();W=cv.width=Math.max(50,r.width*1.6);H=cv.height=Math.max(50,r.height*1.6);}
 size();addEventListener('resize',size);
 if('IntersectionObserver' in window)new IntersectionObserver(function(e){run=e[0].isIntersecting}).observe(cv);
 var nodes=[];for(var i=0;i<26;i++)nodes.push({x:Math.random(),y:Math.random(),p:Math.random()*7});
 (function draw(){requestAnimationFrame(draw);if(!run)return;t+=.016;ctx.clearRect(0,0,W,H);
  var cx=W/2,cy=H/2,S='#3E6D9C',G='#C2A164',i,a,r;
  if(type==='neural'){nodes.forEach(function(n,j){var x=n.x*W,y=n.y*H+Math.sin(t+n.p)*6;
    nodes.forEach(function(m,k){if(k>j){var dx=x-m.x*W,dy=y-(m.y*H+Math.sin(t+m.p)*6),d=dx*dx+dy*dy;
     if(d<W*W*.045){ctx.strokeStyle='rgba(62,109,156,'+(.4*(1-d/(W*W*.045)))+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(m.x*W,m.y*H+Math.sin(t+m.p)*6);ctx.stroke();}}});
    ctx.fillStyle=j%5?'#3E6D9C':G;ctx.beginPath();ctx.arc(x,y,2.6+Math.sin(t*2+n.p),0,7);ctx.fill();});
   ctx.strokeStyle=G;ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,26+Math.sin(t*2)*4,0,7);ctx.stroke();}
  else if(type==='radar'){for(i=1;i<4;i++){ctx.strokeStyle='rgba(62,109,156,.35)';ctx.beginPath();ctx.arc(cx,cy,i*Math.min(W,H)*.16,0,7);ctx.stroke();}
   a=t*.9;var gr=ctx.createConicGradient?null:null;ctx.strokeStyle=G;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx,cy);
   ctx.lineTo(cx+Math.cos(a)*Math.min(W,H)*.48,cy+Math.sin(a)*Math.min(W,H)*.48);ctx.stroke();
   for(i=0;i<7;i++){var aa=i*2.4,rr=(.18+(i%3)*.13)*Math.min(W,H);var al=.35+.65*Math.abs(Math.sin(t*1.4+i));
    ctx.fillStyle='rgba(194,161,100,'+al+')';ctx.beginPath();ctx.arc(cx+Math.cos(aa)*rr,cy+Math.sin(aa)*rr,4,0,7);ctx.fill();}}
  else if(type==='gears'){for(i=0;i<3;i++){var gx=W*(.3+i*.2),gy=cy+(i%2?-14:14),gr2=30-i*5,rot=t*(i%2?-.7:.7);
    ctx.save();ctx.translate(gx,gy);ctx.rotate(rot);ctx.strokeStyle=i===1?G:S;ctx.lineWidth=5;
    for(var k=0;k<8;k++){ctx.rotate(Math.PI/4);ctx.beginPath();ctx.moveTo(gr2,0);ctx.lineTo(gr2+11,0);ctx.stroke();}
    ctx.beginPath();ctx.arc(0,0,gr2,0,7);ctx.stroke();ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.stroke();ctx.restore();}}
  else if(type==='chart'){ctx.strokeStyle='rgba(62,109,156,.25)';for(i=1;i<4;i++){ctx.beginPath();ctx.moveTo(0,H*i/4);ctx.lineTo(W,H*i/4);ctx.stroke();}
   ctx.beginPath();for(i=0;i<=40;i++){var x=W*i/40,y=H*.78-(i/40)*H*.5+Math.sin(i*.55+t*2)*10;i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}
   ctx.strokeStyle=S;ctx.lineWidth=3.4;ctx.stroke();
   for(i=0;i<6;i++){var bx=W*(.1+i*.16),bh=H*(.24+.1*Math.sin(t*1.6+i*1.3)+i*.05);
    ctx.fillStyle=i%2?'rgba(194,161,100,.75)':'rgba(62,109,156,.65)';ctx.fillRect(bx,H-bh,16,bh);}}
  else if(type==='rings'){for(i=0;i<4;i++){r=(24+i*20)+Math.sin(t*1.8-i)*4;
    ctx.strokeStyle=i%2?'rgba(194,161,100,.8)':'rgba(62,109,156,.55)';ctx.lineWidth=2.4;
    ctx.beginPath();ctx.ellipse(cx,cy,r*1.7,r*.72,t*.12*(i%2?1:-1),0,7);ctx.stroke();}
   ctx.fillStyle=G;ctx.beginPath();ctx.arc(cx,cy,7+Math.sin(t*2.4)*2,0,7);ctx.fill();}
  else{for(i=0;i<4;i++){r=((t*36+i*34)%150);ctx.strokeStyle='rgba(62,109,156,'+(.65*(1-r/150))+')';ctx.lineWidth=2.6;
    ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();}
   ctx.fillStyle=G;ctx.beginPath();ctx.arc(cx,cy,8,0,7);ctx.fill();
   ctx.strokeStyle=S;ctx.beginPath();ctx.moveTo(cx-W*.34,cy);ctx.lineTo(cx+W*.34,cy);ctx.stroke();}
 })();
});
})();

// ===== template55: transitions + scrollspy + preload =====
(function(){
"use strict";
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fade=document.getElementById('pageFade');
// smooth page transitions on internal links
if(fade&&!reduced){
 document.addEventListener('click',function(e){
  var a=e.target.closest?e.target.closest('a[href]'):null;if(!a)return;
  var href=a.getAttribute('href');
  if(!href||href[0]==='#'||a.target==='_blank'||e.metaKey||e.ctrlKey||e.shiftKey)return;
  var url;try{url=new URL(href,location.href)}catch(err){return}
  if(url.origin!==location.origin||url.pathname===location.pathname)return;
  e.preventDefault();fade.classList.add('show');
  setTimeout(function(){location.href=url.href},400);
 });
 // preload on hover/touch
 var seen={};
 function preload(a){var h=a.getAttribute('href');if(!h||h[0]==='#'||seen[h])return;seen[h]=1;
  var l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.appendChild(l)}
 document.addEventListener('mouseover',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)preload(a)});
 document.addEventListener('touchstart',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)preload(a)},{passive:true});
}
// on-this-page timeline: dots + titles, glow on reach (template57)
var links=[].slice.call(document.querySelectorAll('.onpageRow a'));
links.forEach(function(a){
 if(!a.querySelector('.tlDot')){
  var title=a.textContent.trim();a.textContent='';
  var dot=document.createElement('i');dot.className='tlDot';dot.setAttribute('aria-hidden','true');
  var lab=document.createElement('span');lab.className='tlTitle';lab.textContent=title;
  a.appendChild(dot);a.appendChild(lab);a.title=title;
 }});
function tlActivate(act){
 var idx=links.indexOf(act),row=act.parentElement;
 links.forEach(function(a,i){a.classList.toggle('active',i===idx);a.classList.toggle('done',i<idx)});
 row.style.setProperty('--tlp',Math.max(0,act.offsetTop+act.offsetHeight/2-14)+'px');
 var now=document.querySelector('.tlNow');
 if(!now&&links.length){now=document.createElement('div');now.className='tlNow';document.body.appendChild(now)}
 if(now){now.textContent=act.title||act.textContent.trim();now.classList.remove('show');void now.offsetWidth;now.classList.add('show')}
 row.scrollTo({top:act.offsetTop-(row.clientHeight-act.offsetHeight)/2,behavior:reduced?'auto':'smooth'});
}
// spaced prev/next links between sections (template58)
(function(){
 var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
 secs.forEach(function(sec,i){
  if(sec.querySelector(':scope > .secNav'))return;
  var nav=document.createElement('nav');nav.className='secNav';nav.setAttribute('aria-label','Section links');
  function mk(j,cls,lab){
   var a=document.createElement('a');a.className=cls;a.href='#'+secs[j].id;
   var t=links[j].title||links[j].textContent.trim();
   a.innerHTML=(cls==='prev'?'← ':'')+'<span><small>'+lab+'</small>'+t+'</span>'+(cls==='next'?' →':'');
   a.addEventListener('click',function(){tlActivate(links[j])});
   return a;
  }
  if(i>0)nav.appendChild(mk(i-1,'prev','PREVIOUS'));
  if(i<secs.length-1)nav.appendChild(mk(i+1,'next','NEXT'));
  if(nav.children.length)sec.appendChild(nav);
 });
})();
if(links.length){
 tlActivate(links[0]);
 links.forEach(function(a){a.addEventListener('click',function(){tlActivate(a)})});
}
if(links.length&&'IntersectionObserver' in window){
 var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
 var spy=new IntersectionObserver(function(es){
  es.forEach(function(en){if(en.isIntersecting&&map[en.target.id])tlActivate(map[en.target.id])});
 },{rootMargin:'-22% 0px -68% 0px'});
 links.forEach(function(a){var el=document.getElementById(a.getAttribute('href').slice(1));if(el)spy.observe(el)});
}
})();

// ===== template59: dots exactly beside each section, line on left =====
(function(){
"use strict";
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// remove any floating label pill from earlier templates — no labels above
document.querySelectorAll('.tlNow').forEach(function(e){e.remove()});
var content=document.querySelector('.content');
var links=[].slice.call(document.querySelectorAll('.onpageRow a'));
var secs=links.map(function(a){return document.getElementById(a.getAttribute('href').slice(1))}).filter(Boolean);
if(!content||!secs.length)return;
var line=document.createElement('div');line.className='secLine';line.setAttribute('aria-hidden','true');
var fill=document.createElement('div');fill.className='secLineFill';line.appendChild(fill);
content.appendChild(line);
var dots=secs.map(function(sec,i){
 var d=document.createElement('a');d.className='secDot';d.href='#'+sec.id;
 d.setAttribute('aria-label',links[i].textContent.trim());
 sec.appendChild(d);return d;
});
function place(){
 var cr=content.getBoundingClientRect(),sy=scrollY;
 var tops=secs.map(function(sec){
  var h=sec.querySelector('h2')||sec,hr=h.getBoundingClientRect();
  return hr.top+sy-(cr.top+sy)+hr.height/2;
 });
 dots.forEach(function(d,i){
  var sr=secs[i].getBoundingClientRect();
  d.style.top=(tops[i]-(sr.top+sy-(cr.top+sy)))+'px';
 });
 line.style.top=tops[0]+'px';
 line.style.height=(tops[tops.length-1]-tops[0])+'px';
 line._tops=tops;
}
function onScroll(){
 var cr=content.getBoundingClientRect(),probe=scrollY+innerHeight*.38-(cr.top+scrollY);
 var tops=line._tops||[],idx=0;
 tops.forEach(function(t,i){if(probe>=t)idx=i});
 dots.forEach(function(d,i){d.classList.toggle('active',i===idx);d.classList.toggle('done',i<idx)});
 fill.style.height=Math.max(0,Math.min(tops[tops.length-1]-tops[0],probe-tops[0]))+'px';
}
place();onScroll();
addEventListener('resize',function(){place();onScroll()});
addEventListener('scroll',onScroll,{passive:true});
addEventListener('load',function(){place();onScroll()});
setTimeout(function(){place();onScroll()},600);
})();
