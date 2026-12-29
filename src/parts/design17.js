/* ===== design17: ترتيب الرئيسية، خلفية هادئة موحّدة، تنظيف الأزرار والبطاقات ===== */
(function(){
  if(window.__nfD17)return;window.__nfD17=1;
  var CSS=
  /* خلفية هادئة موحّدة: توهّج أخضر علوي وذهبي سفلي فقط، دون زخارف متداخلة */
  'html[data-tab] body::before{background:radial-gradient(130% 48% at 50% -10%,color-mix(in srgb,var(--accent) 15%,transparent),transparent 66%),radial-gradient(90% 38% at 50% 115%,color-mix(in srgb,var(--gold) 13%,transparent),transparent 72%)!important;-webkit-mask:none!important;mask:none!important}'+
  'html[data-tab] #page::before,html[data-tab] #page::after{display:none!important}'+
  /* الرئيسية: ترتيب واضح */
  '.hm{gap:16px}.hm>*{margin:0!important}'+
  '.hm>.hm-hero{order:0}.hm>.hm-go{order:1}.hm>#dqcard{order:2}.hm>#ptcard{order:3}.hm>.d17-h{order:4}.hm>.hm-quick{order:5}'+
  '.hm>.gm-card,.hm>.kq-card,.hm>.mn-card{display:none!important}'+
  '.hm-hero{padding:20px 16px 16px!important}.hm-hero h1{font-size:2rem!important;line-height:1.2}.hm-hero p{margin:2px 0!important}'+
  '.d17-h{position:relative;padding-inline-start:12px;margin:6px 0 -4px!important;font:800 1.15rem/1.4 var(--display);color:var(--fg)}'+
  '.d17-h::before{content:"";position:absolute;inset-inline-start:0;top:12%;bottom:12%;width:4px;border-radius:4px;background:linear-gradient(var(--gold),var(--accent))}'+
  '.hm-quick{gap:10px}.hmt{padding:12px 6px 10px;min-height:104px;align-content:start}.hmt[data-go=shop]{display:none}'+
  '.hmt b{font-size:.9rem;line-height:1.3}.hmt small{font-size:.74rem;line-height:1.3;min-height:1em}'+
  '.hmt.d17-t i{background:color-mix(in srgb,var(--gold) 24%,transparent);color:var(--gold-t)}'+
  /* عناوين الأقسام موحّدة بنفس الشريط الذهبي-الأخضر */
  '.hm-sec>h2{display:block!important;position:relative;padding:0!important;padding-inline-start:12px!important;margin:0 0 10px!important;font:800 1.15rem/1.4 var(--display)!important}'+
  '.hm-sec>h2::before{display:block!important;content:"";position:absolute;inset-inline-start:0;top:12%;bottom:12%;width:4px;border-radius:4px;background:linear-gradient(var(--gold),var(--accent))}'+
  '.hm-sec>h2::after,.hm-sec>h2>span.o{display:none!important}'+
  '#page>.hm-sec,#page>.hm-days{margin-top:20px}#mission.hm-sec{display:none}'+
  /* بطاقات المهام والمسارات أنظف */
  '#dqcard,#ptcard{margin:0!important}'+
  /* عنوان الاستماع لا يتراكب مع وصفه، وهوامش الشرائح */
  '.rd-ban small{display:block;margin-top:8px}.rd-ban b{line-height:1.7}'+
  '#page .seg{margin-bottom:12px}'+
  '@media (max-width:350px){.top .brand span{font-size:.88rem!important}.top .chip{padding:1px 5px!important;font-size:.74rem!important}.top .iconbtn.sm{padding:3px 5px!important}.top{gap:3px!important}.hm-quick{gap:8px}.hmt b{font-size:.82rem}}'+
  /* كفاءة: إزالة تمايل الهدهد (دوران 2° كل 7ث) لأنه كان يعيد رسم الـSVG كاملًا فيستهلك ~10% معالج وهو ساكن؛ يبقى الطفو */
  '.hp-lv{gap:7px!important;margin-top:8px!important}.hp-lv small{line-height:1.5}'+
  '.hp-happy{animation:bob 3.4s ease-in-out infinite!important}'+
  '@media (prefers-reduced-motion:reduce){.hmt{transition:none}}';
  function css(){if(document.getElementById('d17css'))return;var s=document.createElement('style');s.id='d17css';s.textContent=CSS;document.head.appendChild(s)}
  css();
})();
