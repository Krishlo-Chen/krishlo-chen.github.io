(function(){var r=document.documentElement,q=matchMedia('(prefers-color-scheme: dark)'),s;try{s=localStorage.getItem('mode')}catch(e){}
window.setMode=function(m,save){s=m;r.dataset.mode=m==='light'||m==='dark'?m:q.matches?'dark':'light';if(save)try{localStorage.setItem('mode',m)}catch(e){}return m};
window.getMode=function(){return s==='light'||s==='dark'?s:'auto'};setMode(getMode());q.addEventListener('change',function(){setMode(getMode())})})();
