/* ===== shop49: */
/* ===== shop49: حيوية المتجر — حركة الهدهد، جواهر طائرة، عدّاد، صندوق هدية، ندرة، مشاهد، معاينة اللون، أصوات ===== */
(function(){
  if(window.__nfS49)return;window.__nfS49=1;
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var RM=false;try{RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
  var prev=null,passGift=false;
  function snd(n,a){try{if(window.SND&&SND[n]&&!S.mute)SND[n](a)}catch(e){}}
  function own(){try{return Object.keys(S.own||{}).length}catch(e){return 0}}
  function cur(){return {xp:S.xp||0,w:[S.hat,S.face,S.neck,S.hand].join('|'),own:own(),fr:S.freeze||0,tab:(document.querySelector('.s3tabs .on')||{getAttribute:function(){return ''}}).getAttribute('data-s3')}}
  function anim(el,kf,o){try{return el.animate(kf,o)}catch(e){return null}}
  function rect(el){return el?el.getBoundingClientRect():null}
  /* نجوم متناثرة حول مركز الهدهد */
  function sparkles(stage,n,col){
    var hp=stage.querySelector('.s3hp'),r=rect(hp),sr=rect(stage);if(!r||!sr)return;
    var cx=r.left-sr.left+r.width/2,cy=r.top-sr.top+r.height/2;
    for(var i=0;i<n;i++){
      var d=document.createElement('i');d.className='s3sp';d.textContent='✦';d.style.cssText='left:'+cx+'px;top:'+cy+'px;color:'+(col||'#FFE08A');
      stage.appendChild(d);
      var a=Math.random()*Math.PI*2,dist=50+Math.random()*50;
      var an=anim(d,[{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*dist+'px),calc(-50% + '+Math.sin(a)*dist+'px)) scale(1.1) rotate(120deg)',opacity:0}],{duration:700+Math.random()*400,easing:'cubic-bezier(.2,.7,.3,1)'});
      (function(x){setTimeout(function(){x.remove()},1200)})(d);
    }
  }
  /* جواهر تطير من الرصيد إلى الهدهد (أو العكس) */
  function gems(stage,n,toHp){
    var bal=stage.querySelector('.s3bal svg'),hp=stage.querySelector('.s3hp'),sr=rect(stage),b=rect(bal),h=rect(hp);if(!b||!h||!sr)return;
    var bx=b.left-sr.left+b.width/2,by=b.top-sr.top+b.height/2,hx=h.left-sr.left+h.width/2,hy=h.top-sr.top+h.height/2;
    var g=bal?bal.outerHTML:'';
    for(var i=0;i<n;i++){
      var d=document.createElement('span');d.className='s3fly';d.innerHTML=g;
      var sx=toHp?bx:hx,sy=toHp?by:hy,ex=toHp?hx:bx,ey=toHp?hy:by;
      d.style.cssText='left:'+sx+'px;top:'+sy+'px';stage.appendChild(d);
      var mid=(Math.random()-.5)*80;
      anim(d,[{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(calc(-50% + '+((ex-sx)*.4+mid)+'px),calc(-50% + '+((ey-sy)*.4-40)+'px)) scale(1)',opacity:1,offset:.4},{transform:'translate(calc(-50% + '+(ex-sx)+'px),calc(-50% + '+(ey-sy)+'px)) scale(.5)',opacity:.2}],{duration:750+i*70,delay:i*60,easing:'ease-in',fill:'both'});
      (function(x,t){setTimeout(function(){x.remove()},t)})(d,1500+i*130);
    }
  }
  function roll(el,a,b){
    if(!el||a===b)return;var t0=performance.now(),D=650;
    function f(t){var k=Math.min(1,(t-t0)/D),e=1-Math.pow(1-k,3);el.textContent=N(Math.round(a+(b-a)*e));if(k<1)requestAnimationFrame(f)}
    requestAnimationFrame(f);
    var chip=el.closest('.s3bal');if(chip)anim(chip,[{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:420,delay:150});
  }
  function jump(hp){anim(hp,[{transform:'translateY(0) scale(1,1)'},{transform:'translateY(0) scale(1.1,.88)',offset:.18},{transform:'translateY(-34px) scale(.94,1.1)',offset:.5},{transform:'translateY(0) scale(1.12,.88)',offset:.8},{transform:'translateY(0) scale(1,1)'}],{duration:720,easing:'ease-out'})}
  function spin(hp){anim(hp,[{transform:'rotate(0) scale(1)'},{transform:'rotate(-14deg) scale(1.1)',offset:.25},{transform:'rotate(12deg) scale(1.14)',offset:.55},{transform:'rotate(0) scale(1)'}],{duration:640,easing:'ease-in-out'})}
  /* ---- صندوق الهدية ---- */
  var GEM='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="s3g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF1A8"/><stop offset=".5" stop-color="#F2C94C"/><stop offset="1" stop-color="#C58A12"/></linearGradient></defs><path d="M32 4l22 18-22 38L10 22z" fill="url(#s3g1)" stroke="#8A6212" stroke-width="2.600" stroke-linejoin="round"/><path d="M10 22h44M22 22l10 38 10-38M32 4l-10 18M32 4l10 18" fill="none" stroke="#FFF6CF" stroke-width="1.800" stroke-linejoin="round" opacity=".8"/></svg>';
  var BOX='<svg viewBox="0 0 160 150" width="190" height="178" aria-hidden="true"><defs><linearGradient id="s3b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#D9A21E"/></linearGradient><linearGradient id="s3b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4572E"/><stop offset="1" stop-color="#A81F14"/></linearGradient></defs><ellipse cx="80" cy="140" rx="58" ry="8" fill="rgba(0,0,0,.28)"/><g class="s3bd"><rect x="26" y="68" width="108" height="68" rx="9" fill="url(#s3b1)" stroke="#8A6212" stroke-width="3"/><rect x="68" y="68" width="24" height="68" fill="url(#s3b2)"/><path d="M34 76h14M34 86h8" stroke="#FFF6CF" stroke-width="3" stroke-linecap="round" opacity=".7"/></g><g class="s3lid"><rect x="18" y="46" width="124" height="28" rx="9" fill="url(#s3b1)" stroke="#8A6212" stroke-width="3"/><rect x="68" y="46" width="24" height="28" fill="url(#s3b2)"/><path d="M80 46C66 18 40 20 50 36c6 10 26 10 30 10zM80 46c14-28 40-26 30-10-6 10-26 10-30 10z" fill="url(#s3b2)" stroke="#6B120B" stroke-width="3" stroke-linejoin="round"/><circle cx="80" cy="44" r="8" fill="#C0301F" stroke="#6B120B" stroke-width="3"/></g></svg>';
  function giftBox(A,btn){
    var n=A.giftState().n,o=document.createElement('div');o.id='s3box';o.setAttribute('role','dialog');o.setAttribute('aria-label',tt(['هدية اليوم','Daily gift','Cadeau du jour']));
    o.innerHTML='<div class="s3rays"></div><div class="s3flash"></div><div class="s3bx"><button type="button" class="s3bb" aria-label="'+tt(['افتح الهدية','Open the gift','Ouvrir le cadeau'])+'">'+BOX+'</button><div class="s3hint">'+tt(['المس الصندوق لفتحه','Tap the box to open it','Touchez le coffre pour l’ouvrir'])+'</div><div class="s3rw" hidden><div class="s3rg">'+GEM+'</div><b class="s3rn">+0</b><span>'+tt(['جواهر هدية اليوم','gems from today’s gift','gemmes du cadeau du jour'])+'</span><button type="button" class="s3ok2">'+tt(['استلام','Collect','Récupérer'])+'</button></div></div>';
    document.body.appendChild(o);
    var bb=o.querySelector('.s3bb'),box=o.querySelector('svg'),lid=o.querySelector('.s3lid'),hint=o.querySelector('.s3hint'),rw=o.querySelector('.s3rw'),rn=o.querySelector('.s3rn'),rg=o.querySelector('.s3rg'),fl=o.querySelector('.s3flash'),opened=false;
    anim(bb,[{transform:'scale(.3) translateY(60px)',opacity:0},{transform:'scale(1.08)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}],{duration:520,easing:'ease-out'});
    snd('hoop');
    function open(){
      if(opened)return;opened=true;hint.hidden=true;
      var sh=anim(box,[{transform:'rotate(0) scale(1)'},{transform:'rotate(-8deg) scale(1.04)'},{transform:'rotate(8deg) scale(1.06)'},{transform:'rotate(-6deg) scale(1.08)'},{transform:'rotate(6deg) scale(1.08)'},{transform:'rotate(0) scale(1.1)'}],{duration:620,fill:'forwards'});
      snd('tap');
      setTimeout(function(){
        anim(lid,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate(34px,-86px) rotate(26deg)',opacity:0}],{duration:620,fill:'forwards',easing:'cubic-bezier(.2,.8,.3,1)'});
        anim(fl,[{opacity:0,transform:'scale(.2)'},{opacity:.95,transform:'scale(1)',offset:.3},{opacity:0,transform:'scale(1.6)'}],{duration:800,fill:'forwards'});
        anim(box,[{transform:'scale(1.1)'},{transform:'scale(.92,1.12)',offset:.25},{transform:'scale(1.04)',offset:.6},{transform:'scale(1)'}],{duration:520,fill:'forwards'});
        snd('surah');
        var cols=['#F2C94C','#3FBF8A','#E4572E','#4FA3E0','#B77BE0','#fff'];
        for(var i=0;i<34;i++){var c=document.createElement('i');c.className='s3cf';c.style.cssText='background:'+cols[i%6]+';left:50%;top:44%;'+(i%3===0?'border-radius:50%;width:9px;height:9px':'');o.appendChild(c);var a=-Math.PI/2+(Math.random()-.5)*2.6,d=110+Math.random()*170;anim(c,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d+80)+'px) rotate('+(Math.random()*720)+'deg)',opacity:0}],{duration:1200+Math.random()*700,easing:'cubic-bezier(.15,.8,.35,1)',fill:'forwards'});(function(x){setTimeout(function(){x.remove()},2100)})(c)}
        setTimeout(function(){
          bb.style.opacity='.0';rw.hidden=false;
          anim(rw,[{transform:'translateY(40px) scale(.5)',opacity:0},{transform:'translateY(-8px) scale(1.06)',opacity:1,offset:.65},{transform:'translateY(0) scale(1)',opacity:1}],{duration:560,fill:'forwards',easing:'ease-out'});
          anim(rg,[{transform:'rotateY(0) scale(1)'},{transform:'rotateY(360deg) scale(1.15)',offset:.5},{transform:'rotateY(720deg) scale(1)'}],{duration:1400,easing:'ease-in-out'});
          var t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/700);rn.textContent='+'+N(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)})(t0);
          var ok=rw.querySelector('.s3ok2');
          ok.addEventListener('click',function(){snd('combo',3);anim(rw,[{transform:'scale(1)',opacity:1},{transform:'translateY(-120px) scale(.4)',opacity:0}],{duration:360,fill:'forwards',easing:'ease-in'});setTimeout(function(){o.remove();passGift=true;var g=document.querySelector('.s3gift:not(.done)');if(g)g.click()},330)});
        },420);
      },640);
    }
    bb.addEventListener('click',open);
  }
  window.addEventListener('click',function(e){
    var g=e.target&&e.target.closest&&e.target.closest('.s3gift');
    if(g&&!g.disabled&&!g.classList.contains('done')){
      if(passGift){passGift=false;return}
      if(RM||!window.NF_SHOP2)return;
      e.stopImmediatePropagation();e.preventDefault();
      if(!document.getElementById('s3box'))giftBox(window.NF_SHOP2,g);return;
    }
    /* خروج من المتجر: أعد لون التطبيق الحقيقي */
    if(!(e.target&&e.target.closest&&e.target.closest('.s3'))){try{if(document.documentElement.dataset.palPrev!==undefined){delete document.documentElement.dataset.palPrev;applyTheme()}}catch(x){}}
  },true);
  /* لمس بطاقة: نقرة صوتية */
  document.addEventListener('click',function(e){
    var b=e.target&&e.target.closest&&e.target.closest('[data-s3]');if(!b)return;
    var v=b.getAttribute('data-s3');snd(v.indexOf('tab:')===0?'nav':'tap');
  },true);
  /* ---- بعد كل رسم للمتجر ---- */
  function post(A){
    var root=document.querySelector('.s3');if(!root)return;
    var c=cur(),stage=root.querySelector('.s3stage'),hp=root.querySelector('.s3hp');
    var selId=(root.querySelector('.s3c.on')||{getAttribute:function(){return ''}}).getAttribute('data-s3')||'';selId=selId.replace('sel:','');
    var selIt=selId?A.ITEMS.find(function(x){return x.id===selId}):null;
    /* معاينة المشهد واللون */
    if(stage){
      var sc=(selIt&&selIt.eq==='scn')?selIt.v:(S.scn||'');stage.setAttribute('data-scn',sc);
    }
    try{
      var de=document.documentElement;
      if(selIt&&selIt.eq==='pal'&&!A.isOwned(selIt)){if(de.dataset.palPrev===undefined)de.dataset.palPrev=S.pal||'green';de.setAttribute('data-pal',selIt.v)}
      else if(de.dataset.palPrev!==undefined){delete de.dataset.palPrev;applyTheme()}
    }catch(e){}
    /* دخول البطاقات بالتتابع عند تغيير التبويب فقط */
    var fresh=!prev||prev.tab!==c.tab;
    if(fresh&&!RM){var i=0;root.querySelectorAll('.s3c').forEach(function(el){el.style.setProperty('--i',Math.min(i++,14))});root.classList.add('s3fresh')}
    /* ردود الفعل */
    if(prev&&!RM&&stage&&hp){
      var bought=c.own>prev.own||(c.xp<prev.xp&&c.fr>prev.fr);
      if(bought){jump(hp);gems(stage,Math.min(8,3+Math.round((prev.xp-c.xp)/60)),true);setTimeout(function(){sparkles(stage,12)},380);snd('combo',3)}
      else if(c.w!==prev.w&&c.w.replace(/\|/g,'')){spin(hp);sparkles(stage,8);snd('nav')}
      else if(c.xp>prev.xp){gems(stage,5,false);sparkles(stage,6,'#9be3c5')}
      var el=root.querySelector('.s3bal b');if(c.xp!==prev.xp)roll(el,prev.xp,c.xp);
    }
    prev=c;
  }
  var orig=window.nfShopV3;
  window.nfShopV3=function(A){var ok=orig?orig(A):false;if(ok){try{post(A)}catch(e){}}return ok};
  var st=document.createElement('style');
  st.textContent=
   '.brand .hp,.brand .hp *{animation:none!important}'+
   /* أداء: لا حركة دائمة لهدهد البطاقات، وتجاهل ما هو خارج الشاشة */
   '.s3c .hp,.s3c .hp *{animation:none!important}.s3c{contain:layout style}'+
   /* ندرة */
   '.s3c:before{content:"";position:absolute;top:9px;inset-inline-end:9px;width:9px;height:9px;border-radius:50%;background:transparent}'+
   '.s3c[data-r=r2]:before{background:#5BAE8A}.s3c[data-r=r3]:before{background:#4F8FD6}.s3c[data-r=r4]:before{background:#E2B94E;box-shadow:0 0 6px #E2B94E}'+
   '.s3c[data-r=r4]{box-shadow:0 0 12px rgba(226,185,78,.25)}'+
   '.s3g.s3sw{grid-template-columns:repeat(4,1fr);gap:8px}.s3sw .s3c{padding:10px 3px 8px;border-radius:18px;gap:5px}.s3sw .s3c .shi.big.sw{width:42px;height:42px;border-width:2px}.s3sw .s3c .shi.big.sw.qb{width:42px;border-radius:12px}'+
   '.s3sw .s3c em{font-size:.72rem;min-height:2em}.s3sw .s3pr{padding:2px 6px;font-size:.72rem;gap:3px}.s3sw .s3pr svg{width:12px;height:12px}.s3sw .s3ok{padding:2px 6px;font-size:.68rem}.s3sw .s3deal{inset-inline-start:2px;font-size:.62rem;padding:1px 5px}'+
   
   '.s3c[data-s3^="sel:set:"]{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:auto;align-items:center;gap:14px;padding:10px 16px}'+
   '.s3c[data-s3^="sel:set:"] em{text-align:start;min-height:0;font-size:1.05rem}.s3c[data-s3^="sel:set:"] .shi.big{width:56px;height:56px}'+
   '.s3c .shi.scn{background:var(--sw)!important;border-radius:14px!important;width:64px!important;height:64px!important;border:3px solid #fff!important}'+
   /* مشاهد المتجر */
   '.s3stage[data-scn=sunset] .s3sky{background:radial-gradient(70% 60% at 50% 100%,rgba(255,200,120,.75),transparent 70%),linear-gradient(180deg,#3a2a5e 0%,#c4506b 55%,#f2a65a 100%)}'+
   '.s3stage[data-scn=sunset] .s3city path{fill:#3a1f3f}'+
   '.s3stage[data-scn=oasis] .s3sky{background:radial-gradient(100% 70% at 70% 0,rgba(255,250,200,.55),transparent 60%),linear-gradient(180deg,#7fd1c7 0%,#bfe9d0 55%,#e9d9a0 100%)}'+
   '.s3stage[data-scn=oasis] .s3sky:before{opacity:0}.s3stage[data-scn=oasis] .s3city path{fill:#2f8f6b}'+
   '.s3stage[data-scn=dawn] .s3sky{background:radial-gradient(90% 70% at 50% 110%,rgba(255,210,150,.9),transparent 65%),linear-gradient(180deg,#1b2a5c 0%,#6b6bb0 60%,#f4c58b 100%)}'+
   '.s3stage[data-scn=dawn] .s3city path{fill:#243456}'+
   '.s3stage .s3sp{position:absolute;z-index:5;pointer-events:none;font-style:normal;font-size:20px;line-height:1;text-shadow:0 0 6px rgba(255,224,138,.9)}'+
   '.s3stage .s3fly{position:absolute;z-index:6;pointer-events:none;width:22px;height:22px;display:block}.s3fly svg{width:22px;height:22px;filter:drop-shadow(0 0 5px rgba(242,201,76,.9))}'+
   '#s3box .s3rays{position:absolute;inset:-30%;background:repeating-conic-gradient(from 0deg,rgba(255,224,138,.2) 0 10deg,transparent 10deg 24deg);mask-image:radial-gradient(circle,#000 8%,transparent 62%);-webkit-mask-image:radial-gradient(circle,#000 8%,transparent 62%);animation:s3rot 18s linear infinite}@keyframes s3rot{to{transform:rotate(360deg)}}'+
   '#s3box .s3flash{position:absolute;left:50%;top:44%;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;background:radial-gradient(circle,rgba(255,246,200,.95),rgba(255,224,138,.35) 45%,transparent 70%);opacity:0;pointer-events:none}'+
   '.s3bb{outline:none;border:0;background:none;padding:0;cursor:pointer;animation:s3bob 1.8s ease-in-out infinite}@keyframes s3bob{50%{transform:translateY(-8px) rotate(-2deg)}}'+
   '.s3hint{margin-top:10px;color:#FFE9A8;font:700 1rem var(--display);animation:s3bk 1.4s ease-in-out infinite alternate}@keyframes s3bk{from{opacity:.55}to{opacity:1}}'+
   '.s3rw{position:absolute;inset:0;margin:auto;height:fit-content;width:min(280px,82vw);display:grid;justify-items:center;gap:8px;padding:22px 20px 18px;border-radius:28px;background:linear-gradient(180deg,#FFFBEA,#F7E7B0);color:#3B2A07;box-shadow:0 18px 50px rgba(0,0,0,.45),0 0 0 3px #E2B531 inset}.s3rw[hidden]{display:none}'+
   '.s3rg{width:76px;height:76px;filter:drop-shadow(0 4px 10px rgba(194,138,18,.6))}.s3rg svg{width:100%;height:100%}.s3rn{font:900 2.6rem var(--display);direction:ltr;line-height:1.1;color:#B3700A}.s3rw span{font:700 .95rem var(--display);color:#6B5416}'+
   '.s3ok2{margin-top:8px;width:100%;border:0;border-radius:16px;padding:12px;font:800 1.1rem var(--display);color:#fff;background:linear-gradient(180deg,#2FB985,#12805A);box-shadow:0 4px 0 #0A5C40;cursor:pointer}.s3ok2:active{transform:translateY(3px);box-shadow:0 1px 0 #0A5C40}'+
   '#s3box{position:fixed;inset:0;z-index:120;display:grid;place-items:center;background:rgba(4,20,24,.86);overflow:hidden}'+
   '.s3bx{position:relative;display:grid;align-content:center;justify-items:center;width:100%;height:100%}.s3bx svg{overflow:visible}.s3am{direction:ltr;position:absolute;top:-10px;display:flex;align-items:center;gap:6px;font:800 2.2rem var(--display);color:#FFE08A;opacity:0;text-shadow:0 3px 10px rgba(0,0,0,.5)}'+
   '.s3cf{position:absolute;width:9px;height:14px;border-radius:2px;pointer-events:none}'+
   '.s3bar small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   '@media (prefers-reduced-motion:no-preference){'+
   '.s3hp svg{filter:none!important;transform-origin:50% 100%;will-change:transform;animation:s3br 3.4s ease-in-out infinite}.s3hp{will-change:transform}.s3glow{box-shadow:0 16px 22px -10px rgba(0,0,0,.4)}@keyframes s3br{50%{transform:scale(1.015,1.03)}}'+
   '.s3hp{animation:s3tl 11s ease-in-out infinite}@keyframes s3tl{0%,62%,100%{transform:rotate(0)}68%{transform:rotate(-4deg)}76%{transform:rotate(3deg)}84%{transform:rotate(0)}}'+
   
   
   '.s3fresh .s3c{animation:s3in .42s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:calc(var(--i,0)*45ms)}@keyframes s3in{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:none}}'+
   '.s3c{transition:transform .14s,box-shadow .2s,border-color .2s}.s3c:active{transform:scale(.94)}'+
   '.s3c.on{animation:s3wg .55s ease-out}@keyframes s3wg{30%{transform:scale(1.07) rotate(-2.500deg)}60%{transform:scale(1.04) rotate(2deg)}}'+
   
   
   
   '.s3gift:not(.done){animation:s3gw 2.8s ease-in-out infinite}@keyframes s3gw{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-8deg)}82%{transform:rotate(8deg)}88%{transform:rotate(-5deg)}94%{transform:rotate(4deg)}}'+
   
   
   '}';
  document.head.appendChild(st);
})();
