/* ===== flow21: تلميح فعّال بحدّ يومي، دخول بنفس هوية التطبيق، البحث أعلى الرئيسية، مسار التعلّم بأسلوب العقد المتعرّجة ===== */
(function(){
  if(window.__nfF21)return;window.__nfF21=1;
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  function E(s){try{return esc(s)}catch(e){return String(s)}}
  var MAXH=3;
  function day(){return new Date().toISOString().slice(0,10)}
  function H(){var h=S.hnt;if(!h||h.d!==day()){h=S.hnt={d:day(),n:0}}return h}
  var CSS=
  /* ---- خطوط مزخرفة وألوان العلامة ---- */
  '.top .brand span{font-family:"Amiri Quran",var(--display)!important;font-weight:400!important;font-size:1.5rem!important;line-height:1.2;letter-spacing:0!important;color:transparent!important;-webkit-text-fill-color:transparent;background:linear-gradient(180deg,#FFF3BF 0%,#F4CB55 48%,#C48A22 100%);-webkit-background-clip:text;background-clip:text;text-shadow:none!important;filter:drop-shadow(0 1px 0 rgba(48,28,0,.7)) drop-shadow(0 2px 6px rgba(0,0,0,.35))}'+
  '.wl-h{font-family:"Amiri Quran",var(--display)!important;font-weight:400!important;font-size:3rem!important;color:#0A5C3E!important;-webkit-text-stroke:3.5px #E9BE55!important;paint-order:stroke fill;text-shadow:0 3px 0 #A5771F,0 7px 16px rgba(165,119,31,.4)!important}'+
  '.wl-h::after{content:"✦  ❖  ✦";display:block;font:400 .85rem/1.6 sans-serif;letter-spacing:.35em;color:#C48A22;-webkit-text-stroke:0;text-shadow:none;margin-top:2px}'+
  '.hm-hero h1,.d17-h,.hm-sec>h2{font-family:"Amiri Quran",var(--display)!important;font-weight:400!important}.d17-h,.hm-sec>h2{font-size:1.35rem!important}'+
  /* ---- التلميح ---- */
  '.opt.gone{opacity:.28;pointer-events:none;text-decoration:line-through;filter:grayscale(1);transition:opacity .3s}'+
  '.lfoot .in>[data-hint]{position:relative}'+
  '.lfoot .in>[data-hint]::after{content:attr(data-left);position:absolute;top:5px;inset-inline-end:5px;min-width:19px;height:19px;padding:0 5px;border-radius:99px;background:var(--accent);color:var(--on-accent,#fff);font:800 .72rem/19px var(--text);text-align:center}'+
  '.lfoot .in>[data-hint][data-left="0"]{opacity:.5}.lfoot .in>[data-hint][data-left="0"]::after{background:var(--muted)}'+
  /* ---- شاشة الدخول بألوان التطبيق ---- */
  '#cele.wl-full{background:var(--bg)!important}'+
  '.wl{--g:var(--accent);--cr:var(--fg);color:var(--fg)}'+
  '.wl-sky{display:none!important}'+
  '.wl-hero{--hh:96px!important}.wl-hero.big{--hh:150px!important}.wl-hero.sm{--hh:84px!important}'+
  '.wl-hero>*:not(.wl-bird){display:none!important}.wl-bird svg{width:auto;height:var(--hh);max-width:100%}'+
  '.wl-bub{background:var(--surface)!important;border:2px solid var(--line)!important;border-bottom-width:4px!important;color:var(--fg)}'+
  '.wl-bub:before{background:var(--surface)!important;border-color:var(--line)!important}'+
  '.wl-prog{background:var(--line)!important}.wl-prog i{background:var(--accent)!important}'+
  '.wl-qd i{background:var(--line)!important}.wl-qd i.c{background:var(--accent)!important}.wl-qd i.d{background:var(--ok,#2E9D5B)!important}'+
  '.wl-o{background:var(--surface)!important;border:2px solid var(--line)!important;border-bottom-width:5px!important;color:var(--fg)!important;border-radius:16px!important}'+
  '.wl-o.on{border-color:var(--accent)!important;background:var(--accent-soft)!important;box-shadow:none!important}'+
  '.wl-o.right{border-color:var(--ok,#2E9D5B)!important;background:var(--ok-bg,rgba(46,157,91,.16))!important}'+
  '.wl-o.wrong{border-color:#E5484D!important;background:rgba(229,72,77,.12)!important}'+
  '.wl-oi{background:transparent!important;border:2px solid var(--line)!important;color:var(--accent)!important}'+
  '.wl-o .wl-ot small{color:var(--muted)!important}'+
  '.wl-cta{background:var(--accent)!important;color:var(--on-accent,#fff)!important;border-radius:16px!important;height:54px!important;box-shadow:0 5px 0 var(--accent-d)!important}'+
  '.wl-cta:active:not(:disabled){transform:translateY(3px);box-shadow:0 2px 0 var(--accent-d)!important}'+
  '.wl-cta:disabled{background:var(--line)!important;color:var(--muted)!important;box-shadow:none!important}'+
  '.wl-sec,.wl-legal,.wl-pills span{color:var(--muted)!important}.wl-legal a{color:var(--accent)!important}'+
  '.wl-title p{color:var(--muted)!important}'+
  '.wl-in{background:var(--surface)!important;border:2px solid var(--line)!important;color:var(--fg)!important;border-radius:16px!important}'+
  '.wl-in:focus{border-color:var(--accent)!important}'+
  '.wl-sr{background:var(--surface)!important;border:2px solid var(--line)!important;color:var(--fg)!important}'+
  /* ---- البحث أعلى الرئيسية ---- */
  '#page>#gsearch{margin:0 0 10px!important}#gsearch>h2{display:none!important}#gsearch .card{padding:0!important;background:none!important;border:0!important;box-shadow:none!important}'+
  /* ---- مسار التعلّم ---- */
  'section.unit.u1{--uc:#2E9D5B;--ucd:#1F7A44}section.unit.u2{--uc:#3B82B6;--ucd:#2A6590}section.unit.u3{--uc:#8B6BC2;--ucd:#6A4FA0}section.unit.u4{--uc:#D98E2B;--ucd:#B06E15}'+
  'section.unit .uh{background:var(--uc,var(--accent))!important;color:#fff!important;border:0!important;border-radius:18px!important;box-shadow:0 5px 0 var(--ucd,var(--accent-d))!important}'+
  'section.unit .uh b,section.unit .uh .ut small,section.unit .uh .pill,section.unit .uh .chev{color:#fff!important}'+
  'section.unit .uh .ut small{opacity:.9}section.unit .uh .pill{background:rgba(255,255,255,.22)!important;border:0!important}'+
  'section.unit .uh .un{background:rgba(255,255,255,.22)!important;color:#fff!important;border-radius:14px}'+
  'section.unit .uh .ln-pb{background:rgba(255,255,255,.28)!important}section.unit .uh .ln-pb i{background:#fff!important}'+
  '.pt21{display:flex;flex-direction:column;align-items:center;gap:16px;padding:22px 0 14px}'+
  '.pt21-s{position:relative;display:grid;justify-items:center;gap:7px;max-width:170px;transform:translateX(var(--x,0))}'+
  '.pt21-n{width:72px;height:72px;min-height:72px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;color:#fff;background:var(--uc);box-shadow:0 7px 0 var(--ucd);cursor:pointer;transition:transform .1s,box-shadow .1s}'+
  '.pt21-n svg{width:32px;height:32px}'+
  '.pt21-n:active:not(:disabled){transform:translateY(5px);box-shadow:0 2px 0 var(--ucd)}'+
  '.pt21-n:focus-visible{outline:3px solid var(--focus,#E8B923);outline-offset:4px}'+
  '.pt21-n.done{background:#E8B923;box-shadow:0 7px 0 #B88A10}'+
  '.pt21-n.lock{background:var(--line);box-shadow:0 7px 0 color-mix(in srgb,var(--line) 65%,#000);color:var(--muted);cursor:not-allowed}'+
  '.pt21-n.cur{width:86px;height:86px;min-height:86px;outline:5px solid color-mix(in srgb,var(--uc) 28%,transparent);outline-offset:4px}.pt21-n.cur svg{width:38px;height:38px}'+
  '.pt21-t{font:700 .82rem/1.35 var(--text);text-align:center;color:var(--fg)}.pt21-s.lk .pt21-t{color:var(--muted);font-weight:600}'+
  '.pt21-go{position:relative;padding:3px 14px;border-radius:12px;background:var(--surface);border:2px solid var(--line);color:var(--uc);font:800 .88rem/1.5 var(--text);animation:pt21b 1.8s ease-in-out infinite}'+
  '.pt21-go::after{content:"";position:absolute;bottom:-7px;left:50%;width:10px;height:10px;background:var(--surface);border-right:2px solid var(--line);border-bottom:2px solid var(--line);transform:translateX(-50%) rotate(45deg)}'+
  '@keyframes pt21b{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}'+
  '@media (prefers-reduced-motion:reduce){.pt21-go{animation:none}.pt21-n{transition:none}}';
  function css(){if(document.getElementById('f21css'))return;var s=document.createElement('style');s.id='f21css';s.textContent=CSS;document.head.appendChild(s)}

  /* التلميح: حدّ يومي 3 */
  window.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-hint]');if(!b)return;
    var h=H();
    if(h.n>=MAXH){
      e.stopImmediatePropagation();e.preventDefault();
      try{toast(G(['استعملت تلميحاتك الثلاثة اليوم. تتجدّد غدًا ✨','You used your 3 hints today. They refresh tomorrow ✨','Vous avez utilisé vos 3 indices du jour. Ils reviennent demain ✨']))}catch(x){}
      return;
    }
    h.n++;try{save()}catch(x){}
  },true);
  function hintBadge(){
    var b=document.querySelector('#lesson [data-hint]');if(!b)return;
    var left=Math.max(0,MAXH-H().n);
    if(b.getAttribute('data-left')!==String(left)){
      b.setAttribute('data-left',String(left));
      b.setAttribute('aria-label',G(['تلميح — المتبقي اليوم: ','Hint — left today: ','Indice — restants aujourd’hui : '])+left);
    }
  }

  /* البحث أعلى الرئيسية */
  function search(){
    var s=document.getElementById('gsearch'),pg=document.getElementById('page');
    if(!s||!pg||!document.querySelector('#page>.hm'))return;
    var hm=pg.querySelector(':scope>.hm');
    if(hm&&s.nextElementSibling!==hm)pg.insertBefore(s,hm);
  }

  /* مسار التعلّم */
  var CHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
  var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';
  var OFF=[0,34,52,34,0,-34,-52,-34];
  function path(){
    document.querySelectorAll('section.unit').forEach(function(sec){
      var ol=sec.querySelector('.ln-ls');if(!ol||sec.querySelector('.pt21'))return;
      var h='<div class="pt21" role="list">';
      [].forEach.call(ol.querySelectorAll('.ln-row'),function(r,i){
        var st=r.classList.contains('done')?'done':r.classList.contains('cur')?'cur':'lock';
        var id=r.getAttribute('data-lesson'),t=(r.querySelector('.ln-tt b')||{}).textContent||'';
        h+='<div class="pt21-s'+(st==='lock'?' lk':'')+'" role="listitem" style="--x:'+OFF[i%8]+'px">'+
          (st==='cur'?'<span class="pt21-go">'+E(G(['ابدأ','Start','Commencer']))+'</span>':'')+
          '<button class="pt21-n '+st+'" '+(id&&st!=='lock'?'data-lesson="'+E(id)+'"':'disabled')+' aria-label="'+E(t)+'">'+(st==='done'?CHK:st==='cur'?PLAY:LOCK)+'</button>'+
          '<span class="pt21-t">'+E(t)+'</span></div>';
      });
      h+='</div>';
      ol.insertAdjacentHTML('afterend',h);ol.style.display='none';
    });
  }
  var q=0;
  new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{hintBadge();search();path()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
  css();try{hintBadge();search();path()}catch(e){}
})();
