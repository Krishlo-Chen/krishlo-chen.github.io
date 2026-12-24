(function(){
  var d=document,all=function(s){return [].slice.call(d.querySelectorAll(s))},still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ms=all('.mode button');function mark(){ms.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===getMode())})}mark();
  ms.forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.m,true);mark()})});
  all('button[aria-controls]').forEach(function(b){b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')!=='true';
    [].forEach.call(b.parentNode.querySelectorAll('button[aria-controls]'),function(o){var on=o===b&&open;o.setAttribute('aria-expanded',on);d.getElementById(o.getAttribute('aria-controls')).hidden=!on})})});
  var v=all('video.auto');
  if(still)v.forEach(function(x){x.controls=true});
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=e.target.play();if(p)p.catch(function(){e.target.controls=true})}else e.target.pause()})},{threshold:.25});v.forEach(function(x){io.observe(x)})}
})();
