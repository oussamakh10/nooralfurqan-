/* ===== alive36: الهدهد يعلّق على أدائك في نهاية الدرس ===== */
(function(){
  if(window.__nfA36)return;window.__nfA36=1;
  function T(a){try{return g3(a)}catch(e){return a[0]}}
  var css=
   '.rs-note{margin:6px auto 0;max-width:300px;padding:9px 14px;border-radius:16px;background:rgba(255,255,255,.12);color:#FFF3D6;font:700 .95rem/1.6 var(--text);text-align:center}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  /* تعليق الهدهد بعد الدرس */
  var _fl=window.finishLesson||finishLesson;
  finishLesson=function(){try{window.__a36={w:L.wrongs||0,b:L.best||0}}catch(e){}return _fl.apply(this,arguments)};
  function note(){
    var h=document.querySelector('.rs h2');if(!h||!window.__a36||h.parentNode.querySelector('.rs-note'))return;
    var s=window.__a36,t;
    if(s.w===0)t=T(['درس بلا خطأ! أنت تتقدّم كالنجم.','No mistakes! You\'re on fire.','Aucune erreur ! Tu brilles.']);
    else if(s.w<=2)t=T(['أداء جميل. أخطاؤك القليلة ستصير دروسًا.','Nice work. Those few slips will become lessons.','Beau travail. Ces petites erreurs t\'apprendront.']);
    else t=T(['لا بأس، التكرار يصنع الإتقان. أعد الدرس وستتفوّق.','No worries, repetition builds mastery. Retry and you\'ll shine.','Pas de souci, la répétition mène à la maîtrise. Réessaie !']);
    if(s.b>=4)t+=' '+T(['وأجبت '+N(s.b)+' متتالية!','And '+N(s.b)+' in a row!','Et '+N(s.b)+' d\'affilée !']);
    var p=document.createElement('p');p.className='rs-note';p.textContent=t;h.insertAdjacentElement('afterend',p);window.__a36=null;
  }
  var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{note()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
