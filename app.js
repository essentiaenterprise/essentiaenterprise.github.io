(function(){
"use strict";
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* intro once per session */
var intro=document.getElementById('intro');
function endIntro(){ if(!intro) return; intro.classList.add('done'); setTimeout(function(){intro.remove();},1200); try{sessionStorage.setItem('essentia-intro','1');}catch(e){} }
if(intro){
  var seen=false; try{seen=sessionStorage.getItem('essentia-intro')==='1';}catch(e){}
  if(seen||reduced){ intro.remove(); }
  else{ setTimeout(endIntro,2400); var sk=document.getElementById('skip'); if(sk) sk.addEventListener('click',endIntro); }
}
/* progress */
var prog=document.getElementById('progress');
addEventListener('scroll',function(){var h=document.documentElement;var p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.width=(p*100)+'%';},{passive:true});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
/* counters */
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
 var end=parseFloat(e.target.dataset.count),dec=(e.target.dataset.count.indexOf('.')>-1)?1:0,t0=performance.now();
 (function tick(t){var p=Math.min(1,(t-t0)/1600);p=1-Math.pow(1-p,3);e.target.textContent=(end*p).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');if(p<1)requestAnimationFrame(tick);})(t0);
});},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});
/* pages overlay */
var ov=document.getElementById('overlay'),pb=document.getElementById('pagesBtn');
if(pb&&ov){pb.addEventListener('click',function(){ov.classList.add('open');});
 ov.querySelector('.close').addEventListener('click',function(){ov.classList.remove('open');});
 addEventListener('keydown',function(e){if(e.key==='Escape')ov.classList.remove('open');});}
