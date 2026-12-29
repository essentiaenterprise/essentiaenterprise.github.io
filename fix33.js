
/* fix33 — integrate On-this-page into header; stop heavy layers;
   animate visuals only on screen. Never on /intro/, gate untouched. */
(function(){if(location.pathname.indexOf('/intro')===0)return;
 var bg=document.getElementById('neuralBg'); if(bg)bg.remove();
 document.querySelectorAll('.orgAurora').forEach(function(e){e.remove()});
 var header=document.querySelector('header.rHeader'),map=document.querySelector('main .orgMap');
 if(header&&map&&map.parentElement!==header)header.appendChild(map);
 var vizzes=[].slice.call(document.querySelectorAll('.orgVizBanner,.pageHeroArt,.heroCreative'));
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
   e.target.classList.toggle('vizIn',e.isIntersecting)})},{rootMargin:'80px'});
  vizzes.forEach(function(v){io.observe(v)});
 }else vizzes.forEach(function(v){v.classList.add('vizIn')});
})();
