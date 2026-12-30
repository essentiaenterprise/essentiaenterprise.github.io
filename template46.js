/* template46 — real designed animated elements (canvas), no cropped images.
   Glass sphere + glowing infinity + silk light waves, drawn and animated
   in code to match the agreed v11/v12/v13 previews. */
(function(){
'use strict';
var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- silk wave ribbon ---------- */
function silk(ctx,W,H,yBase,amp,phase,color,width,alpha){
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.strokeStyle=color; ctx.lineWidth=width; ctx.lineCap='round';
  ctx.shadowColor=color; ctx.shadowBlur=width*2.2;
  ctx.beginPath();
  for(var x=-40;x<=W+40;x+=8){
    var u=x/W;
    var y=yBase + Math.sin(u*4.4+phase)*amp + Math.sin(u*9.1-phase*1.4)*amp*.32
            - Math.pow(Math.abs(u-.5)*2,2)*amp*.55;
    if(x===-40)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.stroke(); ctx.restore();
}

/* ---------- infinity lemniscate point ---------- */
function infPoint(t,a,b){
  var s=Math.sin(t),c=Math.cos(t),d=1+s*s;
  return [a*c/d, b*s*c/d];
}
function infPath(ctx,cx,cy,a,b,rot){
  ctx.beginPath();
  for(var i=0;i<=220;i++){
    var t=i/220*Math.PI*2,p=infPoint(t,a,b);
    var x=cx+p[0]*Math.cos(rot)-p[1]*Math.sin(rot);
    var y=cy+p[0]*Math.sin(rot)+p[1]*Math.cos(rot);
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
  }
  ctx.closePath();
}

/* ---------- the sphere scene ---------- */
function drawSphere(ctx,W,H,time,seed){
  var cx=W/2, cy=H*.47+Math.sin(time*.0007+seed)*H*.012;
  var R=Math.min(W,H)*.335;
  ctx.clearRect(0,0,W,H);

  /* ambient glow behind orb */
  var g=ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R*2.1);
  g.addColorStop(0,'rgba(127,168,201,.20)');
  g.addColorStop(.55,'rgba(62,109,156,.08)');
  g.addColorStop(1,'rgba(62,109,156,0)');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);

  /* silk waves behind orb (gold + steel, flowing) */
  var ph=time*.00045+seed;
  silk(ctx,W,H,cy+R*.62,R*.30,ph,'#c2a164',R*.055,.20);
  silk(ctx,W,H,cy+R*.72,R*.34,ph+1.7,'#e7d3a8',R*.030,.30);
  silk(ctx,W,H,cy+R*.55,R*.26,ph+3.4,'#7fa8c9',R*.042,.22);
  silk(ctx,W,H,cy+R*.86,R*.30,ph+5.1,'#3e6d9c',R*.060,.18);
  silk(ctx,W,H,cy-R*.72,R*.20,ph+2.6,'#e7d3a8',R*.020,.16);
  for(var wv=0;wv<7;wv++){
    silk(ctx,W,H,cy+R*(.42+wv*.11),R*(.24+wv*.02),ph+wv*1.13,
      wv%2?'#7fa8c9':'#e7d3a8',R*.013,.20);
  }

  /* orbit ring behind */
  ctx.save(); ctx.translate(cx,cy); ctx.rotate(-.30+Math.sin(time*.0003)*.04);
  ctx.beginPath(); ctx.ellipse(0,0,R*1.34,R*.40,0,0,Math.PI*2);
  ctx.strokeStyle='rgba(231,211,168,.34)'; ctx.lineWidth=Math.max(1,R*.008); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0,0,R*1.46,R*.47,0,Math.PI*1.05,Math.PI*1.75);
  ctx.strokeStyle='rgba(127,168,201,.30)'; ctx.stroke();
  /* travelling point on ring */
  var ra=time*.00055+seed;
  var px=Math.cos(ra)*R*1.34, py=Math.sin(ra)*R*.40;
  var pg=ctx.createRadialGradient(px,py,0,px,py,R*.09);
  pg.addColorStop(0,'rgba(255,244,214,.95)'); pg.addColorStop(1,'rgba(255,244,214,0)');
  ctx.fillStyle=pg; ctx.beginPath(); ctx.arc(px,py,R*.09,0,Math.PI*2); ctx.fill();
  ctx.restore();

  /* glass orb body */
  var glass=ctx.createRadialGradient(cx-R*.38,cy-R*.46,R*.08,cx,cy,R*1.05);
  glass.addColorStop(0,'rgba(255,255,255,.30)');
  glass.addColorStop(.34,'rgba(169,198,222,.13)');
  glass.addColorStop(.72,'rgba(62,109,156,.07)');
  glass.addColorStop(.93,'rgba(194,161,100,.10)');
  glass.addColorStop(1,'rgba(231,211,168,.20)');
  ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
  ctx.fillStyle=glass; ctx.fill();

  /* inner depth shading bottom */
  var shade=ctx.createRadialGradient(cx,cy+R*.95,R*.1,cx,cy+R*.4,R*1.25);
  shade.addColorStop(0,'rgba(4,16,30,.34)'); shade.addColorStop(1,'rgba(4,16,30,0)');
  ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.clip();
  ctx.fillStyle=shade; ctx.fillRect(cx-R,cy-R,R*2,R*2); ctx.restore();

  /* infinity ribbons inside */
  var breathe=1+Math.sin(time*.0011+seed)*.018;
  var rot=Math.sin(time*.0006+seed)*.035;
  var a=R*1.44*breathe, b=R*1.30*breathe;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx,cy,R*.985,0,Math.PI*2); ctx.clip();
  var layers=[
    [R*.150,'rgba(194,161,100,.30)',26],
    [R*.096,'rgba(62,109,156,.50)',20],
    [R*.064,'rgba(231,211,168,.55)',16],
    [R*.040,null,14],
    [R*.016,'rgba(255,248,230,.95)',8]
  ];
  layers.forEach(function(L,i){
    infPath(ctx,cx,cy+(i-2)*R*.012,a,b,rot);
    if(L[1])ctx.strokeStyle=L[1];
    else{
      var lg=ctx.createLinearGradient(cx-a,cy-b,cx+a,cy+b);
      lg.addColorStop(0,'#8a6d3b'); lg.addColorStop(.35,'#c2a164');
      lg.addColorStop(.55,'#f2e2ba'); lg.addColorStop(.78,'#c2a164');
      lg.addColorStop(1,'#7fa8c9');
      ctx.strokeStyle=lg;
    }
    ctx.lineWidth=L[0]; ctx.lineCap='round'; ctx.lineJoin='round';
    ctx.shadowColor='rgba(231,211,168,.85)'; ctx.shadowBlur=L[2]*(R/200);
    ctx.stroke();
  });
  /* travelling light along the infinity */
  var head=(time*.00042+seed)%(Math.PI*2);
  for(var k=0;k<26;k++){
    var t=head-k*.028, p=infPoint(t,a,b);
    var x=cx+p[0]*Math.cos(rot)-p[1]*Math.sin(rot);
    var y=cy+p[0]*Math.sin(rot)+p[1]*Math.cos(rot);
    var al=(1-k/26);
    ctx.beginPath(); ctx.arc(x,y,R*.030*al+R*.006,0,Math.PI*2);
    ctx.fillStyle='rgba(255,250,235,'+(.85*al)+')';
    ctx.shadowColor='rgba(242,226,186,.95)'; ctx.shadowBlur=18*(R/200);
    ctx.fill();
  }
  ctx.restore();

  /* rim light */
  var rim=ctx.createLinearGradient(cx-R,cy-R,cx+R,cy+R);
  rim.addColorStop(0,'rgba(255,255,255,.95)');
  rim.addColorStop(.42,'rgba(231,211,168,.72)');
  rim.addColorStop(.75,'rgba(127,168,201,.38)');
  rim.addColorStop(1,'rgba(194,161,100,.55)');
  ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
  ctx.strokeStyle=rim; ctx.lineWidth=Math.max(1.2,R*.011);
  ctx.shadowColor='rgba(231,211,168,.6)'; ctx.shadowBlur=10*(R/200);
  ctx.stroke(); ctx.shadowBlur=0;

  /* top-left glass highlight */
  ctx.save(); ctx.translate(cx-R*.40,cy-R*.52); ctx.rotate(-.5);
  var hl=ctx.createRadialGradient(0,0,0,0,0,R*.42);
  hl.addColorStop(0,'rgba(255,255,255,.26)'); hl.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=hl;
  ctx.beginPath(); ctx.ellipse(0,0,R*.42,R*.17,0,0,Math.PI*2); ctx.fill();
  ctx.restore();

  /* bottom refraction arc */
  ctx.beginPath(); ctx.arc(cx,cy,R*.93,Math.PI*.18,Math.PI*.82);
  ctx.strokeStyle='rgba(231,211,168,.34)'; ctx.lineWidth=R*.02; ctx.lineCap='round';
  ctx.shadowColor='rgba(194,161,100,.7)'; ctx.shadowBlur=12*(R/200); ctx.stroke();
  ctx.shadowBlur=0;

  /* silk waves in front, low */
  silk(ctx,W,H,cy+R*.98,R*.22,ph+4.2,'#e7d3a8',R*.024,.34);
  silk(ctx,W,H,cy+R*1.10,R*.26,ph+.8,'#7fa8c9',R*.034,.24);

  /* sparkles */
  for(var s=0;s<26;s++){
    var sx=((s*137.5+seed*61)%100)/100*W;
    var sy=((s*89.3+seed*37)%100)/100*H;
    var tw=.25+.75*Math.abs(Math.sin(time*.0012+s*1.7));
    ctx.beginPath(); ctx.arc(sx,sy,(s%3+1)*.9,0,Math.PI*2);
    ctx.fillStyle='rgba(242,226,186,'+(.55*tw)+')'; ctx.fill();
  }
}

