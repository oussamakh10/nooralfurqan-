/* ===== top38: ترويسة جديدة نظيفة (بلا نقاط ولا زخرفة) ===== */
(function(){
  if(window.__nfT38)return;window.__nfT38=1;
  var GEAR='<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>';
  var css=
  '#top.top{background:linear-gradient(160deg,color-mix(in srgb,var(--arch) 70%,#000) 0%,var(--arch) 55%,var(--arch2,var(--arch)) 100%)!important;border-radius:0 0 28px 28px!important;margin-inline:calc(50% - 50vw)!important;padding:12px max(16px,calc(50vw - 50% + 14px)) 14px!important;gap:8px!important;box-shadow:0 10px 24px -16px rgba(0,0,0,.6),inset 0 -2px 0 rgba(230,196,115,.75)!important;overflow:visible!important}'+
  '#top.top::before{background:radial-gradient(60% 130% at 88% -30%,rgba(230,196,115,.26),transparent 62%),radial-gradient(50% 120% at 0% 120%,rgba(255,255,255,.07),transparent 60%)!important;border-radius:inherit}'+
  '#top.top::after{content:none!important;display:none!important}'+
  '#top .brand{display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 auto}'+
  '#top .brand svg{display:block!important;width:40px!important;height:40px!important;padding:3px;box-shadow:0 0 0 3px rgba(230,196,115,.18);border-radius:50%;background:rgba(255,255,255,.1);border:1.5px solid rgba(230,196,115,.7);box-sizing:content-box;flex:none}'+
  '#top .brand span{display:flex;flex-direction:column;gap:1px;min-width:0;line-height:1.15;background:none!important;-webkit-background-clip:initial!important;color:#FFE9A0!important;text-shadow:none;font-size:1rem!important}'+
  '#top .brand span small{font:600 .74rem/1.2 var(--text);color:rgba(255,241,194,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#top .brand span b{font:800 1.32rem/1.25 var(--display,var(--text));color:#FFE9A0;letter-spacing:0;white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.35)}'+
  '#top .chips{display:flex;align-items:center;gap:6px;flex:none}'+
  '#top .chip,#top .sharebtn,#top .iconbtn.sm{height:38px;min-height:38px;border-radius:19px;border:1.5px solid rgba(230,196,115,.85);background:rgba(255,255,255,.1);color:#FFF1C2;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:0 11px;font:800 1rem/1 inherit;box-shadow:none}'+
  '#top .sharebtn,#top .iconbtn.sm{width:38px;padding:0}'+
  '#top .sharebtn svg,#top .iconbtn.sm svg{width:19px;height:19px;fill:none;stroke:#FFE9A0;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
  '#top .chip svg{width:19px;height:19px}'+
  '#top .shopchip{background:linear-gradient(135deg,#F2CF74,#D9A93C)!important;border-color:#F6DE95!important;color:#3A2A06!important}'+
  '#top .shopchip svg{color:#3A2A06}'+
  '#top .shopchip .t38p{width:16px;height:16px;border-radius:50%;background:#3A2A06;color:#F6DE95;display:grid;place-items:center;font-size:.8rem;line-height:1;font-weight:900;margin-inline-start:2px}'+
  '@media (max-width:430px){#top .sharebtn,#top .shopchip .t38p{display:none!important}#top .chip{padding:0 9px}#top .brand{gap:7px}#top .brand svg{width:28px!important;height:28px!important}#top .chips{gap:5px}#top .brand span{font-size:1.25rem!important}}'+
  '#top .chip[title="الحسنات"]{display:none!important}'+
  '@media (max-width:360px){#top .sharebtn{display:none}#top .brand svg{display:none!important}}';
  var st=document.createElement('style');st.id='t38css';st.textContent=css;document.head.appendChild(st);
  /* ===== صفوف الإعدادات: مفاتيح تشغيل وشرائح اختيار ===== */
  var C='#cele .setcard ';
  var css2=
  C+'.sgb{padding:6px 12px 12px!important;display:grid;gap:8px}'+
  C+'.setrow{display:flex!important;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 12px;padding:12px 14px!important;margin:0!important;border:0!important;border-radius:16px;background:color-mix(in srgb,var(--c34,#2A7F73) 8%,var(--surface,transparent));font-size:.98rem;line-height:1.5}'+
  C+'.setrow>span:first-child{flex:1 1 150px;min-width:0;font-weight:700}'+
  C+'.setrow>.tag[aria-pressed]{flex:none;position:relative;width:52px;height:30px;padding:0!important;border-radius:15px!important;border:0!important;font-size:0!important;color:transparent!important;background:color-mix(in srgb,var(--fg,#555) 28%,transparent)!important;transition:background .2s}'+
  C+'.setrow>.tag[aria-pressed]::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35);transition:inset-inline-start .2s}'+
  C+'.setrow>.tag[aria-pressed=true]{background:#2E9E6E!important}'+
  C+'.setrow>.tag[aria-pressed=true]::after{inset-inline-start:25px}'+
  C+'.setrow>.tag:not([aria-pressed]){flex:none;min-height:36px;padding:0 16px!important;border-radius:18px!important;font-weight:800;background:color-mix(in srgb,#D9A93C 22%,transparent)!important;border:1.5px solid color-mix(in srgb,#D9A93C 70%,transparent)!important}'+
  C+'.setrow>.opts2:has(>.tag){flex:none!important;width:100%;max-width:100%;box-sizing:border-box;margin:0!important;display:grid!important;grid-auto-flow:column!important;grid-auto-columns:minmax(0,1fr)!important;grid-template-columns:none!important;overflow-x:auto;gap:4px;padding:4px;border-radius:16px;background:color-mix(in srgb,var(--fg,#555) 12%,transparent)}'+
  C+'.opts2 .tag{flex:1 1 0;min-width:0;min-height:38px;white-space:nowrap;font-size:.9rem!important;border:0!important;border-radius:12px!important;background:transparent!important;font-weight:800;padding:0 6px!important}'+
  C+'.opts2 .tag[aria-pressed=true]{background:var(--c34,#2A7F73)!important;color:#fff!important;box-shadow:0 2px 8px -2px rgba(0,0,0,.35)}';
  var st2=document.createElement('style');st2.id='t38css2';st2.textContent=css2;document.head.appendChild(st2);
  /* ===== إخفاء الترويسة عند النزول وإظهارها عند الصعود + ملاءمة الجوال ===== */
  var css3=
  '#top.top{transition:transform .28s ease,box-shadow .28s ease;will-change:transform}'+
  '#top.top.t38h{transform:translateY(calc(-100% - 8px));box-shadow:none!important}'+
  '@media (prefers-reduced-motion:reduce){#top.top{transition:none}}'+
  '#nav button span,#nav button>*:not(svg){font-size:.76rem!important}'+
  '#page small{font-size:.76rem!important}'+
  '#page .rar{font-size:.74rem!important}'+
  '.h18-edit,.btn.sm,#page button.tag{min-height:38px}'+
  '#cele a[href],.setcard a[href]{display:inline-block;padding:11px 6px;min-height:40px;box-sizing:border-box}'+
  'input#asrh{width:22px;height:22px}'+
  '#page .rar{color:color-mix(in srgb,currentColor 58%,var(--fg))!important;font-weight:900}'+
  ':root[data-theme="dark"] .pt21-go{color:#FFE9A0!important}'+
  '@keyframes t38in{from{opacity:0;transform:translateY(10px)}}'+
  '#page>*{animation:t38in .34s cubic-bezier(.2,.8,.2,1) backwards}'+
  '@media (prefers-reduced-motion:reduce){#page>*{animation:none}}';
  var st3=document.createElement('style');st3.id='t38css3';st3.textContent=css3;document.head.appendChild(st3);
  (function(){var last=0,busy=0;
    function tick(){busy=0;var t=document.getElementById('top');if(!t)return;
      var y=window.pageYOffset||document.documentElement.scrollTop||0;
      if(Math.abs(y-last)<8&&y>0)return;
      if(y<=40)t.classList.remove('t38h');
      else if(y>last&&y>110)t.classList.add('t38h');
      else if(y<last)t.classList.remove('t38h');
      last=y}
    window.addEventListener('scroll',function(){if(!busy){busy=1;requestAnimationFrame(tick)}},{passive:true});
  })();
  var _rt=renderTop;
  renderTop=function(){
    _rt();
    var bs=document.querySelector('#top .brand span');
    if(bs&&!bs.querySelector('b')){var nm=(S.prof&&S.prof.name)?(' '+(typeof esc==='function'?esc(S.prof.name):'')):'';
      bs.innerHTML='<small>'+g3(['رفيقك لتعلّم الدين','Your companion to learn the faith','Votre compagnon pour apprendre'])+'</small><b>نور الفرقان</b>'}
    var g=document.querySelector('#top [data-act=settings] svg');if(g)g.innerHTML=GEAR;
    var s=document.querySelector('#top .shopchip');
    if(s){var sp=s.querySelectorAll(':scope>span');if(sp.length>1){sp[1].className='t38p';sp[1].removeAttribute('style');sp[1].innerHTML='+'}}
  };
  try{renderTop()}catch(e){}
})();
