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
   '#lesson .li-hero{position:relative;margin:6px 0 16px;padding:54px 16px 18px;border-radius:120px 120px 24px 24px;text-align:center;background:linear-gradient(180deg,color-mix(in srgb,var(--gold) 20%,transparent),color-mix(in srgb,var(--gold) 5%,transparent));border:2px solid color-mix(in srgb,var(--gold) 55%,transparent)}'+
   '#lesson .li-bird{position:absolute;top:-22px;left:50%;transform:translateX(-50%);filter:drop-shadow(0 4px 6px rgba(0,0,0,.25))}'+
   '#lesson .li-no{display:inline-grid;place-items:center;width:64px;height:64px;margin-top:34px;border-radius:50%;font:800 1.6rem/1 var(--display);box-shadow:0 0 0 6px color-mix(in srgb,var(--gold) 25%,transparent)}#lesson .li-no small{font-size:.6rem;font-weight:700}'+
   '#lesson .li-hero h2{font-family:"Amiri Quran",var(--display);font-size:1.7rem;margin:10px 0 4px}'+
   '#lesson .li-stats{display:flex;gap:8px}#lesson .li-stats>div{flex:1;padding:10px 4px;border-radius:16px;display:flex;flex-direction:column;align-items:center}#lesson .li-stats b{font-size:1.3rem}'+
   '#lesson .li-h{display:flex;align-items:center;gap:8px}#lesson .li-h::before{content:"✦";color:var(--gold)}'+
   '#lesson .li-pts{counter-reset:p;list-style:none;padding:0;display:grid;gap:8px}#lesson .li-pts li{counter-increment:p;position:relative;padding:12px 46px 12px 12px;border-radius:16px;line-height:1.9}#lesson .li-pts li::before{content:counter(p);position:absolute;right:12px;top:12px;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font:800 .85rem var(--display);background:var(--gold);color:#2b2100}'+
   '#lesson .li-how{list-style:none;padding:0;display:flex;gap:8px}#lesson .li-how li{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px;border-radius:16px;text-align:center;font-size:.85rem;line-height:1.6}#lesson .li-how i{font-style:normal;font-size:1.5rem}#lesson .li-how li::before{display:none!important}'+
   '.hm-go{border-radius:22px}.hm>#ptcard{display:none!important}'+
   '.l3-top{flex-wrap:wrap;gap:8px}.l3-top>*{min-width:0}'+
   '.ptcard>.btn.sm{width:100%;justify-content:center}';
  document.head.appendChild(st);
})();
