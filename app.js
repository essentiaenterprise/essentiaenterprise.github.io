
const d=document.querySelector('.dock');document.querySelector('.explore').onclick=()=>d.classList.add('open');d.onclick=e=>{if(e.target===d)d.classList.remove('open')};
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.onclick=e=>{const h=a.getAttribute('href');if(h===location.pathname.split('/').pop())return;e.preventDefault();document.querySelector('.wipe').classList.add('go');setTimeout(()=>location.href=h,520)});
if(sessionStorage.getItem('essIntro'))document.querySelector('.intro').remove();else sessionStorage.setItem('essIntro','1');
