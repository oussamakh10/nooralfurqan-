/* ===== welcomefx59: رحلة البداية بلغة التطبيق (ليل أخضر وذهب ومحراب)
   مظهر فقط: لا يغيّر خطوات welcome10 ولا أزرارها. الحركة على transform/opacity ولمرة واحدة. */
(function(){
  if(window.__nfFx59)return;window.__nfFx59=1;
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
  var W='html #cele.wl-full',Q=W+' .w2',H=Q+'.s-hi';
  var gold='linear-gradient(180deg,#FFF1BC,#EBC555)';
  var CSS=[
   W+'{background:#081F16!important;color-scheme:dark}',
   Q+'{--br:#F2C94C;--br2:#8A660E;--gold:#F2C94C;--gold2:#FFF1BC;--sheet:#0D2A1E;--ink:#FAF1CC;--mute:#B9C9A8;--card:#14402D;--line:#2F5A41;--sage:#1F4D37;--sand:#2A4A2C;--rose:#3F3A22;--sky:#173F45;--lav:#2B3A4A;background:radial-gradient(100% 45% at 50% 0,rgba(242,201,76,.17),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.045) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.045) 26px 27px),#081F16;color:#FAF1CC}',
   /* الرأس: نافذة محراب على سماء الليل */
   Q+' .w2-band{background:transparent;color:#FAF1CC}',
   Q+' .w2-back{background:#14402D;border:1.5px solid rgba(242,201,76,.45);color:#F7DE7A}',
   Q+' .w2-lang{background:#0F3022;border:1.5px solid rgba(242,201,76,.35)}',
   Q+' .w2-l{color:#FAF1CC}',
   Q+' .w2-l.on{background:'+gold+';color:#1C1503}',
   Q+' .w2-prog i{background:rgba(242,201,76,.18)}',
   Q+' .w2-prog i.d,'+Q+' .w2-prog i.c{background:linear-gradient(90deg,#EBC555,#FFF1BC)}',
   Q+' .w2-arch path:first-child{fill:#123A48;stroke:#E9C25A;stroke-width:3}',
   Q+' .w2-arch path+path{stroke:rgba(233,194,90,.5)}',
   Q+' .w2-sun{background:radial-gradient(circle,rgba(247,222,122,.5) 0%,rgba(242,201,76,.16) 45%,transparent 70%);opacity:1}',
   Q+' .w2-art::before{content:"";position:absolute;z-index:1;top:30%;left:calc(50% + 34px);width:18px;height:18px;border-radius:50%;box-shadow:-5px 3px 0 0 #F7DE7A}',
   Q+' .w2-art::after{content:"";position:absolute;z-index:1;inset:0;pointer-events:none;background:radial-gradient(2px 2px at calc(50% - 56px) 52%,#FFF3C4 50%,transparent 60%),radial-gradient(1.5px 1.5px at calc(50% - 28px) 30%,#FFF3C4 50%,transparent 60%),radial-gradient(1.5px 1.5px at calc(50% + 62px) 62%,#FFF3C4 50%,transparent 60%),radial-gradient(2px 2px at calc(50% + 6px) 18%,#FFF3C4 50%,transparent 60%),radial-gradient(1.5px 1.5px at calc(50% - 70px) 76%,#FFF3C4 50%,transparent 60%)}',
   Q+' .w2-bub{background:linear-gradient(180deg,#FFF8DC,#F3E4B4);color:#1C3A2C;box-shadow:0 4px 0 #05170F}',
   /* اللوحة */
   Q+' .w2-sheet{background:linear-gradient(180deg,#113624,#0B261A);border-top:2px solid #E9C25A;box-shadow:0 -10px 26px rgba(0,0,0,.35)}',
   Q+' .w2-h{color:#FAF1CC}',
   Q+' .w2-foot{background:#0B261A;border-top:1px solid rgba(242,201,76,.25)}',
   Q+' .w2-cta{background:'+gold+';color:#231B04;border:2px solid #FFF6D0;border-bottom:5px solid #8A660E;box-shadow:none}',
   Q+' .w2-cta:active:not(:disabled){border-bottom-width:2px}',
   Q+' .w2-cta:disabled{background:#163E2C;border-color:#2F5A41;color:#86A08C}',
   Q+' .w2-sec{background:#0F3022;border-color:rgba(242,201,76,.4);color:#F7DE7A}',
   Q+' .w2-legal{color:#9FB394}'+Q+' .w2-legal a{color:#F7DE7A}',
   /* البطاقات والأيقونات: ميدالية نجمة ثمانية */
   Q+' .w2-o,'+Q+' .w2-m,'+Q+' .w2-vals li,'+Q+' .w2-sr,'+Q+' .w2-pv,'+Q+' .w2-nc,'+Q+' .w2-agebox,'+Q+' .w2-stats,'+Q+' .w2-build li{box-shadow:0 4px 0 #05170F}',
   Q+' .w2-o.on,'+Q+' .w2-m.on{border-color:#F2C94C;background:#1F5139;box-shadow:0 0 0 3px rgba(242,201,76,.25),0 4px 0 #05170F}',
   Q+' .w2-oi,'+Q+' .w2-vals li .w2-oi{background:linear-gradient(160deg,#FFF8DC,#EBD590)!important;clip-path:'+CLIP+';border-radius:0!important;box-shadow:none!important;color:#14594A}',
   Q+' .w2-oi .w2-i{width:62%;height:62%}',
   Q+' .w2-oi.w2-let{color:#14402D;font-weight:800}',
   Q+' .w2-ck{border-color:#4C7A5E}'+Q+' .w2-o.on .w2-ck{background:#F2C94C;border-color:#F2C94C;color:#1C1503}',
   Q+' .w2-o.right{border-color:#5BD08A;background:#1D5B39}'+Q+' .w2-o.right .w2-ck{background:#5BD08A;border-color:#5BD08A;color:#072015}',
   Q+' .w2-o.wrong{border-color:#F08A7A;background:#4A2A22}',
   Q+' .w2-pv i{background:'+gold+';color:#1C1503}',
   Q+' .w2-est{background:#14402D;border-color:rgba(242,201,76,.45)}',
   Q+' .w2-gift{background:#2A3A1C;border-color:#E9C25A}'+Q+' .w2-gift svg{color:#F09A62;background:transparent!important}',
   Q+' .w2-al{color:#F7DE7A}',
   /* الترحيب: محراب كبير وثلاث ميداليات */
   H+' .w2-band.big{padding-bottom:6px}',
   H+' .w2-sheet{margin-top:0;border:0;border-radius:0;background:transparent;box-shadow:none}',
   H+' .w2-foot{background:transparent;border:0}',
   H+' .w2-scroll{animation:none;justify-content:center;padding:6px 16px;gap:8px}',
   H+' .w2-h{color:#F7DE7A}',
   H+' .w2-vals{grid-template-columns:repeat(3,1fr);gap:8px;margin-top:4px}',
   H+' .w2-vals li{flex-direction:column;justify-content:flex-start;gap:6px;min-height:0;padding:10px 5px;text-align:center;font-size:.8rem;line-height:1.5;border:1.5px solid rgba(242,201,76,.3);border-inline-start:1.5px solid rgba(242,201,76,.3)!important;background:linear-gradient(180deg,#184530,#0F3022)}',
   H+' .w2-oi{width:44px;height:44px}',
   /* ضبط بعد المعاينة */
   Q+' .w2-gift,'+Q+' .w2-gift span{color:#FAF1CC!important;opacity:1}',
   Q+' .w2-st{border-radius:0;box-shadow:none}',
   Q+' .w2-m,'+Q+' .w2-m.t-a,'+Q+' .w2-m.t-b,'+Q+' .w2-m.t-c,'+Q+' .w2-m.t-d{background:linear-gradient(180deg,#184530,#0F3022)}',
   Q+' .w2-m.on{background:#1F5139}',
   Q+'.f3 .w2-band:not(.big) .w2-bub{margin-top:8px}'+Q+'.f3 .w2-bub::before{display:none}',
   H+' .big .w2-art{height:clamp(170px,29vh,280px)}',
   H+' .big .w2-bird svg{height:clamp(104px,17vh,176px)!important}',
   H+' .big .w2-art::before{top:40%;left:calc(50% + 58px)}',
   H+' .w2-legal{font-size:.68rem}',
   '@media (max-height:700px){'+Q+' .w2-m{min-height:100px;padding:6px}'+Q+' .w2-m .w2-i{width:34px;height:34px}'+Q+' .w2-m b{font-size:1.8rem}}',
   '@media (max-height:700px){'+Q+' .w2-m{display:grid;grid-template-columns:auto auto;justify-content:center;align-content:center;align-items:center;column-gap:8px;min-height:92px;padding:10px 6px}'+Q+' .w2-est{padding:8px 12px;line-height:1.55;font-size:.86rem}'+Q+' .w2-est b,'+Q+' .w2-est span{font-size:.86rem}'+Q+' .w2-m .w2-i{grid-row:span 2;margin:0}'+Q+' .w2-m small{grid-column:1/-1}'+Q+' .w2-m b{line-height:1}'+Q+'.s-mins .w2-scroll{gap:8px;padding-top:14px}}',
   Q+'.f3 .w2-band:not(.big) .w2-bub{font-size:.92rem;line-height:1.55;padding:7px 12px}',
   /* v235: انتقالات أسرع واستجابة للمس */
   Q+' .w2-scroll{animation-duration:.22s}',
   Q+' .w2-bird.fly{animation-duration:.55s;animation-delay:0s}'+Q+' .w2-bird.hop{animation-duration:.3s}',
   Q+':not(.s-hi) .w2-opts>*,'+Q+':not(.s-hi) .w2-mgrid>*,'+Q+':not(.s-hi) .w2-vals>*{animation:w59u .24s ease-out backwards}',
   Q+':not(.s-hi) .w2-opts>:nth-child(2),'+Q+' .w2-mgrid>:nth-child(2),'+Q+':not(.s-hi) .w2-vals>:nth-child(2){animation-delay:.04s}',
   Q+':not(.s-hi) .w2-opts>:nth-child(3),'+Q+' .w2-mgrid>:nth-child(3),'+Q+':not(.s-hi) .w2-vals>:nth-child(3){animation-delay:.08s}',
   Q+':not(.s-hi) .w2-opts>:nth-child(4),'+Q+' .w2-mgrid>:nth-child(4){animation-delay:.12s}',
   Q+':not(.s-hi) .w2-opts>:nth-child(5){animation-delay:.16s}',
   Q+' .w2-o.on .w2-oi,'+Q+' .w2-m.on .w2-i{animation:w59s .3s cubic-bezier(.2,1.6,.4,1)}',
   Q+' .w2-cta:not(:disabled){animation:w59c .28s cubic-bezier(.2,1.5,.4,1)}',
   Q+' .w2-prog i.c{animation:w59f .3s ease-out both;transform-origin:right}'+Q+'.w2-ltr .w2-prog i.c{transform-origin:left}',
   Q+' .w2-band:not(.big) .w2-arch,'+Q+' .w2-band:not(.big) .w2-art::before,'+Q+' .w2-band:not(.big) .w2-art::after,'+Q+' .w2-band:not(.big) .w2-sun{display:none}',
   Q+' .w2-build::after{content:"";height:6px;border-radius:6px;background:linear-gradient(90deg,#EBC555,#FFF1BC);transform-origin:right;animation:w59f 1.7s cubic-bezier(.3,0,.3,1) both}'+Q+'.w2-ltr .w2-build::after{transform-origin:left}',
   '@keyframes w59s{from{transform:scale(.6) rotate(-35deg)}}@keyframes w59c{from{transform:scale(.95)}}@keyframes w59f{from{transform:scaleX(0)}}',
   /* الصفحة خلف البداية لا تُرسم ولا تتحرك */
   'html.w59on #page,html.w59on #top,html.w59on #nav,html.w59on #mini{content-visibility:hidden}',
   'html.w59on #page *{animation-play-state:paused!important}',
   /* الهدهد يتحرك على دفعات ثم يستريح (كل إطار متحرك يعيد رسم الـSVG) */
   'html .hp.hp-happy,html .hp .wfl,html .hp .crest,html .hp .eyes{animation-iteration-count:1!important}',
   'html .hp.hp-happy{animation-duration:2.4s!important}html .hp .wfl,html .hp .crest{animation-duration:1.4s!important}html .hp .eyes{animation-duration:1.8s!important}',
   Q+' .w2-bird svg,html #splash.vm .spm-h svg{filter:none!important}',
   'html.hp-rest .hp.hp-happy,html.hp-rest .hp .wfl,html.hp-rest .hp .crest,html.hp-rest .hp .eyes{animation:none!important}',
   '@media (prefers-reduced-motion:reduce){'+Q+' .w2-opts>*,'+Q+' .w2-mgrid>*,'+Q+' .w2-vals>*,'+Q+' .w2-cta,'+Q+' .w2-oi,'+Q+' .w2-prog i,'+Q+' .w2-build::after{animation:none!important}}',
   /* لحظة دخول واحدة */
   H+' .w2-arch{animation:w59a .4s cubic-bezier(.2,.8,.2,1) both}',
   H+' .w2-h{animation:w59u .3s .12s both}',H+' .w2-sub{animation:w59u .3s .16s both}',
   H+' .w2-vals li{animation:w59p .32s cubic-bezier(.2,1.4,.4,1) both}',H+' .w2-vals li:nth-child(1){animation-delay:.2s}',H+' .w2-vals li:nth-child(2){animation-delay:.26s}',H+' .w2-vals li:nth-child(3){animation-delay:.32s}',
   H+' .w2-foot{animation:w59u .3s .3s both}',
   '@keyframes w59a{from{opacity:0;transform:translateX(-50%) translateY(16px) scale(.9)}}@keyframes w59u{from{opacity:0;transform:translateY(12px)}}@keyframes w59p{from{opacity:0;transform:translateY(14px) scale(.8)}}',
   '@media (prefers-reduced-motion:reduce){'+H+' .w2-arch,'+H+' .w2-h,'+H+' .w2-sub,'+H+' .w2-vals li,'+H+' .w2-foot{animation:none}}',
   '@media (max-height:700px){'+H+' .w2-oi{width:38px;height:38px}'+H+' .w2-vals li{padding:7px 4px;font-size:.76rem}'+H+' .w2-sub{font-size:.9rem}}',
   '@media (min-width:900px){html #cele.wl-full{background:#06120F!important}}'
  ];
  var st=document.createElement('style');st.id='fx59';st.textContent=CSS.join('');document.head.appendChild(st);
  var root=document.documentElement,cele=document.getElementById('cele');
  function sync(){root.classList.toggle('w59on',!!cele&&!cele.hidden&&cele.classList.contains('wl-full'))}
  if(cele&&window.MutationObserver){new MutationObserver(sync).observe(cele,{attributes:true,attributeFilter:['class','hidden']});sync()}
  setInterval(function(){
    if(document.hidden)return;
    root.classList.add('hp-rest');
    requestAnimationFrame(function(){requestAnimationFrame(function(){root.classList.remove('hp-rest')})});
  },7000);
})();
