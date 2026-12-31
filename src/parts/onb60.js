/* ===== onb60: شاشات التعارف بشكل بسيط بألوان التطبيق (أخضر عميق وذهبي وكريمي)، خطوط رفيعة، بلا زخرفة
   مظهر فقط: الخطوات والأزرار في welcome10. لها مظهر داكن وفاتح خاصان (لذلك تُستثنى من light.js بـ data-nolight). */
(function(){
  if(window.__nfOnb60)return;window.__nfOnb60=1;
  var W='html #cele.wl-full',Q=W+' .w2',H=Q+'.s-hi';
  var CSS=[
   W+'{--pg:#0A2017;--card:#10301F;--ink:#F8F1D4;--mute:#C3D6BF;--line:rgba(238,203,99,.55);--goldtxt:#F2C14A;--sel:#EECB63;--on-sel:#132A1C;--tint:rgba(238,203,99,.15);--letbg:#14594A;--letink:#FBEBAE;--ok:#56D89C;--okbg:#143D2A;--bad:#FF9C98;--badbg:#40201F;--dis:#17362A;--disink:#A3BAAE;display:block;padding:0;overflow:hidden;z-index:70;background:var(--pg)!important;color-scheme:dark}',
   'html[data-theme="light"] #cele.wl-full{--pg:#E5F3EC;--card:#F9FCF8;--ink:#0B1E15;--mute:#3F5548;--line:rgba(146,108,18,.6);--goldtxt:#7A5504;--sel:#9A7008;--on-sel:#FFFFFF;--tint:#FBF0C9;--letbg:#14594A;--letink:#FFF3C4;--ok:#14744E;--okbg:#DCF2D8;--bad:#A92B2B;--badbg:#FBE1DC;--dis:#D2E3DA;--disink:#4A5F55;color-scheme:light}',
   W+'[hidden]{display:none}',
   Q+'{position:relative;height:100%;width:100%;max-width:520px;margin:0 auto;display:flex;flex-direction:column;color:var(--ink);font-family:var(--text);text-align:start;background:var(--pg)}',
   Q+' *{box-sizing:border-box}',
   /* الشريط العلوي */
   Q+' .w2-top{flex:0 0 auto;display:flex;align-items:center;gap:10px;min-height:44px;padding:max(10px,env(safe-area-inset-top,0px)) 16px 6px}',
   Q+' .w2-back{flex:0 0 auto;width:42px;height:42px;display:grid;place-items:center;padding:0;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer}'+Q+' .w2-back.ph{visibility:hidden}',
   Q+'.w2-ltr .w2-back svg{transform:scaleX(-1)}',
   Q+' .w2-prog{flex:1;min-width:0;display:flex;align-items:center;justify-content:center}'+Q+' .w2-prog.ph{visibility:hidden}',
   Q+' .w2-prog i{flex:0 0 auto;position:relative;width:28px;height:28px;display:grid;place-items:center;font:700 .8rem/1 var(--text);font-style:normal;color:var(--ink)}',
   Q+' .w2-prog i svg{position:absolute;inset:0;width:100%;height:100%;fill:var(--pg);stroke:var(--line);stroke-width:2.4;stroke-linejoin:round}',
   Q+' .w2-prog i b{position:relative;font-weight:800}',
   Q+' .w2-prog i.c svg{fill:var(--letbg);stroke:var(--sel);stroke-width:3}'+Q+' .w2-prog i.c{color:var(--letink)}',
   Q+' .w2-prog i.d svg{fill:#EECB63;stroke:#EECB63}'+Q+' .w2-prog i.d{color:#132A1C}',
   Q+' .w2-prog s{flex:1;max-width:20px;min-width:3px;height:1.5px;background:var(--line);text-decoration:none}'+Q+' .w2-prog s.d{background:var(--sel)}',
   Q+' .w2-lang{flex:0 0 auto;display:flex;gap:2px;padding:2px;border-radius:99px;border:1.5px solid var(--line);background:var(--card)}',
   Q+' .w2-l{min-width:34px;height:34px;padding:0 6px;border:0;border-radius:99px;background:transparent;color:var(--ink);font:800 .82rem var(--text);cursor:pointer}'+Q+' .w2-l.on{background:#EECB63;color:#132A1C}',
   /* الجسم */
   Q+' .w2-scroll{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:16px;padding:12px 20px;-webkit-overflow-scrolling:touch;animation:onbin .22s ease-out both}',
   Q+' .w2-scroll>*{flex-shrink:0}',
   /* رأس الخطوة: الهدهد ثم العنوان مباشرة */
   Q+' .w2-head{display:flex;flex-direction:column;align-items:center;gap:8px}',
   Q+' .w2-art{display:flex;justify-content:center}'+Q+' .w2-bird{line-height:0}'+Q+' .w2-bird svg{height:92px!important;width:auto!important;filter:none!important}',
   Q+' .w2-bird.fly{animation:onbfly .5s cubic-bezier(.25,1.3,.4,1) both}'+Q+' .w2-bird.hop{animation:onbhop .3s cubic-bezier(.3,1.5,.5,1) both}',
   Q+' .w2-cart{align-self:stretch;display:flex;flex-direction:column;gap:2px;text-align:center}',
   Q+' .w2-h{margin:0;font:700 1.55rem/1.5 var(--display);color:var(--ink);text-wrap:balance}',
   Q+' .w2-bub{margin:0;font:500 1rem/1.7 var(--text);color:var(--mute);text-wrap:balance}',
   Q+'.s-who .w2-bub{order:-1;color:var(--goldtxt)}',
   Q+'[data-r="ok"] .w2-bub{color:var(--ok);font-weight:700}'+Q+'[data-r="bad"] .w2-bub{color:var(--bad);font-weight:700}',
   Q+' .w2-sub{margin:0;text-align:center;color:var(--mute);line-height:1.8}',
   /* الخيارات */
   Q+' .w2-opts{display:flex;flex-direction:column;gap:10px}',
   Q+' .w2-o{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:8px 16px;border:1.5px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font-family:inherit;text-align:start;cursor:pointer}',
   Q+' .w2-ot{flex:1;min-width:0;display:flex;flex-direction:column}'+Q+' .w2-ot b{font:700 1.1rem/1.5 var(--display)}'+Q+' .w2-ot small{font:400 .92rem/1.55 var(--text);color:var(--mute)}',
   Q+' .w2-let{flex:0 0 auto;width:32px;height:32px;display:grid;place-items:center;border-radius:50%;background:var(--letbg);color:var(--letink);font:700 1rem var(--display)}',
   Q+' .w2-ck{flex:0 0 auto;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;border:1.5px solid var(--line);color:transparent}',
   Q+' .w2-o.on,'+Q+' .w2-m.on{border-color:var(--sel);background:var(--tint);box-shadow:inset 0 0 0 1px var(--sel)}',
   Q+' .w2-o.on .w2-ck{background:var(--sel);border-color:var(--sel);color:var(--on-sel)}'+Q+' .w2-o.right .w2-ck{background:var(--ok);border-color:var(--ok);color:var(--pg)}',
   Q+' .w2-o.right{border-color:var(--ok);background:var(--okbg);box-shadow:inset 0 0 0 1px var(--ok)}',
   Q+' .w2-o.wrong{border-color:var(--bad);background:var(--badbg);box-shadow:inset 0 0 0 1px var(--bad)}'+Q+' .w2-o:disabled{cursor:default}',
   Q+' .w2-o:active:not(:disabled),'+Q+' .w2-m:active,'+Q+' .w2-cta:active:not(:disabled),'+Q+' .w2-sec:active{transform:scale(.98)}',
   /* الدقائق */
   Q+' .w2-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
   Q+' .w2-m{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:112px;padding:10px 6px;border:1.5px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);font-family:inherit;cursor:pointer}',
   Q+' .w2-m b{font:700 2.3rem/1.15 var(--display);color:var(--goldtxt)}'+Q+' .w2-m span{font:700 .95rem/1.3 var(--text)}'+Q+' .w2-m small{font:400 .88rem/1.6 var(--text);color:var(--mute)}',
   Q+' .w2-est{display:flex;flex-direction:column;gap:2px;margin-top:12px;padding:10px 14px;text-align:center;border-radius:14px;background:var(--tint);line-height:1.7}'+Q+' .w2-est b{font-weight:700}'+Q+' .w2-est span{color:var(--mute);font-size:.92rem}',
   Q+' .w2-hint{margin:12px 0 0;text-align:center;color:var(--mute);font-size:.94rem}',
   /* الاسم */
   Q+' .w2-name{width:100%;height:60px;margin:0;padding:0 18px!important;text-align:center;border:1.5px solid var(--line)!important;border-radius:16px!important;background:var(--card)!important;box-shadow:none!important;outline:0;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);font:700 1.3rem var(--text)}',
   Q+' .w2-name::placeholder{color:var(--mute);-webkit-text-fill-color:var(--mute);font-weight:400;font-size:1.05rem}',
   Q+' .w2-name:focus{border-color:var(--sel)!important;box-shadow:inset 0 0 0 1px var(--sel)!important}',
   /* العمر: عجلة أرقام */
   Q+'.s-who .w2-scroll>.w2-fl{flex:1 1 0;min-height:206px}',
   Q+' .w2-fl{display:flex;flex-direction:column;gap:4px;text-align:center}'+Q+' .w2-fl>span{font:700 1.08rem/1.6 var(--display)}',
   Q+' .w2-agebox{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center}',
   Q+' .w2-rw{position:relative;width:100%;flex:1 1 0;min-height:144px;max-height:240px;-webkit-mask-image:linear-gradient(transparent 4%,#000 36%,#000 64%,transparent 96%);mask-image:linear-gradient(transparent 4%,#000 36%,#000 64%,transparent 96%)}',
   Q+' .w2-rl{position:relative;z-index:1;display:flex;flex-direction:column;height:100%;overflow-y:auto;overflow-x:hidden;scroll-snap-type:y mandatory;scrollbar-width:none;overscroll-behavior:contain;touch-action:pan-y;-webkit-tap-highlight-color:transparent;cursor:grab}'+Q+' .w2-rl::-webkit-scrollbar{display:none}',
   Q+' .w2-rl u{flex:0 0 calc(50% - 24px)}',
   Q+' .w2-rl i{flex:0 0 48px;height:48px;display:block;text-align:center;font:500 1.5rem/48px var(--display);font-style:normal;font-variant-numeric:tabular-nums;color:var(--ink);scroll-snap-align:center}',
   Q+' .w2-rl i.on{font-size:2.1rem;font-weight:700;color:var(--mute)}'+Q+' .w2-agebox.set .w2-rl i.on{color:#132A1C}',
   Q+' .w2-nd{position:absolute;top:50%;left:50%;width:200px;height:52px;margin:-26px 0 0 -100px;border-radius:16px;border:1.5px solid var(--line);pointer-events:none}',
   Q+' .w2-agebox.set .w2-nd{border-color:#EECB63;background:linear-gradient(#FBE9A6,#E9C45A)}',
   Q+' .w2-nd s{position:absolute;top:0;inset-inline-end:20px;line-height:48px;text-decoration:none;font:500 .92rem/48px var(--text);color:var(--mute)}'+Q+' .w2-agebox.set .w2-nd s{color:#132A1C}',
   Q+' .w2-al{display:block;margin-top:4px;min-height:1.6em;text-align:center;font:500 .95rem/1.6 var(--text);color:var(--goldtxt)}',
   Q+' .w2-agebox .w2-range{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);border:0;opacity:0}',
   Q+' .w2-agebox:focus-within .w2-nd{outline:2px solid var(--goldtxt);outline-offset:3px}',
   Q+' .w2-note{margin:0;text-align:center;color:var(--mute);font-size:.86rem;line-height:1.7}',
   /* الاختبار */
   Q+' .w2-qd{display:flex;justify-content:center;gap:6px}'+Q+' .w2-qd i{width:34px;height:6px;border-radius:9px;background:var(--line)}'+Q+' .w2-qd i.c,'+Q+' .w2-qd i.d{background:var(--sel)}',
   /* البناء */
   Q+' .w2-build{list-style:none;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:10px}',
   Q+' .w2-build li{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1.5px solid var(--line);border-radius:16px;background:var(--card);font-weight:500;opacity:.45;animation:onblit .4s var(--d) forwards}',
   Q+' .w2-bk{flex:0 0 auto;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;border:1.5px solid var(--line);color:transparent;animation:onbbk .35s var(--d) forwards}',
   Q+' .w2-build::after{content:"";height:6px;border-radius:8px;background:var(--sel);transform-origin:right;animation:onbfill 1.7s cubic-bezier(.3,0,.3,1) both}'+Q+'.w2-ltr .w2-build::after{transform-origin:left}',
   /* الخطة: قائمة واحدة بفواصل */
   Q+' .w2-sum{display:flex;flex-direction:column;padding:0 16px;border:1.5px solid var(--line);border-radius:16px;background:var(--card)}',
   Q+' .w2-sr{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:12px 0;animation:onbin .3s ease-out backwards}'+Q+' .w2-sr+.w2-sr{border-top:1px solid var(--line)}',
   Q+' .w2-sr small{flex:0 0 auto;font:400 .92rem/1.6 var(--text);color:var(--mute)}'+Q+' .w2-sr b{min-width:0;text-align:end;font:700 1rem/1.6 var(--text);overflow-wrap:break-word}',
   Q+' .w2-est.end{margin:0}'+Q+' .w2-est.end b{color:var(--goldtxt);font-size:.85rem}'+Q+' .w2-est.end span{color:var(--ink);font-weight:500;font-size:.98rem}',
   Q+' .w2-gift{text-align:center;color:var(--mute);font:500 .92rem/1.7 var(--text)}',
   /* الأزرار */
   Q+' .w2-foot{flex:0 0 auto;display:flex;flex-direction:column;gap:8px;padding:8px 20px max(14px,env(safe-area-inset-bottom,0px));background:var(--pg)}',
   Q+' .w2-cta{min-height:54px;padding:8px 12px;border:0;border-radius:16px;background:linear-gradient(#FBE9A6,#E9C45A);box-shadow:0 3px 0 #A87608;color:#132A1C;font:700 1.18rem/1.4 var(--display);cursor:pointer}',
   Q+' .w2-cta:disabled{background:var(--dis);box-shadow:none;color:var(--disink);cursor:default}',
   Q+' .w2-sec{min-height:44px;padding:6px 12px;border:1.5px solid var(--line);border-radius:16px;background:transparent;color:var(--ink);font:500 .98rem/1.4 var(--text);cursor:pointer}',
   Q+' button:focus-visible{outline:2px solid var(--goldtxt);outline-offset:3px}',
   Q+' .w2-legal{display:block;margin:0;text-align:center;font-size:.8rem;line-height:1.9;color:var(--mute)}'+Q+' .w2-legal a{display:inline!important;min-height:0!important;min-width:0!important;padding:0!important;color:var(--goldtxt);font-weight:700;text-decoration:underline}',
   /* الترحيب */
   H+' .w2-scroll{justify-content:safe center;gap:22px}',
   H+' .w2-bird svg{height:clamp(110px,20vh,180px)!important}',
   H+' .w2-h{font-size:1.65rem}',
   Q+' .w2-vals{list-style:none;margin:0 auto;padding:0;display:flex;flex-direction:column;gap:10px}',
   Q+' .w2-vals li{display:flex;align-items:flex-start;gap:10px;font:500 1rem/1.6 var(--text)}',
   Q+' .w2-vals li::before{content:"";flex:0 0 auto;width:6px;height:11px;margin:5px 6px 0;border:solid var(--goldtxt);border-width:0 2px 2px 0;transform:rotate(45deg)}',
   /* ضغط تدريجي للشاشات القصيرة (الأصناف f1-f3 تضعها fit) */
   Q+'.f1.s-who .w2-note{display:none}',
   Q+'.f1 .w2-bird svg{height:70px!important}'+Q+'.f1 .w2-scroll{gap:11px}'+Q+'.f1 .w2-h{font-size:1.28rem}'+Q+'.f1 .w2-bub{font-size:.9rem;line-height:1.6}'+Q+'.f1 .w2-opts{gap:8px}'+Q+'.f1 .w2-o{min-height:52px;padding:4px 14px}'+Q+'.f1 .w2-ot b{font-size:1.02rem;line-height:1.45}'+Q+'.f1 .w2-ot small{font-size:.84rem;line-height:1.35}',
   Q+'.f1 .w2-m{min-height:96px}'+Q+'.f1 .w2-m b{font-size:1.9rem}'+Q+'.f1 .w2-cta{min-height:50px}'+Q+'.f1 .w2-sec{min-height:40px}'+Q+'.f1 .w2-foot{gap:6px}'+Q+'.f1 .w2-name{height:52px}'+Q+'.f1 .w2-sr{padding:8px 0}'+H+'.f1 .w2-bird svg{height:108px!important}'+H+'.f1 .w2-h{font-size:1.4rem}',
   Q+'.f2 .w2-bird svg{height:54px!important}'+Q+'.f2 .w2-sub,'+Q+'.f2:not(.s-try):not(.s-who) .w2-bub{display:none}'+Q+'.f2 .w2-o{min-height:46px}'+Q+'.f2 .w2-m{min-height:80px}'+Q+'.f2 .w2-m b{font-size:1.6rem}'+Q+'.f2 .w2-scroll{gap:9px}'+Q+'.f2 .w2-name{height:46px}'+Q+'.f2 .w2-fl{gap:0}'+Q+'.f2 .w2-cta{min-height:46px}'+Q+'.f2 .w2-sec{min-height:36px;font-size:.88rem}'+H+'.f2 .w2-bird svg{height:84px!important}',
   Q+'.f3 .w2-art,'+Q+'.f3 .w2-o .w2-ot small,'+Q+'.f3 .w2-gift{display:none}',
   '@media (max-width:359px){'+Q+' .w2-top{gap:6px;padding-inline:12px}'+Q+' .w2-back{width:38px;height:38px}'+Q+' .w2-prog i{width:24px;height:24px;font-size:.72rem}'+Q+' .w2-l{min-width:30px;height:31px;padding:0 4px;font-size:.76rem}'+Q+' .w2-scroll,'+Q+' .w2-foot{padding-inline:16px}}',
   '@media (min-width:900px){'+Q+'{border-inline:1.5px solid var(--line)}}',
   '@keyframes onbin{from{opacity:0;transform:translateY(8px)}}@keyframes onbfly{from{opacity:0;transform:translate(-30px,18px) scale(.7)}}@keyframes onbhop{0%{transform:translateY(6px) scale(.93)}60%{transform:translateY(-4px) scale(1.04)}100%{transform:none}}@keyframes onblit{to{opacity:1}}@keyframes onbbk{to{background:var(--sel);border-color:var(--sel);color:var(--on-sel)}}@keyframes onbfill{from{transform:scaleX(0)}}',
   '@media (prefers-reduced-motion:reduce){'+Q+' .w2-scroll,'+Q+' .w2-bird,'+Q+' .w2-sr,'+Q+' .w2-build::after{animation:none!important}'+Q+' .w2-build li{animation:none;opacity:1}'+Q+' .w2-bk{animation:none;background:var(--sel);border-color:var(--sel);color:var(--on-sel)}}',
   /* الصفحة خلف البداية لا تُرسم ولا تتحرك */
   'html.w59on #page,html.w59on #top,html.w59on #nav,html.w59on #mini{content-visibility:hidden}',
   'html.w59on #page *{animation-play-state:paused!important}',
   /* الهدهد يتحرك على دفعات ثم يستريح (كل إطار متحرك يعيد رسم الـSVG) */
   'html .hp.hp-happy,html .hp .wfl,html .hp .crest,html .hp .eyes{animation-iteration-count:1!important}',
   'html .hp.hp-happy{animation-duration:2.4s!important}html .hp .wfl,html .hp .crest{animation-duration:1.4s!important}html .hp .eyes{animation-duration:1.8s!important}',
   'html #splash.vm .spm-h svg{filter:none!important}',
   'html.hp-rest .hp.hp-happy,html.hp-rest .hp .wfl,html.hp-rest .hp .crest,html.hp-rest .hp .eyes{animation:none!important}'
  ];
  var st=document.createElement('style');st.id='onb60';st.setAttribute('data-nolight','1');st.textContent=CSS.join('');document.head.appendChild(st);
  var root=document.documentElement,cele=document.getElementById('cele');
  function sync(){root.classList.toggle('w59on',!!cele&&!cele.hidden&&cele.classList.contains('wl-full'))}
  if(cele&&window.MutationObserver){new MutationObserver(sync).observe(cele,{attributes:true,attributeFilter:['class','hidden']});sync()}
  setInterval(function(){
    if(document.hidden)return;
    root.classList.add('hp-rest');
    requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('hp-rest')})});
  },7000);
})();
