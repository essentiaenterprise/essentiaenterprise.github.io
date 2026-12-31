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
