/* ===== onb60: رحلة البداية «ورقة المصحف»: إطار مزدوج للسؤال، نجوم ثمانية للخطوات، حدود صريحة وكتابة واضحة
   مظهر فقط: الخطوات والأزرار في welcome10. يقرأ المظهر من data-theme (لذلك يُستثنى من light.js بـ data-nolight). */
(function(){
  if(window.__nfOnb60)return;window.__nfOnb60=1;
  var STAR=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?39:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
  var W='html #cele.wl-full',Q=W+' .w2',H=Q+'.s-hi';
  var press=':active:not(:disabled){transform:translateY(3px);box-shadow:0 2px 0 ';
  var CSS=[
   W+'{--pg:#061A12;--card:#0F3425;--card2:#17503A;--ink:#FFFFFF;--mute:#D7EADD;--line:#63AE86;--edge:#010E08;--gold:#F6C646;--goldln:#F6C646;--goldink:#221700;--goldedge:#96700E;--ok:#4BE391;--okbg:#14573B;--bad:#FF937E;--badbg:#52251E;--star:#FFF4CC;--off:#1B4632;display:block;padding:0;overflow:hidden;z-index:70;background:var(--pg)!important;color-scheme:dark}',
   'html[data-theme="light"] #cele.wl-full{--pg:#FBF7E8;--card:#FFFFFF;--card2:#E2F3E7;--ink:#082016;--mute:#2B4236;--line:#2F6D51;--edge:#2F6D51;--gold:#F6C646;--goldln:#94660A;--goldink:#221700;--goldedge:#855A05;--ok:#0F7442;--okbg:#DAF4E3;--bad:#B32B15;--badbg:#FCE1DB;--star:#FFEFB8;--off:#E5EADB;color-scheme:light}',
   W+'[hidden]{display:none}',
   Q+'{position:relative;height:100%;width:100%;max-width:520px;margin:0 auto;display:flex;flex-direction:column;color:var(--ink);font-family:var(--text);text-align:start;background:var(--pg)}',
   Q+' *{box-sizing:border-box}',
   /* الشريط العلوي */
   Q+' .w2-top{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-height:44px;padding:max(10px,env(safe-area-inset-top,0px)) 16px 8px}',
   Q+' .w2-back{flex:0 0 auto;width:44px;height:44px;display:grid;place-items:center;padding:0;border-radius:14px;border:2.5px solid var(--line);background:var(--card);color:var(--ink);box-shadow:0 3px 0 var(--edge);cursor:pointer}'+Q+' .w2-back.ph{visibility:hidden}',
   Q+'.w2-ltr .w2-back svg{transform:scaleX(-1)}',
   Q+' .w2-prog{flex:1;min-width:0;display:flex;align-items:center;justify-content:center}'+Q+' .w2-prog.ph{visibility:hidden}',
   Q+' .w2-prog i{flex:0 0 auto;position:relative;width:30px;height:30px;display:grid;place-items:center;font:800 .82rem/1 var(--text);font-style:normal;color:var(--ink)}',
   Q+' .w2-prog i svg{position:absolute;inset:0;width:100%;height:100%;fill:var(--card);stroke:var(--line);stroke-width:2.4;stroke-linejoin:round}',
   Q+' .w2-prog i b{position:relative;font-weight:800}',
   Q+' .w2-prog i.c svg{stroke:var(--goldln);stroke-width:3.4}'+Q+' .w2-prog i.c{transform:scale(1.14)}',
   Q+' .w2-prog i.d svg{fill:var(--gold);stroke:var(--goldln)}'+Q+' .w2-prog i.d{color:var(--goldink)}',
   Q+' .w2-prog s{flex:1;max-width:20px;min-width:3px;height:3px;border-radius:3px;background:var(--line);text-decoration:none}'+Q+' .w2-prog s.d{background:var(--goldln)}',
   Q+' .w2-lang{flex:0 0 auto;display:flex;gap:2px;padding:2px;border-radius:99px;border:2.5px solid var(--line);background:var(--card)}',
   Q+' .w2-l{min-width:36px;height:35px;padding:0 7px;border:0;border-radius:99px;background:transparent;color:var(--ink);font:800 .85rem var(--text);cursor:pointer}'+Q+' .w2-l.on{background:var(--gold);color:var(--goldink)}',
   /* الجسم */
   Q+' .w2-scroll{flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:13px;padding:14px 16px 12px;-webkit-overflow-scrolling:touch;animation:onbin .24s ease-out both}',
   Q+' .w2-scroll>*{flex-shrink:0}',
   /* رأس الخطوة: الهدهد فوق إطار مزدوج كعنوان السورة في المصحف */
   Q+' .w2-head{display:flex;flex-direction:column;align-items:center}',
   Q+' .w2-art{position:relative;z-index:2;display:flex;justify-content:center;align-items:flex-end;margin-bottom:-12px}',
   Q+' .w2-bird{position:relative;z-index:2;line-height:0}'+Q+' .w2-bird svg{height:84px!important;width:auto!important;filter:none!important}',
   Q+' .w2-bird.fly{animation:onbfly .55s cubic-bezier(.25,1.35,.4,1) both}'+Q+' .w2-bird.hop{animation:onbhop .32s cubic-bezier(.3,1.5,.5,1) both}',
   Q+' .w2-cart{position:relative;align-self:stretch;margin:0 1px;padding:18px 24px 14px;display:flex;flex-direction:column;gap:2px;text-align:center;border:2.5px solid var(--goldln);border-radius:20px;background:var(--card)}',
   Q+' .w2-cart::before{content:"";position:absolute;inset:4px;border:1.5px solid var(--goldln);border-radius:14px;pointer-events:none}',
   Q+' .w2-orn{position:absolute;top:50%;width:22px;height:22px;margin-top:-11px;background:var(--goldln);clip-path:'+STAR+'}'+Q+' .w2-orn.a{left:-12px}'+Q+' .w2-orn.b{right:-12px}',
   Q+' .w2-h{margin:0;font:800 1.4rem/1.55 var(--display);color:var(--ink);text-wrap:balance}',
   Q+' .w2-bub{margin:0;font:600 .96rem/1.7 var(--text);color:var(--mute);text-wrap:balance}',
   Q+'.s-who .w2-bub{order:-1;color:var(--goldln);font-weight:800}',
   Q+'[data-r="ok"] .w2-bub{color:var(--ok);font-weight:800}'+Q+'[data-r="bad"] .w2-bub{color:var(--bad);font-weight:800}',
   Q+' .w2-sub{margin:0;text-align:center;color:var(--mute);font-size:1rem;line-height:1.8}',
   /* الخيارات */
   Q+' .w2-opts{display:flex;flex-direction:column;gap:12px}',
   Q+' .w2-o{display:flex;align-items:center;gap:12px;width:100%;min-height:68px;padding:8px 13px;border:2.5px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);box-shadow:0 4px 0 var(--edge);font-family:inherit;text-align:start;cursor:pointer}',
   Q+' .w2-o'+press+'var(--edge)}',
   Q+' .w2-ot{flex:1;min-width:0;display:flex;flex-direction:column}'+Q+' .w2-ot b{font:800 1.13rem/1.5 var(--display);color:var(--ink)}'+Q+' .w2-ot small{font:500 .92rem/1.55 var(--text);color:var(--mute)}',
   Q+' .w2-oi{flex:0 0 auto;width:46px;height:46px;display:grid;place-items:center;background:var(--star);clip-path:'+STAR+';color:#14573F}',
   Q+' .w2-oi .w2-i{width:62%;height:62%}'+Q+' .w2-oi .ei{display:block;width:24px;height:24px}'+Q+' .w2-i{display:block}',
   Q+' .w2-let{font:800 1.15rem var(--display);color:#10392A}',
   Q+' .w2-ck{flex:0 0 auto;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;border:2.5px solid var(--line);color:transparent}',
   Q+' .w2-o.on,'+Q+' .w2-m.on{border-color:var(--goldln);background:var(--card2);box-shadow:0 4px 0 var(--goldedge),inset 0 0 0 1.5px var(--goldln)}',
   Q+' .w2-o.on .w2-ck{background:var(--gold);border-color:var(--goldln);color:var(--goldink)}',
   Q+' .w2-o.on .w2-oi,'+Q+' .w2-m.on .w2-i{animation:onbpop .3s cubic-bezier(.2,1.6,.4,1)}',
   Q+' .w2-o.right{border-color:var(--ok);background:var(--okbg);box-shadow:0 4px 0 var(--ok)}'+Q+' .w2-o.right .w2-ck{background:var(--ok);border-color:var(--ok);color:var(--pg)}',
   Q+' .w2-o.wrong{border-color:var(--bad);background:var(--badbg);box-shadow:0 4px 0 var(--bad)}'+Q+' .w2-o:disabled{cursor:default}',
   /* الدقائق */
   Q+' .w2-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
   Q+' .w2-m{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:126px;padding:10px 6px;border:2.5px solid var(--line);border-radius:20px;background:var(--card);color:var(--ink);box-shadow:0 4px 0 var(--edge);font-family:inherit;cursor:pointer}',
   Q+' .w2-m'+press+'var(--edge)}',
   Q+' .w2-m .w2-i{width:40px;height:40px}'+Q+' .w2-m b{font:800 2.2rem/1.15 var(--display)}'+Q+' .w2-m span{font:800 1rem/1.3 var(--text)}'+Q+' .w2-m small{font:600 .9rem/1.6 var(--text);color:var(--mute)}',
   Q+' .w2-est{display:flex;flex-direction:column;gap:2px;margin-top:13px;padding:11px 14px;text-align:center;border:2.5px solid var(--goldln);border-radius:18px;background:var(--card2);line-height:1.7}'+Q+' .w2-est b{font-weight:800;font-size:1rem}'+Q+' .w2-est span{color:var(--mute);font-size:.93rem}',
   Q+' .w2-hint{margin:13px 0 0;text-align:center;color:var(--mute);font-size:.95rem}',
   /* التعارف: الاسم ثم العمر يملأ ما بقي */
   Q+'.s-who .w2-scroll>.w2-fl{flex:1 0 auto}',
   Q+' .w2-nc{display:flex;align-items:center;gap:13px;padding:10px 14px;border:2.5px solid var(--line);border-radius:20px;background:var(--card);box-shadow:0 4px 0 var(--edge)}',
   Q+' .w2-nc:focus-within{border-color:var(--goldln);box-shadow:0 4px 0 var(--goldedge),inset 0 0 0 1.5px var(--goldln)}',
   Q+' .w2-av{flex:none;display:flex}'+Q+' .w2-av b{width:56px;height:56px;display:grid;place-items:center;background:var(--gold);color:var(--goldink);font:800 1.55rem var(--display);clip-path:'+STAR+'}'+Q+' .w2-av b svg{width:26px;height:26px}',
   Q+' .w2-ncf{flex:1;min-width:0;display:flex;flex-direction:column;cursor:text}'+Q+' .w2-ncf span{font:800 .92rem var(--text);color:var(--ink)}',
   Q+' .w2-name{width:100%;height:42px;padding:0!important;border:0!important;border-bottom:2.5px solid var(--line)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;outline:0;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);font:800 1.25rem var(--text)}',
   Q+' .w2-name::placeholder{color:var(--mute);-webkit-text-fill-color:var(--mute);font-weight:600;font-size:.98rem}',
   Q+' .w2-nc:focus-within .w2-name{border-bottom-color:var(--goldln)!important}',
   Q+' .w2-fl{display:flex;flex-direction:column;gap:7px}'+Q+' .w2-fl>span{font:800 1.12rem/1.5 var(--display);color:var(--ink);padding-inline-start:2px}',
   Q+' .w2-agebox{position:relative;flex:1 0 auto;max-height:290px;display:flex;flex-direction:column;justify-content:space-evenly;gap:6px;padding:12px 12px 8px;overflow:hidden;border:2.5px solid var(--line);border-radius:22px;background:var(--card);box-shadow:0 4px 0 var(--edge)}',
   Q+' .w2-ar{display:flex;align-items:center;justify-content:center;gap:20px}',
   Q+' .w2-sb{flex:none;width:52px;height:52px;display:grid;place-items:center;padding:0;border:2.5px solid var(--line);border-radius:17px;background:var(--card2);color:var(--ink);box-shadow:0 4px 0 var(--edge);cursor:pointer}'+Q+' .w2-sb svg{width:25px;height:25px}',
   Q+' .w2-sb'+press+'var(--edge)}',
   Q+' .w2-ageval{width:100px;height:100px;margin:0;display:grid;place-items:center;font:800 2.55rem/1 var(--display);font-variant-numeric:tabular-nums;background:var(--off);color:var(--ink);clip-path:'+STAR+'}',
   Q+' .w2-agebox.set .w2-ageval{background:var(--gold);color:var(--goldink)}',
   Q+' .w2-al{display:block;min-height:1.6em;text-align:center;font:800 .95rem/1.6 var(--text);color:var(--goldln)}',
   Q+' .w2-rw{position:relative;height:64px;margin:0 -12px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}',
   Q+' .w2-rl{display:flex;height:100%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x;-webkit-tap-highlight-color:transparent;cursor:grab}'+Q+' .w2-rl::-webkit-scrollbar{display:none}'+Q+' .w2-rl u{flex:0 0 calc(50% - 6px)}',
   Q+' .w2-rl i{flex:0 0 12px;position:relative;height:100%;scroll-snap-align:center;scroll-snap-stop:always}',
   Q+' .w2-rl i:before{content:"";position:absolute;left:5px;top:9px;width:2px;height:15px;border-radius:2px;background:var(--line)}',
   Q+' .w2-rl i.m5:before{left:4.75px;width:2.5px;height:23px;background:var(--mute)}'+Q+' .w2-rl i.m10:before{left:4.5px;width:3px;height:29px;background:var(--ink)}',
   Q+' .w2-rl i s{position:absolute;top:40px;left:50%;transform:translateX(-50%);text-decoration:none;font:800 .86rem var(--text);color:var(--ink)}',
   Q+' .w2-nd{position:absolute;left:50%;top:2px;width:6px;height:40px;margin-left:-3px;border-radius:4px;background:var(--gold);box-shadow:0 0 0 1.5px var(--goldedge);pointer-events:none}',
   Q+' .w2-agebox .w2-range{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);border:0;opacity:0}',
   Q+' .w2-note{margin:0;text-align:center;color:var(--mute);font-size:.88rem;line-height:1.7}',
   /* الاختبار */
   Q+' .w2-qd{display:flex;justify-content:center;gap:8px}'+Q+' .w2-qd i{width:38px;height:10px;border-radius:9px;border:2px solid var(--line);background:var(--card)}'+Q+' .w2-qd i.c{background:var(--gold);border-color:var(--goldln)}'+Q+' .w2-qd i.d{background:var(--ok);border-color:var(--ok)}',
   /* البناء */
   Q+' .w2-build{list-style:none;margin:4px 0 0;padding:0;display:flex;flex-direction:column;gap:13px}',
   Q+' .w2-build li{display:flex;align-items:center;gap:12px;padding:14px;border:2.5px solid var(--line);border-radius:18px;background:var(--card);box-shadow:0 4px 0 var(--edge);font-weight:800;opacity:.45;animation:onblit .4s var(--d) forwards}',
   Q+' .w2-bk{flex:0 0 auto;width:28px;height:28px;display:grid;place-items:center;border-radius:50%;border:2.5px solid var(--line);color:transparent;animation:onbbk .35s var(--d) forwards}',
   Q+' .w2-build::after{content:"";height:8px;border-radius:8px;background:var(--gold);transform-origin:right;animation:onbfill 1.7s cubic-bezier(.3,0,.3,1) both}'+Q+'.w2-ltr .w2-build::after{transform-origin:left}',
   /* الخطة */
   Q+' .w2-sum{display:grid;grid-template-columns:1fr 1fr;gap:11px}'+Q+' .w2-sum .w2-sr.wide,'+Q+' .w2-sum .w2-sr:only-child{grid-column:1/-1}',
   Q+' .w2-sr{display:flex;align-items:center;gap:10px;min-width:0;padding:10px 11px;border:2.5px solid var(--line);border-radius:18px;background:var(--card);box-shadow:0 4px 0 var(--edge);animation:onbin .35s ease-out backwards}',
   Q+' .w2-sr .w2-oi{width:38px;height:38px}'+Q+' .w2-sr .w2-ot small{font:700 .8rem/1.5 var(--text);color:var(--mute)}'+Q+' .w2-sr .w2-ot b{font-size:.98rem;line-height:1.45;overflow-wrap:break-word}',
   Q+' .w2-est.end{margin:0;text-align:start;padding:11px 14px}'+Q+' .w2-est.end b{color:var(--goldln);font-size:.85rem}'+Q+' .w2-est.end span{color:var(--ink);font-weight:800;font-size:1rem}',
   Q+' .w2-gift{display:flex;align-items:center;gap:12px;padding:11px 13px;border:2.5px dashed var(--goldln);border-radius:18px;background:var(--card);color:var(--ink);font:700 .95rem/1.65 var(--text)}'+Q+' .w2-gift svg{flex:0 0 auto;width:30px;height:30px;color:#F08A3C}',
   /* الأزرار */
   Q+' .w2-foot{flex:0 0 auto;display:flex;flex-direction:column;gap:11px;padding:10px 16px max(14px,env(safe-area-inset-bottom,0px));border-top:2px solid var(--line);background:var(--pg)}',
   Q+' .w2-cta{min-height:58px;padding:8px 12px;border:2.5px solid var(--goldedge);border-radius:18px;background:var(--gold);color:var(--goldink);box-shadow:0 5px 0 var(--goldedge);font:900 1.2rem/1.4 var(--display);cursor:pointer}',
   Q+' .w2-cta'+press+'var(--goldedge)}',
   Q+' .w2-cta:disabled{border-color:var(--line);background:var(--card);color:var(--mute);box-shadow:0 5px 0 var(--edge);cursor:default}',
   Q+' .w2-sec{min-height:48px;margin-top:2px;padding:6px 12px;border:2.5px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);box-shadow:0 3px 0 var(--edge);font:800 1rem/1.4 var(--text);cursor:pointer}',
   Q+' .w2-sec'+press+'var(--edge)}',
   Q+' button:focus-visible{outline:3px solid var(--goldln);outline-offset:3px}',
   Q+' .w2-legal{display:block;margin:0;text-align:center;font-size:.8rem;line-height:1.9;color:var(--mute)}'+Q+' .w2-legal a{display:inline!important;min-height:0!important;min-width:0!important;padding:0!important;color:var(--goldln);font-weight:800;text-decoration:underline}',
   /* الترحيب */
   H+' .w2-art{width:100%;height:clamp(150px,27vh,240px);margin-bottom:8px}',
   H+' .w2-arch{position:absolute;bottom:0;left:50%;height:100%;width:auto;transform:translateX(-50%)}',
   H+' .w2-bird{margin-bottom:14px}'+H+' .w2-bird svg{height:clamp(104px,18vh,170px)!important}',
   H+' .w2-h{font-size:1.5rem}',
   Q+' .w2-vals{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px}',
   Q+' .w2-vals li{display:flex;align-items:center;gap:12px;padding:8px 12px;border:2.5px solid var(--line);border-radius:18px;background:var(--card);box-shadow:0 4px 0 var(--edge);font:700 .97rem/1.6 var(--text);color:var(--ink)}',
   Q+' .w2-vals .w2-oi{width:40px;height:40px}',
   H+' .w2-foot{border-top:0}',
   /* ضغط تدريجي للشاشات القصيرة (الأصناف f1-f3 تضعها fit) */
   Q+'.f1.s-who .w2-note{display:none}',
   Q+' .w2-m .w2-i circle{stroke-opacity:.9}'+Q+' .w2-m .w2-i circle:nth-child(2){stroke-opacity:.75}',
   Q+'.f1 .w2-bird svg{height:66px!important}'+Q+'.f1 .w2-cart{padding:12px 20px 8px}'+Q+'.f1 .w2-h{font-size:1.2rem}'+Q+'.f1 .w2-bub{font-size:.9rem;line-height:1.6}',
   Q+'.f1 .w2-scroll{gap:10px}'+Q+'.f1 .w2-opts{gap:8px}'+Q+'.f1 .w2-o{min-height:54px;padding:3px 11px;gap:10px}'+Q+'.f1 .w2-oi{width:38px;height:38px}'+Q+'.f1 .w2-ot b{font-size:1.03rem;line-height:1.45}'+Q+'.f1 .w2-ot small{font-size:.85rem;line-height:1.35}',
   Q+'.f1 .w2-m{min-height:104px}'+Q+'.f1 .w2-m .w2-i{width:32px;height:32px}'+Q+'.f1 .w2-m b{font-size:1.85rem}'+Q+'.f1 .w2-cta{min-height:52px}'+Q+'.f1 .w2-sec{min-height:42px}'+Q+'.f1 .w2-foot{gap:8px;padding-top:8px}',
   Q+'.f1 .w2-av b{width:48px;height:48px}'+Q+'.f1 .w2-ageval{width:80px;height:80px;font-size:2rem}'+Q+'.f1 .w2-sb{width:44px;height:44px}'+Q+'.f1 .w2-rw{height:58px}',
   Q+'.f1 .w2-vals{gap:8px}'+Q+'.f1 .w2-vals li{padding:5px 10px;font-size:.9rem}'+Q+'.f1 .w2-vals .w2-oi{width:34px;height:34px}'+H+'.f1 .w2-art{height:150px}'+H+'.f1 .w2-bird svg{height:104px!important}'+H+'.f1 .w2-h{font-size:1.3rem}',
   Q+'.f2 .w2-bird svg{height:54px!important}'+Q+'.f2 .w2-note,'+Q+'.f2 .w2-sub,'+Q+'.f2:not(.s-try):not(.s-who) .w2-bub{display:none}'+Q+'.f2 .w2-o{min-height:48px}'+Q+'.f2 .w2-oi{width:32px;height:32px}'+Q+'.f2 .w2-m{min-height:88px}'+Q+'.f2 .w2-m .w2-i{display:none}',
   H+'.f2 .w2-art{height:118px}'+H+'.f2 .w2-bird svg{height:82px!important}',
   Q+'.f3 .w2-art,'+Q+'.f3 .w2-o .w2-ot small{display:none}'+Q+'.f3 .w2-cart{margin-top:4px}'+Q+'.f3 .w2-gift{display:none}',
   Q+'.f2 .w2-m{display:grid;grid-template-columns:auto auto;justify-content:center;align-content:center;align-items:baseline;column-gap:6px;min-height:68px;padding:5px}'+Q+'.f2 .w2-m small{grid-column:1/-1}'+Q+'.f2 .w2-m b{font-size:1.6rem}'+Q+'.f2 .w2-mgrid{gap:8px}',
   Q+'.f2 .w2-est{margin-top:8px;padding:6px 12px;line-height:1.5}'+Q+'.f2 .w2-est b,'+Q+'.f2 .w2-est span{font-size:.84rem}'+Q+'.f2 .w2-hint{margin-top:8px}',
   Q+'.f2 .w2-nc{padding:6px 12px}'+Q+'.f2 .w2-av b{width:40px;height:40px;font-size:1.2rem}'+Q+'.f2 .w2-name{height:32px;font-size:1.1rem}'+Q+'.f2 .w2-fl{gap:4px}'+Q+'.f2 .w2-agebox{padding:6px 12px 4px;gap:2px}'+Q+'.f2 .w2-ageval{width:64px;height:64px;font-size:1.6rem}'+Q+'.f2 .w2-sb{width:40px;height:40px;border-radius:13px}'+Q+'.f2 .w2-rw{height:52px}'+Q+'.f2 .w2-rl i s{top:36px;font-size:.76rem}'+Q+'.f2 .w2-nd{height:34px}'+Q+'.f2 .w2-al{font-size:.8rem;min-height:1.4em;line-height:1.4}',
   Q+'.f2 .w2-scroll{gap:8px;padding-top:14px}'+Q+'.f2 .w2-cart{padding:9px 18px 6px}'+Q+'.f2 .w2-h{font-size:1.1rem;line-height:1.45}'+Q+'.f2 .w2-cta{min-height:46px}'+Q+'.f2 .w2-sec{min-height:38px;font-size:.9rem}'+Q+'.f2 .w2-sr{padding:6px 10px}',
   /* هاتف ضيق: الشريط العلوي أصغر والخطة بلا أيقونات في العمودين */
   '@media (max-width:359px){'+Q+' .w2-top{gap:6px;padding-inline:12px}'+Q+' .w2-back{width:38px;height:38px;border-radius:12px}'+Q+' .w2-prog i{width:24px;height:24px;font-size:.72rem}'+Q+' .w2-l{min-width:30px;height:31px;padding:0 4px;font-size:.78rem}'+Q+' .w2-sum .w2-sr:not(.wide) .w2-oi{display:none}}',
   '@media (min-width:900px){html #cele.wl-full{background:var(--pg)!important}'+Q+'{border-inline:2.5px solid var(--line)}}',
   /* حركة */
   Q+':not(.s-hi) .w2-opts>*,'+Q+':not(.s-hi) .w2-mgrid>*{animation:onbin .24s ease-out backwards}'+Q+' .w2-opts>:nth-child(2),'+Q+' .w2-mgrid>:nth-child(2){animation-delay:.04s}'+Q+' .w2-opts>:nth-child(3),'+Q+' .w2-mgrid>:nth-child(3){animation-delay:.08s}'+Q+' .w2-opts>:nth-child(4),'+Q+' .w2-mgrid>:nth-child(4){animation-delay:.12s}'+Q+' .w2-opts>:nth-child(5){animation-delay:.16s}',
   H+' .w2-vals li{animation:onbin .3s ease-out backwards}'+H+' .w2-vals li:nth-child(2){animation-delay:.07s}'+H+' .w2-vals li:nth-child(3){animation-delay:.14s}',
   '@keyframes onbin{from{opacity:0;transform:translateY(10px)}}@keyframes onbpop{from{transform:scale(.6) rotate(-35deg)}}@keyframes onbfly{from{opacity:0;transform:translate(-40px,24px) rotate(-10deg) scale(.6)}}@keyframes onbhop{0%{transform:translateY(7px) scale(.9)}60%{transform:translateY(-5px) scale(1.05)}100%{transform:none}}@keyframes onblit{to{opacity:1}}@keyframes onbbk{to{background:var(--ok);border-color:var(--ok);color:var(--pg)}}@keyframes onbfill{from{transform:scaleX(0)}}',
   '@media (prefers-reduced-motion:reduce){'+Q+' .w2-scroll,'+Q+' .w2-bird,'+Q+' .w2-sr,'+Q+' .w2-opts>*,'+Q+' .w2-mgrid>*,'+Q+' .w2-vals li,'+Q+' .w2-build::after{animation:none!important}'+Q+' .w2-build li{animation:none;opacity:1}'+Q+' .w2-bk{animation:none;background:var(--ok);border-color:var(--ok);color:var(--pg)}}',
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
