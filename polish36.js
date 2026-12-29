
/* polish36 — bigger, clearer animated visual scenes (900x220). */
(function(){
 var scenes=[
  '<circle class="ln soft" cx="450" cy="110" r="84"/><circle class="ln gold dash" cx="450" cy="110" r="54"/>'
  +'<g class="spin"><circle class="nd gold pulse" cx="534" cy="110" r="11"/><circle class="nd" cx="366" cy="110" r="9"/></g>'
  +'<g class="spinR"><circle class="nd" cx="450" cy="56" r="9"/></g>'
  +'<circle class="core pulse" cx="450" cy="110" r="16"/><path class="ln soft" d="M90 110h220M590 110h220"/>'
  +'<circle class="nd" cx="90" cy="110" r="9"/><circle class="nd gold" cx="810" cy="110" r="9"/>',
  '<path class="ln soft" d="M60 110h780"/><path class="ln wave" d="M60 110 C190 20 290 200 420 110 S650 20 840 110"/>'
  +'<path class="ln gold wave" d="M60 110 C200 190 320 30 450 110 S680 190 840 110"/>'
  +'<circle class="nd gold pulse" cx="450" cy="110" r="12"/><circle class="nd" cx="60" cy="110" r="9"/><circle class="nd" cx="840" cy="110" r="9"/>',
  '<path class="ln soft dash" d="M110 160 L290 60 L470 150 L650 55 L800 155 M290 60 L470 150 M110 160 L470 150 L800 155"/>'
  +'<circle class="nd" cx="110" cy="160" r="11"/><circle class="nd gold pulse" cx="290" cy="60" r="12"/>'
  +'<circle class="core pulse" cx="470" cy="150" r="14"/><circle class="nd" cx="650" cy="55" r="11"/>'
  +'<circle class="nd gold" cx="800" cy="155" r="11"/>',
  '<path class="ln soft" d="M80 188h740"/>'
  +'<rect class="bar" x="170" y="108" width="48" height="80" rx="10"/>'
  +'<rect class="bar gold" x="290" y="68" width="48" height="120" rx="10" style="animation-delay:.4s"/>'
  +'<rect class="bar" x="410" y="88" width="48" height="100" rx="10" style="animation-delay:.8s"/>'
  +'<rect class="bar gold" x="530" y="40" width="48" height="148" rx="10" style="animation-delay:1.2s"/>'
  +'<rect class="bar" x="650" y="78" width="48" height="110" rx="10" style="animation-delay:1.6s"/>'
  +'<path class="ln gold dash" d="M160 96 L314 52 L434 74 L554 26 L674 60"/>',
  '<circle class="ln soft" cx="450" cy="110" r="92"/><circle class="ln" cx="450" cy="110" r="66"/>'
  +'<circle class="ln gold dash" cx="450" cy="110" r="40"/>'
  +'<g class="spin"><circle class="nd gold pulse" cx="542" cy="110" r="11"/></g>'
  +'<g class="spinR"><circle class="nd" cx="384" cy="110" r="9"/></g>'
  +'<circle class="core pulse" cx="450" cy="110" r="15"/>'
  +'<path class="ln soft" d="M60 110h240M600 110h240"/>',
  '<path class="ln dash" d="M70 36 C260 36 320 110 434 110"/><path class="ln gold dash" d="M70 110h364"/>'
  +'<path class="ln dash" d="M70 184 C260 184 320 110 434 110"/>'
  +'<path class="ln soft" d="M466 110 C580 110 640 36 830 36 M466 110h364 M466 110 C580 110 640 184 830 184"/>'
  +'<circle class="nd" cx="70" cy="36" r="9"/><circle class="nd gold" cx="70" cy="110" r="9"/><circle class="nd" cx="70" cy="184" r="9"/>'
  +'<circle class="core pulse" cx="450" cy="110" r="16"/>'
  +'<circle class="nd gold" cx="830" cy="36" r="9"/><circle class="nd" cx="830" cy="110" r="9"/><circle class="nd gold" cx="830" cy="184" r="9"/>'
 ];
 document.querySelectorAll('.orgVizBanner').forEach(function(v,i){
  var tip=v.querySelector('.vizTip');
  v.innerHTML='<svg class="p36viz" viewBox="0 0 900 220" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
   +scenes[i%scenes.length]+'</svg>';
  if(tip)v.appendChild(tip);
  v.classList.add('vizIn');
 });
})();
