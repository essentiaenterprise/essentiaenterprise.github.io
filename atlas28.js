
/* atlas28 — Neural Atlas numbering + coordinates. Never runs on /intro/, never touches the gate. */
(function(){if(location.pathname.indexOf('/intro')===0)return;
document.querySelectorAll('main .orgDivision').forEach(function(sec,i){
 var head=sec.querySelector('.orgDivHead'); if(!head||head.querySelector('.atlasNum'))return;
 var n=document.createElement('span'); n.className='atlasNum'; n.setAttribute('aria-hidden','true');
 n.textContent=String(i+1).padStart(2,'0'); head.insertBefore(n,head.firstChild);});
var hero=document.querySelector('.orgHero .rHeroText');
if(hero&&!hero.querySelector('.atlasCoord')){
 var c=document.createElement('p'); c.className='atlasCoord';
 c.innerHTML='NEURAL ATLAS · <b>AI CORE</b> · 6 PAGES · 6 PROJECTS · EST. 2026'; hero.appendChild(c);}
})();
