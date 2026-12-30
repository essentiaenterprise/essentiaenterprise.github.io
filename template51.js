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
 function enter(){gate.classList.add('hide');try{sessionStorage.setItem('essentia51','1')}catch(e){}
  setTimeout(function(){gate.remove()},700)}
 var btn=document.getElementById('enterBtn'),inp=document.getElementById('gateInput'),hint=document.getElementById('gateHint');
 if(btn)btn.addEventListener('click',enter);
 if(inp)inp.addEventListener('keydown',function(e){if(e.key==='Enter'){
   if(inp.value.trim().toUpperCase()==='ESSENCE'||inp.value.trim()==='')enter();
   else if(hint)hint.textContent='Type ESSENCE exactly, or tap Enter with essence.'}});
 gate.querySelectorAll('.gateDoors a').forEach(function(a){a.addEventListener('click',function(){try{sessionStorage.setItem('essentia51','1')}catch(e){}})});
 try{if(sessionStorage.getItem('essentia51')==='1'&&location.pathname!=='/intro/')gate.remove()}catch(e){}
}
})();
