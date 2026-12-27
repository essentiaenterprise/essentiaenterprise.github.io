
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
 var cols=['11,92,173','27,127,224','56,165,245','10,79,148'];
 for(var i=0;i<34;i++)ps.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.2+.6,s:Math.random()*.16+.05,c:cols[i%4],o:Math.random()*.22+.08});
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
  [[1.12,'rgba(11,92,173,.35)',.5],[1.26,'rgba(56,165,245,.45)',-.35],[1.40,'rgba(10,79,148,.30)',.9]].forEach(function(rg,k){
   x.beginPath();
   for(var a=0;a<=Math.PI*2+.05;a+=.05){var px=Math.cos(a+t*(k%2?-.6:.6))*R*rg[0],pz=Math.sin(a+t*(k%2?-.6:.6))*R*rg[0];
    var py=pz*Math.sin(rg[2]);pz*=Math.cos(rg[2]);
    var sx=cx+px,sy=cy+py; a===0?x.moveTo(sx,sy):x.lineTo(sx,sy)}
   x.strokeStyle=rg[1];x.lineWidth=2.4;x.stroke();
   var oa=t*1.6+k*2.1,ox=Math.cos(oa)*R*rg[0],oz=Math.sin(oa)*R*rg[0];
   x.beginPath();x.arc(cx+ox,cy+oz*Math.sin(rg[2]),7,0,7);
   x.fillStyle=['#0b5cad','#38a5f5','#0a4f94'][k];x.fill();});
  // sphere points
  pts.forEach(function(p){
   var x1=p.x*Math.cos(ay)+p.z*Math.sin(ay),z1=-p.x*Math.sin(ay)+p.z*Math.cos(ay);
   var y1=p.y*Math.cos(ax)-z1*Math.sin(ax),z2=p.y*Math.sin(ax)+z1*Math.cos(ax);
   var s=1/(1.6-z2*.55),sx=cx+x1*R*s,sy=cy+y1*R*s;
   x.beginPath();x.arc(sx,sy,Math.max(1.1,3.1*s),0,7);
   x.fillStyle=z2>0?'rgba(11,92,173,'+(.35+z2*.55)+')':'rgba(120,160,205,.30)';x.fill();});
  requestAnimationFrame(loop)})();})();