/* ---------- mount canvases over every .sphere ---------- */
var scenes=[];
document.querySelectorAll('.sphere').forEach(function(el,i){
  var cv=document.createElement('canvas');
  cv.className='sphereCanvas'; cv.setAttribute('aria-hidden','true');
  el.appendChild(cv); el.classList.add('hasCanvas');
  scenes.push({el:el,cv:cv,ctx:cv.getContext('2d'),seed:i*2.39,visible:true});
});
function sizeScenes(){
  scenes.forEach(function(s){
    var r=s.el.getBoundingClientRect();
    var w=Math.max(220,Math.round(r.width)), h=Math.round(w*.94);
    var dpr=Math.min(2,window.devicePixelRatio||1);
    s.cv.width=w*dpr; s.cv.height=h*dpr;
    s.cv.style.width=w+'px'; s.cv.style.height=h+'px';
    s.ctx.setTransform(dpr,0,0,dpr,0,0); s.w=w; s.h=h;
  });
}
if(scenes.length){
  sizeScenes();
  var rt; addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(sizeScenes,180);});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        scenes.forEach(function(s){ if(s.el===e.target)s.visible=e.isIntersecting; });
      });
    },{rootMargin:'120px'});
    scenes.forEach(function(s){io.observe(s.el);});
  }
  if(reduced){
    scenes.forEach(function(s){drawSphere(s.ctx,s.w,s.h,4200,s.seed);});
  }else{
    var loop=function(t){
      scenes.forEach(function(s){ if(s.visible)drawSphere(s.ctx,s.w,s.h,t,s.seed); });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

/* ---------- animated card scenes (doors + project cards) ---------- */
function drawCard(ctx,W,H,time,idx){
  ctx.clearRect(0,0,W,H);
  var bg=ctx.createLinearGradient(0,0,W,H);
  bg.addColorStop(0,'#0a1e33'); bg.addColorStop(.6,'#071627'); bg.addColorStop(1,'#04101e');
  ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
  var ph=time*.0005+idx*1.9;
  silk(ctx,W,H,H*.78,H*.16,ph,'#c2a164',3,.35);
  silk(ctx,W,H,H*.88,H*.18,ph+2.2,'#7fa8c9',4,.30);
  silk(ctx,W,H,H*.68,H*.13,ph+4.1,'#e7d3a8',2,.30);
  var cx=W/2,cy=H*.44,R=Math.min(W,H)*.30;
  ctx.save();
  ctx.strokeStyle='rgba(231,211,168,.85)'; ctx.lineWidth=1.6;
  ctx.shadowColor='rgba(194,161,100,.8)'; ctx.shadowBlur=8;
  var kind=idx%6, i,x,y;
  if(kind===0){ /* orbit eye */
    ctx.beginPath();ctx.ellipse(cx,cy,R*1.5,R*.62,0,0,Math.PI*2);ctx.stroke();
    ctx.beginPath();ctx.arc(cx,cy,R*.34,0,Math.PI*2);ctx.stroke();
    var a=time*.0011;ctx.beginPath();
    ctx.arc(cx+Math.cos(a)*R*1.5,cy+Math.sin(a)*R*.62,3.4,0,Math.PI*2);
    ctx.fillStyle='#f2e2ba';ctx.fill();
  }else if(kind===1){ /* city bars */
    for(i=0;i<9;i++){x=cx-R*1.5+i*R*.375;
      var bh=R*(.7+((i*37)%50)/42)+Math.sin(time*.001+i)*3;
      ctx.strokeRect(x,cy+R*.8-bh,R*.22,bh);
      ctx.fillStyle='rgba(242,226,186,.85)';
      ctx.fillRect(x+R*.07,cy+R*.8-bh+6,2.4,2.4);}
  }else if(kind===2){ /* rings gear */
    for(i=0;i<3;i++){ctx.beginPath();
      ctx.arc(cx,cy,R*(.45+i*.34),time*.0004*(i%2? -1:1)+i,time*.0004*(i%2? -1:1)+i+4.4);ctx.stroke();}
    ctx.beginPath();ctx.arc(cx,cy,3.4,0,Math.PI*2);ctx.fillStyle='#f2e2ba';ctx.fill();
  }else if(kind===3){ /* chart */
    ctx.beginPath();
    for(i=0;i<=8;i++){x=cx-R*1.5+i*R*.375;
      y=cy+R*.55-((i*i*7)%60)/60*R*1.15+Math.sin(time*.0012+i*1.3)*3;
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
    ctx.stroke();
    for(i=0;i<5;i++){x=cx-R*1.2+i*R*.6;
      ctx.strokeRect(x,cy+R*.82-R*(.4+(i%3)*.3),R*.16,R*(.4+(i%3)*.3));}
  }else if(kind===4){ /* open book */
    ctx.beginPath();
    ctx.moveTo(cx,cy-R*.55);
    ctx.quadraticCurveTo(cx-R*1.15,cy-R*.95,cx-R*1.45,cy-R*.4);
    ctx.lineTo(cx-R*1.45,cy+R*.72);
    ctx.quadraticCurveTo(cx-R*.7,cy+R*.35,cx,cy+R*.78);
    ctx.quadraticCurveTo(cx+R*.7,cy+R*.35,cx+R*1.45,cy+R*.72);
    ctx.lineTo(cx+R*1.45,cy-R*.4);
    ctx.quadraticCurveTo(cx+R*1.15,cy-R*.95,cx,cy-R*.55);
    ctx.stroke();
    ctx.beginPath();ctx.moveTo(cx,cy-R*.55);ctx.lineTo(cx,cy+R*.78);ctx.stroke();
    for(i=0;i<3;i++){ctx.beginPath();
      ctx.moveTo(cx-R*1.15,cy-R*.25+i*R*.34);
      ctx.quadraticCurveTo(cx-R*.55,cy-R*.45+i*R*.34,cx-R*.18,cy-R*.18+i*R*.34);ctx.stroke();}
  }else{ /* globe */
    ctx.beginPath();ctx.arc(cx,cy,R*.95,0,Math.PI*2);ctx.stroke();
    for(i=-1;i<=1;i++){ctx.beginPath();
      ctx.ellipse(cx,cy,R*.95*Math.abs(Math.cos(i*1.05+time*.00035)),R*.95,0,0,Math.PI*2);
      ctx.strokeStyle='rgba(127,168,201,.65)';ctx.stroke();}
    ctx.strokeStyle='rgba(231,211,168,.85)';
    ctx.beginPath();ctx.ellipse(cx,cy,R*.95,R*.34,0,0,Math.PI*2);ctx.stroke();
  }
  ctx.restore();
  for(var s=0;s<14;s++){
    var sx=((s*149.7+idx*53)%100)/100*W, sy=((s*71.3+idx*29)%100)/100*H;
    ctx.beginPath();ctx.arc(sx,sy,1.1,0,Math.PI*2);
    ctx.fillStyle='rgba(242,226,186,'+(.3+.5*Math.abs(Math.sin(time*.001+s)))+')';ctx.fill();
  }
}
var cards=[];
document.querySelectorAll('.gPage, #what-we-build .orgCard').forEach(function(el,i){
  var cv=document.createElement('canvas');
  cv.className='cardCanvas'; cv.setAttribute('aria-hidden','true');
  el.insertBefore(cv,el.firstChild);
  cards.push({el:el,cv:cv,ctx:cv.getContext('2d'),idx:i,visible:false});
});
function sizeCards(){
  cards.forEach(function(c){
    var r=c.el.getBoundingClientRect();
    var w=Math.max(180,Math.round(r.width)), h=150;
    var dpr=Math.min(2,window.devicePixelRatio||1);
    c.cv.width=w*dpr;c.cv.height=h*dpr;
    c.cv.style.width='100%';c.cv.style.height=h+'px';
    c.ctx.setTransform(dpr,0,0,dpr,0,0);c.w=w;c.h=h;
  });
}
if(cards.length){
  sizeCards();
  var rt2;addEventListener('resize',function(){clearTimeout(rt2);rt2=setTimeout(sizeCards,200);});
  if('IntersectionObserver' in window){
    var io2=new IntersectionObserver(function(es){
      es.forEach(function(e){cards.forEach(function(c){if(c.el===e.target)c.visible=e.isIntersecting;});});
    },{rootMargin:'100px'});
    cards.forEach(function(c){io2.observe(c.el);});
  }else cards.forEach(function(c){c.visible=true;});
  if(reduced)cards.forEach(function(c){drawCard(c.ctx,c.w,c.h,4200,c.idx);});
  else{
    var last=0;
    var loop2=function(t){
      if(t-last>42){last=t;cards.forEach(function(c){if(c.visible)drawCard(c.ctx,c.w,c.h,t,c.idx);});}
      requestAnimationFrame(loop2);
    };
    requestAnimationFrame(loop2);
  }
}
})();
