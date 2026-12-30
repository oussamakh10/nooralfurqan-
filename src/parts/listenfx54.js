/* ===== listenfx54: صفحة «الاستماع» بهوية التطبيق: ليل أخضر وذهب، محراب للمشغّل، نجمة لكل سورة =====
   لا يحذف شيئًا من الصفحة. الحركة المستمرة الوحيدة: أعمدة الصوت أثناء التشغيل فقط (transform). */
(function(){
  if(window.__nfFx54)return;window.__nfFx54=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  function off(){return !page.animate||document.documentElement.classList.contains('rm')||!!(mq&&mq.matches)}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();

  var H='html.lp54',P=H+' #page';
  var CSS=
  H+' body{background:transparent!important}'+
  H+'{color-scheme:dark;background:radial-gradient(120% 50% at 50% 0,rgba(242,201,76,.13),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),#081F16!important}'+
  H+' body::before,'+H+' body::after{opacity:0!important}'+
  P+','+P+' *,'+H+' #nav,'+H+' #nav *,'+H+' #mini,'+H+' #mini *{--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--muted:#E3DEB9;--line:#4F9370;--accent:#F2C94C;--accent-soft:#1F4D37;--on-accent:#1C1503;--gold:#F2C94C}'+
  P+'{color:#FAF1CC}'+
  H+' #nav{background:#0A2A1D!important;border-color:rgba(242,201,76,.64)!important}'+
  H+' #nav button{color:#D6E3C6!important;background:transparent!important}'+
  H+' #nav button[aria-current],'+H+' #nav button.on,'+H+' #nav button[aria-pressed="true"]{color:#F7DE7A!important;background:#1C4A34!important}'+
  H+' #mini .mini{background:#123526!important;border:1.5px solid rgba(242,201,76,.9)!important;color:#FAF1CC!important}'+
  H+' #mini .mini b{color:#FFF4D0!important}'+H+' #mini .mini small{color:#E3DEB9!important}'+
  H+' #mini .mini .pp{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important}'+
  /* العنوان */
  P+' .l3{margin-top:8px;gap:14px}'+
  P+' .l3 .rd-ban{background:none!important;border:0!important;box-shadow:none!important;padding:2px 0!important;margin:0!important;text-align:center}'+
  P+' .l3 .rd-ban .rd-o{display:none}'+
  P+' .l3 .rd-ban b{color:#F7DE7A!important;display:block}'+
  P+' .l3 .rd-ban small{color:#E3DEB9!important;margin-top:8px}'+
  /* المشغّل: محراب */
  P+' .l3-hero{display:flex!important;flex-direction:column;align-items:center;gap:10px;padding:22px 16px 18px!important;text-align:center;color:#FAF1CC;'+
    'border:1.5px solid rgba(242,201,76,.9)!important;border-radius:50% 50% 24px 24px / 110px 110px 24px 24px!important;background:linear-gradient(180deg,#1B4A34,#0E3022 78%)!important;'+
    'box-shadow:0 10px 26px rgba(0,0,0,.35),inset 0 0 0 5px rgba(8,31,22,.55),inset 0 0 0 6px rgba(242,201,76,.22)!important}'+
  P+' .l3-hero::before{opacity:1!important;inset:auto!important;width:360px;height:360px;left:50%!important;top:-130px!important;margin-left:-180px;border-radius:50%;pointer-events:none;'+
    'background:repeating-conic-gradient(rgba(248,221,118,.12) 0 7deg,transparent 7deg 22.5deg)!important;-webkit-mask:radial-gradient(circle,#000 14%,transparent 66%);mask:radial-gradient(circle,#000 14%,transparent 66%)}'+
  P+' .l3-top{display:contents!important}'+
  P+' .l3-no{order:1;position:relative;z-index:1;display:grid;place-items:center;width:64px;height:64px;padding:0!important;border:0!important;border-radius:0!important;background:linear-gradient(160deg,#F8DD76,#D5A52A)!important;color:#1C1503!important;font:900 1.35rem var(--display)!important;clip-path:'+CLIP+'}'+
  P+' .l3-name{order:2;margin:0!important;color:#FFF4D0!important;text-shadow:0 0 22px rgba(242,201,76,.45)}'+
  P+' .l3-meta{order:3;margin:0!important;color:#E8DCAE}'+
  P+' .l3-rec{order:4;max-width:100%!important;background:rgba(0,0,0,.25)!important;border:1.5px solid rgba(242,201,76,.78)!important;color:#FAF1CC!important;min-height:44px}'+
  P+' .l3-rec span{white-space:normal!important;overflow:visible!important;line-height:1.5;text-align:start}'+
  P+' .l3-rec i{background:linear-gradient(160deg,#F8DD76,#D5A52A)!important;color:#1C1503!important}'+
  P+' .l3-bars{order:5;width:100%;height:40px}'+
  P+' .l3-bars i{background:linear-gradient(180deg,#F8DD76,#B88A16)!important;opacity:.5;transform-origin:center}'+
  'html.lp54.au-on #page .l3-bars i{opacity:1;animation:l54eq .9s ease-in-out infinite alternate}'+
  'html.lp54.au-on #page .l3-bars i:nth-child(3n){animation-duration:.62s;animation-delay:-.3s}'+
  'html.lp54.au-on #page .l3-bars i:nth-child(3n+1){animation-duration:1.1s;animation-delay:-.7s}'+
  '@keyframes l54eq{from{transform:scaleY(.35)}to{transform:scaleY(1.25)}}'+
  P+' .l3-ctl{order:6;gap:24px}'+
  P+' .l3-nav{width:52px;height:52px;background:rgba(242,201,76,.08)!important;border:1.5px solid rgba(242,201,76,.9)!important;color:#F7DE7A!important}'+
  P+' .l3-play{width:86px;height:86px;background:radial-gradient(circle at 50% 35%,#FFEFA8,#F2C94C 55%,#D5A52A)!important;color:#1C1503!important;box-shadow:0 0 0 7px rgba(242,201,76,.16),0 6px 0 #8A660E!important}'+
  P+' .l3-play:active{transform:translateY(3px)}'+
  P+' .l3-lbl{order:7;margin:4px 0 0!important;color:#D6E3C6;font-size:.82rem}'+
  P+' .l3-hero #dlbox{order:8}'+
  P+' .l3 #dlbox .btn{background:rgba(242,201,76,.1)!important;color:#F7DE7A!important;border:1.5px solid rgba(242,201,76,.85)!important}'+
  P+' .l3 #dlbox p{color:#E8DCAE!important}'+
  /* اختيار السورة */
  P+' .l3-pkh b{color:#F7DE7A}'+
  P+' .l3-q{background:#0C2A1D!important;border:1.5px solid rgba(242,201,76,.71)!important;color:#FAF1CC!important}'+
  P+' .l3-q::placeholder{color:#C2CEB5}'+
  P+' .l3-grid{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))!important;grid-auto-rows:max-content;align-content:start;max-height:min(440px,62vh)!important;padding:2px 2px 8px;gap:9px}'+
  P+' .l3-t{display:flex!important;align-items:center;justify-content:flex-start;gap:10px;min-height:60px;padding:8px 10px!important;text-align:start;border-radius:16px;'+
    'background:linear-gradient(135deg,#184530,#0F3022)!important;border:1.5px solid rgba(242,201,76,.57)!important;color:#FFF4D0!important;box-shadow:0 3px 0 #05170F!important}'+
  P+' .l3-t[hidden]{display:none!important}'+
  P+' .l3-t small{flex:none;display:grid;place-items:center;width:38px;height:38px;background:rgba(242,201,76,.2);color:#F7DE7A!important;font:800 .8rem var(--display)!important;clip-path:'+CLIP+'}'+
  P+' .l3-t span{font:700 1.15rem/1.6 var(--quran);min-width:0}'+
  P+' .l3-t[aria-pressed="true"]{border:2px solid #F2C94C!important;background:linear-gradient(135deg,#2A5A3C,#184530)!important;box-shadow:0 0 0 3px rgba(242,201,76,.15),0 3px 0 #9B7410!important}'+
  P+' .l3-t[aria-pressed="true"] small{background:#F2C94C;color:#1C1503!important}'+
  P+' .l3-foot,'+P+' .l3-empty{color:#B7C5AB}'+
  /* نافذة اختيار القارئ */
  H+' .rc-sheet .rc-pan{--line:rgba(242,201,76,.61);background:linear-gradient(180deg,#184530,#0E3022)!important;color:#FAF1CC!important;border-color:rgba(242,201,76,.9)!important}'+
  H+' .rc-sheet .rc-pan>b{color:#F7DE7A}'+
  H+' .rc-sheet .rc-it i{background:linear-gradient(160deg,#F8DD76,#D5A52A);color:#1C1503;border:0;font:800 1.05rem/1 var(--display);padding-bottom:3px;box-sizing:border-box}'+
  H+' .rc-sheet .rc-it em{color:#F7DE7A}'+
  H+' .rc-sheet .rc-it[aria-pressed="true"]{border-color:#F2C94C;background:rgba(242,201,76,.14)}'+
  '@media (prefers-reduced-motion:reduce){html.lp54.au-on #page .l3-bars i{animation:none}}'+
  'html.rm.au-on #page .l3-bars i{animation:none!important}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

  function anim(el,frames,o){if(!el)return;o.fill=o.fill||'backwards';o.easing=o.easing||'cubic-bezier(.2,.8,.2,1)';try{el.animate(frames,o)}catch(e){}}
  function rise(els,delay,step){[].forEach.call(els,function(el,i){anim(el,[{opacity:0,transform:'translateY(22px) scale(.96)'},{opacity:1,transform:'none'}],{duration:360,delay:delay+i*step})})}
  var POP='cubic-bezier(.2,1.5,.4,1)';

  /* حالة التشغيل: الأعمدة وأيقونة زر التشغيل */
  var PLAY='',PAUSE='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.4"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4"/></svg>';
  function isCur(){try{return !!(AP&&AP.mode==='surah'&&AP.s===LS.s&&AP.r.id===S.rec&&AU.getAttribute('src')&&!AP.err)}catch(e){return false}}
  function sync(){
    var on=isCur()&&!AU.paused&&!AU.ended;
    document.documentElement.classList.toggle('au-on',on);
    var b=page.querySelector('.l3-play');if(!b)return;
    if(!b.__play)b.__play=b.innerHTML;
    var want=on?'1':'0';
    if(b.__on!==want){b.__on=want;b.innerHTML=on?PAUSE:b.__play}
  }
  ['play','playing','pause','ended','emptied','error'].forEach(function(e){try{AU.addEventListener(e,sync)}catch(x){}});
  /* إن كانت هذه السورة هي المشغَّلة: الزر يوقف ويستأنف بدل إعادتها من البداية */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.l3-play');if(!b||!isCur()||AU.ended)return;
    e.stopPropagation();e.preventDefault();
    if(AU.paused){var p=AU.play();if(p&&p.catch)p.catch(function(){})}else AU.pause();
  },true);

  var lastS=0;
  function entrance(){
    rise(page.querySelectorAll('.l3>.rd-ban'),0,0);
    anim(page.querySelector('.l3-hero'),[{opacity:0,transform:'translateY(36px) scale(.94)'},{opacity:1,transform:'none'}],{duration:480,delay:80});
    anim(page.querySelector('.l3-no'),[{opacity:0,transform:'scale(.2) rotate(-135deg)'},{opacity:1,transform:'none'}],{duration:620,delay:260,easing:POP});
    rise(page.querySelectorAll('.l3-name,.l3-meta,.l3-rec,.l3-bars'),340,80);
    anim(page.querySelector('.l3-play'),[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'none'}],{duration:460,delay:620,easing:POP});
    rise(page.querySelectorAll('.l3-pkh'),560,0);
    var g=page.querySelector('.l3-grid');
    if(g)requestAnimationFrame(function(){var top=g.scrollTop;rise([].filter.call(g.children,function(x){return x.offsetTop-g.offsetTop>=top-60}).slice(0,8),640,50)})
  }
  function scan(){
    var sec=page.querySelector('.l3'),root=document.documentElement,was=root.classList.contains('lp54');
    if(!sec){if(was)root.classList.remove('lp54','au-on');lastS=0;return}
    root.classList.add('lp54');
    if(!sec.__l54){
      sec.__l54=1;
      var no=sec.querySelector('.l3-no');
      if(no){try{no.setAttribute('aria-label',no.textContent);no.textContent=N(LS.s)}catch(e){}}
      if(!off()){
        if(!was)entrance();
        else if(lastS&&lastS!==LS.s){
          rise(sec.querySelectorAll('.l3-name,.l3-meta'),0,60);
          anim(sec.querySelector('.l3-no'),[{transform:'scale(.5) rotate(-90deg)'},{transform:'none'}],{duration:420,easing:POP});
        }
      }
      lastS=LS.s;
    }
    sync();
  }
  new MutationObserver(function(){try{scan()}catch(e){}}).observe(page,{childList:true,subtree:true});
  scan();
})();
