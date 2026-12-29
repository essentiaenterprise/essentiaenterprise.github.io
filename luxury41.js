
(function(){
 var svg='<svg viewBox="0 0 600 600" aria-hidden="true"><defs>'
 +'<radialGradient id="luxGlass" cx="35%" cy="30%"><stop offset="0%" stop-color="rgba(255,255,255,.34)"/><stop offset="45%" stop-color="rgba(127,168,201,.14)"/><stop offset="100%" stop-color="rgba(62,109,156,.05)"/></radialGradient>'
 +'<linearGradient id="luxGrad" x1="0" x2="1"><stop offset="0" stop-color="#7fa8c9"/><stop offset=".5" stop-color="#c2a164"/><stop offset="1" stop-color="#e7d3a8"/></linearGradient></defs>'
 +'<path class="luxWave" d="M-40 430 C140 360 300 500 640 400"/><path class="luxWave g" d="M-40 470 C160 410 340 540 640 450"/>'
 +'<circle cx="300" cy="285" r="205" fill="url(#luxGlass)" stroke="rgba(231,211,168,.65)" stroke-width="2"/>'
 +'<ellipse cx="300" cy="285" rx="255" ry="72" fill="none" stroke="rgba(127,168,201,.45)" transform="rotate(-14 300 285)"/>'
 +'<path class="luxInf" d="M300 285 C235 205 130 205 130 285 C130 365 235 365 300 285 C365 205 470 205 470 285 C470 365 365 365 300 285 Z"/>'
 +'<path class="luxInf2" d="M300 285 C235 205 130 205 130 285 C130 365 235 365 300 285 C365 205 470 205 470 285 C470 365 365 365 300 285 Z"/>'
 +'<ellipse cx="228" cy="168" rx="74" ry="34" fill="rgba(255,255,255,.20)" transform="rotate(-24 228 168)"/></svg>';
 function add(host){if(!host||host.querySelector('.luxSphere'))return;var d=document.createElement('div');d.className='luxSphere';d.setAttribute('aria-hidden','true');d.innerHTML=svg;host.appendChild(d);}
 add(document.getElementById('gate'));
 add(document.querySelector('.orgHero'));
})();
