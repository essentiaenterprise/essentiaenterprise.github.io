const gate=document.getElementById('gate'),word=document.getElementById('gateWord');
function enter(){try{localStorage.setItem('essentia-entered','1')}catch(e){}gate.classList.add('gone');setTimeout(()=>gate.remove(),750)}
document.getElementById('enterBtn').addEventListener('click',enter);
addEventListener('keydown',e=>{if(e.key==='Enter'&&gate&&!document.documentElement.classList.contains('entered'))enter()});
let typed='';addEventListener('keydown',e=>{typed=(typed+e.key.toUpperCase()).slice(-7);if(typed==='ESSENCE')enter()});
if(word&&!document.documentElement.classList.contains('entered')){const target='EΣΣΞNTIλ',chars='ΣΞλ01#AI∞';let f=0;const t=setInterval(()=>{f++;word.textContent=target.split('').map((c,i)=>i<f/3?c:chars[Math.floor(Math.random()*chars.length)]).join('');if(f>30){word.textContent=target;clearInterval(t)}},55)}
const menu=document.getElementById('mobileMenu'),btn=document.getElementById('menuBtn');
btn?.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in','active')}else e.target.classList.remove('active')}),{rootMargin:'-35% 0px -45% 0px'});
document.querySelectorAll('.node').forEach(n=>io.observe(n));
document.getElementById('year').textContent=new Date().getFullYear();
