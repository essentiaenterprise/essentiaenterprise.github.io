
(function(){
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('year').textContent=new Date().getFullYear();
/* scramble name — fast, settles once (like the current intro) */
var word=document.getElementById('gateWord');
if(word&&!reduced){
 var target='EΣΣΞNTIλ',chars='ΣΞλ∞01<>/\\|#*+=ABCDEFGHKMNPRSTX',frame=0;
 var iv=setInterval(function(){
  frame++;var settled=Math.floor(frame/4),out='';
  for(var i=0;i<target.length;i++){
   out+= i<settled? target[i] : chars[Math.floor(Math.random()*chars.length)];
  }
  word.innerHTML=out.replace(/λ/g,'<span class="lam">λ</span>');
  if(settled>=target.length){clearInterval(iv);
   word.innerHTML='EΣΣΞNTI<span class="lam">λ</span>';}
 },42);
}
/* gate entry */
var gate=document.getElementById('gate'),input=document.getElementById('gateInput'),btn=document.getElementById('enterBtn');
function enter(){if(!gate)return;gate.classList.add('open');
 setTimeout(function(){gate.remove()},950);}
if(btn)btn.addEventListener('click',enter);
if(input)input.addEventListener('keydown',function(e){
 if(e.key==='Enter'&&(input.value.trim().toUpperCase()==='ESSENCE'||input.value.trim()===''))enter();});
document.addEventListener('keydown',function(e){
 if(gate&&e.key==='Enter'&&document.activeElement!==input)enter();});
/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.08});
document.querySelectorAll('.orgDivision,.orgCard,.gPage').forEach(function(el){
 el.classList.add('reveal');io.observe(el);});
/* on-this-page active highlight */
var links=[].slice.call(document.querySelectorAll('.onPage a'));
if(links.length){
 var so=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting){links.forEach(function(a){
   a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id);});}})},{rootMargin:'-30% 0px -60% 0px'});
 links.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));if(t)so.observe(t);});
}
/* smooth page transitions */
var veil=document.createElement('div');veil.id='veil';
veil.innerHTML='<span>EΣΣΞNTI<span class="lam">λ</span></span>';document.body.appendChild(veil);
document.querySelectorAll('a[href^="/"]').forEach(function(a){
 a.addEventListener('click',function(e){
  var href=a.getAttribute('href');
  if(href.indexOf('#')===0||a.target==='_blank')return;
  if(href.split('#')[0]===location.pathname)return;
  e.preventDefault();veil.classList.add('on');
  setTimeout(function(){location.href=href},reduced?0:420);});});

/* hamburger menu */
var burger=document.getElementById('burger'),mNav=document.getElementById('mobileNav');
if(burger&&mNav)burger.addEventListener('click',function(){
 var open=mNav.classList.toggle('open');
 burger.classList.toggle('x',open);burger.setAttribute('aria-expanded',open);});
/* type ESSENCE: reveal + focus the discreet input */
var hint=document.getElementById('gateHint');
if(hint&&input){var showInput=function(){input.classList.add('show');input.focus();};
 hint.addEventListener('click',showInput);
 hint.addEventListener('keydown',function(e){if(e.key==='Enter')showInput();});}
})();
