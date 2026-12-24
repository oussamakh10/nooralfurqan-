/* ===== homefx58: الصفحة الرئيسية بشكل الليل الأخضر والذهب مثل باقي الصفحات =====
   لا يحذف أي عنصر: يغيّر المظهر، ويقدّم زر «تابع» تحت المحراب، ويضيف نجوم أيام الأسبوع. الحركة على transform/opacity فقط. */
(function(){
  if(window.__nfFx58)return;window.__nfFx58=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  var docEl=document.documentElement;
  function off(){return !page.animate||docEl.classList.contains('rm')||!!(mq&&mq.matches)}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
  var TC={play:'#F2C94C','ask-open':'#3FC1AC',read:'#6FD08E',listen:'#6FB4E0','w5-open':'#B493E0','dhikr-open':'#F09A62'};

  var H='html.lp57',P=H+' #page',M=P+' .hm';
  var card='background:linear-gradient(180deg,#184530,#0F3022)!important;border:1.5px solid rgba(242,201,76,.28)!important;color:#FAF1CC!important;box-shadow:0 4px 0 #05170F!important';
  var CSS=
  H+' body{background:transparent!important}'+
  H+'{color-scheme:dark;background:radial-gradient(120% 45% at 50% 0,rgba(242,201,76,.14),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),#081F16!important}'+
  H+' body::before,'+H+' body::after{opacity:0!important}'+
  P+','+P+' *,'+H+' #top,'+H+' #top *,'+H+' #nav,'+H+' #nav *,'+H+' #mini,'+H+' #mini *{--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--ink:#FAF1CC;--muted:#C8C19A;--mut:#C8C19A;--line:#2F5A41;--accent:#F2C94C;--accent-t:#F2C94C;--accent-soft:#1F4D37;--on-accent:#1C1503;--gold:#F2C94C}'+
  P+'{color:#FAF1CC}'+
  H+' #nav{background:#0A2A1D!important;border-color:rgba(242,201,76,.3)!important}'+
  H+' #nav button{color:#B9C9A8!important;background:transparent!important}'+
  H+' #nav button[aria-current],'+H+' #nav button.on,'+H+' #nav button[aria-pressed="true"]{color:#F7DE7A!important;background:#1C4A34!important}'+
  H+' #mini .mini{background:#123526!important;border:1.5px solid rgba(242,201,76,.5)!important;color:#FAF1CC!important}'+
  /* الشريط العلوي */
  H+' #top{background:#0A2A1D!important;border:0!important;border-bottom:1.5px solid rgba(242,201,76,.35)!important;box-shadow:none!important}'+
  H+' #top .brand span{color:#F7DE7A!important}'+
  H+':not([lang="ar"]) #top .brand span,'+H+':not([lang="ar"]) #top .brand span *{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;font-size:.84rem!important;line-height:1.25!important}'+
  H+':not([lang="ar"]) #top .brand small{display:none!important}'+
  H+':not([lang="ar"]) #top .chip{padding-inline:7px!important}'+
  /* البحث */
  P+' #gsearch .card{background:none!important;border:0!important;box-shadow:none!important;padding:0!important}'+
  P+' #gsq{background:#0F3022!important;border:1.5px solid rgba(242,201,76,.35)!important;color:#FAF1CC!important;border-radius:99px!important;padding-inline:18px!important}'+
  P+' #gsq::placeholder{color:#A9B795!important}'+
  /* المحراب */
  M+' .hm-hero{isolation:isolate;overflow:hidden;gap:6px!important;padding:12px 16px 12px!important;border:2px solid #E9C25A!important;background:linear-gradient(180deg,#14304A 0%,#123F45 48%,#0E3B2C 100%)!important;box-shadow:0 0 0 4px #081F16,0 0 0 5.5px rgba(233,194,90,.45),0 14px 30px rgba(0,0,0,.35)!important}'+
  M+' .h58-sky{position:absolute;inset:0;z-index:0!important;pointer-events:none}'+
  M+' .h58-sky i{position:absolute;width:var(--s);height:var(--s);background:#FFF3C4;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);opacity:var(--o)}'+
  M+' .h58-sky b{position:absolute;top:20px;inset-inline-end:80px;width:26px;height:26px;border-radius:50%;box-shadow:-7px 4px 0 0 #F7DE7A}'+
  M+' .hm-bird{width:82px!important;height:82px!important}'+
  M+' .hm-bird svg{width:74px!important;height:74px!important}'+
  'html.lp57 body #page .hm .a36-wd{inset-block-start:22px!important;inset-inline-start:68px!important}'+
  M+' .hm-hi{gap:3px}'+
  M+' .hm-sal{color:#FFF4D0!important;font-size:1.05rem!important}'+
  M+' .hm-hi h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}'+
  M+' .hp-lv{gap:3px!important}'+
  M+' .hm-date{margin-top:4px;padding:3px 14px;border-radius:99px;background:rgba(242,201,76,.12);border:1px solid rgba(242,201,76,.4);color:#F7DE7A!important;font-size:.78rem!important}'+
  M+' .h58-week{display:flex;justify-content:center;gap:7px;margin-top:4px}'+
  M+' .h58-week span{display:grid;justify-items:center;gap:2px;font:700 .68rem var(--text);color:#B9C9A8}'+
  M+' .h58-week i{display:block;width:20px;height:20px;background:rgba(255,255,255,.14);clip-path:'+CLIP+'}'+
  M+' .h58-week .on i{background:linear-gradient(160deg,#FFE9A0,#D5A52A)}'+
  M+' .h58-week .now{color:#F7DE7A}'+M+' .h58-week .now i{transform:scale(1.18)}'+
  M+' .h58-week .now:not(.on) i{background:rgba(242,201,76,.38)}'+
  /* تابع التعلّم */
  'html.lp57 body #page .hm>.hm-go{order:0!important;background:linear-gradient(180deg,#FFF1BC,#EBC555)!important;border:2px solid #FFF6D0!important;color:#2A2008!important;box-shadow:0 5px 0 #8A660E!important}'+
  'html.lp57 body #page .hm>.hm-go:active{transform:translateY(3px);box-shadow:0 2px 0 #8A660E!important}'+
  'html.lp57 body #page .hm-go .hm-gt small{color:#5A4708!important;opacity:1}'+
  'html.lp57 body #page .hm-go .hm-gt b{color:#231B04!important}'+
  'html.lp57 body #page .hm-go .hm-ring{background:conic-gradient(#14594A calc(var(--p)*1%),rgba(20,89,74,.22) 0)!important}'+
  'html.lp57 body #page .hm-go .hm-ring em{background:#14594A!important;color:#FFF3C4!important}'+
  /* العناوين */
  P+' .d17-h,'+P+' .hm-sec>h2,'+P+' .crd-ft h2{color:#F7DE7A!important}'+
  P+' .d17-h::before,'+P+' .hm-sec>h2::before,'+P+' .crd-ft h2::before{background:linear-gradient(#FFE9A0,#C9961F)!important}'+
  P+' .h18-edit,'+P+' .tag{background:#123526!important;color:#F7DE7A!important;border:1.5px solid rgba(242,201,76,.4)!important;box-shadow:0 3px 0 #05170F!important}'+
  P+' .tag.on{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;border:0!important}'+
  P+' .btn.sm{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;border:0!important;box-shadow:0 3px 0 #8A660E!important}'+
  /* شبكة اكتشف */
  M+' .hmt{--c:#F2C94C;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 20%,#0F3022),#0F3022 80%)!important;border:1.5px solid color-mix(in srgb,var(--c) 55%,transparent)!important;box-shadow:0 4px 0 #05170F!important;color:#FFF4D0!important}'+
  M+' .hmt i{width:48px;height:48px;border-radius:0!important;background:var(--c)!important;color:#08170F!important;clip-path:'+CLIP+'}'+
  M+' .hmt i .ei{width:28px!important;height:28px!important;filter:brightness(.15)}'+
  M+' .hmt b{color:#FFF4D0}'+M+' .hmt small{color:#BFC9AE;opacity:1}'+
  /* البطاقات */
  P+' .card,'+P+' .a36-miss,'+P+' .hm-about{'+card+'}'+
  P+' #gsearch .card{box-shadow:none!important}'+
  P+' .card .muted,'+P+' .card p,'+P+' .card li,'+P+' .card small,'+P+' .card span,'+P+' .card b,'+P+' .a36-miss b,'+P+' .a36-miss small{color:inherit}'+
  P+' .card .muted{color:#C8C19A!important}'+
  P+' .card .pill{background:rgba(242,201,76,.16)!important;color:#F7DE7A!important}'+
  /* آية اليوم وحديثها على ورق */
  P+' .hm-snap>.card.day{background:linear-gradient(180deg,#FBF1D2,#F1E0AE)!important;border:2px solid #E9C25A!important;color:#2A2008!important;align-content:start;justify-items:center;text-align:center;gap:8px}'+
  P+' .hm-snap>.card.day .q,'+P+' .hm-snap>.card.day .q span{color:#1F1705!important}'+
  P+' .hm-snap>.card.day .muted{color:#6B5A1E!important}'+
  P+' .hm-snap>.card.day .pill{justify-self:center!important;background:#14594A!important;color:#FFF3C4!important}'+
  P+' .hm-snap>.card.day .btn.sm,'+P+' .hm-snap>.card.day .tag{background:#14594A!important;color:#FFF3C4!important;border:0!important;box-shadow:0 3px 0 #0A2F23!important}'+
  P+' .hm-about summary{color:#F7DE7A!important}'+
  P+' .fine{color:#A9B795!important}'+
  P+' .creator .nm{color:#F7DE7A!important}'+
  P+' .sl-mini{border:1.5px solid rgba(242,201,76,.55)!important;box-shadow:0 4px 0 #05170F!important}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

  var POP='cubic-bezier(.2,1.4,.4,1)',EASE='cubic-bezier(.2,.8,.2,1)';
  function anim(el,frames,o){if(!el)return;o.fill=o.fill||'backwards';o.easing=o.easing||EASE;try{el.animate(frames,o)}catch(e){}}

  function sky(hero){
    if(hero.querySelector('.h58-sky'))return;
    var s=document.createElement('div');s.className='h58-sky';s.setAttribute('aria-hidden','true');
    var P0=[[14,30,9,.8],[24,17,6,.55],[31,42,5,.5],[71,15,7,.7],[87,33,5,.5],[9,52,5,.45],[92,55,8,.6],[64,31,4,.45]];
    s.innerHTML='<b></b>'+P0.map(function(p){return '<i style="left:'+p[0]+'%;top:'+p[1]+'%;--s:'+p[2]+'px;--o:'+p[3]+'"></i>'}).join('');
    hero.appendChild(s);
  }
  /* أيام الأسبوع: النجمة المضيئة يوم فيه نشاط */
  function week(hi){
    if(hi.querySelector('.h58-week')||typeof ymd!=='function')return;
    var AR=['ح','ن','ث','ر','خ','ج','س'],EN=['S','M','T','W','T','F','S'],FR=['D','L','M','M','J','V','S'];
    var w=document.createElement('div');w.className='h58-week';w.setAttribute('role','img');
    var h='',on=0;
    for(var i=6;i>=0;i--){
      var d=new Date();d.setDate(d.getDate()-i);var a=!!(S.days&&S.days[ymd(d)]);if(a)on++;
      h+='<span class="'+(a?'on':'')+(i===0?' now':'')+'"><i></i>'+g3([AR[d.getDay()],EN[d.getDay()],FR[d.getDay()]])+'</span>';
    }
    w.innerHTML=h;w.setAttribute('aria-label',g3(['أيام نشاطك في آخر أسبوع: '+N(on)+' من 7','Active days this week: '+N(on)+' of 7','Jours actifs cette semaine : '+N(on)+' sur 7']));
    var date=hi.querySelector('.hm-date');if(date)hi.insertBefore(w,date);else hi.appendChild(w);
  }
  function build(hm){
    var hero=hm.querySelector('.hm-hero');
    if(hero){sky(hero);var hi=hero.querySelector('.hm-hi');if(hi)week(hi)}
    var go1=hm.querySelector(':scope>.hm-go');
    if(go1&&hero&&hero.nextElementSibling!==go1)hero.after(go1);
    [].forEach.call(hm.querySelectorAll('.hmt'),function(t){
      var k=t.getAttribute('data-go')||t.getAttribute('data-act');if(TC[k]&&t.style.getPropertyValue('--c')!==TC[k])t.style.setProperty('--c',TC[k]);
    });
  }
  function entrance(hm){
    anim(hm.querySelector('.hm-hero'),[{opacity:0,transform:'translateY(-18px) scale(.96)'},{opacity:1,transform:'none'}],{duration:420});
    anim(hm.querySelector('.hm-bird'),[{transform:'translateY(16px) scale(.6)'},{transform:'none'}],{duration:520,delay:120,easing:POP});
    anim(hm.querySelector('.hm-go'),[{opacity:0,transform:'translateY(30px) scale(.92)'},{opacity:1,transform:'none'}],{duration:440,delay:200,easing:POP});
    [].forEach.call(hm.querySelectorAll('.h58-week i'),function(c,i){anim(c,[{opacity:0,transform:'rotate(-120deg) scale(.2)'},{opacity:1,transform:'none'}],{duration:380,delay:300+i*60,easing:POP,fill:'backwards'})});
    [].forEach.call(hm.querySelectorAll('.hmt'),function(c,i){anim(c,[{opacity:0,transform:'scale(.75)'},{opacity:1,transform:'none'}],{duration:340,delay:380+i*55,easing:POP})});
  }
  var seen=false;
  function scan(){
    var hm=page.querySelector('.hm');
    if(!hm){seen=false;if(docEl.classList.contains('lp57'))docEl.classList.remove('lp57');return}
    var first=!seen;seen=true;
    if(!docEl.classList.contains('lp57'))docEl.classList.add('lp57');
    build(hm);
    if(first&&!off())entrance(hm);
  }
  var q=0;
  function later(){if(q)return;q=requestAnimationFrame(function(){q=0;try{scan()}catch(e){try{console.warn('homefx58',e)}catch(x){}}})}
  new MutationObserver(function(){
    /* الصنف يزال فورًا عند مغادرة الرئيسية كي لا تومض الصفحة التالية بألوانها */
    if(!page.querySelector('.hm')){seen=false;docEl.classList.remove('lp57')}else later();
  }).observe(page,{childList:true,subtree:true});
  try{scan()}catch(e){}
})();
