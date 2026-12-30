/* ===== learnfx53: صفحة «التعلّم» بهوية الدروس: ليل أخضر وذهب، محراب، نجمة ثمانية، وظهور متتابع =====
   يعمل فقط على تبويب «المسار»، وحركاته لمرة واحدة وتحترم «تقليل الحركة». */
(function(){
  if(window.__nfFx53)return;window.__nfFx53=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  function off(){return !page.animate||document.documentElement.classList.contains('rm')||!!(mq&&mq.matches)}
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  function starPts(c,R){var p='';for(var i=0;i<16;i++){var r=i%2?R*.7654:R,a=i*Math.PI/8;p+=(i?'L':'M')+(c+r*Math.sin(a)).toFixed(1)+' '+(c-r*Math.cos(a)).toFixed(1)}return p+'Z'}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();

  var H='html.lp53',P=H+' #page';
  var CSS=
  H+' body{background:transparent!important}'+
  H+'{color-scheme:dark;background:radial-gradient(120% 50% at 50% 0,rgba(242,201,76,.13),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),#081F16!important;background-attachment:scroll!important}'+
  H+' body::before,'+H+' body::after{opacity:0!important}'+
  P+','+P+' *,'+H+' #nav,'+H+' #nav *{--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--muted:#E3DEB9;--line:#4F9370;--accent:#F2C94C;--accent-soft:#1F4D37;--on-accent:#1C1503;--gold:#F2C94C}'+
  P+'{color:#FAF1CC}'+
  P+' section.unit,'+P+' section.unit *{--uc:#F2C94C;--ucd:#9B7410}'+
  /* شريط التنقّل */
  H+' #nav{background:#0A2A1D!important;border-color:rgba(242,201,76,.64)!important}'+
  H+' #nav button{color:#D6E3C6!important;background:transparent!important}'+
  H+' #nav button[aria-current],'+H+' #nav button[aria-current="page"],'+H+' #nav button.on,'+H+' #nav button[aria-pressed="true"]{color:#F7DE7A!important;background:#1C4A34!important}'+
  /* القلوب والتبويبات */
  P+' .hpcard{background:rgba(255,255,255,.04)!important;border:1.5px solid rgba(242,201,76,.57)!important;box-shadow:none!important;color:#FAF1CC}'+
  P+' .seg{background:#0C2A1D!important;border:1.5px solid rgba(242,201,76,.53)!important}'+
  P+' .seg button{color:#E3DEB9!important;background:transparent!important;box-shadow:none!important}'+
  P+' .seg button[aria-pressed="true"]{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important}'+
  /* بطاقة المنهج: محراب */
  P+' .ln-hero{position:relative;overflow:hidden;display:flex!important;flex-direction:column;align-items:center;gap:8px;text-align:center;margin:18px 0 14px!important;padding:26px 16px 16px!important;'+
    'border:1.5px solid rgba(242,201,76,.9)!important;border-radius:50% 50% 24px 24px / 96px 96px 24px 24px!important;background:linear-gradient(180deg,#1B4A34,#0E3022 75%)!important;box-shadow:0 10px 26px rgba(0,0,0,.35),inset 0 0 0 5px rgba(8,31,22,.55),inset 0 0 0 6px rgba(242,201,76,.22)!important}'+
  P+' .ln-hero::before{content:"";position:absolute;width:340px;height:340px;left:50%;top:-100px;margin-left:-170px;border-radius:50%;pointer-events:none;background:repeating-conic-gradient(rgba(248,221,118,.13) 0 7deg,transparent 7deg 22.5deg);-webkit-mask:radial-gradient(circle,#000 14%,transparent 66%);mask:radial-gradient(circle,#000 14%,transparent 66%)}'+
  P+' .ln-hero>*{position:relative}'+
  P+' .ln-ring{width:132px!important;height:132px!important;background:none!important;border-radius:0}'+
  P+' .ln-ring svg{position:absolute;inset:0;width:100%;height:100%;fill:none;overflow:visible;stroke-linejoin:round;stroke-linecap:round}'+
  P+' .ln-ring .s0{stroke:rgba(242,201,76,.28);stroke-width:5;fill:#0C2A1D}'+
  P+' .ln-ring .s1{stroke:#F2C94C;stroke-width:5}'+
  P+' .ln-ring b{position:relative;width:auto!important;height:auto!important;background:none!important;font:900 1.7rem/1 var(--display)!important;color:#F7DE7A}'+
  P+' .ln-ring{display:grid;place-items:center}'+
  P+' .ln-ht h2{margin:4px 0 0;font:800 1.55rem/1.4 var(--display);color:#FFF4D0}'+
  P+' .ln-ht p{margin:0;color:#E3DEB9}'+
  P+' .ln-go{width:100%;margin-top:6px;position:relative;overflow:hidden;background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;box-shadow:0 4px 0 #9B7410!important;border-radius:18px}'+
  P+' .ln-go *{color:#1C1503!important}'+
  P+' .ln-go::after{content:"";position:absolute;top:0;bottom:0;left:0;width:28%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);transform:translateX(-130%);pointer-events:none}'+
  P+' .ln-go.shine::after{animation:l53s .9s ease-in-out .7s}@keyframes l53s{to{transform:translateX(480%)}}'+
  /* الأدوات */
  P+' .ln-tool.t23{background:rgba(255,255,255,.04)!important;border:1.5px solid rgba(242,201,76,.53)!important;box-shadow:none!important;color:#FAF1CC!important}'+
  P+' .ln-tool.t23 .t23-i{--tc:#F2C94C;color:#F7DE7A!important;border-radius:50%;background:rgba(242,201,76,.12);border-color:rgba(242,201,76,.85)}'+
  P+' .ln-tool.t23 b{color:#FAF1CC}'+
  /* الوحدات */
  P+' section.unit .uh{position:relative;background:linear-gradient(135deg,#184530,#0F3022)!important;border:1.5px solid rgba(242,201,76,.64)!important;box-shadow:0 4px 0 #05170F!important;opacity:1!important}'+
  P+' section.unit .uh b{color:#FFF4D0!important}'+P+' section.unit .uh .ut small{color:#E3DEB9!important}'+
  P+' section.unit .uh .un{width:54px!important;height:54px!important;border-radius:0!important;background:linear-gradient(160deg,#F8DD76,#D5A52A)!important;color:#1C1503!important;clip-path:'+CLIP+'}'+
  P+' section.unit .uh .un small{display:none}'+
  P+' section.unit .uh .ln-pb{background:rgba(242,201,76,.18)!important}'+P+' section.unit .uh .ln-pb i{background:linear-gradient(90deg,#E2B531,#F8DD76)!important}'+
  P+' section.unit .uh.lk{background:#0D281C!important;border-color:rgba(242,201,76,.42)!important;box-shadow:none!important}'+
  P+' section.unit .uh.lk b{color:#D6D2B0!important}'+P+' section.unit .uh.lk .ut small{color:#B7C5AB!important}'+
  P+' section.unit .uh.lk .un{background:#24493A!important;color:#D6E3C6!important;filter:none}'+
  P+' section.unit.now .uh{border:2px solid #F2C94C!important;box-shadow:0 0 0 4px rgba(242,201,76,.14),0 8px 24px rgba(242,201,76,.2)!important;margin-top:26px}'+
  P+' .l53-here{position:absolute;top:-13px;inset-inline-end:18px;padding:1px 14px;border-radius:99px;background:#F2C94C;color:#1C1503;font:800 .8rem/1.7 var(--text)}'+
  /* المسار */
  P+' .pt21-n{border:0;box-shadow:0 7px 0 #05170F}'+
  P+' .pt21-n.done{background:#1C5A3D!important;color:#F7DE7A;box-shadow:inset 0 0 0 4px #F2C94C,0 7px 0 #05170F!important}'+
  P+' .pt21-n.cur{background:radial-gradient(circle at 50% 35%,#FFEFA8,#F2C94C 55%,#D5A52A)!important;color:#1C1503;outline:5px solid rgba(242,201,76,.57);box-shadow:0 7px 0 #8A660E,0 0 30px rgba(242,201,76,.55)!important}'+
  P+' .pt21-n.lock{background:#143527!important;color:#6F8A74;box-shadow:inset 0 0 0 2px #2F5A41,0 7px 0 #05170F!important}'+
  P+' .pt21-t{color:#FAF1CC}'+P+' .pt21-s.lk .pt21-t{color:#B7C5AB}'+
  P+' .pt21-go{background:#F2C94C!important;border-color:#F2C94C!important;color:#1C1503!important}'+
  P+' .pt21-go::after{background:#F2C94C!important;border-color:#F2C94C!important}'+
  P+' .pt23-off{stroke:rgba(200,193,154,.3)}'+
  P+' .l53-bird{position:absolute;top:34px;inset-inline-start:calc(100% + 6px);width:58px;height:58px;filter:drop-shadow(0 4px 8px rgba(0,0,0,.4));pointer-events:none}'+
  /* هدهد المسار ساكن: رفرفته المستمرة كانت تعيد رسم الصفحة كلها دائمًا */
  P+' .l53-bird *{animation:none!important}'+
  P+' .ln-cert{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;border:0!important}'+
  P+' .fine{color:#B7C5AB}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

  function anim(el,frames,o){if(!el)return;o.fill=o.fill||'backwards';o.easing=o.easing||'cubic-bezier(.2,.8,.2,1)';try{el.animate(frames,o)}catch(e){}}
  function rise(els,delay,step){[].forEach.call(els,function(el,i){anim(el,[{opacity:0,transform:'translateY(24px) scale(.96)'},{opacity:1,transform:'none'}],{duration:380,delay:delay+i*step})})}
  var POP='cubic-bezier(.2,1.5,.4,1)';

  function hero(){
    var ring=page.querySelector('.ln-ring');if(!ring||ring.__l53)return;ring.__l53=1;
    var done=0;try{done=doneN()/ALL.length*100}catch(e){}
    var v=done>0?Math.max(2,done):0,d=starPts(60,57);
    ring.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 120 120" aria-hidden="true"><path class="s0" d="'+d+'"/>'+(v?'<path class="s1" pathLength="100" stroke-dasharray="'+v.toFixed(1)+' 100" d="'+d+'"/>':'')+'</svg>');
  }
  function current(){
    try{for(var i=nfStartIdx();i<DATA.length;i++){if(unitLocked(i))continue;var p=true;try{p=examPassed(i)}catch(e){}if(unitDone(DATA[i])<DATA[i].lessons.length||!p)return i}}catch(e){}
    return -1;
  }
  function units(){
    var ui=current();
    var h=page.querySelector('.uh[data-unit="'+ui+'"]');if(!h)return;
    var sec=h.closest('section.unit');
    if(sec&&!sec.classList.contains('now')){
      sec.classList.add('now');
      var t=document.createElement('span');t.className='l53-here';t.textContent=G(['أنت هنا','You are here','Vous êtes ici']);h.appendChild(t);
    }
  }
  var shown={},fresh=false;
  function paths(){
    [].forEach.call(page.querySelectorAll('.pt21'),function(pt){
      if(pt.__l53)return;pt.__l53=1;
      var cur=pt.querySelector('.pt21-n.cur');
      if(cur&&window.hoopoe){
        var s=cur.parentNode,b=document.createElement('span');b.className='l53-bird';b.setAttribute('aria-hidden','true');b.innerHTML=hoopoe('cheer',58);s.appendChild(b);
      }
      var sec=pt.closest('section.unit'),h=sec&&sec.querySelector('.uh'),k=h&&h.getAttribute('data-unit');
      if(off()||shown[k])return;shown[k]=1;
      var base=fresh?650:0;
      [].forEach.call(pt.querySelectorAll('.pt21-s'),function(s,i){
        /* نحرّك الزر والنص لا الخطوة نفسها حتى تبقى خيوط المسار في مكانها */
        anim(s.querySelector('.pt21-n'),[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'none'}],{duration:420,delay:base+i*110,easing:POP});
        anim(s.querySelector('.pt21-t'),[{opacity:0},{opacity:1}],{duration:260,delay:base+i*110+200});
      });
      anim(pt.querySelector('.pt23-c'),[{opacity:0},{opacity:1}],{duration:500,delay:base+200});
    });
  }
  function entrance(){
    var go=page.querySelector('.ln-go');if(go)go.classList.add('shine');
    rise(page.querySelectorAll('.hpcard,#page>.seg'),0,70);
    rise(page.querySelectorAll('.ln-hero'),120,0);
    anim(page.querySelector('.ln-ring'),[{opacity:0,transform:'scale(.3) rotate(-120deg)'},{opacity:1,transform:'none'}],{duration:700,delay:220,easing:POP});
    rise(page.querySelectorAll('.ln-ht,.ln-go'),330,90);
    rise(page.querySelectorAll('.ln-tool'),460,60);
    rise([].slice.call(page.querySelectorAll('section.unit>.uh'),0,6),560,80);
  }
  function scan(){
    var on=!!page.querySelector('.ln-hero'),was=document.documentElement.classList.contains('lp53');
    if(!on){if(was){document.documentElement.classList.remove('lp53');shown={}}return}
    document.documentElement.classList.add('lp53');
    fresh=!was;
    hero();units();
    if(fresh&&!off())entrance();
    paths();
  }
  new MutationObserver(function(){try{scan()}catch(e){}}).observe(page,{childList:true,subtree:true});
  scan();
})();
