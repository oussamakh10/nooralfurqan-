/* ===== ux47: */
/* 47: إعدادات أنظف (بلا نقاط وفراغات بجانب الهدهد) + نهاية رحلة البداية أرقى */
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
   '#cele .setcard .langrow{margin:8px 14px 0;padding:0;border:0;background:none}#cele .setcard .langrow .setrow{margin:0}#cele .setcard .sg{margin:0 14px 8px!important}#cele .setcard .sg:first-of-type{margin-top:8px!important}'+
   /* نهاية رحلة البداية */
   '.w2.s-end .w2-scroll{gap:10px;justify-content:flex-start}'+
   '.w2.s-end .w2-sum{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
   '.w2.s-end .w2-sr{flex-direction:row;align-items:center;gap:9px;padding:10px 10px;border-radius:18px;border:1.5px solid color-mix(in srgb,var(--line) 70%,transparent);box-shadow:none}'+
   '.w2.s-end .w2-sr .w2-oi{width:36px;height:36px;flex:none}'+
   '.w2.s-end .w2-sr .w2-ot{min-width:0}.w2.s-end .w2-sr .w2-ot small{font-size:.72rem;display:block!important}.w2.s-end .w2-sr .w2-ot b{font-size:.9rem;line-height:1.4;overflow-wrap:anywhere}'+
   '.w2.s-end .w2-est.end{position:relative;gap:2px;padding:14px 16px;border-radius:20px;border:0;background:linear-gradient(135deg,#1F5F55,#2F8A7C);color:#FFF3D6;box-shadow:0 6px 16px rgba(20,70,60,.22)}'+
   '.w2.s-end .w2-est.end b{font:700 .8rem var(--text);color:#F2D272;opacity:.95}'+
   '.w2.s-end .w2-est.end span{color:#fff;font:800 1.08rem/1.6 var(--display)}'+
   '.w2.s-end .w2-gift{display:flex!important;gap:12px;padding:12px 14px;border-radius:20px;border:0;background:linear-gradient(135deg,#FFF4D0,#FBE6A6);color:#4A3A08}'+
   '.w2.s-end .w2-gift svg{width:34px;height:34px;padding:7px;border-radius:12px;background:rgba(255,255,255,.65);color:#C2561F;flex:none}'+
   '.w2.s-end .w2-foot{gap:8px}';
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
