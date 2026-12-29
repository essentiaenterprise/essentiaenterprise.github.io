
/* polish34 — fit ENTERPRISE width to the name; smooth transitions. */
(function(){
 var cv=document.createElement('canvas').getContext('2d');
 function fit(){
  document.querySelectorAll('.brand small,.lockupFigText small,.hnEnt,#gate .fxLockText small,.footWordName small').forEach(function(s){
   var box=s.parentElement; if(!box)return;
   var name=box.querySelector('b,.fxWord,.heroName')||box.previousElementSibling;
   if(!name)return;
   var target=name.getBoundingClientRect().width; if(target<40)return;
   var cs=getComputedStyle(s);
   cv.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
   var text=(s.textContent||'ENTERPRISE').trim();
   var base=cv.measureText(text).width; if(!base)return;
   var ls=Math.max(0,(target-base)/text.length);
   function apply(v){
    s.style.setProperty('letter-spacing',v+'px','important');
    s.style.setProperty('margin-right',(-v)+'px','important');
    s.style.setProperty('width',(target+v)+'px','important');}
   apply(ls);
   var r=document.createRange(); r.selectNodeContents(s);
   var real=r.getBoundingClientRect().width;
   if(real>0&&Math.abs(real-target)>1){
    ls=Math.max(0,ls-(real-target)/text.length); apply(ls);}
  });
 }
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
 addEventListener('load',fit); addEventListener('resize',fit); fit();
 /* homepage entrance after intro gate opens (or straight away) */
 var gate=document.getElementById('gate');
 function entered(){document.body.classList.add('p34-entered');fit()}
 if(!gate||sessionStorage.getItem('essentia-entered'))entered();
 else new MutationObserver(function(){
   if(gate.classList.contains('open')||!gate.isConnected){entered()}
 }).observe(gate,{attributes:true,attributeFilter:['class']});
 /* page transition: let the curtain finish before navigating */
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.addEventListener('click',function(e){
   var a=e.target.closest&&e.target.closest('a[href]');
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
   var u; try{u=new URL(a.href,location.href)}catch(_){return}
   if(u.origin!==location.origin)return;
   if(u.pathname===location.pathname&&u.hash)return;
   var veil=document.getElementById('pageVeil'); if(!veil)return;
   e.preventDefault(); e.stopPropagation();
   requestAnimationFrame(function(){veil.classList.add('on')});
   setTimeout(function(){location.href=u.href},540);
  },true);
 }
})();
