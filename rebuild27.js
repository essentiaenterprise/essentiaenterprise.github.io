
/* rebuild27 interactions — never runs on /intro/, never touches the gate */
(function(){if(location.pathname.indexOf('/intro')===0)return;
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rIn');io.unobserve(e.target)}})},{threshold:.08}):null;
document.querySelectorAll('main .orgDivision,main .orgMap,main .gNext').forEach(function(el){el.classList.add('rReveal');if(io)io.observe(el);else el.classList.add('rIn')});
document.querySelectorAll('[data-count]').forEach(function(el){el.textContent=el.dataset.count});
})();