// animated visuals in every section / card / block (replaces plain icons)
(function(){
 function scene(v){
  // every visual is seeded uniquely: shape, geometry, palette order and motion differ per block
  var seed=(v+3)*37, rnd=function(n){seed=(seed*9301+49297)%233280;return seed/233280*n};
  var pal=['#0a2540','#0b5cad','#1b7fe0','#38a5f5','#7cc0fa'];
  var c1=pal[v%5],c2=pal[(v+2)%5],c3=pal[(v+3)%5],kind=v%12,out='';
  var cx=58+rnd(84),cy=34+rnd(44);
  if(kind===0){out='<circle cx="'+cx+'" cy="'+cy+'" r="'+(13+rnd(9))+'" fill="'+c2+'"/><ellipse class="viz-spin" cx="'+cx+'" cy="'+cy+'" rx="'+(58+rnd(26))+'" ry="'+(22+rnd(16))+'" fill="none" stroke="'+c3+'" stroke-width="2" stroke-dasharray="5 7"/><circle cx="'+(cx+62)+'" cy="'+cy+'" r="5" fill="'+c1+'"><animate attributeName="cy" values="'+cy+';'+(cy+24)+';'+cy+'" dur="'+(3.4+rnd(2))+'s" repeatCount="indefinite"/></circle>'}
  else if(kind===1){var pts='';for(var i=0;i<6;i++){pts+=(14+i*34)+','+(86-rnd(58))+' '}out='<polyline class="viz-line" points="'+pts+'" fill="none" stroke="'+c1+'" stroke-width="3.5" stroke-linecap="round"/>';for(var j=0;j<6;j++){var h=18+rnd(48);out+='<rect class="viz-bar" x="'+(20+j*29)+'" y="'+(96-h)+'" width="12" height="'+h+'" rx="4" fill="'+pal[(v+j)%5]+'" opacity=".72" style="animation-delay:'+(j*.16+rnd(.2))+'s"/>'}}
  else if(kind===2){out='<path class="viz-line" d="M0 '+(58+rnd(24))+' C35 '+(20+rnd(30))+' 65 '+(82+rnd(20))+' 100 '+(42+rnd(28))+' C135 '+(14+rnd(26))+' 165 '+(76+rnd(22))+' 200 '+(34+rnd(30))+'" fill="none" stroke="'+c2+'" stroke-width="3.5"/><path class="viz-line" d="M0 '+(82+rnd(16))+' C45 '+(48+rnd(24))+' 75 '+(100+rnd(8))+' 112 '+(66+rnd(22))+' C148 '+(38+rnd(20))+' 172 '+(90+rnd(14))+' 200 '+(58+rnd(24))+'" fill="none" stroke="'+c3+'" stroke-width="2.4" opacity=".7"/><circle cx="'+cx+'" cy="'+cy+'" r="6" fill="'+c1+'"><animate attributeName="cy" values="'+cy+';'+(cy-18)+';'+cy+'" dur="'+(3+rnd(2))+'s" repeatCount="indefinite"/></circle>'}
  else if(kind===3){for(var k=0;k<3;k++){out+='<circle class="viz-spin" cx="'+cx+'" cy="'+cy+'" r="'+(44-k*12+rnd(6))+'" fill="none" stroke="'+pal[(v+k)%5]+'" stroke-width="2.4" stroke-dasharray="'+(8+rnd(12))+' '+(6+rnd(8))+'" opacity="'+(.9-k*.2)+'"/>'}out+='<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="'+c2+'"><animate attributeName="r" values="8;12;8" dur="'+(2.2+rnd(1.4))+'s" repeatCount="indefinite"/></circle>'}
  else if(kind===4){var nodes=[];for(var n=0;n<5;n++)nodes.push([26+rnd(148),20+rnd(72)]);out='<g stroke="#9cc8f5" stroke-width="1.8">';for(var m=0;m<4;m++)out+='<path class="viz-line" d="M'+nodes[m][0]+' '+nodes[m][1]+' L'+nodes[m+1][0]+' '+nodes[m+1][1]+'"/>';out+='</g>';nodes.forEach(function(pt,i){out+='<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="'+(5+rnd(4))+'" fill="'+pal[(v+i)%5]+'"><animate attributeName="r" values="5;9;5" dur="'+(2+rnd(1.8))+'s" repeatCount="indefinite"/></circle>'})}
  else if(kind===5){out='<path d="M100 92 C100 62 128 50 148 62 C166 73 158 96 138 96 C118 96 100 84 100 72 C100 60 82 48 64 54 C44 61 44 88 64 93 C84 98 100 88 100 92Z" fill="none" stroke="'+c1+'" stroke-width="6" stroke-linecap="round" transform="rotate('+(rnd(14)-7)+' 100 56)"/><circle cx="'+cx+'" cy="'+cy+'" r="5" fill="'+c3+'"><animate attributeName="cx" values="'+cx+';'+(cx+34)+';'+cx+'" dur="'+(3.6+rnd(2))+'s" repeatCount="indefinite"/></circle>'}
  else if(kind===6){for(var a=0;a<5;a++){out+='<path class="viz-line" d="M'+(18+a*8)+' 96 Q100 '+(6+a*13+rnd(10))+' '+(182-a*8)+' 96" fill="none" stroke="'+pal[(v+a)%5]+'" stroke-width="2.2" opacity="'+(.95-a*.14)+'"/>'}out+='<circle cx="100" cy="'+(34+rnd(18))+'" r="6" fill="'+c2+'"/>'}
  else if(kind===7){for(var b=0;b<7;b++){var bh=16+rnd(66);out+='<rect class="viz-bar" x="'+(18+b*25)+'" y="'+(96-bh)+'" width="'+(10+rnd(7))+'" height="'+bh+'" rx="5" fill="'+pal[(v+b)%5]+'" opacity=".8" style="animation-delay:'+(b*.14)+'s"/>'}out+='<path class="viz-line" d="M12 '+(70+rnd(16))+' L188 '+(24+rnd(22))+'" stroke="'+c1+'" stroke-width="2.6"/>'}
  else if(kind===8){out='<polygon class="viz-float" points="100,'+(14+rnd(12))+' '+(158+rnd(18))+',88 '+(42-rnd(14))+',88" fill="none" stroke="'+c2+'" stroke-width="2.6" stroke-dasharray="7 6"/><circle cx="'+cx+'" cy="'+(58+rnd(16))+'" r="'+(11+rnd(8))+'" fill="'+c3+'" opacity=".85"/>'}
  else if(kind===9){for(var d=0;d<4;d++){out+='<rect class="viz-float" x="'+(30+d*38+rnd(8))+'" y="'+(28+rnd(34))+'" width="'+(24+rnd(16))+'" height="'+(24+rnd(16))+'" rx="8" fill="none" stroke="'+pal[(v+d)%5]+'" stroke-width="2.4" style="animation-delay:'+(d*.35)+'s"/>'}out+='<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="'+c1+'"/>'}
  else if(kind===10){out='<path class="viz-line" d="M20 88 A86 86 0 0 1 180 88" fill="none" stroke="'+c2+'" stroke-width="3.2"/><path class="viz-line" d="M44 88 A60 60 0 0 1 156 88" fill="none" stroke="'+c3+'" stroke-width="2.4"/><circle cx="'+(58+rnd(84))+'" cy="'+(28+rnd(26))+'" r="7" fill="'+c1+'"><animate attributeName="cy" values="34;58;34" dur="'+(3.2+rnd(2))+'s" repeatCount="indefinite"/></circle><path d="M14 92 H186" stroke="#cfe3f8" stroke-width="2"/>'}
  else{for(var e=0;e<16;e++){out+='<circle cx="'+(14+rnd(172))+'" cy="'+(12+rnd(88))+'" r="'+(1.8+rnd(3.6))+'" fill="'+pal[(v+e)%5]+'" opacity="'+(.35+rnd(.55))+'"><animate attributeName="cy" values="60;'+(24+rnd(60))+';60" dur="'+(3+rnd(3))+'s" repeatCount="indefinite"/></circle>'}out+='<path class="viz-line" d="M16 '+(78+rnd(14))+' C70 '+(30+rnd(30))+' 130 '+(82+rnd(16))+' 184 '+(36+rnd(26))+'" fill="none" stroke="'+c2+'" stroke-width="2.6"/>'}
  return '<svg viewBox="0 0 200 112" data-seed="'+v+'">'+out+'</svg>';
 }
 window.__essScene=scene;
 document.querySelectorAll('section').forEach(function(sec,i){
   var d=document.createElement('div');d.className='section-scene';d.setAttribute('aria-hidden','true');
   d.innerHTML=scene(i*3+101);sec.appendChild(d);});
 document.querySelectorAll('.card').forEach(function(card,i){
   if(card.querySelector('.cardviz'))return;
   var d=document.createElement('div');d.className='cardviz';d.setAttribute('aria-hidden','true');
   d.innerHTML=scene(i*5+207);
   var tag=card.querySelector('.tag');
   if(tag&&tag.nextSibling)card.insertBefore(d,tag.nextSibling);else card.insertBefore(d,card.firstChild);});
 document.querySelectorAll('.step').forEach(function(st,i){
   var d=document.createElement('div');d.className='stepviz';d.setAttribute('aria-hidden','true');
   d.innerHTML=scene(i*7+311);st.insertBefore(d,st.firstChild);});
 document.querySelectorAll('.panel,.quote,.cta').forEach(function(bl,i){
   var d=document.createElement('div');d.className='block-scene';d.setAttribute('aria-hidden','true');
   d.innerHTML=scene(i*11+401);bl.appendChild(d);});
 document.querySelectorAll('.minicard .dot').forEach(function(dot){
   dot.innerHTML='<i></i><i></i><i></i><i></i>';});
 document.querySelectorAll('.tick').forEach(function(t){t.textContent='';});
 document.querySelectorAll('.pmenu .pviz').forEach(function(pv,i){pv.innerHTML=scene(i*13+503);});
 document.querySelectorAll('.minicard .dot').forEach(function(dot,i){
   dot.innerHTML=[0,1,2,3].map(function(j){var h=34+((i*29+j*23)%62);return '<i style="height:'+h+'%;animation-delay:'+(j*.17+i*.11)+'s"></i>'}).join('');});
 // varied button styles by purpose
 document.querySelectorAll('.btn').forEach(function(btn){
   var t=btn.textContent.trim().toLowerCase(),cls='v-primary';
   if(/meet|official|linkedin/.test(t))cls='v-outline';
   else if(/contact us/.test(t))cls='v-dark';
   else if(/write|prefer|start/.test(t))cls='v-soft';
   else if(/explore|visit|see|our/.test(t))cls='v-primary';
   btn.classList.add(cls);});
})();

document.getElementById('yr').textContent=new Date().getFullYear();
