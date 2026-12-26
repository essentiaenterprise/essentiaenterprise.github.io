
// intro once per session
(function(){var i=document.getElementById('intro');if(!i)return;
 if(sessionStorage.getItem('essentia-intro')){i.remove();return;}
 sessionStorage.setItem('essentia-intro','1');
 var done=function(){i.classList.add('done');setTimeout(function(){i.remove()},800)};
 setTimeout(done,2400);document.getElementById('skip').onclick=done;})();
// pages menu
(function(){var p=document.querySelector('.pagesbtn');if(!p)return;
 p.querySelector('button').onclick=function(e){e.stopPropagation();p.classList.toggle('open')};
 document.onclick=function(){p.classList.remove('open')};})();
// page transitions
document.querySelectorAll('a[href$=".html"],a[href="index.html"]').forEach(function(a){
 a.addEventListener('click',function(e){var h=a.getAttribute('href');
  if(h===location.pathname.split('/').pop())return;
  e.preventDefault();var w=document.getElementById('wipe');w.classList.add('go');
  setTimeout(function(){location.href=h},560);});});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
// counters
document.querySelectorAll('[data-count]').forEach(function(el){
 var target=+el.dataset.count,suf=el.dataset.suffix||'';
 var cio=new IntersectionObserver(function(es){if(!es[0].isIntersecting)return;cio.disconnect();
  var t0=performance.now();(function tick(t){var p=Math.min((t-t0)/1400,1);
   el.textContent=Math.round(target*(1-Math.pow(1-p,3)))+suf;
   if(p<1)requestAnimationFrame(tick)})(t0);},{threshold:.4});cio.observe(el);});
// tilt visual
(function(){var v=document.querySelector('.visual');if(!v)return;
 v.parentElement.addEventListener('pointermove',function(e){var r=v.getBoundingClientRect();
  var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  v.style.transform='perspective(1100px) rotateY('+(x*7)+'deg) rotateX('+(-y*7)+'deg)'});
 v.parentElement.addEventListener('pointerleave',function(){v.style.transform=''});})();
// background particles
(function(){var c=document.getElementById('bgcanvas');if(!c)return;var x=c.getContext('2d'),W,H,ps=[];
 function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
 var cols=['11,92,173','27,127,224','201,168,106','180,35,42'];
 for(var i=0;i<55;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.2+.6,s:Math.random()*.35+.1,c:cols[i%4],o:Math.random()*.35+.12});
 (function loop(){x.clearRect(0,0,W,H);ps.forEach(function(p){p.y-=p.s;if(p.y<-6){p.y=H+6;p.x=Math.random()*W}
  x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle='rgba('+p.c+','+p.o+')';x.fill()});
  requestAnimationFrame(loop)})();})();
// 3D core: rotating point sphere + orbit rings
(function(){var c=document.getElementById('core');if(!c)return;var x=c.getContext('2d');
 var pts=[];for(var i=0;i<340;i++){var th=Math.acos(2*Math.random()-1),ph=Math.random()*Math.PI*2;
  pts.push({x:Math.sin(th)*Math.cos(ph),y:Math.cos(th),z:Math.sin(th)*Math.sin(ph)})}
 var t=0,mx=0,my=0;
 c.parentElement.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();
  mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});
 (function loop(){t+=.008;var W=c.width=c.offsetWidth*2,H=c.height=c.offsetHeight*2;
  x.clearRect(0,0,W,H);var cx=W/2,cy=H/2,R=Math.min(W,H)*.33;
  var ay=t+mx*1.4,ax=.42+my*.9;
  // rings
  [[1.12,'rgba(11,92,173,.35)',.5],[1.26,'rgba(201,168,106,.45)',-.35],[1.40,'rgba(180,35,42,.28)',.9]].forEach(function(rg,k){
   x.beginPath();
   for(var a=0;a<=Math.PI*2+.05;a+=.05){var px=Math.cos(a+t*(k%2?-.6:.6))*R*rg[0],pz=Math.sin(a+t*(k%2?-.6:.6))*R*rg[0];
    var py=pz*Math.sin(rg[2]);pz*=Math.cos(rg[2]);
    var sx=cx+px,sy=cy+py; a===0?x.moveTo(sx,sy):x.lineTo(sx,sy)}
   x.strokeStyle=rg[1];x.lineWidth=2.4;x.stroke();
   var oa=t*1.6+k*2.1,ox=Math.cos(oa)*R*rg[0],oz=Math.sin(oa)*R*rg[0];
   x.beginPath();x.arc(cx+ox,cy+oz*Math.sin(rg[2]),7,0,7);
   x.fillStyle=['#0b5cad','#c9a86a','#b4232a'][k];x.fill();});
  // sphere points
  pts.forEach(function(p){
   var x1=p.x*Math.cos(ay)+p.z*Math.sin(ay),z1=-p.x*Math.sin(ay)+p.z*Math.cos(ay);
   var y1=p.y*Math.cos(ax)-z1*Math.sin(ax),z2=p.y*Math.sin(ax)+z1*Math.cos(ax);
   var s=1/(1.6-z2*.55),sx=cx+x1*R*s,sy=cy+y1*R*s;
   x.beginPath();x.arc(sx,sy,Math.max(1.1,3.1*s),0,7);
   x.fillStyle=z2>0?'rgba(11,92,173,'+(.35+z2*.55)+')':'rgba(120,160,205,.30)';x.fill();});
  requestAnimationFrame(loop)})();})();
document.getElementById('yr').textContent=new Date().getFullYear();
