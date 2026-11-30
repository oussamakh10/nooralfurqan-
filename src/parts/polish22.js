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
  '#c22{position:fixed;inset:0;z-index:9700;display:grid;place-items:center;padding:24px;background:rgba(6,22,16,.98);animation:p22in .25s ease-out}'+
  '@keyframes p22in{from{opacity:0}to{opacity:1}}'+
  '.c22-b{width:min(360px,100%);display:grid;justify-items:center;gap:14px;text-align:center;color:#fff}'+
  '.c22-f{font-size:5.2rem;line-height:1;filter:drop-shadow(0 0 22px rgba(255,150,40,.7));animation:p22fl 1.2s ease-in-out infinite alternate}'+
  '@keyframes p22fl{from{transform:scale(1) rotate(-3deg)}to{transform:scale(1.12) rotate(3deg)}}'+
  '.c22-n{font:900 4.2rem/1 var(--display);color:#FFC94D;text-shadow:0 3px 0 #9A6410}'+
  '.c22-t{font:800 1.4rem/1.4 var(--display)}.c22-s{color:#C9DDD3;font:600 1rem/1.6 var(--text)}'+
  '.c22-w{display:flex;gap:8px;margin:4px 0}.c22-w span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.12);font:800 .85rem var(--text);color:#9DB8AB}'+
  '.c22-w span.on{background:#FF9A2E;color:#fff;box-shadow:0 3px 0 #B8661A}.c22-w span.now{animation:p22pop .5s .3s both}'+
  '.c22-ok{width:100%;margin-top:10px}'+
  '@media (prefers-reduced-motion:reduce){.c22-f{animation:none}.opt,.opt.right,.opt.wrong,.opt.sel,.opt.on,#nav .on svg{animation:none}#c22{animation:none}}';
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
  function dayLetters(){return G(['أ,إ,ث,أ,خ,ج,س','S,M,T,W,T,F,S','D,L,M,M,J,V,S']).split(',')}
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
    return G(['أول شعلة اليوم 🔥 كل يوم يزيدها قوة','Your first flame today 🔥 each day makes it stronger','Votre première flamme 🔥 chaque jour la renforce']);
  }
  function overlay(o){
    showing=true;
    var d=document.createElement('div');d.id='c22';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',o.t);
    d.innerHTML='<div class="c22-b">'+o.html+'<button class="btn c22-ok" type="button">'+E(G(['متابعة','Continue','Continuer']))+'</button></div>';
    document.body.appendChild(d);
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
      items.push({t:u.title,html:'<div class="c22-f">🏆</div><div class="c22-t">'+E(G(['أتممتَ الوحدة!','Unit complete!','Unité terminée !']))+'</div><div class="c22-s">'+E(u.title)+'</div>'});
    }
    if(S.c22.d!==today()){
      S.c22.d=today();var n=0;try{n=streak()}catch(e){}
      if(n>=1){
        var w=week().map(function(x){return '<span class="'+(x.on?'on':'')+(x.now?' now':'')+'">'+(x.on?'✓':E(x.l))+'</span>'}).join('');
        items.push({t:n+'',html:'<div class="c22-f">🔥</div><div class="c22-n">'+E(NN(n))+'</div><div class="c22-t">'+E(G(['يومًا متتاليًا','day streak','jours d’affilée']))+'</div><div class="c22-w">'+w+'</div><div class="c22-s">'+E(msg(n))+'</div>'});
      }
    }
    try{save()}catch(e){}
    if(items.length){setTimeout(function(){queue=queue.concat(items);next()},1100)}
  }

  var q=0;
  new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{fb();dq();celebrate()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
  css();try{fb();dq()}catch(e){}
})();
