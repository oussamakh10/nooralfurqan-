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
  function giftBox(A,btn){
    var n=A.giftState().n,o=document.createElement('div');o.id='s3box';o.setAttribute('role','dialog');o.setAttribute('aria-label',tt(['هدية اليوم','Daily gift','Cadeau du jour']));
    o.innerHTML='<div class="s3bx"><svg viewBox="0 0 120 120" width="150" height="150" aria-hidden="true"><g class="s3lid"><rect x="16" y="38" width="88" height="22" rx="5" fill="#E2B531" stroke="#8A6A12" stroke-width="3"/><path d="M60 38v22" stroke="#B3261E" stroke-width="8"/><path d="M60 38c-8-16-24-12-18-4s18 4 18 4zM60 38c8-16 24-12 18-4s-18 4-18 4z" fill="#B3261E" stroke="#5E0F0B" stroke-width="2"/></g><rect class="s3bd" x="22" y="60" width="76" height="46" rx="5" fill="#F2C94C" stroke="#8A6A12" stroke-width="3"/><path d="M60 60v46" stroke="#B3261E" stroke-width="8"/></svg><div class="s3am" aria-live="polite"></div></div>';
    document.body.appendChild(o);
    var svg=o.querySelector('svg'),lid=o.querySelector('.s3lid'),am=o.querySelector('.s3am');
    snd('hoop');
    anim(svg,[{transform:'rotate(0)'},{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'},{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'rotate(0)'}],{duration:700,iterations:1});
    setTimeout(function(){
      anim(lid,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate(26px,-70px) rotate(34deg)',opacity:0}],{duration:520,fill:'forwards',easing:'ease-out'});
      am.innerHTML='<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 7-8 13L4 9z" fill="#F2C94C" stroke="#8A6A12" stroke-width="1.600" stroke-linejoin="round"/></svg><b>+'+N(n)+'</b>';
      anim(am,[{transform:'translateY(20px) scale(.4)',opacity:0},{transform:'translateY(-30px) scale(1.2)',opacity:1,offset:.6},{transform:'translateY(-22px) scale(1)',opacity:1}],{duration:700,fill:'forwards',easing:'ease-out'});
      snd('surah');
      var cols=['#F2C94C','#3FBF8A','#E4572E','#4FA3E0','#B77BE0'];
      for(var i=0;i<28;i++){var c=document.createElement('i');c.className='s3cf';c.style.cssText='background:'+cols[i%5]+';left:50%;top:46%';o.appendChild(c);var a=Math.random()*Math.PI*2,d=90+Math.random()*130;anim(c,[{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(a)*d+'px,'+(Math.sin(a)*d+60)+'px) rotate('+(Math.random()*540)+'deg)',opacity:0}],{duration:1100+Math.random()*500,easing:'cubic-bezier(.2,.8,.4,1)',fill:'forwards'})}
    },760);
    setTimeout(function(){o.remove();passGift=true;if(btn&&btn.isConnected)btn.click();else{var b=document.querySelector('.s3gift:not(.done)');if(b)b.click()}},2100);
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
  /* الشريط السفلي يتقلّص عند التمرير للأسفل */
  var lastY=0;
  window.addEventListener('scroll',function(){
    var b=document.querySelector('.s3bar');if(!b)return;
    var y=window.scrollY||0;b.classList.toggle('mini',y>lastY&&y>80);lastY=y;
  },{passive:true});
  var st=document.createElement('style');
  st.textContent=
   /* ندرة */
   '.s3c[data-r=r2]{border-color:#5BAE8A}.s3c[data-r=r3]{border-color:#4F8FD6;box-shadow:0 0 0 1px rgba(79,143,214,.35)}'+
   '.s3c[data-r=r4]{border-color:#E2B94E;box-shadow:0 0 16px rgba(226,185,78,.38);overflow:hidden}'+
   '.s3c[data-r=r4]:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,240,180,.38) 50%,transparent 65%);transform:translateX(-120%);pointer-events:none}'+
   '.s3c[data-s3^="sel:set:"]{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:14px;padding:12px 16px}'+
   '.s3c[data-s3^="sel:set:"] em{flex:1;text-align:start;min-height:0}'+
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
   '#s3box{position:fixed;inset:0;z-index:120;display:grid;place-items:center;background:rgba(5,25,28,.62);backdrop-filter:blur(3px)}'+
   '.s3bx{position:relative;display:grid;place-items:center}.s3bx svg{overflow:visible}.s3am{direction:ltr;position:absolute;top:-10px;display:flex;align-items:center;gap:6px;font:800 2.2rem var(--display);color:#FFE08A;opacity:0;text-shadow:0 3px 10px rgba(0,0,0,.5)}'+
   '.s3cf{position:absolute;width:9px;height:14px;border-radius:2px;pointer-events:none}'+
   '.s3bar{transition:transform .25s,padding .2s}.s3bar.mini{padding:6px 10px}.s3bar.mini small{display:none}'+
   '@media (prefers-reduced-motion:no-preference){'+
   '.s3hp svg{transform-origin:50% 100%;animation:s3br 3.4s ease-in-out infinite}@keyframes s3br{50%{transform:scale(1.015,1.03)}}'+
   '.s3hp{animation:s3tl 11s ease-in-out infinite}@keyframes s3tl{0%,62%,100%{transform:rotate(0)}68%{transform:rotate(-4deg)}76%{transform:rotate(3deg)}84%{transform:rotate(0)}}'+
   '.s3hp .eyes{transform-box:fill-box;transform-origin:center;animation:s3bl 4.6s infinite}@keyframes s3bl{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}'+
   '.s3tl{animation:s3tg 3s ease-in-out infinite alternate}@keyframes s3tg{to{transform:translateY(-2px)}}'+
   '.s3fresh .s3c{animation:s3in .42s cubic-bezier(.2,.9,.3,1.2) both;animation-delay:calc(var(--i,0)*45ms)}@keyframes s3in{from{opacity:0;transform:translateY(16px) scale(.92)}to{opacity:1;transform:none}}'+
   '.s3c{transition:transform .14s,box-shadow .2s,border-color .2s}.s3c:active{transform:scale(.94)}'+
   '.s3c.on{animation:s3wg .55s ease-out}@keyframes s3wg{30%{transform:scale(1.07) rotate(-2.500deg)}60%{transform:scale(1.04) rotate(2deg)}}'+
   '.s3c.on .shi{animation:s3pk 1.8s ease-in-out infinite alternate}@keyframes s3pk{to{transform:translateY(-3px)}}'+
   '.s3c[data-r=r4]:after{animation:s3sh 3.6s ease-in-out infinite}@keyframes s3sh{0%,55%{transform:translateX(-120%)}100%{transform:translateX(120%)}}'+
   '.s3deal{animation:s3dp 1.6s ease-in-out infinite alternate}@keyframes s3dp{to{transform:scale(1.1) rotate(-3deg)}}'+
   '.s3gift:not(.done){animation:s3gw 2.8s ease-in-out infinite}@keyframes s3gw{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-8deg)}82%{transform:rotate(8deg)}88%{transform:rotate(-5deg)}94%{transform:rotate(4deg)}}'+
   '.s3dl{animation:s3dp 1.8s ease-in-out infinite alternate}'+
   '.s3sky:before{animation:s3tw 5s ease-in-out infinite alternate}@keyframes s3tw{from{opacity:.18}to{opacity:.42}}'+
   '}';
  document.head.appendChild(st);
})();
