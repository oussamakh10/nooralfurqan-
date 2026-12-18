/* ===== learn23: صفحة التعلّم — بلاطات أدوات بأيقونات، مسار بخيوط وصلة، عقدة شهادة الوحدة ===== */
(function(){
  if(window.__nfL23)return;window.__nfL23=1;
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  function E(s){try{return esc(s)}catch(e){return String(s)}}
  var SV='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">';
  var IC={
    mixed:SV+'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
    place:SV+'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/></svg>',
    cards:SV+'<rect x="3" y="8" width="13" height="13" rx="2.5"/><path d="M8 8V6.5A2.5 2.5 0 0 1 10.5 4H19a2 2 0 0 1 2 2v8.5a2.5 2.5 0 0 1-2.5 2.5H16"/></svg>',
    timer:SV+'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 3h5M12 3v3"/></svg>'
  };
  var TROPHY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10v5.5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5.5H4v1.8A3.7 3.7 0 0 0 7.7 11M17 5.5h3v1.8A3.7 3.7 0 0 1 16.3 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 14v3.5M8.5 20.5h7M9.5 17.5h5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>';
  var CSS=
  /* ---- أدوات سريعة: أزرار دائرية بأيقونات ---- */
  '.ln-tools{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;margin:6px 0 16px!important;align-items:stretch}'+
  '.ln-tool.t23{display:grid;justify-items:center;align-content:start;gap:8px;min-height:0;padding:12px 2px 10px;border:1px solid var(--line)!important;background:var(--surface)!important;box-shadow:0 2px 0 color-mix(in srgb,var(--line) 80%,transparent)!important;border-radius:16px;text-align:center;cursor:pointer;transition:transform .1s,box-shadow .1s}.ln-tool.t23:active{transform:translateY(2px);box-shadow:none!important}'+
  '.t23-i{position:relative;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--tc) 16%,transparent);color:var(--tc);border:1px solid color-mix(in srgb,var(--tc) 38%,transparent)}.t23-i svg{width:23px;height:23px}'+
  ''+
  ':root[data-theme="light"] .t23-i{color:color-mix(in srgb,var(--tc) 55%,#000)}@media (prefers-color-scheme:light){:root:not([data-theme="dark"]) .t23-i{color:color-mix(in srgb,var(--tc) 55%,#000)}}'+
  '.t23-x{display:grid;gap:4px;justify-items:center;min-width:0}.t23-x b{font:800 .78rem/1.3 var(--display);text-wrap:balance}'+
  '.t23-p{display:inline-block;padding:0 9px;border-radius:99px;background:var(--line);color:var(--muted);font:800 .68rem/1.6 var(--text)}'+
  '.ln-tool.t23.k-mixed{--tc:#7FA6C0;--tcd:#5C84A0}.ln-tool.t23.k-place{--tc:#A596C8;--tcd:#7E70A3}.ln-tool.t23.k-cards{--tc:#D1A869;--tcd:#A98446}.ln-tool.t23.k-timer{--tc:#CC827D;--tcd:#A55F5B}'+
  '.ln-tool.t23.k-timer[aria-pressed="true"] .t23-p{background:var(--ok,#2E9D5B);color:#fff}'+
  '.ln-tool.t23.k-timer[aria-pressed="true"] .t23-i{outline:3px solid color-mix(in srgb,var(--tc) 35%,transparent);outline-offset:3px}'+
  /* ---- بطاقات أعلى الصفحة أخفّ ---- */
  '.hpcard{display:flex!important;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;padding:10px 14px!important}.hpcard .hprow{margin:0!important}.hpcard .hpinfo{margin:0!important;font-size:.88rem}'+
  '.ptcard{grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px 10px!important;padding:12px 14px!important;margin:10px 0!important}.ptcard .btn{min-height:44px;padding:0 16px;white-space:nowrap}'+
  '.ln-hero{padding:14px!important}.ln-ring{width:68px!important;height:68px!important}.ln-ring b{width:54px!important;height:54px!important;font-size:.95rem!important}.ln-ht p{font-size:.82rem!important}'+
  '.lvseg button{white-space:nowrap;font-size:.9rem;padding-inline:6px}'+
  /* ---- رأس الوحدة ---- */
  'section.unit .uh .un{width:48px!important;height:48px!important}'+
  'section.unit .uh .ut b{line-height:1.25}section.unit .uh .ut small{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}'+
  /* ---- المسار ---- */
  '.pt21{position:relative;gap:34px!important;padding:26px 0 18px!important}'+
  '.pt23-c{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:0}'+
  '.pt23-off{fill:none;stroke:color-mix(in srgb,var(--muted) 55%,transparent);stroke-width:6;stroke-linecap:round;stroke-dasharray:1 13}'+
  '.pt23-on{fill:none;stroke:var(--uc);stroke-width:7;stroke-linecap:round;opacity:.9}'+
  '.pt21-s{z-index:1}'+
  '.pt21-n{position:relative}'+
  '.pt21-n.cur::before{content:"";position:absolute;inset:-5px;border-radius:50%;border:3px solid var(--uc);opacity:0;animation:p23r 2.2s ease-out infinite;pointer-events:none}'+
  '@keyframes p23r{0%{transform:scale(.92);opacity:.6}100%{transform:scale(1.4);opacity:0}}'+
  '.pt21-n.trophy svg{width:34px;height:34px}.pt21-n.trophy.lock{opacity:.8}'+
  '.pt21-n.trophy.done{animation:p23t 2.4s ease-in-out infinite}'+
  '@keyframes p23t{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}'+
  'section.unit .pt21~.ln-cert{display:none}'+
  '@media (prefers-reduced-motion:reduce){.pt21-n.cur::before,.pt21-n.trophy.done{animation:none}.ln-tool.t23{transition:none}}';
  function css(){if(document.getElementById('l23css'))return;var s=document.createElement('style');s.id='l23css';s.textContent=CSS;document.head.appendChild(s)}

  /* ---- أزرار الأدوات ---- */
  var TT={
    place:['تحديد المستوى','Placement test','Test de niveau'],
    mixed:['تمارين متنوعة','Mixed practice','Exercices variés'],
    cards:['بطاقات','Flashcards','Cartes'],
    timer:['تحدي الوقت','Time challenge','Défi chrono']
  };
  function tools(){
    [].forEach.call(document.querySelectorAll('.ln-tools .ln-tool:not(.t23)'),function(b){
      var k=b.getAttribute('data-act')||(b.hasAttribute('data-tm')?'timer':'');if(!IC[k])return;
      var t=G(TT[k]),sub='',lab=t;
      if(k==='timer'){
        var on=b.getAttribute('aria-pressed')==='true',st=on?G(['يعمل','On','Activé']):G(['متوقف','Off','Désactivé']);
        sub='<small><span class="t23-p">'+E(st)+'</span></small>';lab=t+': '+st;
      }
      b.classList.add('t23','k-'+k);b.setAttribute('aria-label',lab);
      b.innerHTML='<span class="t23-i">'+IC[k]+'</span><span class="t23-x"><b>'+E(t)+'</b>'+sub+'</span>';
    });
  }

  /* ---- خيوط المسار ---- */
  function draw(pt){
    var svg=pt.querySelector('.pt23-c');if(!svg)return;
    var R=pt.getBoundingClientRect();if(!R.width||!R.height)return;
    var ss=[].slice.call(pt.querySelectorAll('.pt21-s')),on='',off='',i;
    svg.setAttribute('viewBox','0 0 '+R.width+' '+R.height);
    for(i=0;i<ss.length-1;i++){
      var an=ss[i].querySelector('.pt21-n'),bn=ss[i+1].querySelector('.pt21-n');if(!an||!bn)continue;
      var ar=an.getBoundingClientRect(),br=bn.getBoundingClientRect(),as=ss[i].getBoundingClientRect(),bs=ss[i+1].getBoundingClientRect();
      var x1=ar.left+ar.width/2-R.left,y1=as.bottom-R.top+3,x2=br.left+br.width/2-R.left,y2=bs.top-R.top-3,my=(y1+y2)/2;
      var d='M'+x1.toFixed(1)+' '+y1.toFixed(1)+'C'+x1.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+my.toFixed(1)+' '+x2.toFixed(1)+' '+y2.toFixed(1);
      if(an.classList.contains('done'))on+=d;else off+=d;
    }
    svg.innerHTML='<path class="pt23-off" d="'+off+'"/><path class="pt23-on" d="'+on+'"/>';
  }
  function trails(){
    [].forEach.call(document.querySelectorAll('section.unit .pt21:not([data-l23])'),function(pt){
      pt.setAttribute('data-l23','1');
      var sec=pt.closest('section.unit'),hb=sec&&sec.querySelector('.uh[data-unit]'),ui=hb?+hb.getAttribute('data-unit'):-1,u=ui>=0?DATA[ui]:null;
      pt.insertAdjacentHTML('afterbegin','<svg class="pt23-c" aria-hidden="true"></svg>');
      if(u){
        var all=0;try{all=unitDone(u)===u.lessons.length}catch(e){}
        var ps=0;try{ps=examPassed(ui)}catch(e){}var lbl=ps?G(['شهادة الوحدة','Unit certificate','Certificat de l’unité']):G(['اختبار الوحدة','Unit exam','Examen de l’unité']);
        pt.insertAdjacentHTML('beforeend','<div class="pt21-s pt23-end'+(all?'':' lk')+'" role="listitem" style="--x:0px"><button class="pt21-n trophy '+(all?(ps?'done':'done ex'):'lock')+'" '+(all?(ps?'data-cert="'+ui+'"':'data-exam="'+ui+'"'):'disabled')+' aria-label="'+E(lbl)+'">'+TROPHY+'</button><span class="pt21-t">'+E(lbl)+'</span></div>');
      }
      var go=function(){draw(pt)};
      if(window.ResizeObserver){try{new ResizeObserver(go).observe(pt)}catch(e){}}
      window.addEventListener('resize',go);
      go();
    });
  }

  var q=0;
  new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{tools();trails()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
  css();try{tools();trails()}catch(e){}
})();
