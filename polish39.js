
/* polish39 — alternate rail accent per section, title-first order guaranteed */
(function(){
 document.querySelectorAll('main .orgDivision').forEach(function(sec,i){
  if(i%2)sec.classList.add('p39-alt');
  var head=sec.querySelector('.orgDivHead'); if(!head)return;
  var num=head.querySelector('.atlasNum'); if(num)num.remove();
 });
})();
