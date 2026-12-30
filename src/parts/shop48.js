/* ===== shop48: */
/* ===== shop48: متجر بتخطيط «المسرح + اللوحة السفلية»: هدهد كبير يرتدي ما تختاره، وشبكة 3 أعمدة، وتبويبات سفلية ===== */
(function(){
  if(window.__nfS48)return;window.__nfS48=1;
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var VTAB='hoopoe',SEL=null;
  var IC2={
    hoopoe:'<path d="M4 15c0-5 3-9 8-9s8 4 8 9"/><path d="M2 15h20"/><path d="M8 15v3M16 15v3"/>',
    boost:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    look:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.200"/><circle cx="12" cy="7.500" r="1.200"/><circle cx="16" cy="10" r="1.200"/><path d="M12 21c-2 0-2-2-1-3s0-2-2-2"/>',
    titles:'<path d="M4 12l8-8h8v8l-8 8z"/><circle cx="15.500" cy="8.500" r="1.300"/>',
    mine:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>'};
  function ico(k){return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC2[k]+'</svg>'}
  function dl3(){var n=new Date(),m=new Date(n);m.setHours(24,0,0,0);var t=Math.max(0,Math.floor((m-n)/60000)),h=Math.floor(t/60),mi=t%60;return LANG==='ar'?h+'س '+mi+'د':h+'h '+mi+'m'}
  function tabs(){return [['hoopoe',tt(['الهدهد','Hoopoe','Hoopoe'])],['boost',tt(['مساعدات','Boosts','Aides'])],['look',tt(['المظهر','Look','Style'])],['titles',tt(['ألقاب','Titles','Titres'])],['mine',tt(['مقتنياتي','Mine','Mes objets'])]]}
  function esc2(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function wearable(it){return it.eq==='hat'||it.eq==='face'||it.eq==='neck'||it.eq==='hand'||it.k==='set'}
  function listFor(A,tab){
    var I=A.ITEMS;
    if(tab==='hoopoe')return I.filter(function(i){return A.tabOf(i)==='hoopoe'}).sort(function(a,b){return (b.k==='set')-(a.k==='set')});
    if(tab==='boost')return I.filter(function(i){return A.tabOf(i)==='boost'});
    if(tab==='look')return I.filter(function(i){var t=A.tabOf(i);return t==='colors'||t==='scenes'||t==='qbg'||t==='screens'});
    if(tab==='titles')return I.filter(function(i){return A.tabOf(i)==='titles'});
    return I.filter(function(i){return A.isOwned(i)});
  }
  function cell(A,it){
    var own=(it.k==='own'||it.k==='set')&&A.isOwned(it),eq=own&&A.equipped(it),pr=A.priceOf(it),d=A.dealItem(),deal=d&&d.id===it.id;
    var bot=own?'<span class="s3ok">'+(eq?tt(['مُستخدَم','In use','Utilisé']):tt(['مملوك','Owned','Possédé']))+'</span>':'<span class="s3pr'+(S.xp<pr?' lack':'')+'">'+IC.gem+'<b>'+N(pr)+'</b></span>';
    var rr=it.k==='set'?'r4':A.rar(it)[1];
    return '<button type="button" data-r="'+rr+'" class="s3c'+(SEL===it.id?' on':'')+(own?' own':'')+(eq?' eq':'')+'" data-s3="sel:'+it.id+'" aria-pressed="'+(SEL===it.id)+'" aria-label="'+esc2(it.t)+'">'+(deal?'<i class="s3deal">−30%</i>':'')+A.art(it)+'<em>'+esc2(it.t)+'</em>'+bot+'</button>';
  }
  function bar(A){
    if(!SEL)return '';
    var it=A.ITEMS.find(function(x){return x.id===SEL});if(!it)return '';
    var own=(it.k==='own'||it.k==='set')&&A.isOwned(it),pr=A.priceOf(it),btn;
    if(own){btn=A.equipped(it)?((it.eq==='pal'||it.eq==='spv')?'<button class="btn gold" disabled>'+tt(['مُستخدَم','In use','Utilisé'])+'</button>':'<button class="btn ghost" data-shop="eq:'+it.id+'">'+tt(['إزالة','Remove','Retirer'])+'</button>'):'<button class="btn gold" data-shop="eq:'+it.id+'">'+tt(['استخدم','Use','Utiliser'])+'</button>'}
    else btn='<button class="btn gold'+(S.xp<pr?' dim':'')+'" data-shop="buy:'+it.id+'">'+IC.gem+'<b>'+N(pr)+'</b></button>';
    var st='';if(it.id==='freeze')st=' · '+N(S.freeze||0)+'/3';if(it.id==='hp:full')st=' · '+N(hpNow())+'/5';
    return '<div class="s3bar"><div><b>'+esc2(it.t)+'</b><small>'+esc2(it.d)+st+'</small></div>'+btn+'</div>';
  }
  function build(A){
    var tl=A.titleText(),gift=A.giftState(),d=A.dealItem(),list=listFor(A,VTAB),h='';
    if(VTAB!=='boost'&&VTAB!=='mine'&&!SEL&&list.length&&VTAB==='hoopoe'){}
    var stage='<div class="s3stage" data-scn="'+(S.scn||'')+'"><div class="s3sky"></div>'+
      '<svg class="s3city" viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 90V62c20-8 30-26 50-26s30 18 50 26v-14h10V30l8-14 8 14v18h10v14c20-6 38-30 66-30s46 24 66 30V50h10V32l8-16 8 16v18h10v12c22-6 30-22 50-22s30 14 54 22V90z" fill="#0b3a3a" opacity=".6"/></svg>'+
      '<div class="s3top"><span class="s3bal">'+IC.gem+'<b>'+N(S.xp)+'</b></span>'+
      '<button type="button" class="s3gift'+(gift.can?'':' done')+'" data-shop="gift"'+(gift.can?'':' disabled')+' aria-label="'+tt(['هدية اليوم','Daily gift','Cadeau du jour'])+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18"/><path d="M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/></svg>'+(gift.can?'<b>+'+N(gift.n)+'</b>':'')+'</button></div>'+
      '<div class="s3hp"><div class="s3glow"></div>'+A.outfitSvg(140)+'</div>'+(tl?'<span class="s3tl">'+esc2(tl)+'</span>':'')+'</div>';
    var sheet='<div class="s3sheet"><div class="s3hd"><div><b>'+tabs().filter(function(t){return t[0]===VTAB})[0][1]+'</b>'+(VTAB==='hoopoe'||VTAB==='look'||VTAB==='titles'?'<small>'+tt(['المس عنصرًا لتجربته','Tap to try','Touchez pour essayer'])+'</small>':'')+'</div>'+
      (d&&(VTAB==='hoopoe'||VTAB==='look')?'<span class="s3dl">'+tt(['عرض اليوم −30%','Deal −30%','Offre −30%'])+' · '+dl3()+'</span>':'')+'</div>';
    sheet+='<div class="s3tabs" role="tablist">'+tabs().map(function(t){return '<button type="button" role="tab" aria-selected="'+(VTAB===t[0])+'" class="'+(VTAB===t[0]?'on':'')+'" data-s3="tab:'+t[0]+'">'+ico(t[0])+'<span>'+t[1]+'</span></button>'}).join('')+'</div>';
    if(VTAB==='boost')sheet+=A.restoreHtml()+A.goalHtml();
    if(VTAB==='look'){
      var grp=[['colors','ألوان التطبيق'],['scenes','مشاهد المتجر'],['qbg','خلفيات الأسئلة'],['screens','شاشة الدخول']];
      grp.forEach(function(g){var l=list.filter(function(i){return A.tabOf(i)===g[0]});if(l.length)sheet+='<h3 class="s3h">'+g[1]+'</h3><div class="s3g'+(g[0]==='colors'||g[0]==='qbg'?' s3sw':'')+'">'+l.map(function(i){return cell(A,i)}).join('')+'</div>'});
    }else if(VTAB==='mine'&&!list.length)sheet+='<p class="muted s3empty">'+tt(['لا مقتنيات بعد. اختر شيئًا من التبويبات واشتره بنقاطك.','Nothing yet. Pick something and buy it with your points.','Rien pour l\'instant. Choisissez un objet et achetez-le avec vos points.'])+'</p>';
    else sheet+='<div class="s3g">'+list.map(function(i){return cell(A,i)}).join('')+'</div>';
    if(VTAB==='boost')sheet+=A.earnHtml();
    sheet+='<p class="muted s3note">'+tt(['كل المشتريات بالنقاط فقط، ولا تتطلب مالًا.','Everything costs points only, never money.','Tout s\'achète avec des points, jamais avec de l\'argent.'])+'</p>'+bar(A)+'</div>';
    return '<h1 class="sr">'+tt(['المتجر','Shop','Boutique'])+'</h1><div class="s3">'+stage+sheet+'</div>';
  }
  window.nfShopV3=function(A){
    try{
      var el=document.getElementById('page');if(!el)return false;
      /* قراءة موضع التمرير تجبر المتصفح على حساب الصفحة، فلا نقرؤه إلا عند إعادة رسم المتجر نفسه */
      var y=el.querySelector('.s3')?(window.scrollY||0):0;
      el.innerHTML=build(A);
      if(y)window.scrollTo(0,y); /* عند y=0 لا حاجة، وتفادي حساب مكرر للصفحة */
      return true;
    }catch(e){return false}
  };
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-s3]');if(!b)return;
    var A=window.NF_SHOP2;if(!A)return;
    var v=b.getAttribute('data-s3'),a=v.split(':')[0],id=v.split(':').slice(1).join(':');
    if(a==='tab'){VTAB=id;SEL=null;A.setTry(null);A.render();return}
    if(a==='sel'){
      SEL=(SEL===id)?null:id;
      var it=A.ITEMS.find(function(x){return x.id===SEL});
      A.setTry(it&&wearable(it)?it.id:null);
      A.render();
    }
  },true);
  var st=document.createElement('style');st.id='s48css';
  st.textContent=
   '.s3{display:grid;gap:0;margin:0 -2px}'+
   '.s3stage{position:relative;z-index:3;height:min(29vh,236px);min-height:204px;border-radius:0 0 30px 30px;overflow:hidden;display:grid;place-items:center;background:#0b2f3a;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}'+
   '.s3sky{position:absolute;inset:0;background:radial-gradient(120% 80% at 80% 8%,rgba(255,236,170,.35),transparent 45%),linear-gradient(180deg,#0b2a45 0%,#1b6a73 58%,#e3b768 120%)}'+
   '.s3sky:before{content:"";position:absolute;inset:0;background-image:radial-gradient(circle,#fff6dc 1px,transparent 1.600px);background-size:46px 38px;opacity:.35;mask-image:linear-gradient(180deg,#000,transparent 70%)}'+
   '.s3city{position:absolute;inset-inline:0;bottom:0;width:100%;height:42%}'+
   '.s3top{position:absolute;top:10px;inset-inline:12px;display:flex;justify-content:space-between;align-items:center;z-index:2}'+
   '.s3bal{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 10px;border-radius:99px;background:#fffdf5;color:#0f3b3a;font:800 1.1rem var(--display);box-shadow:0 3px 0 rgba(0,0,0,.18)}.s3bal svg{width:24px;height:24px}.s3bal b{font-variant-numeric:tabular-nums}'+
   '.s3gift{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:99px;padding:8px 12px;font:800 .9rem var(--display);color:#1C1503;background:linear-gradient(180deg,#F8DD76,#E2B531);box-shadow:0 3px 0 #9B7410;cursor:pointer}.s3gift.done{background:rgba(255,255,255,.2);color:#e8dfb4;box-shadow:none}'+
   '.s3hp{position:relative;z-index:1;display:grid;place-items:center;margin-top:30px}.s3glow{position:absolute;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,170,.55),transparent 68%)}.s3hp svg{position:relative}'+
   '.s3tl{position:absolute;bottom:12px;z-index:2;padding:3px 14px;border-radius:99px;background:#F2C94C;color:#1C1503;font:800 .82rem var(--display)}'+
   '.s3sheet{position:relative;z-index:2;margin-top:-18px;padding:30px 12px 120px;border-radius:30px 30px 0 0;background:var(--surface,#17383a);border-top:2px solid var(--line);display:grid;gap:12px}'+
   '.s3hd{display:flex;align-items:center;justify-content:space-between;gap:8px}.s3hd b{display:block;font:800 1.2rem var(--display)}.s3hd small{color:var(--muted);font-size:.8rem}'+
   '.s3dl{flex:none;padding:5px 12px;border-radius:99px;background:#FF9F45;color:#2A1200;font:800 .8rem var(--display);font-variant-numeric:tabular-nums}'+
   '.s3tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;padding:4px;border-radius:20px;background:var(--bg-soft,rgba(0,0,0,.14))}.s3tabs button{display:grid;justify-items:center;gap:2px;border:0;border-radius:16px;padding:8px 2px 6px;background:none;color:var(--muted);font:700 .72rem var(--display);cursor:pointer}.s3tabs button.on{background:var(--surface-hi,var(--surface));color:var(--fg);box-shadow:0 0 0 2px var(--gold)}'+
   '.s3h{margin:6px 2px 0;font:800 .95rem var(--display);color:var(--muted)}'+
   '.s3g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'+
   '.s3c{position:relative;display:grid;grid-template-rows:auto auto auto;justify-items:center;gap:4px;padding:10px 6px 8px;border:2px solid var(--line);border-radius:22px;background:var(--bg-soft,rgba(255,255,255,.05));color:var(--fg);font:inherit;cursor:pointer;min-width:0}'+
   '.s3c.on{border-color:var(--gold);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 35%,transparent);background:color-mix(in srgb,var(--gold) 10%,var(--bg-soft,transparent))}'+
   '.s3c .shi.big{width:64px;height:64px;margin:0}.s3c .shi.big svg{max-width:60px;max-height:60px}.s3c .shi.ttl{width:100%;max-width:none;height:64px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(135deg,#0F3B3A,#0A2A22);color:#F2C94C;border:2px solid #E2B94E;font:800 .78rem var(--display);padding:0 6px;text-align:center}'+
   '.s3c .shi.big.sw{background:var(--sw)!important;width:56px;height:56px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.25)}.s3c .shi.big.sw.qb{border-radius:16px;width:64px}'+
   '.s3sheet .btn{white-space:nowrap}.s3dl{white-space:nowrap}'+
   '.s3c em{font-style:normal;font:800 .8rem/1.2 var(--display);text-align:center;min-height:2.4em;display:grid;align-items:center}'+
   '.s3pr{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:99px;background:rgba(242,201,76,.16);font:800 .85rem var(--display);font-variant-numeric:tabular-nums}.s3pr svg{width:16px;height:16px}.s3pr.lack{opacity:.65}'+
   '.s3ok{padding:3px 10px;border-radius:99px;background:rgba(63,191,138,.2);color:#3FBF8A;font:800 .75rem var(--display)}.s3c.eq .s3ok{background:#3FBF8A;color:#04271a}'+
   '.s3deal{position:absolute;top:-8px;inset-inline-start:8px;font-style:normal;background:#FF9F45;color:#2A1200;padding:2px 8px;border-radius:99px;font:800 .7rem var(--display)}'+
   '.s3bar{position:sticky;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:4;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:20px;background:#0B2A1E;color:#FAF1CC;border:2px solid #F2C94C;box-shadow:0 8px 24px rgba(0,0,0,.4)}.s3bar b{display:block;font:800 1rem var(--display)}.s3bar small{display:block;color:#E6DCAB;font-size:.78rem;line-height:1.3;max-width:20ch}.s3bar>div{min-width:0}.s3bar .btn{flex:none;width:auto;display:inline-flex;align-items:center;gap:6px;min-width:96px;padding-inline:16px;justify-content:center}.s3bar .btn svg{width:18px;height:18px}.s3bar .btn.dim{opacity:.6}'+
   '.s3note{font-size:.82rem;text-align:center;margin:6px 4px}.s3empty{text-align:center;padding:20px 8px}'+
   '';
  document.head.appendChild(st);
})();
