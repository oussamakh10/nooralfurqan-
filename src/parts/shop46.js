/* 46: «المدرسية» تنتقل إلى قسم الأطفال + مظهر المتجر أبسط وأرقى */
(function(){
  if(window.__nfS46)return;window.__nfS46=1;
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  /* ---------- المدرسية للأطفال فقط ---------- */
  var st=document.createElement('style');st.id='s46css';
  st.textContent=
   'body:not(.kids) [data-go="school"]{display:none!important}'+
   'body.kids #moresheet [data-go="school"],body.kids .hm-quick [data-go="school"]{display:flex!important}'+
   'body.kids .hm-quick .kx-s i svg{width:30px;height:30px;color:var(--gold-d,#8A5A00)}'+
  /* ---------- المتجر ---------- */
   '.shp{--sp-line:color-mix(in srgb,var(--fg,#223) 12%,transparent)}'+
   '#page .shp-hero{grid-template-columns:auto 1fr;gap:10px 14px;padding:16px 18px;border:0;border-radius:24px;background:linear-gradient(160deg,#17493F,#0E3029);box-shadow:0 6px 18px rgba(8,31,22,.16)}'+
   '#page .shp-hero .hr-art{width:76px;height:76px;border:0;background:rgba(255,255,255,.07)}#page .shp-hero .hr-art svg{width:68px;height:68px}#page .shp-hero .fr-glow{display:none}'+
   '#page .shp-hero .hr-main{gap:4px}#page .shp-hero .hr-main>small{font-size:.78rem;opacity:.75}'+
   '#page .shp-hero .hr-bal{font-size:2.1rem;gap:6px}#page .shp-hero .hr-bal svg{width:22px;height:22px}'+
   '#page .shp-hero .hr-title{background:rgba(255,255,255,.12);color:#F6E7B0;font-weight:600;font-size:.76rem;padding:2px 10px}'+
   '#page .shp-hero .hr-chips{gap:5px}#page .shp-hero .hch{background:transparent;border:1px solid rgba(255,255,255,.18);font-size:.76rem;padding:2px 8px}'+
   '#page .shp-hero .hr-note{display:none}'+
   '#page .shp-hero .hr-gift{border-radius:14px;padding:10px 14px;font:700 .92rem var(--display);background:rgba(255,255,255,.14);color:#FBF2CF;box-shadow:none;border:1px solid rgba(255,255,255,.2)}'+
   '#page .shp-hero .hr-gift:not(.done){background:#F2D272;color:#2A2006;border-color:transparent}'+
   '#page .shp-hero .hr-gift.done{opacity:.7}'+
   /* الألسنة: شريط أفقي هادئ */
   '#page .shp .shoptabs{display:flex;gap:6px;overflow-x:auto;padding:4px 2px;margin:14px 0 4px;background:transparent;border:0;box-shadow:none;border-radius:0;scrollbar-width:none;position:static}#page .shp .shoptabs::-webkit-scrollbar{display:none}'+
   '#page .shp .shoptabs button{flex:none;min-height:40px;padding:0 16px;border-radius:99px;border:1px solid var(--sp-line);background:transparent;color:var(--muted);font:600 .9rem var(--text);box-shadow:none}'+
   '#page .shp .shoptabs button.on{background:var(--fg,#1d2b27);color:var(--bg,#fff);border-color:transparent}'+
   /* عناوين الأقسام */
   '#page .shp .sec{margin-top:18px}#page .shp .sec h2{font:700 .95rem var(--display)!important;color:var(--muted)!important;margin:0 2px 10px!important;letter-spacing:0!important;padding:0!important;background:none!important}#page .shp .sec h2::before,#page .shp .sec h2::after{display:none!important;content:none!important}'+
   /* البطاقات */
   '#page .shp .shopgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'+
   '#page .shp .shopit.v2{display:grid;justify-items:center;align-content:start;gap:6px;padding:14px 10px 12px;border:1px solid var(--sp-line);border-radius:20px;box-shadow:none;background:var(--surface);text-align:center}'+
   '#page .shp .shopit.v2.r2,#page .shp .shopit.v2.r3,#page .shp .shopit.v2.r4{border-color:var(--sp-line);box-shadow:none;background:var(--surface)}'+
   '#page .shp .shopit.v2 .rar{display:none}'+
   '#page .shp .shopit.v2 .sdesc{display:none}'+
   '#page .shp .shopit.v2 .sname{font:700 .95rem/1.4 var(--display)}'+
   '#page .shp .shopit.v2 .shi.big{width:72px;height:72px;border-radius:18px;background:color-mix(in srgb,var(--fg,#223) 5%,transparent);border:0;display:grid;place-items:center}'+
   '#page .shp .shopit.v2 .shi.big svg{width:30px;height:30px}'+
   '#page .shp .shopit.v2 .shi.big.sw{border-radius:50%;width:56px;height:56px;box-shadow:inset 0 0 0 3px var(--surface),0 0 0 1px var(--sp-line)}'+
   '#page .shp .shopit.v2 .shi.big.qb{border-radius:16px;width:100%;max-width:120px;height:64px}'+
   '#page .shp .shopit.v2 .shi.ttl{max-width:none;width:100%;height:56px;border:0;background:color-mix(in srgb,var(--fg,#223) 6%,transparent)!important;color:var(--fg);font:700 .9rem var(--display)}'+
   '#page .shp .shopit.v2 .shi.big>svg[viewBox]{max-width:64px;max-height:64px}'+
   '#page .shp .shopit.v2 .sbadge{position:absolute;top:8px;inset-inline-start:8px;font:700 .66rem var(--text);padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--fg,#223) 8%,transparent);color:var(--muted)}'+
   '#page .shp .shopit.v2 .sbadge.deal{background:#F2D272;color:#3A2A06}'+
   '#page .shp .shopit.v2 small.muted{font-size:.74rem}'+
   '#page .shp .shopit.v2 .sact{display:grid;gap:6px;width:100%;margin-top:4px}'+
   '#page .shp .shopit.v2 .sact .btn{width:100%;min-height:42px;border-radius:12px;box-shadow:none;font:700 .88rem var(--text)}'+
   '#page .shp .shopit.v2 .sact .btn.price{background:var(--fg,#1d2b27);color:var(--bg,#fff);border:0}'+
   '#page .shp .shopit.v2 .sact .btn.price.ghost{background:transparent;color:var(--muted);border:1px solid var(--sp-line)}'+
   '#page .shp .shopit.v2 .sact .btn.price svg{width:14px;height:14px}'+
   '#page .shp .shopit.v2 .sact .btn.gold{background:#2A7F73;color:#fff;border:0}'+
   '#page .shp .shopit.v2 .sact .btn.ghost:not(.price){background:transparent;border:1px solid var(--sp-line);color:var(--fg)}'+
   '#page .shp .shopit.v2.owned{opacity:1}'+
   /* عرض اليوم + الهدف: أخف */
   '#page .shp .dealbox{border:0;background:transparent;padding:0}#page .shp .dealbox .dealtag{font:600 .78rem var(--text);color:var(--muted);background:transparent;padding:0 2px 8px;border:0}#page .shp .dealbox .shopgrid,#page .shp .dealbox>.card{max-width:50%}'+
   '#page .shp .goalcard{border:1px solid var(--sp-line);box-shadow:none;border-radius:20px;background:var(--surface)}'+
   '#page .shp .goalcard .gl-h small{color:var(--muted)}'+
   /* صفوف «اكسب نقاطًا» */
   '#page .shp .sec>div>.shopit:not(.v2){display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--sp-line);border-radius:18px;box-shadow:none;background:var(--surface);text-align:start}'+
   '#page .shp .shopit:not(.v2) .shi{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--fg,#223) 6%,transparent);font-size:1rem}'+
   '#page .shp .shopit:not(.v2) .shd{flex:1;min-width:0;display:grid;gap:2px}#page .shp .shopit:not(.v2) .shd b{font:700 .92rem var(--display)}#page .shp .shopit:not(.v2) .shd small{color:var(--muted);font-size:.78rem}'+
   '#page .shp .shopit:not(.v2) .btn{min-height:40px;border-radius:12px;box-shadow:none}'+
   '@media (min-width:520px){#page .shp .shopgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}';
  document.head.appendChild(st);

  /* إزالة الإيموجي من زر الهدية (تظهر فارغة على الهواتف) */
  function tidyShop(){
    var g=document.querySelector('.shp .hr-gift');
    if(g&&g.textContent.indexOf('\u{1F381}')>=0)g.textContent=g.textContent.replace(/\u{1F381}\s*/u,'').replace(/^هديتك اليوم:\s*/,'هدية اليوم: ');
    var n=document.querySelector('.shp .hr-main>small');if(n&&!n.dataset.s46){n.dataset.s46=1}
  }
  /* بطاقة المدرسية في رئيسية الأطفال */
  var GRAD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-3 6-3v-5"/><path d="M22 9v6"/></svg>';
  function kidTile(){
    if(!document.body.classList.contains('kids'))return;
    var q=document.querySelector('.hm .hm-quick');if(!q||q.querySelector('.kx-s'))return;
    var b=document.createElement('button');b.className='hmt kx-t kx-s';b.setAttribute('data-go','school');
    b.innerHTML='<i aria-hidden="true">'+GRAD+'</i><b>'+tt(['المدرسية','School','Scolaire'])+'</b><small>'+tt(['دروسك المدرسية','Your school lessons','Tes leçons scolaires'])+'</small>';
    q.appendChild(b);
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{tidyShop();kidTile()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});

  /* لا وصول إلى المدرسية من الوضع العادي (رابط مباشر مثلًا) */
  var _go=go;
  go=function(t){
    if(t==='school'&&!S.kids){t='home'}
    return _go.apply(this,arguments.length?[t]:[]);
  };
  try{if(!S.kids&&TAB==='school'){TAB='home';renderNav();renderPage()}}catch(e){}
})();
