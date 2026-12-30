/* Essentia Enterprise — template50 COMMAND PALETTE motion */
(function(){
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();

/* Essentia name: fast scramble, settles once */
var word=document.getElementById('gateWord');
if(word&&!reduced){
 var target='EΣΣΞNTIλ',chars='ΣΞλ01<>/\\|#*+=ABCDEFGHKMNPRSTX',frame=0;
 var iv=setInterval(function(){
  frame++;var settled=Math.floor(frame/4),out='';
  for(var i=0;i<target.length;i++){out+=i<settled?target[i]:chars[Math.floor(Math.random()*chars.length)];}
  word.innerHTML=out.replace(/λ/g,'<span class="lam">λ</span>');
  if(settled>=target.length){clearInterval(iv);word.innerHTML='EΣΣΞNTI<span class="lam">λ</span>';}
 },42);
}

/* gate */
var gate=document.getElementById('gate'),gInput=document.getElementById('gateInput'),enterBtn=document.getElementById('enterBtn');
function enter(){if(!gate)return;gate.classList.add('open');setTimeout(function(){gate.remove();gate=null;},650);}
if(enterBtn)enterBtn.addEventListener('click',enter);
if(gInput)gInput.addEventListener('keydown',function(e){
 if(e.key==='Enter'&&(gInput.value.trim().toUpperCase()==='ESSENCE'||gInput.value.trim()===''))enter();});
var hint=document.getElementById('gateHint');
if(hint&&gInput)hint.addEventListener('click',function(){gInput.focus();});

/* Ask bar rotating suggestions */
var askText=document.getElementById('askText');
if(askText&&!reduced){
 var ideas=['Ask Essentia… open Projects, meet the Founder','Ask Essentia… read the AI Vision',
   'Ask Essentia… open Skopos Radar','Ask Essentia… what do you believe?','Ask Essentia… connect with the enterprise'];
 var ii=0;setInterval(function(){ii=(ii+1)%ideas.length;askText.textContent=ideas[ii];},3400);
}

/* command palette */
var palette=document.getElementById('palette'),pInput=document.getElementById('paletteInput'),
    rows=[].slice.call(document.querySelectorAll('.cmdRow')),
    empty=document.querySelector('.paletteEmpty'),sel=0,visible=rows.slice();
function paint(){rows.forEach(function(r){r.classList.remove('sel');});
 if(visible[sel])visible[sel].classList.add('sel');}
function filter(){
 var q=(pInput.value||'').trim().toLowerCase();visible=[];
 rows.forEach(function(r){
  var hit=!q||r.getAttribute('data-cmd').indexOf(q)>-1;
  r.style.display=hit?'':'none';if(hit)visible.push(r);});
 if(empty)empty.hidden=visible.length>0;sel=0;paint();
}
function openPalette(){if(!palette)return;palette.hidden=false;pInput.value='';filter();
 setTimeout(function(){pInput.focus();},30);}
function closePalette(){if(palette)palette.hidden=true;}
document.querySelectorAll('[data-open-palette]').forEach(function(b){
 b.addEventListener('click',openPalette);});
document.querySelectorAll('[data-close-palette]').forEach(function(b){
 b.addEventListener('click',closePalette);});
if(pInput){
 pInput.addEventListener('input',filter);
 pInput.addEventListener('keydown',function(e){
  if(e.key==='ArrowDown'){e.preventDefault();sel=Math.min(sel+1,visible.length-1);paint();
   if(visible[sel])visible[sel].scrollIntoView({block:'nearest'});}
  else if(e.key==='ArrowUp'){e.preventDefault();sel=Math.max(sel-1,0);paint();
   if(visible[sel])visible[sel].scrollIntoView({block:'nearest'});}
  else if(e.key==='Enter'&&visible[sel]){e.preventDefault();location.href=visible[sel].getAttribute('href');}
 });
}
document.addEventListener('keydown',function(e){
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();
  if(palette&&palette.hidden)openPalette();else closePalette();}
 else if(e.key==='Escape')closePalette();
 else if(e.key==='Enter'&&gate&&document.activeElement!==gInput&&document.activeElement!==pInput)enter();
});

/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.05});
document.querySelectorAll('.orgDivision,.orgCard,.indexRow').forEach(function(el){
 el.classList.add('reveal');io.observe(el);});

/* hamburger */
var burger=document.getElementById('burger'),mNav=document.getElementById('mobileNav');
if(burger&&mNav)burger.addEventListener('click',function(){
 var open=mNav.classList.toggle('open');burger.classList.toggle('x',open);
 burger.setAttribute('aria-expanded',open);});

/* smooth page transition veil */
var veil=document.createElement('div');veil.id='veil';
veil.innerHTML='<span>EΣΣΞNTI<span class="lam">λ</span></span>';document.body.appendChild(veil);
document.querySelectorAll('a[href^="/"]').forEach(function(a){
 a.addEventListener('click',function(e){
  var href=a.getAttribute('href');
  if(!href||href.indexOf('#')===0||a.target==='_blank')return;
  if(href.split('#')[0]===location.pathname)return;
  e.preventDefault();veil.classList.add('on');
  setTimeout(function(){location.href=href;},reduced?0:340);});});
})();
