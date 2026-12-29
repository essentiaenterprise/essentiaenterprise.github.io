
/* glass40 — orbital AI dial in the hero (decorative; content untouched) */
(function(){
 var hero=document.querySelector('.orgHero');
 if(hero&&!hero.querySelector('.glassDial')){
  var d=document.createElement('div');d.className='glassDial';d.setAttribute('aria-hidden','true');
  d.innerHTML='<i></i><i></i><i></i><i></i><s></s><s></s><s></s><s></s><b>AI</b>';
  hero.appendChild(d);}
 document.querySelectorAll('main .orgDivision').forEach(function(sec,i){
  if(i%2)sec.classList.add('p39-alt');});
})();
