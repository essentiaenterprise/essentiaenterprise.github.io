/* template47 — light living motion over generated imagery:
   a soft gold light that breathes across hero/intro, and gentle
   parallax on scroll. The imagery itself is generated, realistic
   and high resolution; motion stays calm and cheap. */
(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  function glow(host){
    if(!host) return;
    var el=document.createElement('div');
    el.setAttribute('aria-hidden','true');
    el.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:0;'+
      'background:radial-gradient(34% 26% at 72% 46%,rgba(231,211,168,.20),transparent 70%);'+
      'mix-blend-mode:screen;animation:gen47breathe 7s ease-in-out infinite alternate';
    host.appendChild(el);
  }
  var st=document.createElement('style');
  st.textContent='@keyframes gen47breathe{from{opacity:.45;transform:translateX(-1.5%)}to{opacity:1;transform:translateX(1.5%)}}';
  document.head.appendChild(st);
  glow(document.querySelector('.hero'));
  glow(document.getElementById('gate'));
  /* gentle parallax: hero background drifts slower than the page */
  var hero=document.querySelector('.hero');
  if(hero){
    var ticking=false;
    window.addEventListener('scroll',function(){
      if(ticking) return; ticking=true;
      requestAnimationFrame(function(){
        var y=window.scrollY||0;
        if(y<window.innerHeight*1.2) hero.style.setProperty('--gen47y',(y*0.12)+'px');
        ticking=false;
      });
    },{passive:true});
  }
})();
