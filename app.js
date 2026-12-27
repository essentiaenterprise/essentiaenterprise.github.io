
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
addEventListener('load',()=>{const i=$('#intro');if(sessionStorage.essIntro){i.remove()}else{setTimeout(()=>{i.classList.add('done');sessionStorage.essIntro=1;setTimeout(()=>i.remove(),900)},1200)}});
function skipIntro(){const i=$('#intro');if(i){i.classList.add('done');sessionStorage.essIntro=1;setTimeout(()=>i.remove(),800)}}
const ov=$('#overlay');$('.pagesBtn').onclick=()=>ov.classList.add('open');$('.close').onclick=()=>ov.classList.remove('open');
$$('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(a.target)return;e.preventDefault();$('#wipe').classList.add('go');setTimeout(()=>location.href=a.href,620)}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(e=>io.observe(e));
$$('[data-count]').forEach(el=>{let end=+el.dataset.count,s=performance.now();function tick(t){let p=Math.min(1,(t-s)/1500);el.textContent=Math.round(end*p).toLocaleString();if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)});
addEventListener('pointermove',e=>{const c=$('#cursor');c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);$$('.tilt').forEach(el=>el.style.transform=`rotateY(${x*9}deg) rotateX(${-y*9}deg)`)});
const cv=$('#field'),ctx=cv.getContext('2d');let W,H,pts=[];function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(36,W/34)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,s:Math.random()*.45+.12}))}size();addEventListener('resize',size);
(function draw(){ctx.clearRect(0,0,W,H);pts.forEach(p=>{p.y-=p.s;p.x+=Math.sin(p.y*.01)*.25;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fillStyle='rgba(11,120,214,.32)';ctx.fill()});requestAnimationFrame(draw)})();
