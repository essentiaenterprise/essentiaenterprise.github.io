
const m=document.querySelector('.menu');document.querySelector('.menuBtn').onclick=()=>m.classList.toggle('open');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.onclick=e=>{const h=a.getAttribute('href');if(h===location.pathname.split('/').pop())return;e.preventDefault();document.querySelector('.wipe').classList.add('go');setTimeout(()=>location.href=h,520)});
if(sessionStorage.getItem('essIntro2'))document.querySelector('.intro').remove();else sessionStorage.setItem('essIntro2','1');
