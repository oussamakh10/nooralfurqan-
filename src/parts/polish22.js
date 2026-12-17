/* ===== polish22: احتفالات (سلسلة/وحدة)، الهدهد في لوحة الشرح، حركة دقيقة، رئيسية أخف ===== */
(function(){
  if(window.__nfP22)return;window.__nfP22=1;
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  function E(s){try{return esc(s)}catch(e){return String(s)}}
  function NN(n){try{return N(n)}catch(e){return String(n)}}
  var RM=false;try{RM=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
  var CSS=
  /* ---- حركة دقيقة ---- */
  '.opt{transition:transform .12s,border-color .15s,background .15s}.opt:active:not(.gone){transform:scale(.985)}'+
  '.opt.sel,.opt.on{animation:p22pop .22s ease-out}'+
  '.opt.right{animation:p22pop .38s cubic-bezier(.2,1.4,.4,1)}'+
  '.opt.wrong{animation:p22shake .42s ease-in-out}'+
  '@keyframes p22pop{0%{transform:scale(.97)}60%{transform:scale(1.03)}100%{transform:scale(1)}}'+
  '@keyframes p22shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}'+
  '.hmt:active,.hm-go:active,.msgrid>button:active{transform:scale(.97)}.hmt,.hm-go,.msgrid>button{transition:transform .1s}'+
  '#nav .on svg,#nav .active svg,#nav [aria-current] svg{animation:p22tab .4s cubic-bezier(.2,1.5,.4,1)}'+
  '@keyframes p22tab{0%{transform:scale(.8) translateY(2px)}60%{transform:scale(1.18) translateY(-3px)}100%{transform:scale(1)}}'+
  /* ---- الهدهد في لوحة الشرح ---- */
  '.fx-ic.p22{background:none!important;width:58px!important;height:58px!important;border-radius:0!important;overflow:visible}.fx-ic.p22 svg{width:58px;height:58px}'+
  /* ---- الرئيسية: «تابع» أولًا، بطاقة أصغر، مهام قابلة للطيّ ---- */
  '.hm>.hm-go{order:-1!important}'+
  '.hm-hero{padding:18px 14px 12px!important}.hm-hero .hm-bird{transform:scale(.74);margin:-17px 0 -17px;transform-origin:50% 50%}'+
  '.hm-hero .hm-hi>p{display:none!important}.hm-hero .hm-hi{gap:2px}'+
  'html[data-theme="light"] .hm-hero #hp-lv span,html[data-theme="light"] .hm-hero #hp-lv small{color:#EADFB4!important}'+
  '.dqcard .dq-h{cursor:pointer;display:flex;align-items:center;gap:8px;user-select:none;min-height:44px}'+
  '.dqcard .dq-h::before{content:attr(data-sum);order:3;margin-inline-start:auto;font:800 .85rem var(--text);color:var(--muted)}'+
  '.dqcard .dq-h::after{content:"";order:4;width:10px;height:10px;border-right:3px solid var(--muted);border-bottom:3px solid var(--muted);transform:rotate(45deg);transition:transform .2s;margin-inline-start:6px}'+
  '.dqcard.open22 .dq-h::after{transform:rotate(-135deg)}'+
  '.dqcard:not(.open22)>.dq-r,.dqcard:not(.open22)>.dq-ch{display:none}'+
  /* ---- شاشة الاحتفال ---- */
  '#c22{position:fixed;inset:0;z-index:9700;display:grid;place-items:center;padding:24px;overflow:hidden;background:radial-gradient(120% 80% at 50% 30%,#10382B 0%,#071C15 60%,#04120D 100%);animation:p22in .3s ease-out}'+
  '@keyframes p22in{from{opacity:0}to{opacity:1}}'+
  '.c22-b{position:relative;z-index:1;width:min(360px,100%);display:grid;grid-template-columns:minmax(0,1fr);justify-items:center;gap:12px;text-align:center;color:#fff}'+
  '.c22-g{position:absolute;top:-6%;left:50%;width:300px;height:300px;margin-left:-150px;border-radius:50%;background:radial-gradient(circle,rgba(255,150,40,.42) 0%,rgba(255,150,40,.14) 45%,transparent 70%);animation:p22gl 2.4s ease-in-out infinite alternate;pointer-events:none;z-index:-1}'+
  '@keyframes p22gl{from{opacity:.65;transform:scale(.92)}to{opacity:1;transform:scale(1.08)}}'+
  '.c22-f{width:132px;height:156px;display:grid;place-items:center;animation:p22fin .8s cubic-bezier(.2,1.5,.4,1) both;filter:drop-shadow(0 8px 22px rgba(255,120,30,.55))}'+
  '.c22-f svg{width:100%;height:100%;overflow:visible}.c22-f .fo{transform-origin:50% 100%;animation:p22fo 1.3s ease-in-out infinite alternate}.c22-f .fi{transform-origin:50% 100%;animation:p22fi .9s ease-in-out infinite alternate}'+
  '@keyframes p22fin{0%{transform:scale(.1) translateY(40px);opacity:0}100%{transform:scale(1);opacity:1}}'+
  '@keyframes p22fo{from{transform:scale(1,1) skewX(0)}to{transform:scale(1.04,1.07) skewX(-3deg)}}@keyframes p22fi{from{transform:scale(1,1) skewX(0)}to{transform:scale(.95,1.1) skewX(3deg)}}'+
  '.c22-bd{padding:4px 14px;border-radius:99px;background:rgba(255,201,77,.16);border:1.5px solid rgba(255,201,77,.55);color:#FFD66B;font:800 .8rem var(--text);animation:p22up .5s .5s both}'+
  '.c22-n{font:900 5rem/1 var(--display);color:#FFC94D;text-shadow:0 4px 0 #9A6410,0 0 28px rgba(255,170,50,.45);margin-top:10px}.c22-n.pop{animation:p22pop .5s cubic-bezier(.2,1.6,.4,1)}'+
  '.c22-t{font:800 1.45rem/1.4 var(--display);animation:p22up .5s .35s both}.c22-s{color:#C9DDD3;font:600 1rem/1.7 var(--text);max-width:30ch;animation:p22up .5s 1.2s both}'+
  '@keyframes p22up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}'+
  '.c22-w{display:flex;justify-content:center;gap:4px;margin:8px 0 2px;direction:rtl}.c22-d{display:grid;justify-items:center;gap:6px;width:38px}.c22-d span{font:700 .72rem var(--text);color:#8FB0A2}.c22-d.now span{color:#FFD66B}'+
  '.c22-d i{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);border:2px solid transparent;font:900 1rem var(--text);font-style:normal;color:transparent}'+
  '.c22-d.on i{background:linear-gradient(160deg,#FFB347,#F2701D);color:#fff;box-shadow:0 3px 0 #A8480F;animation:p22pop .5s cubic-bezier(.2,1.6,.4,1) both;animation-delay:calc(.5s + var(--k)*.09s)}'+
  '.c22-d.now i{width:36px;height:36px;margin:-2px 0;border-color:#FFD66B}.c22-d.now:not(.on) i{animation:p22ring 1.6s ease-in-out infinite}'+
  '@keyframes p22ring{0%,100%{box-shadow:0 0 0 0 rgba(255,214,107,.5)}50%{box-shadow:0 0 0 8px rgba(255,214,107,0)}}'+
  '.c22-ch{display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.08);color:#D8E8E0;font:700 .85rem var(--text);animation:p22up .5s 1.45s both}'+
  '.c22-ok{width:100%;margin-top:10px;animation:p22up .5s 1.6s both}'+
  '.c22-em{position:absolute;inset:0;pointer-events:none;overflow:hidden}.c22-em b{position:absolute;bottom:-12px;width:6px;height:6px;border-radius:50%;background:#FFB347;opacity:0;animation:p22em linear infinite}'+
  '@keyframes p22em{0%{transform:translateY(0) scale(1);opacity:0}15%{opacity:.9}100%{transform:translateY(-70vh) translateX(var(--dx)) scale(.3);opacity:0}}'+
  '.c22-tr{width:120px;height:120px;animation:p22fin .8s cubic-bezier(.2,1.5,.4,1) both;filter:drop-shadow(0 6px 18px rgba(255,200,60,.5))}.c22-tr svg{width:100%;height:100%}'+
  '@media (prefers-reduced-motion:reduce){.c22-f,.c22-f .fo,.c22-f .fi,.c22-g,.c22-em b,.c22-d.on i,.c22-t,.c22-s,.c22-ch,.c22-ok,.c22-bd,.c22-tr{animation:none!important}.opt,.opt.right,.opt.wrong,.opt.sel,.opt.on,#nav .on svg{animation:none}#c22{animation:none}}';
  function css(){if(document.getElementById('p22css'))return;var s=document.createElement('style');s.id='p22css';s.textContent=CSS;document.head.appendChild(s)}

  /* ---- الهدهد في لوحة الشرح ---- */
  function fb(){
    var ic=document.querySelector('.lfoot .fx-ic:not(.p22)');if(!ic)return;
    var bad=!!document.querySelector('.lfoot.bad'),cb=0;try{cb=L.combo||0}catch(e){}
    var mood=bad?'sad':(cb>=3?'cheer':'happy');
    try{ic.innerHTML=hoopoe(mood,58);ic.classList.add('p22')}catch(e){}
  }

  /* ---- مهام اليوم قابلة للطيّ ---- */
  var dqOpen=false;
  function dq(){
    var c=document.getElementById('dqcard');if(!c)return;
    var h=c.querySelector('.dq-h');if(!h)return;
    var tot=c.querySelectorAll('.dq-r').length,got=c.querySelectorAll('.dq-r.got').length;
    var sum=NN(got)+'/'+NN(tot);
    if(h.getAttribute('data-sum')!==sum)h.setAttribute('data-sum',sum);
    c.classList.toggle('open22',dqOpen);
    h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',String(dqOpen));
  }
  function togDq(e){
    var h=e.target.closest&&e.target.closest('.dqcard .dq-h');if(!h)return;
    if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;
    e.preventDefault();dqOpen=!dqOpen;dq();try{SND.tap()}catch(x){}
  }
  document.addEventListener('click',togDq);document.addEventListener('keydown',togDq);

  /* ---- احتفالات ---- */
  var queue=[],showing=false,lastKey='';
  function dayLetters(){return G(['أحد,إثن,ثلا,أرب,خمي,جمع,سبت','Sun,Mon,Tue,Wed,Thu,Fri,Sat','dim,lun,mar,mer,jeu,ven,sam']).split(',')}
  function week(){
    var out=[],L7=dayLetters();
    for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);out.push({on:!!S.days[ymd(d)],now:i===0,l:L7[d.getDay()]})}
    return out;
  }
  function msg(n){
    if(n>=100)return G(['مئة يوم من النور! ما شاء الله','100 days of light! Mashallah','100 jours de lumière ! Machallah']);
    if(n>=30)return G(['شهر كامل! ثباتك يُلهم','A whole month! Your steadiness inspires','Un mois entier ! Votre constance inspire']);
    if(n>=14)return G(['أسبوعان متتاليان، رائع!','Two weeks in a row, great!','Deux semaines d’affilée, bravo !']);
    if(n>=7)return G(['أسبوع كامل! استمر','A full week! Keep going','Une semaine entière ! Continuez']);
    if(n>=3)return G(['بداية قوية، لا تدعها تنطفئ','A strong start, do not let it go out','Un bon début, ne la laissez pas s’éteindre']);
    return G(['أول شعلة اليوم، وكل يوم يزيدها قوة','Your first flame today, and each day makes it stronger','Votre première flamme aujourd’hui, chaque jour la renforce']);
  }
  var FLAME='<svg viewBox="0 0 100 130" aria-hidden="true"><defs><linearGradient id="c22a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC046"/><stop offset="1" stop-color="#F0501A"/></linearGradient><linearGradient id="c22b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE98A"/><stop offset="1" stop-color="#FF9A2E"/></linearGradient></defs><g class="fo"><path d="M50 4C56 30 82 44 82 82c0 26-14 44-32 44S18 108 18 82c0-16 8-26 16-36 0 12 6 18 12 18-4-20-2-42 4-60z" fill="url(#c22a)"/></g><g class="fi"><path d="M50 56c4 16 18 24 18 42 0 14-8 24-18 24S32 112 32 98c0-12 10-20 18-42z" fill="url(#c22b)"/><path d="M50 92c4 8 8 12 8 19 0 6-4 10-8 10s-8-4-8-10c0-7 4-11 8-19z" fill="#FFF6C8"/></g></svg>';
  var TROPHY='<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="c22t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#E3A21A"/></linearGradient></defs><path d="M28 24H14c0 16 7 26 18 28M72 24h14c0 16-7 26-18 28" fill="none" stroke="#E3A21A" stroke-width="6" stroke-linecap="round"/><path d="M28 12h44v28c0 18-10 30-22 32-12-2-22-14-22-32z" fill="url(#c22t)"/><rect x="45" y="70" width="10" height="14" fill="#E3A21A"/><rect x="32" y="84" width="36" height="9" rx="4" fill="#B8801A"/><path d="M40 22v16" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/></svg>';
  function embers(){var h='';for(var i=0;i<12;i++){h+='<b style="left:'+(6+i*8)+'%;--dx:'+((i%2?1:-1)*(10+i*3))+'px;animation-duration:'+(4+(i*7%5))+'s;animation-delay:'+((i*3%7)*.6)+'s"></b>'}return '<div class="c22-em" aria-hidden="true">'+h+'</div>'}
  function countUp(el){
    var to=+el.getAttribute('data-to')||0,from=Math.max(0,to-1);
    if(RM||to<=from){el.textContent=NN(to);return}
    el.textContent=NN(from);
    setTimeout(function(){var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/600);el.textContent=NN(Math.round(from+(to-from)*k));if(k<1)requestAnimationFrame(f);else{el.classList.add('pop');try{buzz&&buzz(25)}catch(e){}}})(t0)},650);
  }
  function overlay(o){
    showing=true;
    var d=document.createElement('div');d.id='c22';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',o.t);
    d.innerHTML=(o.fire?embers():'')+'<div class="c22-b">'+(o.fire?'<div class="c22-g"></div>':'')+o.html+'<button class="btn c22-ok" type="button">'+E(G(['متابعة','Continue','Continuer']))+'</button></div>';
    document.body.appendChild(d);
    var cn=d.querySelector('.c22-n');if(cn)countUp(cn);
    var b=d.querySelector('.c22-ok');try{b.focus()}catch(e){}
    try{SND.win()}catch(e){}if(!RM){try{confetti()}catch(e){}}
    function close(){try{d.remove()}catch(e){}showing=false;try{SND.tap()}catch(e){}setTimeout(next,250)}
    b.addEventListener('click',close);
    d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }
  function next(){if(showing||!queue.length)return;overlay(queue.shift())}
  function unitOf(id){try{return DATA.find(function(u){return u.lessons.some(function(l){return l.id===id})})}catch(e){return null}}
  function celebrate(){
    var r=document.querySelector('#lesson .rs-main[data-rs],#lesson .rs[data-rs]');if(!r)return;
    var id=''; try{id=L.lesson.id}catch(e){return}
    var key=id+'|'+today();if(key===lastKey)return;lastKey=key;
    if(!S.c22)S.c22={d:'',u:{}};
    var items=[];
    var u=unitOf(id);
    if(u&&S.done&&u.lessons.every(function(l){return S.done[l.id]})&&!S.c22.u[u.title]){
      S.c22.u[u.title]=1;
      items.push({t:u.title,html:'<div class="c22-tr">'+TROPHY+'</div><div class="c22-t">'+E(G(['أتممتَ الوحدة!','Unit complete!','Unité terminée !']))+'</div><div class="c22-s">'+E(u.title)+'</div>'});
    }
    if(S.c22.d!==today()){
      S.c22.d=today();var n=0;try{n=streak()}catch(e){}
      if(n>=1){
        var k=0,w=week().map(function(x){return '<div class="c22-d'+(x.on?' on':'')+(x.now?' now':'')+'" style="--k:'+(k++)+'"><i>✓</i><span>'+E(x.l)+'</span></div>'}).join('');
        var best=0;try{best=Math.max(S.max||0,n)}catch(e){}
        var mile=[3,7,14,30,50,100,200,365].indexOf(n)>=0?'<div class="c22-bd">'+E(G(['معلم جديد','New milestone','Nouvelle étape']))+'</div>':'';
        items.push({t:n+'',fire:1,html:mile+'<div class="c22-f">'+FLAME+'</div><div class="c22-n" data-to="'+n+'">'+E(NN(n))+'</div><div class="c22-t">'+E(G(['يومًا متتاليًا','day streak','jours d’affilée']))+'</div><div class="c22-w">'+w+'</div><div class="c22-s">'+E(msg(n))+'</div>'+(best>n?'<div class="c22-ch">'+E(G(['أطول سلسلة لك','Your longest streak','Votre plus longue série']))+' · '+E(NN(best))+'</div>':'')});
      }
    }
    try{save()}catch(e){}
    if(items.length){setTimeout(function(){queue=queue.concat(items);next()},1100)}
  }

  var q=0;
  new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{fb();dq();celebrate()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
  css();try{fb();dq()}catch(e){}
})();
