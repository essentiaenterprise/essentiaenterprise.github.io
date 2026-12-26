
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// intro once per session
const intro=$('#intro');
if(intro){if(sessionStorage.getItem('essentia-intro')||reduced){intro.remove()}else{const done=()=>{intro.classList.add('done');sessionStorage.setItem('essentia-intro','1');setTimeout(()=>intro.remove(),900)};$('#skip').onclick=done;setTimeout(done,3400)}}
// header + progress
const header=$('header'),prog=$('#progress');
addEventListener('scroll',()=>{header.classList.toggle('scrolled',scrollY>40);const h=document.documentElement;prog.style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'},{passive:true});
// pages menu
const pb=$('#pagesBtn'),pm=$('#pagesMenu');
if(pb){pb.onclick=e=>{e.stopPropagation();const o=pm.classList.toggle('open');pb.classList.toggle('open',o);pb.setAttribute('aria-expanded',o)};document.addEventListener('click',e=>{if(!pm.contains(e.target)){pm.classList.remove('open');pb.classList.remove('open')}});addEventListener('keydown',e=>{if(e.key==='Escape'){pm.classList.remove('open');pb.classList.remove('open')}})}
// reveal stagger
$$('.reveal').forEach((el,i)=>el.style.setProperty('--d',(i%4)*0.09+'s'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
// counters
$$('[data-count]').forEach(el=>{const end=+el.dataset.count;const io2=new IntersectionObserver(es=>{if(es[0].isIntersecting){io2.disconnect();const t0=performance.now();const tick=t=>{const p=Math.min(1,(t-t0)/1600);el.textContent=String(Math.round(end*(1-Math.pow(1-p,3)))).padStart(2,'0');if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}});io2.observe(el)});
// tilt + glow tracking
if(matchMedia('(hover:hover)').matches&&!reduced){$$('.panel,.card').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.style.transform=`perspective(900px) rotateY(${(x-.5)*7}deg) rotateX(${(.5-y)*7}deg) translateY(-5px)`});el.addEventListener('pointerleave',()=>el.style.transform='')})}
// page transitions
$$('a[href$=".html"],a[href="index.html"]').forEach(a=>{a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||reduced)return;e.preventDefault();$('#wipe').classList.add('go');document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,420)})});
// animated background: flowing waves + rising particles
(function(){const c=$('#bg'),x=c.getContext('2d');let W,H,ps=[];const DPR=Math.min(devicePixelRatio||1,1.6);
function size(){W=innerWidth;H=innerHeight;c.width=W*DPR;c.height=H*DPR;c.style.width=W+'px';c.style.height=H+'px';x.setTransform(DPR,0,0,DPR,0,0);ps=Array.from({length:innerWidth<640?36:70},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,s:Math.random()*.35+.08,o:Math.random()*.6+.15,h:Math.random()<.72?'239,217,167':'232,50,74'}))}
size();addEventListener('resize',size);let t=0;
function frame(){t+=.008;x.clearRect(0,0,W,H);
for(let k=0;k<4;k++){x.beginPath();for(let i=0;i<=W;i+=14){const y=H*(.22+k*.19)+Math.sin(i*.004+t*(1+k*.35)+k*1.7)*46+Math.sin(i*.011-t*1.4+k)*18;i?x.lineTo(i,y):x.moveTo(i,y)}const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'rgba(201,168,106,0)');g.addColorStop(.35,k%2?'rgba(232,50,74,.14)':'rgba(201,168,106,.16)');g.addColorStop(.7,k%2?'rgba(201,168,106,.10)':'rgba(232,50,74,.10)');g.addColorStop(1,'rgba(201,168,106,0)');x.strokeStyle=g;x.lineWidth=1.4;x.stroke()}
ps.forEach(p=>{p.y-=p.s;p.x+=Math.sin(t*2+p.y*.01)*.25;if(p.y<-6){p.y=H+6;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=`rgba(${p.h},${p.o*(0.65+0.35*Math.sin(t*3+p.x))})`;x.shadowBlur=9;x.shadowColor=`rgba(${p.h},.9)`;x.fill();x.shadowBlur=0});
if(!reduced)requestAnimationFrame(frame)}frame()})();
// 3D core: rotating point sphere + orbital rings
function core(canvas,small){if(!canvas)return;const x=canvas.getContext('2d');let W,H;const DPR=Math.min(devicePixelRatio||1,1.8);
function size(){const r=canvas.getBoundingClientRect();W=r.width;H=r.height;canvas.width=W*DPR;canvas.height=H*DPR;x.setTransform(DPR,0,0,DPR,0,0)}size();addEventListener('resize',size);
const N=small?260:520,pts=[];for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,r=Math.sqrt(1-y*y),th=i*2.39996;pts.push([Math.cos(th)*r,y,Math.sin(th)*r])}
let mx=0,my=0,tx=0,ty=0;addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*.7;ty=(e.clientY/innerHeight-.5)*.5},{passive:true});
let t=Math.random()*10;
function frame(){t+=.006;mx+=(tx-mx)*.04;my+=(ty-my)*.04;x.clearRect(0,0,W,H);const cx=W/2,cy=H*.47,R=Math.min(W,H)*.36;
const halo=x.createRadialGradient(cx,cy,0,cx,cy,R*1.9);halo.addColorStop(0,'rgba(232,50,74,.20)');halo.addColorStop(.45,'rgba(201,168,106,.10)');halo.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=halo;x.fillRect(0,0,W,H);
// glass sphere
const sg=x.createRadialGradient(cx-R*.35,cy-R*.45,R*.1,cx,cy,R);sg.addColorStop(0,'rgba(190,220,255,.20)');sg.addColorStop(.55,'rgba(16,42,74,.20)');sg.addColorStop(1,'rgba(4,8,26,.55)');x.beginPath();x.arc(cx,cy,R,0,7);x.fillStyle=sg;x.fill();x.strokeStyle='rgba(239,217,167,.5)';x.lineWidth=1.2;x.stroke();
// points
const ay=t+mx,ax=.42+my,cyv=Math.cos(ay),syv=Math.sin(ay),cxv=Math.cos(ax),sxv=Math.sin(ax);
pts.forEach(p=>{let[a,b,c]=p;let X=a*cyv+c*syv,Z=-a*syv+c*cyv,Y=b;let Y2=Y*cxv-Z*sxv,Z2=Y*sxv+Z*cxv;const s=1/(1+Z2*.28),px=cx+X*R*s,py=cy+Y2*R*s,depth=(Z2+1)/2;x.beginPath();x.arc(px,py,(small?1.1:1.5)*s*(0.5+depth),0,7);x.fillStyle=depth>.72?`rgba(247,231,195,${.35+depth*.6})`:`rgba(160,190,235,${.10+depth*.35})`;x.fill()});
// rings with travelling light
[[1.32,.30,-.24,'239,217,167'],[1.48,.24,.16,'232,50,74'],[1.18,.36,.5,'201,168,106']].forEach((ring,ri)=>{const[rr,tilt,rot,col]=ring;x.save();x.translate(cx,cy);x.rotate(rot+Math.sin(t*.7+ri)*.05);x.scale(1,tilt);x.beginPath();x.arc(0,0,R*rr,0,7);x.strokeStyle=`rgba(${col},.34)`;x.lineWidth=1.2;x.stroke();const a=t*(1.1+ri*.35)+ri*2.1;x.beginPath();x.arc(Math.cos(a)*R*rr,Math.sin(a)*R*rr,3.2,0,7);x.fillStyle=`rgba(${col},1)`;x.shadowBlur=16;x.shadowColor=`rgba(${col},1)`;x.fill();x.restore()});
// orbiting particles
for(let i=0;i<(small?16:30);i++){const a=t*(0.5+(i%5)*.13)+i*2.4,rr=R*(1.15+(i%4)*.14),px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr*.42+Math.sin(t*2+i)*8;x.beginPath();x.arc(px,py,1.7,0,7);x.fillStyle=i%3?'rgba(247,231,195,.9)':'rgba(232,50,74,.95)';x.shadowBlur=11;x.shadowColor=x.fillStyle;x.fill();x.shadowBlur=0}
if(!reduced)requestAnimationFrame(frame)}frame()}
core($('#coreCanvas'),false);$$('.mini-core').forEach(c=>core(c,true));
