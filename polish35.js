
/* polish35 — replace animated visuals with neat coordinated scenes;
   page transition timing matched to the soft veil. */
(function(){
 var scenes=[
  /* orbit core */
  '<circle class="ln soft" cx="300" cy="60" r="46"/><circle class="ln gold dash" cx="300" cy="60" r="30"/>'
  +'<g class="spin"><circle class="nd gold pulse" cx="346" cy="60" r="6"/><circle class="nd" cx="254" cy="60" r="5"/></g>'
  +'<g class="spinR"><circle class="nd" cx="300" cy="30" r="5"/></g>'
  +'<circle class="core pulse" cx="300" cy="60" r="9"/><path class="ln soft" d="M120 60h110M370 60h110"/>'
  +'<circle class="nd" cx="120" cy="60" r="5"/><circle class="nd gold" cx="480" cy="60" r="5"/>',
  /* signal wave */
  '<path class="ln soft" d="M60 60h480"/><path class="ln wave" d="M60 60 C140 10 200 110 280 60 S420 10 540 60"/>'
  +'<path class="ln gold wave" d="M60 60 C150 100 220 20 300 60 S450 100 540 60"/>'
  +'<circle class="nd gold pulse" cx="300" cy="60" r="7"/><circle class="nd" cx="60" cy="60" r="5"/><circle class="nd" cx="540" cy="60" r="5"/>',
  /* node constellation */
  '<path class="ln soft dash" d="M110 84 L210 36 L310 78 L410 32 L500 80 M210 36 L310 78 M110 84 L310 78 L500 80"/>'
  +'<circle class="nd" cx="110" cy="84" r="6"/><circle class="nd gold pulse" cx="210" cy="36" r="7"/>'
  +'<circle class="core pulse" cx="310" cy="78" r="8"/><circle class="nd" cx="410" cy="32" r="6"/>'
  +'<circle class="nd gold" cx="500" cy="80" r="6"/>',
  /* rising bars */
  '<path class="ln soft" d="M90 100h420"/>'
  +'<rect class="bar" x="150" y="58" width="26" height="42" rx="6"/>'
  +'<rect class="bar gold" x="215" y="38" width="26" height="62" rx="6" style="animation-delay:.4s"/>'
  +'<rect class="bar" x="280" y="48" width="26" height="52" rx="6" style="animation-delay:.8s"/>'
  +'<rect class="bar gold" x="345" y="26" width="26" height="74" rx="6" style="animation-delay:1.2s"/>'
  +'<rect class="bar" x="410" y="42" width="26" height="58" rx="6" style="animation-delay:1.6s"/>'
  +'<path class="ln gold dash" d="M140 52 L228 30 L293 42 L358 18 L423 34"/>',
  /* concentric essence rings */
  '<circle class="ln soft" cx="300" cy="60" r="50"/><circle class="ln" cx="300" cy="60" r="36"/>'
  +'<circle class="ln gold dash" cx="300" cy="60" r="22"/>'
  +'<g class="spin"><circle class="nd gold pulse" cx="350" cy="60" r="6"/></g>'
  +'<g class="spinR"><circle class="nd" cx="264" cy="60" r="5"/></g>'
  +'<circle class="core pulse" cx="300" cy="60" r="8"/>'
  +'<path class="ln soft" d="M90 60h120M390 60h120"/>',
  /* flowing paths to a core */
  '<path class="ln dash" d="M70 24 C180 24 210 60 292 60"/><path class="ln gold dash" d="M70 60h222"/>'
  +'<path class="ln dash" d="M70 96 C180 96 210 60 292 60"/>'
  +'<path class="ln soft" d="M308 60 C400 60 430 24 530 24 M308 60h222 M308 60 C400 60 430 96 530 96"/>'
  +'<circle class="nd" cx="70" cy="24" r="5"/><circle class="nd gold" cx="70" cy="60" r="5"/><circle class="nd" cx="70" cy="96" r="5"/>'
  +'<circle class="core pulse" cx="300" cy="60" r="9"/>'
  +'<circle class="nd gold" cx="530" cy="24" r="5"/><circle class="nd" cx="530" cy="60" r="5"/><circle class="nd gold" cx="530" cy="96" r="5"/>'
 ];
 document.querySelectorAll('.orgVizBanner').forEach(function(v,i){
  var tip=v.querySelector('.vizTip');
  v.innerHTML='<svg class="p35viz" viewBox="0 0 600 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
   +scenes[i%scenes.length]+'</svg>';
  if(tip)v.appendChild(tip);
  v.classList.add('vizIn');
 });
 /* transition: navigate as the soft veil completes */
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('a[href]');
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
   var u; try{u=new URL(a.href,location.href)}catch(_){return}
   if(u.origin!==location.origin)return;
   if(u.pathname===location.pathname&&u.hash)return;
   var veil=document.getElementById('pageVeil'); if(!veil)return;
   e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
   requestAnimationFrame(function(){veil.classList.add('on')});
   setTimeout(function(){location.href=u.href},480);
  },true);
 }
})();
