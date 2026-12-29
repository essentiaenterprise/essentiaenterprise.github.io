
/* polish38 — assign coordinated tag variants in reading order */
(function(){
 document.querySelectorAll('main .orgCard').forEach(function(card,i){
  card.classList.add('p38-v'+((i%4)+1));
  var tag=card.querySelector('.orgTag');
  if(tag)tag.style.animationDelay=((i%6)*70)+'ms';
 });
})();
/* polish38 — ENTERPRISE fitted exactly to the Essentia name width, close under it, no lines */
(function(){
 var pairs=[['header .brand b','header .brand small'],['footer .brand b','footer .brand small'],
  ['.p37Word','.p37Ent'],['.lockupFigText b','.lockupFigText small'],
  ['.orgFounderMark b','.orgFounderMark small']];
 function fit(){
  pairs.forEach(function(p){
   var name=document.querySelector(p[0]),ent=document.querySelector(p[1]);
   if(!name||!ent)return;
   ent.style.setProperty('border','0','important');
   for(var i=0;i<4;i++){
    var target=name.getBoundingClientRect().width;
    var r=document.createRange();r.selectNodeContents(ent);var cur=r.getBoundingClientRect().width;
    var ls=parseFloat(getComputedStyle(ent).letterSpacing)||0;
    var eff=cur-ls; /* trailing letter-spacing is not part of the word */
    if(!target||!eff||Math.abs(target-eff)<0.6)break;
    ent.style.setProperty('letter-spacing',(ls+(target-eff)/9)+'px','important');
   }
  });
 }
 fit();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
 addEventListener('load',fit);addEventListener('resize',fit);
 setTimeout(fit,900);setTimeout(fit,2400);setTimeout(fit,3400);
})();
