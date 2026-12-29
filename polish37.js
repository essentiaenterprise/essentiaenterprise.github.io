
/* polish37 — title variants; transition only as fallback (VT native first) */
(function(){
 document.querySelectorAll('main .orgDivision').forEach(function(sec,i){
  sec.classList.add('p37-t'+((i%4)+1));
 });
 if('startViewTransition' in document)return; /* native cross-page fade */
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  var u; try{u=new URL(a.href,location.href)}catch(_){return}
  if(u.origin!==location.origin)return;
  if(u.pathname===location.pathname&&u.hash)return;
  var veil=document.getElementById('pageVeil'); if(!veil)return;
  e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
  requestAnimationFrame(function(){veil.classList.add('on')});
  setTimeout(function(){location.href=u.href},400);
 },true);
})();
