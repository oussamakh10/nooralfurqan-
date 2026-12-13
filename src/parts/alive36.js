/* ===== alive36: هدهد يشتاق إن غبت، يعلّق على أدائك في نهاية الدرس، وزرّ ملابسه ===== */
(function(){
  if(window.__nfA36)return;window.__nfA36=1;
  function T(a){try{return g3(a)}catch(e){return a[0]}}
  function absent(){
    try{if(!doneN())return 0;var d=new Date(),n=0;if(S.days[ymd(d)])return 0;
      for(var i=0;i<60;i++){d.setDate(d.getDate()-1);if(S.days[ymd(d)])return i+1}return 0}catch(e){return 0}
  }
  var css=
   '.a36-miss{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:linear-gradient(135deg,#F3E2C0,#EBD3A6);border:1.5px solid #D9B45A;color:#4A3512;order:1!important}'+
   '.a36-miss b{display:block;font:800 1rem var(--display)}.a36-miss small{display:block;margin-top:2px;font:600 .85rem/1.5 var(--text)}.a36-miss>div{flex:1;min-width:0}'+
   '.a36-miss button{min-height:44px;padding:6px 14px;border-radius:14px;border:0;background:#2A7F73;color:#fff;font:800 .9rem var(--text);cursor:pointer}'+
   ':root[data-theme="dark"] .a36-miss{background:linear-gradient(135deg,#2B3A33,#243229);border-color:#8A7A3E;color:#F1E6C4}'+
   '.rs-note{margin:6px auto 0;max-width:300px;padding:9px 14px;border-radius:16px;background:rgba(255,255,255,.12);color:#FFF3D6;font:700 .95rem/1.6 var(--text);text-align:center}'+
   '.a36-wd{position:absolute;inset-block-start:112px;inset-inline-start:14px;z-index:2;width:42px;height:42px;padding:0;display:grid;place-items:center;border-radius:50%;border:1.5px solid rgba(244,201,93,.7);background:rgba(0,0,0,.25);color:#F8E9B6;cursor:pointer}.a36-wd svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function home(){
    var hm=document.querySelector('.hm');if(!hm)return;
    var hero=hm.querySelector('.hm-hero');
    if(hero&&!hero.querySelector('.a36-wd')){var w=document.createElement('button');w.type='button';w.className='a36-wd';w.setAttribute('aria-label',T(['ملابس الهدهد','Outfits','Tenues']));w.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/></svg>';
      w.onclick=function(){try{if(!S.kids&&typeof go==='function'){go('shop')}else openSettings()}catch(e){try{openSettings()}catch(x){}}};hero.appendChild(w)}
    if(hm.querySelector('.a36-miss'))return;
    var n=absent();if(n<2)return;
    var k='nf36d';try{if(localStorage.getItem(k)===today())return}catch(e){}
    var d=document.createElement('div');d.className='a36-miss';
    d.innerHTML='<span aria-hidden="true">'+hoopoe('sad',56)+'</span><div><b>'+T(['اشتقتُ إليك!','I missed you!','Tu m\'as manqué !'])+'</b><small>'+T(['غبتَ '+N(n)+' أيام. درس واحد يعيد سلسلتك.','You were away '+N(n)+' days. One lesson restarts your streak.','Absent depuis '+N(n)+' jours. Une leçon relance ta série.'])+'</small></div><button type="button">'+T(['هيّا','Go','Allez'])+'</button>';
    d.querySelector('button').onclick=function(){try{localStorage.setItem(k,today())}catch(e){}d.remove();var b=document.querySelector('button[data-go=learn]');if(b)b.click()};
    var go1=hm.querySelector('.hm-go');(go1&&go1.parentNode===hm)?hm.insertBefore(d,go1):hm.appendChild(d);
  }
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
  var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{home();note()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