/* page transitions */
var wipe=document.getElementById('wipe');
document.querySelectorAll('a[href$=".html"],a[href="index.html"]').forEach(function(a){
 a.addEventListener('click',function(ev){
  var href=a.getAttribute('href');
  if(reduced||ev.metaKey||ev.ctrlKey||href===location.pathname.split('/').pop())return;
  ev.preventDefault(); if(ov)ov.classList.remove('open');
  wipe.classList.remove('out'); wipe.classList.add('go');
  setTimeout(function(){location.href=href;},620);
 });
});
addEventListener('pageshow',function(){wipe.classList.remove('go');wipe.classList.add('out');setTimeout(function(){wipe.classList.remove('out');},700);});
/* card tilt */
if(matchMedia('(pointer:fine)').matches&&!reduced){
 document.querySelectorAll('.card').forEach(function(c){
  c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();
   var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform='translateY(-9px) rotateY('+(x*9)+'deg) rotateX('+(-y*9)+'deg)';});
  c.addEventListener('pointerleave',function(){c.style.transform='';});
 });
}
/* animated background: aurora waves + rising motes (navy / crimson / pale gold only) */
var bg=document.getElementById('bg');
if(bg&&!reduced){
 var bx=bg.getContext('2d'),W,H,motes=[],t=0;
 function size(){W=bg.width=innerWidth;H=bg.height=innerHeight;}
 size();addEventListener('resize',size);
 var N=innerWidth<760?46:90;
 for(var i=0;i<N;i++)motes.push({x:Math.random(),y:Math.random(),r:Math.random()*1.9+.5,s:Math.random()*.00045+.00014,ph:Math.random()*6.28,g:Math.random()<.72});
 (function draw(){
  t+=.008;bx.clearRect(0,0,W,H);
  for(var k=0;k<3;k++){
   bx.beginPath();
   for(var x=0;x<=W;x+=14){
    var y=H*(.72+k*.11)+Math.sin(x*.0022+t*(1+k*.35)+k*2.1)*46+Math.sin(x*.005-t*.7+k)*18;
    x===0?bx.moveTo(x,y):bx.lineTo(x,y);
   }
   var cols=['rgba(179,15,43,0.20)','rgba(201,168,106,0.16)','rgba(24,84,140,0.22)'];
   bx.strokeStyle=cols[k];bx.lineWidth=1.6;bx.shadowBlur=18;bx.shadowColor=cols[k];bx.stroke();bx.shadowBlur=0;
  }
  motes.forEach(function(m){
   m.y-=m.s;if(m.y<-.02){m.y=1.02;m.x=Math.random();}
   var tw=.35+.65*Math.abs(Math.sin(t*2+m.ph));
   bx.beginPath();bx.arc(m.x*W+Math.sin(t+m.ph)*14,m.y*H,m.r,0,6.29);
   bx.fillStyle=m.g?'rgba(239,217,167,'+(.55*tw)+')':'rgba(232,50,74,'+(.5*tw)+')';bx.fill();
  });
  requestAnimationFrame(draw);
 })();
}
/* 3D core: particle sphere + orbital rings */
var core=document.getElementById('core');
if(core){
 var cx=core.getContext('2d'),pts=[],mx=0,my=0,tx=0,ty=0,ct=0;
 var NP=innerWidth<760?340:620;
 for(var i=0;i<NP;i++){var th=Math.acos(2*Math.random()-1),ph=Math.random()*6.283;
  pts.push({x:Math.sin(th)*Math.cos(ph),y:Math.cos(th),z:Math.sin(th)*Math.sin(ph),g:Math.random()<.7});}
 function csize(){var r=core.parentElement.getBoundingClientRect();core.width=r.width*2;core.height=r.height*2;}
 csize();addEventListener('resize',csize);
 core.parentElement.addEventListener('pointermove',function(e){var r=core.parentElement.getBoundingClientRect();
  tx=((e.clientX-r.left)/r.width-.5)*.9;ty=((e.clientY-r.top)/r.height-.5)*.7;});
 (function drawCore(){
  ct+=reduced?0:.005;mx+=(tx-mx)*.045;my+=(ty-my)*.045;
  var W=core.width,H=core.height,R=Math.min(W,H)*.40,cxp=W/2,cyp=H/2;
  cx.clearRect(0,0,W,H);
  var ay=ct+mx,ax=.42+my,cy=Math.cos(ay),sy=Math.sin(ay),cax=Math.cos(ax),sax=Math.sin(ax);
  /* rings */
  [[1.22,.5,'rgba(201,168,106,0.55)'],[1.36,-.35,'rgba(232,50,74,0.45)'],[1.08,.9,'rgba(239,217,167,0.35)']].forEach(function(rg,ri){
   cx.beginPath();
   for(var a=0;a<=6.29;a+=.05){
    var px=Math.cos(a)*rg[0],pz=Math.sin(a)*rg[0],py=Math.sin(a+ct*(1+ri*.4))*rg[1]*.28;
    var x1=px*cy+pz*sy,z1=-px*sy+pz*cy,y1=py*cax-z1*sax,z2=py*sax+z1*cax;
    var s=1/(1+z2*.22),X=cxp+x1*R*s,Y=cyp+y1*R*s;
    a===0?cx.moveTo(X,Y):cx.lineTo(X,Y);
   }
   cx.strokeStyle=rg[2];cx.lineWidth=2.2;cx.shadowBlur=16;cx.shadowColor=rg[2];cx.stroke();cx.shadowBlur=0;
   var la=ct*(1.4+ri*.5)+ri*2.2,lpx=Math.cos(la)*rg[0],lpz=Math.sin(la)*rg[0],lpy=Math.sin(la+ct)*rg[1]*.28;
   var lx1=lpx*cy+lpz*sy,lz1=-lpx*sy+lpz*cy,ly1=lpy*cax-lz1*sax,lz2=lpy*sax+lz1*cax,ls=1/(1+lz2*.22);
   cx.beginPath();cx.arc(cxp+lx1*R*ls,cyp+ly1*R*ls,5.5,0,6.29);
   cx.fillStyle=ri===1?'rgba(232,50,74,0.95)':'rgba(239,217,167,0.95)';
   cx.shadowBlur=26;cx.shadowColor=cx.fillStyle;cx.fill();cx.shadowBlur=0;
  });
  /* sphere points, depth sorted lightly */
  var proj=pts.map(function(p){
   var x1=p.x*cy+p.z*sy,z1=-p.x*sy+p.z*cy,y1=p.y*cax-z1*sax,z2=p.y*sax+z1*cax;
   var s=1/(1+z2*.22);return{x:cxp+x1*R*s,y:cyp+y1*R*s,z:z2,g:p.g,s:s};
  }).sort(function(a,b){return b.z-a.z;});
  proj.forEach(function(p){
   var depth=(1-p.z)/2;
   cx.beginPath();cx.arc(p.x,p.y,(1.1+depth*2.4)*p.s,0,6.29);
   cx.fillStyle=p.g?'rgba(239,217,167,'+(.18+depth*.75)+')':'rgba(232,50,74,'+(.16+depth*.7)+')';cx.fill();
  });
  if(!reduced)requestAnimationFrame(drawCore);
 })();
}
})();
