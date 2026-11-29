/* ===== ux19: مواضع الأزرار وعرض الخيارات (وظيفي لا زخرفي) =====
   - أهداف لمس لا تقل عن 44px (خيارات الإعدادات، إغلاق، أيقونات الشريط العلوي)
   - شريط الدرس السفلي صفّ واحد: تحقق (الأوسع) + تلميح + إبلاغ، ليتّسع الخيارات
   - «المزيد»: شبكة 2×3 بلا عنصر يتيم، وفيها المتجر والإعدادات */
(function(){
  if(window.__nfUX19)return;window.__nfUX19=1;
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  var CSS=
  /* أهداف اللمس */
  '#cele .tag,#cele .langrow .tag{min-height:44px!important;padding:8px 14px}'+
  '.xbtn{width:44px!important;height:44px!important}'+
  '.top .iconbtn,.top .sharebtn,.top .chip{position:relative}'+
  '.top .iconbtn::after,.top .sharebtn::after,.top .chip::after{content:"";position:absolute;inset:-6px -3px}'+
  /* شريط الدرس السفلي */
  '.lfoot:has([data-act=check]) .in{grid-auto-flow:column!important;grid-template-columns:1fr!important;grid-auto-columns:52px;align-items:stretch}'+
  '.lfoot .in>[data-act=check]{order:0;min-height:52px}'+
  '.lfoot .in>[data-hint]{order:1;font-size:0!important;min-height:52px;padding:0!important;display:grid;place-items:center;border-radius:16px}'+
  '.lfoot .in>[data-hint] .emico{font-size:1rem;margin:0!important;display:grid;place-items:center}.lfoot .in>[data-hint] svg{width:22px;height:22px}'+
  '.lfoot .in>[data-ux=rep]{order:2;min-height:52px;display:grid;place-items:center;border-radius:16px;border:2px solid var(--line);background:transparent;color:var(--muted);font-size:1.2rem;cursor:pointer}'+
  '.lfoot .in>[data-ux=rep]:focus-visible{outline:3px solid var(--focus);outline-offset:2px}'+
  '#lesson .repbtn{display:none!important}'+
  '.sr-seg2 button,.sr-cont,.btn.r5-khat{min-height:44px!important;height:auto!important}'+
  '.top .iconbtn::after,.top .sharebtn::after,.top .chip::after{inset:-6px -2px!important}'+
  /* خيارات الإعدادات: مجموعة من 3 خيارات أو أكثر تُعرض تحت الاسم بعرض كامل في شبكة متساوية بدل التفاف داخل كبسولة */
  '#cele .setrow:has(>.opts2>.tag:nth-child(3)){flex-direction:column!important;align-items:stretch!important;gap:8px}'+
  '#cele .setrow:has(>.opts2>.tag:nth-child(3))>.opts2{max-width:none!important;width:100%;display:grid!important;grid-template-columns:repeat(3,1fr);border-radius:16px!important;gap:4px}'+
  '#cele .setrow:has(>.opts2>.tag:nth-child(4))>.opts2{grid-template-columns:repeat(2,1fr)}'+
  '#cele .setrow>.opts2>.tag{justify-content:center;text-align:center;white-space:nowrap;padding:8px 6px!important}'+
  /* المزيد */
  '.msgrid{grid-template-columns:1fr 1fr 1fr!important;gap:10px!important}'+
  '.msgrid>button{min-height:84px}'+
  '@media (max-width:340px){.msgrid{grid-template-columns:1fr 1fr!important}}';
  function css(){if(document.getElementById('ux19css'))return;var s=document.createElement('style');s.id='ux19css';s.textContent=CSS;document.head.appendChild(s)}
  function foot(){
    var f=document.querySelector('.lfoot .in');if(!f||!f.querySelector('[data-act=check],.fb,.fx'))return;
    var h=f.querySelector('[data-hint]');if(h&&!h.getAttribute('aria-label'))h.setAttribute('aria-label',G(['تلميح','Hint','Indice']));
    if(!f.querySelector('[data-ux=rep]')){
      var b=document.createElement('button');b.type='button';b.setAttribute('data-ux','rep');
      b.setAttribute('aria-label',G(['أبلغ عن خطأ','Report a mistake','Signaler une erreur']));b.textContent='⚑';f.appendChild(b);
    }
  }
  function more(){
    var g=document.querySelector('.msgrid');if(!g)return;
    function add(sel,attr,val,label,srcSel){
      if(g.querySelector('['+attr+'="'+val+'"]'))return;
      var b=document.createElement('button');b.setAttribute(attr,val);b.type='button';
      var src=document.querySelector(srcSel+' svg');
      b.innerHTML=(src?src.outerHTML:'')+'<span>'+label+'</span>';g.appendChild(b);
    }
    add('','data-go','shop',G(['المتجر','Shop','Boutique']),'.shopchip');
    add('','data-act','settings',G(['الإعدادات','Settings','Réglages']),'.top [data-act=settings]');
  }
  /* بلاط الإعدادات داخل «المزيد»: أغلق الورقة ثم افتح الإعدادات */
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.msgrid [data-act=settings]');if(!t)return;
    e.stopPropagation();e.preventDefault();
    var c=document.querySelector('.msclose');if(c)c.click();
    setTimeout(function(){try{openSettings()}catch(x){}},60);
  },true);
  document.addEventListener('click',function(e){
    var r=e.target.closest&&e.target.closest('[data-ux=rep]');if(!r)return;
    var o=document.querySelector('#lesson .repbtn[data-act=report-q]');if(o)o.click();
  });
  var q=0;
  new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{foot();more()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
  css();try{foot();more()}catch(e){}
})();
