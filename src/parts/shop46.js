/* ===== shop46: */
/* 46: مظهر المتجر أبسط وأرقى */
(function(){
  if(window.__nfS46)return;window.__nfS46=1;
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  /* ---------- المدرسية للأطفال فقط ---------- */
  var st=document.createElement('style');st.id='s46css';
  st.textContent=
   '#page .shp-hero{padding:14px 16px;gap:8px 12px}'+
   '#page .shp-hero .hr-art{width:84px;height:84px}#page .shp-hero .hr-art svg{width:76px;height:76px}'+
   '#page .shp-hero .hr-note{display:none}'+
   '#page .shp-hero .hr-bal{font-size:2.2rem}'+
   '#page .shp-hero .hr-chips{flex-wrap:nowrap;gap:5px;overflow:hidden}#page .shp-hero .hch{flex:none;padding:2px 8px;font-size:.78rem;gap:4px}'+
   '#page .shp-hero .hr-gift{padding:10px 12px;font-size:.92rem}'+
   '#page .shp .shoptabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:6px}#page .shp .shoptabs::-webkit-scrollbar{display:none}'+
   '#page .shp .shoptabs button{flex:none;min-height:40px;padding:0 15px;border-radius:99px;border:1.5px solid transparent;background:transparent;font-weight:600;white-space:nowrap}'+
   '#page .shp .shoptabs button.on{background:linear-gradient(180deg,#F8DD76,#E2B531);color:#2A2006;border-color:#C79A1E;box-shadow:0 2px 0 #9B7410}'+
   '#page .shp .shopgrid{gap:10px}'+
   '#page .shp .shopit.v2{padding:12px 10px 10px;gap:5px;border-radius:20px}'+
   '#page .shp .shopit.v2 .shi.big{width:60px;height:60px;border-radius:16px}#page .shp .shopit.v2 .shi.big svg{width:28px;height:28px}'+
   '#page .shp .shopit.v2 .shi.big.sw{border-radius:50%;width:52px;height:52px}'+
   '#page .shp .shopit.v2 .shi.big.qb{height:56px}#page .shp .shopit.v2 .shi.ttl{height:52px}'+
   '#page .shp .shopit.v2 .sname{font-size:.95rem;line-height:1.4}'+
   '#page .shp .shopit.v2 .sdesc{font-size:.78rem;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.3em}'+
   '#page .shp .shopit.v2 .sact{gap:6px;margin-top:2px}#page .shp .shopit.v2 .sact .btn{min-height:42px}'+
   '#page .shp .sec{margin-top:14px}#page .shp .sec h2{margin-bottom:8px}'+
   '#page .shp .dealbox>.shopit.v2{max-width:62%;margin-inline:auto}'+
   '#page .shp .dealbox .rar{display:none}#page .shp .goalcard{padding:12px 14px}';
  document.head.appendChild(st);

  /* إزالة الإيموجي من زر الهدية (تظهر فارغة على الهواتف) */
  function tidyShop(){
    var g=document.querySelector('.shp .hr-gift');
    if(g&&g.textContent.indexOf('\u{1F381}')>=0)g.textContent=g.textContent.replace(/\u{1F381}\s*/u,'').replace(/^هديتك اليوم:\s*/,'هدية اليوم: ');
    var n=document.querySelector('.shp .hr-main>small');if(n&&!n.dataset.s46){n.dataset.s46=1}
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{tidyShop()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});

})();
