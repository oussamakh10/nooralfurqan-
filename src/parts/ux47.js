/* ===== ux47: */
/* 47: إعدادات أنظف (بلا نقاط وفراغات بجانب الهدهد) */
(function(){
  if(window.__nfU47)return;window.__nfU47=1;
  var st=document.createElement('style');st.id='u47css';
  st.textContent=
   /* الإعدادات */
   '#cele .setcard .st34{display:none!important}'+
   '#cele .setcard .sethd{padding:12px 16px;gap:12px;min-height:0;align-items:center}'+
   '#cele .setcard .sethd svg{width:52px;height:52px}'+
   '#cele .setcard .sethd>div{display:grid;gap:0;align-content:center}#cele .setcard .sethd small{display:none}'+
   '#cele .setcard{gap:0!important;align-content:start}'+
   '#cele .setcard .langrow{margin:8px 14px 0;padding:0;border:0;background:none}#cele .setcard .langrow .setrow{margin:0}#cele .setcard .sg{margin:0 14px 8px!important}#cele .setcard .sg:first-of-type{margin-top:8px!important}';
  document.head.appendChild(st);
  /* إعادة قياس الملاءمة بعد استقرار الخطوط والحركات حتى لا تُخفى عناصر بلا داعٍ */
  var q=0;new MutationObserver(function(){
    if(q)return;q=setTimeout(function(){q=0;try{
      var r=document.getElementById('wl');if(!r||!/\bs-end\b/.test(r.className)||r.getAttribute('data-u47'))return;
      r.setAttribute('data-u47','1');
      setTimeout(function(){
        r.classList.remove('f1','f2','f3');
        var sc=r.querySelector('.w2-scroll');
        ['f1','f2','f3'].some(function(k){if(sc.scrollHeight<=sc.clientHeight+2)return true;r.classList.add(k);return false});
      },900);
    }catch(e){}},120)}).observe(document.body,{childList:true,subtree:true});
})();
