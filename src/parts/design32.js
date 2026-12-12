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
   '.hm-go{border-radius:22px}.hm>#ptcard{display:none!important}'+
   '.l3-top{flex-wrap:wrap;gap:8px}.l3-top>*{min-width:0}'+
   '.ptcard>.btn.sm{width:100%;justify-content:center}';
  document.head.appendChild(st);
})();
