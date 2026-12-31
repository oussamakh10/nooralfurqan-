/* ===== onbperf60: أداء شاشات البداية فقط (بلا أي مظهر): لا ترسم الصفحة المخفية تحتها، والهدهد يتحرك على دفعات */
(function(){
  if(window.__nfOnbPerf)return;window.__nfOnbPerf=1;
  var CSS=[
   'html.w59on #page,html.w59on #top,html.w59on #nav,html.w59on #mini{content-visibility:hidden}',
   'html.w59on #page *{animation-play-state:paused!important}',
   /* الهدهد يتحرك على دفعات ثم يستريح (كل إطار متحرك يعيد رسم الـSVG) */
   'html .hp.hp-happy,html .hp .wfl,html .hp .crest,html .hp .eyes{animation-iteration-count:1!important}',
   'html .hp.hp-happy{animation-duration:2.4s!important}html .hp .wfl,html .hp .crest{animation-duration:1.4s!important}html .hp .eyes{animation-duration:1.8s!important}',
   'html #splash.vm .spm-h svg{filter:none!important}',
   'html.hp-rest .hp.hp-happy,html.hp-rest .hp .wfl,html.hp-rest .hp .crest,html.hp-rest .hp .eyes{animation:none!important}'
  ];
  var st=document.createElement('style');st.id='onbperf60';st.setAttribute('data-nolight','1');st.textContent=CSS.join('');document.head.appendChild(st);
  var root=document.documentElement,cele=document.getElementById('cele');
  function sync(){root.classList.toggle('w59on',!!cele&&!cele.hidden&&cele.classList.contains('wl-full'))}
  if(cele&&window.MutationObserver){new MutationObserver(sync).observe(cele,{attributes:true,attributeFilter:['class','hidden']});sync()}
  setInterval(function(){
    if(document.hidden)return;
    root.classList.add('hp-rest');
    requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('hp-rest')})});
  },7000);
})();
