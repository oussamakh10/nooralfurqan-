/* ===== polish37: صفحتا الألعاب والقراءة بتصميم جديد ===== */
(function(){
  if(window.__nfP37)return;window.__nfP37=1;
  function sv(p){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'}
  var GI={match:'<circle cx="6" cy="7" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 7h3a3 3 0 0 1 3 3v4"/>',
   order:'<path d="M4 6h10M4 12h16M4 18h12"/><path d="m17 4 3 2-3 2"/>',
   blank:'<path d="M4 8h5M15 8h5M4 16h16"/><path d="M10 6v4M14 6v4" opacity=".0"/><rect x="9" y="5" width="6" height="6" rx="1.500"/>',
   where:'<path d="M12 21s-7-6.200-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11z"/><circle cx="12" cy="10" r="2.500"/>',
   tf:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
   race:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'};
  var GC={match:'#2A7F73',order:'#B5603A',blank:'#BF9334',where:'#5B7FB0',tf:'#4C8D5A',race:'#7B62A8'};
  var RI=['<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 23H20v-5"/>',
          '<path d="M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3zM9 19h6M10 22h4"/>',
          '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>'];
  var RC=['#2A7F73','#BF9334','#7B62A8'];
  var css=
  /* ---------- الألعاب ---------- */
  '#page .gh .orn{display:none}'+
  '#page .gh .ghh{display:flex;align-items:center;gap:14px;margin:0 0 6px}#page .gh .ghh h2{font:800 1.6rem var(--display);margin:0}'+
  '#page .gh .gbig{position:relative;overflow:hidden;margin:14px 0 22px;padding:22px 20px;border-radius:28px;border:0!important;background:linear-gradient(135deg,#1F5F55 0%,#2F8A7C 55%,#E3B781 130%)!important;box-shadow:0 8px 0 #134039,0 14px 28px rgba(0,0,0,.22)!important}'+
  '#page .gh .gbig:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 12% 20%,rgba(255,255,255,.25),transparent 40%),radial-gradient(circle at 90% 90%,rgba(244,201,93,.35),transparent 45%);pointer-events:none}'+
  '#page .gh .gbig b{font:800 1.5rem var(--display);color:#FFE9A8}#page .gh .gbig small{display:block;margin-top:6px;font:600 .92rem/1.6 var(--text);color:#EAF6F2}'+
  '#page .gh .gbig{padding-bottom:56px!important}#page .rd2 .r5-had,#page .rd2 .r5-tile:not(.r5-w){grid-column:auto!important;order:0!important}'+
  '#page .gh .gbig .gbi{filter:drop-shadow(0 6px 10px rgba(0,0,0,.3))}'+
  '#page .gh .gbig:after{content:"ابدأ";position:absolute;inset-inline-start:16px;inset-block-end:14px;padding:4px 16px;border-radius:99px;background:#F4C95D;color:#3A2A08;font:800 .85rem var(--text)}'+
  '#page .gh h3.gh3{margin:6px 0 12px;font:800 1.15rem var(--display);padding-inline-start:12px;border-inline-start:5px solid #F4C95D}'+
  '#page .gh .mggrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+
  '#page .gh .mgcard{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;min-height:118px;padding:14px;text-align:start;border-radius:22px;border:2px solid color-mix(in srgb,var(--c37) 40%,transparent)!important;background:linear-gradient(160deg,color-mix(in srgb,var(--c37) 14%,var(--surface,#fff)),var(--surface,#fff))!important;box-shadow:0 4px 0 color-mix(in srgb,var(--c37) 35%,transparent)!important}'+
  '#page .gh .mgcard .gi{display:grid;place-items:center;width:42px;height:42px;margin-bottom:6px;border-radius:14px;color:#fff;background:var(--c37)}#page .gh .mgcard .gi svg{width:24px;height:24px}'+
  '#page .gh .mgcard b{font:800 1.05rem var(--display)}#page .gh .mgcard small{font:600 .82rem/1.5 var(--text);opacity:.8}'+
  '#page .gh .gcu{margin-top:22px;min-height:56px;border-radius:20px;font:800 1rem var(--text)}'+
  /* ---------- القراءة ---------- */
  '#page .rd2 .r5-head{position:relative;overflow:hidden;padding:26px 18px 20px;border-radius:28px;text-align:center;background:linear-gradient(180deg,#22365F 0%,#2B6B7E 60%,#3B8C7C 100%);box-shadow:0 8px 20px rgba(0,0,0,.22);border:0}'+
  '#page .rd2 .r5-head:before{content:"";position:absolute;inset:0;background:radial-gradient(2px 2px at 20% 30%,#fff,transparent),radial-gradient(2px 2px at 75% 22%,#fff,transparent),radial-gradient(1.500px 1.500px at 55% 45%,#fff,transparent),radial-gradient(1.500px 1.500px at 88% 60%,#fff,transparent);opacity:.7;pointer-events:none}'+
  '#page .rd2 .r5-head b{position:relative;display:block;font:400 2.6rem/1.3 "Amiri Quran",var(--display);color:#FFE9A8;text-shadow:0 2px 0 rgba(0,0,0,.25)}'+
  '#page .rd2 .r5-head p{position:relative;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin:10px 0 0}#page .rd2 .r5-head p span{padding:4px 12px;border-radius:99px;background:rgba(255,255,255,.16);font:700 .85rem var(--text);color:#FFF3D6}'+
  '#page .rd2 .rd-cont{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin:14px 0;padding:16px 18px;border-radius:24px;border:0!important;background:linear-gradient(135deg,#F8D974,#E2B03C)!important;color:#3A2A08!important;box-shadow:0 5px 0 #A9791C,0 10px 20px rgba(0,0,0,.18)!important}'+
  '#page .rd2 .rd-cont small{display:block;font:700 .85rem var(--text);opacity:.8}#page .rd2 .rd-cont b{font:800 1.45rem var(--display)}'+
  '#page .rd2 .rd-cont i{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#3A2A08;color:#F8D974;font-size:1.6rem;font-style:normal}'+
  '#page .rd2 .r5-tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+
  '#page .rd2 .r5-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:14px;border-radius:22px;text-align:start;border:2px solid color-mix(in srgb,var(--c37) 40%,transparent)!important;background:linear-gradient(160deg,color-mix(in srgb,var(--c37) 14%,var(--surface,#fff)),var(--surface,#fff))!important;box-shadow:0 4px 0 color-mix(in srgb,var(--c37) 30%,transparent)!important}'+
  '#page .rd2 .r5-w{grid-column:1/-1;order:3}'+
  '#page .rd2 .r5-tile .r6i{display:grid;place-items:center;width:42px;height:42px;margin-bottom:6px;border-radius:14px;color:#fff;background:var(--c37)}#page .rd2 .r5-tile .r6i svg{width:24px;height:24px}'+
  '#page .rd2 .r5-tile small{font:700 .78rem var(--text);color:var(--c37);opacity:1}#page .rd2 .r5-tile b{font:800 1.08rem var(--display)}#page .rd2 .r5-tile>span{font:600 .84rem/1.6 var(--text);opacity:.85}'+
  '#page .rd2 .r5-pb{width:100%;height:9px;margin:8px 0;border-radius:99px;background:color-mix(in srgb,var(--c37) 20%,transparent);overflow:hidden}#page .rd2 .r5-pb u{display:block;height:100%;border-radius:99px;background:var(--c37)}'+
  '#page .rd2 .rd-chips{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:8px;margin:16px -2px 10px;padding:2px;scrollbar-width:none}#page .rd2 .rd-chips::-webkit-scrollbar{display:none}#page .rd2 .rd-chips .tag{flex:none;min-height:40px;padding:6px 16px;border-radius:99px;font:800 .9rem var(--text)}'+
  '#page .rd2 #rsearch{width:100%;padding-inline-end:46px!important;min-height:52px;padding:10px 18px;border-radius:99px;border:2px solid color-mix(in srgb,var(--line) 80%,transparent);font:700 1rem var(--text);margin-bottom:12px}'+
  '#page .rd2 .srow{position:relative;display:flex;align-items:center;gap:14px;padding:14px 16px;margin:0 0 10px;border-radius:20px;border:2px solid color-mix(in srgb,var(--line) 70%,transparent);background:var(--surface,#fff);box-shadow:0 2px 0 color-mix(in srgb,var(--line) 60%,transparent)}'+
  '#page .rd2 .srow .num{position:relative;isolation:isolate;display:grid;place-items:center;flex:none;width:46px;height:46px;border:0!important;background:none!important;transform:none!important;color:#1F5148;font:800 .95rem var(--display)}#page .rd2 .srow .num:before{content:"";position:absolute;inset:5px;z-index:-1;border-radius:11px;transform:rotate(45deg);border:2px solid #2A7F73;background:color-mix(in srgb,#2A7F73 16%,transparent)}'+
  '#page .rd2 .srow .num{writing-mode:horizontal-tb}'+
  '#page .rd2 .srow b{font:400 1.55rem/1.4 "Amiri Quran",var(--display)}#page .rd2 .srow small{font:700 .8rem var(--text);opacity:.75}'+
  '#page .rd2 .srow .r4-end{margin-inline-start:auto;padding:3px 10px;border-radius:99px;font:700 .75rem var(--text);font-style:normal}#page .rd2 .srow .r4-end.mk{background:rgba(191,147,52,.18);color:#8A6A1C}#page .rd2 .srow .r4-end.md{background:rgba(42,127,115,.18);color:#1F5148}'+
  '#page .rd2 .srow .r4-bar{position:absolute;inset-inline:16px;inset-block-end:6px;height:3px;border-radius:99px;background:transparent;overflow:hidden}#page .rd2 .srow .r4-bar u{display:block;height:100%;background:#2A7F73}'+
  ':root[data-theme="dark"] #page .rd2 .srow .num{color:#8FD3C4}:root[data-theme="dark"] #page .rd2 .srow .r4-end.mk{color:#F0D58A}:root[data-theme="dark"] #page .rd2 .srow .r4-end.md{color:#8FD3C4}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  /* .num مُدوَّر 45°: أعد النص مستقيمًا */
  function dec(){
    [].forEach.call(document.querySelectorAll('#page .mgcard:not([data-p37])'),function(c){
      c.setAttribute('data-p37','1');var k=(c.getAttribute('data-mg')||'').split(':')[1]||'match';
      c.style.setProperty('--c37',GC[k]||'#2A7F73');
      c.insertAdjacentHTML('afterbegin','<span class="gi">'+sv(GI[k]||GI.match)+'</span>');
    });
    [].forEach.call(document.querySelectorAll('#page .r5-tile:not([data-p37])'),function(c,i){
      c.setAttribute('data-p37','1');c.style.setProperty('--c37',RC[i%3]);
      c.insertAdjacentHTML('afterbegin','<span class="r6i">'+sv(RI[i%3])+'</span>');
    });
    var p=document.querySelector('#page .r5-head p');
    if(p&&!p.getAttribute('data-p37')){p.setAttribute('data-p37','1');p.innerHTML=p.textContent.split('·').map(function(t){return '<span>'+t.trim()+'</span>'}).join('')}
    [].forEach.call(document.querySelectorAll('#page .srow .num:not([data-n])'),function(n){n.setAttribute('data-n',n.textContent.trim())});
  }
  var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{dec()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});dec();
})();
