/* ===== system41: نظام تصميم موحّد (أنصاف أقطار، ظلال، عناوين) ===== */
(function(){
  if(window.__nfS41)return;window.__nfS41=1;
  var css=
  ':root{--r-s:12px;--r-m:18px;--r-l:28px;--r-btn:16px;--sh-1:0 1px 0 rgba(255,255,255,.35) inset,0 8px 18px -12px rgba(50,35,10,.38);--sh-2:0 14px 28px -14px rgba(30,20,5,.5)}'+
  ':root[data-theme="dark"]{--sh-1:0 1px 0 rgba(255,255,255,.06) inset,0 8px 18px -10px rgba(0,0,0,.6);--sh-2:0 14px 28px -12px rgba(0,0,0,.7)}'+
  /* أزرار */
  '.btn{border-radius:var(--r-btn)!important}.btn.sm{border-radius:14px!important}'+
  /* بطاقات */
  '#page .card{border-radius:20px!important}'+
  /* عناصر القوائم والبلاط */
  '#page .hmt,#page .shi,#page .srow,#page .uh,#page .l3-t,#page .mgcard,#page .r5-tile{border-radius:var(--r-m)!important}'+
  /* ترويسات كبيرة */
  '#page .gbig,#page .shp-hero,#page .dealbox{border-radius:var(--r-l)!important}'+
  /* عناوين الأقسام: خط واحد وحجم واحد */
  '#page h2:not(.hm-h3):not(.sr):not(.ar-t){font-family:var(--text),"Tajawal",sans-serif!important;font-weight:800!important;font-size:1.35rem!important;line-height:1.35!important;letter-spacing:0}'+
  '#page h2.hm-h3{font-weight:800}'+
  /* مسافة موحّدة بين الأقسام */
  '.wl-vals{list-style:none;display:grid;gap:10px;margin:20px 0 0;padding:0}'+
  '.wl-vals li{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:16px;background:var(--surface);border:2px solid var(--line);font-weight:700;line-height:1.5}'+
  '.wl-vals li svg,.wl-vals li .ei{flex:none;width:26px;height:26px}'+
  '#page .hm>h2,#page .d17-h{margin-block-start:22px}'+
  '#page .ac-tabs button{white-space:nowrap;padding-inline:8px!important;font-size:.9rem!important}'+
  '#page .seg button,#page .seg .tag{white-space:nowrap;padding-inline:8px!important;font-size:.88rem}';
  var s=document.createElement('style');s.id='s41css';s.textContent=css;document.head.appendChild(s);
})();
