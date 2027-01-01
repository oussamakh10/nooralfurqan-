/* ===== learnfx53: صفحة «التعلّم» بهوية الدروس: ليل أخضر وذهب، محراب، نجمة ثمانية، وظهور متتابع =====
   يعمل فقط على تبويب «المسار»، وحركاته لمرة واحدة وتحترم «تقليل الحركة». */
(function(){
  if(window.__nfFx53)return;window.__nfFx53=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  function off(){return !page.animate||document.documentElement.classList.contains('rm')||!!(mq&&mq.matches)}
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();

  var H='html.lp53',P=H+' #page';
  var CSS=
  H+' body{background:transparent!important}'+
  H+'{color-scheme:dark;background:radial-gradient(120% 50% at 50% 0,rgba(242,201,76,.13),transparent 70%),#081F16!important;background-attachment:scroll!important}'+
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
  /* رأس بسيط: عنوان وتقدّم وزر واحد */
  P+' .ln-hero{display:grid!important;grid-template-columns:auto minmax(0,1fr);column-gap:14px;row-gap:12px;align-items:center;text-align:start;margin:14px 0!important;padding:14px!important;border:1px solid rgba(242,201,76,.38)!important;border-radius:20px!important;background:#0F2E1F!important;box-shadow:none!important}'+
  P+' .ln-ring{position:relative;display:grid;place-items:center;width:62px!important;height:62px!important;margin:0!important;background:none!important;border-radius:0}'+
  P+' .ln-ring svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke-linecap:round;transform:rotate(-90deg)}'+
  P+' .ln-ring .s0{stroke:rgba(242,201,76,.22);stroke-width:9}'+
  P+' .ln-ring .s1{stroke:#F2C94C;stroke-width:9}'+
  P+' .ln-ring b{position:relative;width:auto!important;height:auto!important;background:none!important;font:800 .95rem/1 var(--display)!important;color:#F7DE7A}'+
  P+' .ln-ht{grid-column:2;margin:0!important}'+P+' .ln-hero:not(:has(.ln-ring)) .ln-ht{grid-column:1/-1}'+
  P+' .ln-ht h2{margin:0;font:800 1.3rem/1.5 var(--display);color:#FFF4D0}'+
  P+' .ln-ht p{margin:0;color:#E3DEB9;font-size:.86rem}'+
  P+' .ln-go,'+P+' .ln-done{grid-column:1/-1}'+
  P+' .ln-go{width:100%;margin:0;background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;box-shadow:0 4px 0 #9B7410!important;border-radius:16px}'+
  P+' .ln-go *{color:#1C1503!important}'+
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
    var v=done>0?Math.max(2,done):0;
    ring.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 120 120" aria-hidden="true"><circle class="s0" cx="60" cy="60" r="54"/>'+(v?'<circle class="s1" cx="60" cy="60" r="54" pathLength="100" stroke-dasharray="'+v.toFixed(1)+' 100"/>':'')+'</svg>');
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
      var was=shown[k];shown[k]=1;
      if(fresh||off()||was)return;
      var base=0;
      [].forEach.call(pt.querySelectorAll('.pt21-s'),function(s,i){
        /* نحرّك الزر والنص لا الخطوة نفسها حتى تبقى خيوط المسار في مكانها */
        anim(s.querySelector('.pt21-n'),[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'none'}],{duration:260,delay:base+i*45,easing:POP});
        anim(s.querySelector('.pt21-t'),[{opacity:0},{opacity:1}],{duration:180,delay:base+i*45+80});
      });
      anim(pt.querySelector('.pt23-c'),[{opacity:0},{opacity:1}],{duration:240,delay:base+80});
    });
  }
  function scan(){
    var on=!!page.querySelector('.ln-hero'),was=document.documentElement.classList.contains('lp53');
    if(!on){if(was){document.documentElement.classList.remove('lp53');shown={}}return}
    document.documentElement.classList.add('lp53');
    fresh=!was;
    hero();units();
    /* v252: الصفحة تظهر مباشرة بلا حركة دخول */
    paths();
  }
  new MutationObserver(function(){try{scan()}catch(e){}}).observe(page,{childList:true,subtree:true});
  scan();
})();
