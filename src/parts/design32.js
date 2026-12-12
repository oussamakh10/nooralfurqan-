/* 32: لمسات تصميم — "ابدأ رحلتك" تحت الهدهد المزخرف، وبطاقة المسار مرتّبة */
(function(){
  var st=document.createElement('style');
  st.textContent=
   '.hm>.hm-hero{order:0!important}.hm>.hm-go{order:1!important}'+
   '.ptcard{display:flex!important;flex-direction:column;gap:0!important;padding:16px!important}.ptcard .pt-chg{position:static!important}.ptcard>*{grid-column:auto!important}'+
   '.ptcard .pt-h{display:flex!important;align-items:center;gap:12px;flex-wrap:nowrap}'+
   '.ptcard .pt-i{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:color-mix(in srgb,var(--gold) 20%,transparent)}'+
   '.ptcard .pt-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:start}'+
   '.ptcard .pt-t small{font-size:.8rem;opacity:.75}.ptcard .pt-t b{font-size:1.2rem;line-height:1.5;white-space:normal}'+
   '.ptcard .pt-chg{flex:none;align-self:flex-start;padding:6px 14px;min-height:36px}'+
   '.ptcard .pbar{display:block!important;width:100%;height:10px;margin:14px 0 8px}'+
   '.ptcard .pt-m{font-size:.85rem;opacity:.8;margin-bottom:10px;text-align:start}'+
   '.ptcard>.btn{width:100%;margin:0!important;min-height:48px}.ptcard .pt-m{text-align:start}'+
   '.li2-top{position:absolute!important;inset:0 0 auto 0;z-index:3;background:none!important;border:0!important}'+
   '.li2{padding:0!important}.li2-sky{position:relative;min-height:280px;padding:72px 20px 58px;text-align:center;color:#FFF6DC;background:linear-gradient(180deg,#22365F 0%,#356F86 60%,#E3B781 100%);overflow:hidden}'+
   '.li2-sky svg{position:absolute;inset:auto 0 0 0;width:100%;height:130px}.li2-sky .tw{animation:li2tw 2.4s ease-in-out infinite alternate}@keyframes li2tw{to{opacity:.2}}'+
   '.li2-sky small{position:relative;display:inline-block;padding:4px 14px;border-radius:99px;background:rgba(255,246,220,.16);font-size:.78rem}'+
   '.li2-sky h2{position:relative;margin:10px 0 0;font:700 1.8rem/1.4 "Amiri Quran",var(--display);text-shadow:0 2px 10px rgba(0,0,0,.35)}'+
   '.li2-bird{position:absolute;z-index:2;width:76px;height:76px;left:12px;bottom:34px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.3))}'+
   '.li2-sheet{position:relative;margin-top:-26px;padding:16px 14px 100px;border-radius:26px 26px 0 0;background:#E8E0C4;color:#2A2A1E;font-size:.92rem}'+
   '.li2-chips{display:flex;gap:8px;margin-bottom:6px}.li2-chips span{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 4px;border-radius:16px;font-weight:800;font-size:.95rem;flex-direction:column;gap:2px;color:var(--c);background:color-mix(in srgb,var(--c) 16%,#EDE5CA);border:1.5px solid color-mix(in srgb,var(--c) 35%,transparent)}.li2-chips i{font-style:normal;font-size:1.4rem}'+
   '.li2-chips svg{width:30px;height:30px}.li2-how svg{width:34px;height:34px}.li2-how i{color:#2A7F73}'+':root[data-theme="dark"] .li2-sheet{background:#17222B;color:#E8E2D0}:root[data-theme="dark"] .li2-sheet h3{color:#8FD3C4}:root[data-theme="dark"] .li2-pts li{background:#1F2E38;box-shadow:none;color:#EDE8D8}:root[data-theme="dark"] .li2-chips span{color:color-mix(in srgb,var(--c) 55%,#fff);background:color-mix(in srgb,var(--c) 18%,#17222B)}:root[data-theme="dark"] .li2-how li{background:#22333E;color:#E8E2D0}:root[data-theme="dark"] .li2-how i{color:#8FD3C4}'+
   '.li2-sheet h3{margin:16px 0 8px;font:800 1.1rem var(--display);color:#1F5148}'+
   '.li2-pts,.li2-how{list-style:none;margin:0;padding:0}.li2-pts{display:grid;gap:6px}.li2-pts li{display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border-radius:16px;line-height:1.85;font-size:1rem;font-weight:600;background:color-mix(in srgb,var(--c) 14%,#F1E9CF);border-inline-start:5px solid var(--c);box-shadow:0 2px 6px rgba(60,50,10,.10)}'+
   '.li2-pts b{flex:none;width:23px;height:23px;border-radius:50%;display:grid;place-items:center;color:#fff;background:var(--c);font-size:.75rem}'+
   '.li2-how{display:flex;gap:8px}.li2-how li{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;text-align:center;font-size:.9rem;font-weight:700;line-height:1.6;border-radius:16px;background:#D9E3CF;color:#2F3A2A}.li2-how i{font-style:normal;font-size:1.6rem}'+
   '.li2-foot{background:linear-gradient(180deg,#2F8A7C,#1F5F55)!important;border:0!important;border-radius:22px 22px 0 0;box-shadow:0 -6px 18px rgba(20,60,55,.25)}.li2-foot::before,.li2-foot::after{display:none!important}.li2-foot .btn{background:#F4C95D!important;color:#3A2A08!important;box-shadow:0 4px 0 #C9982B!important}:root[data-theme="dark"] .li2-foot{background:linear-gradient(180deg,#245E56,#173F3A)!important}..li2-top .xbtn{background:rgba(0,0,0,.28)!important;border-radius:50%!important}'+
   '.hm-go{border-radius:22px}.hm>#ptcard{display:none!important}'+
   '.l3-top{flex-wrap:wrap;gap:8px}.l3-top>*{min-width:0}'+
   '.ptcard>.btn.sm{width:100%;justify-content:center}';
  document.head.appendChild(st);
})();
