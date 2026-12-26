/* ===== شاشات الدخول: a = الزخرفية (الأولى)، b = الفجر (الجديدة). التبديل من الإعدادات أو S.spv ===== */
(function(){
  function stars(n,dl){let st='';for(let i=0;i<n;i++){st+='<i style="left:'+((i*37+11)%100)+'%;top:'+((i*53+7)%(dl||100))+'%;animation-delay:'+((i%9)*0.5)+'s;width:'+(2+(i%3))+'px;height:'+(2+(i%3))+'px"></i>'}return st}
  function slogan(){return esc(g3(['رفيقك لتعلّم الدين خطوة خطوة','Learn your faith step by step','Apprenez votre foi pas à pas']))}
  function buildA(d){
    const star='<svg class="spor" viewBox="-200 -200 400 400" aria-hidden="true"><g fill="none" stroke="#e6c473" stroke-linejoin="round"><circle r="190" stroke-width="1.2" class="dr"/><circle r="172" stroke-width=".8" stroke-dasharray="2 7" opacity=".7"/><rect x="-120" y="-120" width="240" height="240" stroke-width="1.6" class="dr"/><rect x="-120" y="-120" width="240" height="240" stroke-width="1.6" transform="rotate(45)" class="dr"/><circle r="146" stroke-width=".8" opacity=".55"/><rect x="-84" y="-84" width="168" height="168" stroke-width="1" transform="rotate(22.5)" opacity=".5"/><rect x="-84" y="-84" width="168" height="168" stroke-width="1" transform="rotate(67.5)" opacity=".5"/></g></svg>';
    const corner='<svg class="spcn" viewBox="0 0 80 80" aria-hidden="true"><g fill="none" stroke="#e6c473" stroke-width="1.4"><path d="M6 74V30Q6 6 30 6H74" /><path d="M16 74V34Q16 16 34 16H74" opacity=".5"/><circle cx="30" cy="30" r="5"/><path d="M30 20l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#e6c473" stroke="none" opacity=".9"/></g></svg>';
    d.className='va';
    d.innerHTML='<div class="spst">'+stars(34)+'</div><div class="spglow"></div>'+
      '<div class="spcns"><span class="c1">'+corner+'</span><span class="c2">'+corner+'</span><span class="c3">'+corner+'</span><span class="c4">'+corner+'</span></div>'+
      '<div class="spc"><div class="sparch">'+star+'<div class="mas sph">'+hoopoe('happy',128)+'</div></div><h1><span>نور الفرقان</span></h1><div class="spdv"><b></b><em>✦</em><b></b></div><p class="spv">﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾</p><small>'+slogan()+'</small></div><div class="spbar"><b></b></div>';
    return 5200;
  }
  function buildB(d){
    const sky='<svg class="dbsk" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+
      '<g fill="#0c3a4a" opacity=".55"><path d="M0 130V96h30V84a14 14 0 0 1 28 0v12h40V80h8V62l6-14 6 14v18h8v16h54V90a30 30 0 0 1 60 0v6h60V80h8V62l6-14 6 14v18h8v16h30V84a14 14 0 0 1 28 0v12h22v34z"/></g>'+
      '<g fill="#061c26"><path d="M0 130V108h46V98a18 18 0 0 1 36 0v10h30V70h10V50l7-18 7 18v20h10v38h30v-14a50 50 0 0 1 100 0v14h30V70h10V50l7-18 7 18v20h10v38h32V98a18 18 0 0 1 36 0v10h42v22z"/><rect x="199" y="26" width="2" height="22"/><circle cx="200" cy="24" r="3"/></g></svg>';
    d.className='vb';
    d.innerHTML='<div class="dbst">'+stars(40,60)+'</div><div class="dbsun"></div><div class="dbmoon"></div>'+
      '<div class="dbm">'+sky+'</div>'+
      '<div class="dbc"><div class="dbh">'+hoopoe('happy',120)+'</div><div class="dbt"><span>نور الفرقان</span></div><div class="dbl"></div><p class="dbv">﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾</p><div class="dbs">'+slogan()+'</div></div><div class="dbbar"><b></b></div>';
    return 5600;
  }
  function buildC(d){
    const tile='<svg class="dcpat" aria-hidden="true"><defs><pattern id="dcp" width="64" height="64" patternUnits="userSpaceOnUse"><g fill="none" stroke="#b8892e" stroke-width="1"><rect x="14" y="14" width="36" height="36"/><rect x="14" y="14" width="36" height="36" transform="rotate(45 32 32)"/><circle cx="32" cy="32" r="6"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#dcp)"/></svg>';
    const book='<svg class="dcbk" viewBox="0 0 240 150" aria-hidden="true"><path d="M8 132Q120 154 232 132V112Q120 132 8 112Z" fill="#0f5c52"/><path d="M8 132Q120 154 232 132" fill="none" stroke="#d9b45a" stroke-width="2"/><g class="pgl"><path d="M120 126Q70 106 12 113V30Q70 22 120 42Z" fill="#fffaf0" stroke="#c9a14a" stroke-width="1.5"/><g stroke="#b8892e" stroke-width="1.4" opacity=".6" fill="none"><path d="M30 52Q70 46 108 58M30 66Q70 60 108 72M30 80Q70 74 108 86M30 94Q70 88 108 100"/></g></g><g class="pgr"><path d="M120 126Q170 106 228 113V30Q170 22 120 42Z" fill="#fffaf0" stroke="#c9a14a" stroke-width="1.5"/><g stroke="#b8892e" stroke-width="1.4" opacity=".6" fill="none"><path d="M132 58Q170 46 210 52M132 72Q170 60 210 66M132 86Q170 74 210 80M132 100Q170 88 210 94"/></g></g></svg>';
    let pr='';for(let i=0;i<18;i++){pr+='<i style="left:'+(30+((i*29)%46))+'%;animation-delay:'+(1.4+(i%9)*0.32)+'s;animation-duration:'+(3.2+(i%4)*0.5)+'s;width:'+(3+(i%3))+'px;height:'+(3+(i%3))+'px"></i>'}
    d.className='vc';
    d.innerHTML=tile+'<div class="dcray"></div><div class="dcpt">'+pr+'</div><div class="dcc"><div class="dch">'+hoopoe('happy',112)+'</div><div class="dcb">'+book+'</div><div class="dct"><span>نور الفرقان</span></div><div class="dcl"><b></b><em>✦</em><b></b></div><p class="dcv">﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾</p><div class="dcs">'+slogan()+'</div></div><div class="dcdots"><i></i><i></i><i></i></div>';
    return 5600;
  }
  /* m = المحراب: الافتراضية، بنفس لغة التطبيق (ليل أخضر وذهب) */
  function buildM(d){
    let st='';for(let i=0;i<22;i++){const z=3+(i%4)*2;st+='<i style="left:'+((i*41+7)%97)+'%;top:'+((i*29+5)%94)+'%;width:'+z+'px;height:'+z+'px;opacity:'+(0.18+(i%5)*0.09).toFixed(2)+'"></i>'}
    const arch='<svg class="spm-a" viewBox="0 0 220 250" aria-hidden="true"><path d="M8 244V112C8 62 62 46 110 6c48 40 102 56 102 106v132z" fill="#123A48" stroke="#E9C25A" stroke-width="3"/><path d="M20 236V114c0-40 46-54 90-90 44 36 90 50 90 90v122z" fill="none" stroke="#E9C25A" stroke-width="1.2" opacity=".5"/><path d="M0 244h220" stroke="#E9C25A" stroke-width="4" stroke-linecap="round"/></svg>';
    d.className='vm';
    d.innerHTML='<div class="spm-st">'+st+'</div><div class="spm-c"><div class="spm-n">'+arch+'<b class="spm-mn"></b><div class="spm-h">'+hoopoe('happy',116)+'</div></div>'+
      '<h1>نور الفرقان</h1><p class="spm-v">﴿وَقُل رَّبِّ زِدْنِي عِلْمًا﴾</p><small>'+slogan()+'</small><div class="spm-bar"><b></b></div></div>';
    return 3000;
  }
  (function(){
    const star=(function(){const o=[];for(let i=0;i<16;i++){const r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
    const el=document.createElement('style');
    el.textContent=
     '#splash.vm{background:radial-gradient(90% 50% at 50% 38%,rgba(242,201,76,.18),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.05) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.05) 26px 27px),#081F16;transition:opacity .28s ease,transform .28s ease}'+
     '#splash .spm-st i{position:absolute;background:#FFF3C4;clip-path:'+star+'}'+
     '#splash .spm-c{position:relative;display:grid;justify-items:center;padding:0 20px}'+
     '#splash .spm-n{position:relative;width:min(58vw,230px,34vh);aspect-ratio:220/250;animation:spmA .4s cubic-bezier(.2,.8,.2,1) both}'+
     '#splash .spm-a{display:block;width:100%;height:100%}'+
     '#splash .spm-mn{position:absolute;top:30%;right:22%;width:22px;height:22px;border-radius:50%;box-shadow:-6px 4px 0 0 #F7DE7A;animation:spmF .3s .3s both}'+
     '#splash .spm-h{position:absolute;left:0;right:0;bottom:4%;display:flex;justify-content:center;animation:spmH .4s .08s cubic-bezier(.2,1.4,.4,1) both}'+
     '#splash .spm-h svg{width:auto;height:auto;max-width:56%;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}'+
     '#splash.vm h1{margin:14px 0 0;font-size:2.4rem;line-height:1.35;color:#F7DE7A;opacity:1;animation:spmU .32s .16s cubic-bezier(.2,.8,.2,1) both}'+
     '#splash .spm-v{margin:4px 0 6px;font:400 1.3rem/1.9 var(--quran,serif);color:#FAF1CC;animation:spmU .32s .24s both}'+
     '#splash.vm small{opacity:1;color:#B9C9A8;animation:spmU .32s .32s both}'+
     '#splash .spm-bar{margin-top:22px;width:150px;height:4px;border-radius:4px;background:rgba(242,201,76,.18);overflow:hidden}'+
     '#splash .spm-bar b{display:block;height:100%;background:linear-gradient(90deg,#FFF1BC,#EBC555);transform-origin:right;animation:spmB 1.7s .1s cubic-bezier(.3,0,.3,1) both}'+
     'html[dir=ltr] #splash .spm-bar b{transform-origin:left}'+
     '@keyframes spmA{from{opacity:0;transform:translateY(14px) scale(.92)}}@keyframes spmH{from{opacity:0;transform:translateY(26px) scale(.7)}}@keyframes spmU{from{opacity:0;transform:translateY(12px)}}@keyframes spmF{from{opacity:0}}@keyframes spmB{from{transform:scaleX(0)}}'+
     '#splash.vm.quick *{animation-delay:0s!important;animation-duration:.5s!important}#splash.vm.quick *{animation-duration:.3s!important}#splash.vm.quick .spm-bar b{animation-duration:.8s!important}'+
     '@media(prefers-reduced-motion:reduce){#splash.vm *{animation:none!important}}';
    document.head.appendChild(el);
  })();
  window.showSplash=function(kind){
    try{
      const old=document.getElementById('splash');if(old)old.remove();
      const d=document.createElement('div');d.id='splash';
      let ms=(kind==='a'?buildA:kind==='c'?buildC:kind==='b'?buildB:buildM)(d);
      /* الزائر العائد أو من يفضّل تقليل الحركة: شاشة قصيرة */
      let seen=false,reduce=false;try{seen=!!localStorage.getItem('nf-seen');localStorage.setItem('nf-seen','1')}catch(e){}
      try{reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
      if(seen||reduce){d.classList.add('quick');ms=reduce?600:(d.className==='vm'?900:1500)}else ms=Math.min(ms,d.className==='vm'?1900:3000);d.setAttribute('title','اضغط للتخطي');
      document.body.appendChild(d);
      document.documentElement.classList.remove('nfboot');
      const end=function(){if(!d.isConnected||d.classList.contains('out'))return;d.classList.add('out');setTimeout(function(){d.remove()},d.classList.contains('vm')?300:d.classList.contains('quick')?450:650)};
      d.addEventListener('click',end);setTimeout(end,ms);
    }catch(e){}
  };
  try{if(!sessionStorage.getItem('nfsp')){sessionStorage.setItem('nfsp','1');showSplash(S.spv||'m')}}catch(e){}
  const es=extraSettings;
  extraSettings=function(){
    const k=S.spv||'m';
    return es()+'<div class="setrow"><span>'+esc(g3(['شاشة الدخول','Intro screen','Écran d’accueil']))+'</span><span class="opts2"><button class="tag" data-spv="m" aria-pressed="'+(k==='m')+'">'+esc(g3(['المحراب','Mihrab','Mihrab']))+'</button><button class="tag" data-spv="b" aria-pressed="'+(k==='b')+'">'+esc(g3(['الفجر','Dawn','Aube']))+'</button><button class="tag" data-spv="a" aria-pressed="'+(k==='a')+'">'+esc(g3(['الزخرفية','Ornate','Ornée']))+'</button><button class="tag" data-spv="c" aria-pressed="'+(k==='c')+'">'+esc(g3(['المصحف','Mushaf','Mushaf']))+'</button></span></div>';
  };
  document.addEventListener('click',function(e){
    const b=e.target.closest&&e.target.closest('[data-spv]');if(!b)return;
    S.spv=b.getAttribute('data-spv');save();openSettings();showSplash(S.spv);
  });
})();
