
/* compact31 — move each animated visual out of the heading column into a
   wide banner aligned with the writing; highlight the current rail pill. */
(function(){
 document.querySelectorAll('.orgDivision').forEach(function(sec){
  var head=sec.querySelector('.orgDivHead');
  var viz=head?head.querySelector('.orgViz'):null;
  if(!viz||viz.classList.contains('orgVizBanner'))return;
  viz.classList.add('orgVizBanner');
  var svg=viz.querySelector('svg');
  if(svg)svg.setAttribute('preserveAspectRatio','xMidYMid meet');
  head.after(viz);
 });
 var links=[].slice.call(document.querySelectorAll('.orgMapGrid a[href^="#"]'));
 if(!links.length||!('IntersectionObserver'in window))return;
 var byId={};links.forEach(function(a){byId[a.getAttribute('href').slice(1)]=a});
 var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){
   if(!e.isIntersecting)return;
   links.forEach(function(a){a.classList.remove('mapOn')});
   var a=byId[e.target.id];
   if(a){a.classList.add('mapOn');
    var g=a.parentElement;g.scrollTo({left:a.offsetLeft-g.clientWidth/2+a.clientWidth/2,behavior:'smooth'})}
  });
 },{rootMargin:'-18% 0px -68% 0px'});
 links.forEach(function(a){
  var s=document.getElementById(a.getAttribute('href').slice(1));
  if(s)io.observe(s)});
})();
