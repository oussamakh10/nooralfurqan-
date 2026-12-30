/* ===== lessonfx52: حركة الدخول للدرس، ظهور متتابع، انتقال بين الأسئلة، حركة الإجابة، نهاية الدرس =====
   كل الحركات transform/opacity فقط، لمرة واحدة، وتُلغى مع «تقليل الحركة». */
(function(){
  if(window.__nfFx52)return;window.__nfFx52=1;
  var root=document.getElementById('lesson');
  if(!root||!root.animate)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  function off(){return document.documentElement.classList.contains('rm')||!!(mq&&mq.matches)}
  var st=document.createElement('style');
  st.textContent='.fx52-in{position:fixed;inset:0;z-index:90;overflow:hidden}'+
    '.fx52-in i{position:absolute;border-radius:50%;will-change:transform}'+
    '.fx52-mid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px 24px 64px;text-align:center;color:#FFF4D0;'+
      'background:repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.05) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.05) 26px 27px)}'+
    '.fx52-mid>*{flex:none}'+
    '.fx52-mid em{font:800 .95rem/1.5 var(--text);font-style:normal;color:#F7DE7A;padding:5px 18px;border-radius:99px;border:1.5px solid rgba(242,201,76,.9);background:#1C3F2C}'+
    '.fx52-mid em,.fx52-mid b,.fx52-mid small{position:relative;z-index:1}'+
    '.fx52-seal{position:relative;width:260px;height:260px;display:grid;place-items:center}'+
    '.fx52-rays{position:absolute;inset:-90px;border-radius:50%;background:repeating-conic-gradient(rgba(248,221,118,.16) 0 7deg,transparent 7deg 22.5deg);-webkit-mask:radial-gradient(circle,#000 22%,transparent 66%);mask:radial-gradient(circle,#000 22%,transparent 66%)}'+
    '.fx52-ring{position:absolute;inset:0;width:100%;height:100%;fill:#F2C94C;opacity:.75}'+
    '.fx52-st{position:absolute;inset:25px;width:210px;height:210px;fill:none;stroke:#F2C94C;stroke-width:2.5;stroke-linejoin:round;overflow:visible}'+
    '.fx52-st path{transform-origin:110px 110px}.fx52-st .a{fill:rgba(242,201,76,.08)}.fx52-st .b{stroke-width:1.2;opacity:.6;transform:scale(.84) rotate(22.5deg)}'+
    '.fx52-bird{position:relative;width:124px;height:124px;filter:drop-shadow(0 0 26px rgba(242,201,76,.65))}'+
    '.fx52-mid b{font:800 2.2rem/1.45 var(--display);max-width:15ch;text-wrap:balance;text-shadow:0 0 24px rgba(242,201,76,.45),0 3px 0 rgba(0,0,0,.35)}'+
    '.fx52-mid u{width:180px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#F2C94C,transparent)}'+
    '.fx52-mid small{font:700 1.05rem/1.7 var(--text);color:#E3D6A4;max-width:28ch}'+
    '.fx52-go{position:absolute;left:50%;margin-left:-80px;width:160px;bottom:calc(52px + env(safe-area-inset-bottom,0px));height:5px;border-radius:9px;background:rgba(255,244,208,.16);overflow:hidden}'+
    '.fx52-go i{position:absolute;inset:0;border-radius:9px;background:linear-gradient(90deg,#E2B531,#F8DD76);transform-origin:right}'+
    '.fx52-mid s{position:absolute;inset-inline:0;bottom:calc(20px + env(safe-area-inset-bottom,0px));text-decoration:none;font:600 .85rem var(--text);color:#D6E3C6}'+
    '.fx52-sp{position:absolute;aspect-ratio:1;fill:#F8DD76}'+
    '@media (max-height:640px){.fx52-seal{margin:-26px 0;transform:scale(.8)}}'+
    '.fx52-ghost{position:absolute;left:0;right:0;pointer-events:none;overflow:hidden;z-index:1}';
  document.head.appendChild(st);

  var EASE='cubic-bezier(.2,.8,.2,1)',POP='cubic-bezier(.2,1.5,.4,1)';
  function anim(el,frames,o){if(!el)return null;o.fill=o.fill||'backwards';o.easing=o.easing||EASE;try{return el.animate(frames,o)}catch(e){return null}}
  function rise(els,delay,step){
    [].forEach.call(els,function(el,i){
      anim(el,[{opacity:0,transform:'translateY(22px) scale(.96)'},{opacity:1,transform:'none'}],{duration:320,delay:delay+Math.min(i,10)*step});
    });
  }

  /* ---------- دائرة تتوسّع من الزر ---------- */
  var tap=null,holdUntil=0;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('button,[data-lesson]');if(!b)return;
    var r=b.getBoundingClientRect(),c='';
    try{c=getComputedStyle(b).backgroundColor}catch(x){}
    var m=c.match(/[\d.]+/g);
    /* خلفية شفافة أو فاتحة جدًا: نستعمل لون التطبيق الهادئ */
    if(!m||(m.length>3&&+m[3]<.6)||(+m[0]+ +m[1]+ +m[2])>600)c='#2A7F73';
    tap={x:r.left+r.width/2,y:r.top+r.height/2,c:c,t:Date.now()};
  },true);
  function star(){
    var p='';for(var i=0;i<16;i++){var r=i%2?76.54:100,a=i*Math.PI/8;p+=(i?'L':'M')+(110+r*Math.sin(a)).toFixed(1)+' '+(110-r*Math.cos(a)).toFixed(1)}
    return p+'Z';
  }
  function enter(){
    if(off()||document.querySelector('.fx52-in'))return;
    var w=innerWidth,h=innerHeight,p=tap&&Date.now()-tap.t<1500?tap:{x:w/2,y:h/2,c:'#2A7F73'};
    var R=Math.ceil(Math.hypot(Math.max(p.x,w-p.x),Math.max(p.y,h-p.y)))+4;
    var o=document.createElement('div');o.className='fx52-in';o.setAttribute('aria-hidden','true');
    /* ثلاث موجات: ذهبية ثم لون الوحدة ثم خلفية الدرس */
    ['#C9A552',p.c,'radial-gradient(circle,#1A4A33 0,#0D2C1F 42%,#081F16 72%)'].forEach(function(bg,i){
      var d=document.createElement('i');
      d.style.cssText='left:'+(p.x-R)+'px;top:'+(p.y-R)+'px;width:'+2*R+'px;height:'+2*R+'px;background:'+bg;
      o.appendChild(d);
      anim(d,[{transform:'scale(0)'},{transform:'scale(1)'}],{duration:440,delay:i*(i===2?70:50),fill:'both',easing:'cubic-bezier(.6,0,.2,1)'});
      /* الموجة الأخيرة تغطي الشاشة كلها من المنتصف */
      if(i===2)anim(d,[{translate:'0 0'},{translate:(w/2-p.x)+'px '+(h/2-p.y)+'px'}],{duration:440,delay:i*(i===2?70:50),fill:'both'});
    });
    var name='',unit='',pos='',bird='';
    try{bird=hoopoe('cheer',124)}catch(e){}
    try{if(L&&L.lesson){name=L.lesson.title;var u=L.lesson.unit,all=ALL.filter(function(x){return x.unit===u}),q={i:all.indexOf(L.lesson),n:all.length};if(q.i>=0){unit=DATA[u]&&DATA[u].title||'';pos=g3(['الدرس '+N(q.i+1)+' من '+N(q.n),'Lesson '+N(q.i+1)+' of '+N(q.n),'Leçon '+N(q.i+1)+' sur '+N(q.n)])}}}catch(e){}
    var hint='';try{hint=g3(['المس للمتابعة','Tap to continue','Touchez pour continuer'])}catch(e){}
    var ring='';for(var k=0;k<32;k++){var an=k*Math.PI/16;ring+='<circle cx="'+(130+122*Math.sin(an)).toFixed(1)+'" cy="'+(130-122*Math.cos(an)).toFixed(1)+'" r="'+(k%4?1.6:3.2)+'"/>'}
    var sp='';for(var m=0;m<14;m++)sp+='<svg class="fx52-sp" viewBox="0 0 220 220" style="left:'+((m%2?3:80)+(m*7)%15)+'%;top:'+(12+(m*53)%72)+'%;width:'+(8+(m%3)*4)+'px"><path d="'+star()+'"/></svg>';
    var box=document.createElement('div');box.className='fx52-mid';
    box.innerHTML=sp+'<em></em><span class="fx52-seal"><span class="fx52-rays"></span><svg class="fx52-ring" viewBox="0 0 260 260">'+ring+'</svg>'+
      '<svg class="fx52-st" viewBox="0 0 220 220"><path class="a" d="'+star()+'"/><path class="b" d="'+star()+'"/></svg><span class="fx52-bird">'+bird+'</span></span>'+
      '<b></b><u></u><small></small><span class="fx52-go"><i></i></span><s></s>';
    var $b=function(x){return box.querySelector(x)};
    $b('em').textContent=pos;$b('em').hidden=!pos;$b('b').textContent=name;$b('small').textContent=unit;$b('s').textContent=hint;
    o.appendChild(box);document.body.appendChild(o);
    var HOLD=2600,born=Date.now();
    holdUntil=born+HOLD;
    anim($b('.a'),[{opacity:0,transform:'scale(.2) rotate(-135deg)'},{opacity:1,transform:'none'}],{duration:700,delay:260});
    anim($b('.b'),[{opacity:0,transform:'scale(.2) rotate(135deg)'},{opacity:.6,transform:'scale(.84) rotate(22.5deg)'}],{duration:700,delay:300,fill:'both'});
    anim($b('.fx52-bird'),[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'none'}],{duration:460,delay:380,easing:POP});
    anim($b('.fx52-ring'),[{opacity:0,transform:'scale(.6) rotate(-50deg)'},{opacity:1,transform:'scale(1) rotate(0deg)',offset:.3},{opacity:1,transform:'scale(1) rotate(30deg)'}],{duration:HOLD-200,delay:340,fill:'both',easing:'ease-out'});
    anim($b('.fx52-rays'),[{opacity:0,transform:'scale(.3) rotate(0deg)'},{opacity:1,transform:'scale(1) rotate(12deg)',offset:.3},{opacity:1,transform:'scale(1.06) rotate(45deg)'}],{duration:HOLD,delay:300,fill:'both',easing:'linear'});
    anim($b('em'),[{opacity:0,transform:'translateY(-16px)'},{opacity:1,transform:'none'}],{duration:380,delay:420});
    anim($b('b'),[{opacity:0,transform:'translateY(22px) scale(.92)'},{opacity:1,transform:'none'}],{duration:440,delay:500,easing:POP});
    anim($b('u'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:480,delay:640});
    anim($b('small'),[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:380,delay:700});
    anim($b('.fx52-go'),[{opacity:0},{opacity:1}],{duration:300,delay:700});
    anim($b('.fx52-go i'),[{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:HOLD-700,delay:700,fill:'both',easing:'linear'});
    anim($b('s'),[{opacity:0},{opacity:1}],{duration:400,delay:1100});
    [].forEach.call(box.querySelectorAll('.fx52-sp'),function(x,i){
      anim(x,[{opacity:0,transform:'translateY(24px) scale(.3)'},{opacity:.95,transform:'translateY(0) scale(1)',offset:.35},{opacity:0,transform:'translateY(-38px) scale(.7) rotate(90deg)'}],{duration:1500+(i%4)*220,delay:450+(i%7)*130,fill:'both',easing:'ease-out'});
    });
    var done=false,timer=0;
    function leave(){
      if(done)return;done=true;clearTimeout(timer);
      /* عند التخطّي نقدّم حركات الشاشة التي تحتها بقدر الوقت المتبقي */
      var left=Math.max(0,holdUntil-Date.now());holdUntil=0;o.style.pointerEvents='none';
      if(left>50&&root.getAnimations)root.getAnimations({subtree:true}).forEach(function(x){try{x.currentTime=(x.currentTime||0)+left}catch(e){}});
      anim(box,[{transform:'none'},{transform:'scale(1.14)'}],{duration:360,fill:'forwards',easing:'ease-in'});
      anim(o,[{opacity:1},{opacity:0}],{duration:360,fill:'forwards',easing:'ease-in'});
      setTimeout(function(){o.remove()},380);
    }
    /* لمسة للتخطّي، مع تجاهل النقرة المزدوجة غير المقصودة */
    o.addEventListener('click',function(){if(Date.now()-born>450)leave()});
    timer=setTimeout(leave,HOLD);
  }

  /* ---------- محتوى الشاشات ---------- */
  var lastQ=null,lastState='',lastSolved=-1;
  function wait(){return Math.max(0,holdUntil-Date.now())}
  function intro(el){
    var d=Math.max(0,wait()-60);
    [].forEach.call(root.querySelectorAll('.li4-seg i'),function(x,i){anim(x,[{opacity:0,transform:'scaleX(0)'},{opacity:1,transform:'none'}],{duration:300,delay:d+Math.min(i,10)*50})});
    /* اللوح ينزل ويتأرجح ثم يستقر */
    anim(el.querySelector('.li4-board'),[{opacity:0,transform:'translateY(-46px) rotate(-5deg)'},{opacity:1,transform:'translateY(0) rotate(2.2deg)',offset:.55},{transform:'rotate(-.9deg)',offset:.8},{opacity:1,transform:'none'}],{duration:850,delay:d+80,easing:'ease-out'});
    anim(el.querySelector('.li4-bird'),[{opacity:0,transform:'translateY(-30px) scale(.4)'},{opacity:1,transform:'none'}],{duration:520,delay:d+620,easing:POP});
    rise(el.querySelectorAll('.li4-unit,.li4-page h2,.li4-rule'),d+380,90);
    rise(el.querySelectorAll('.li4-page h3,.li4-pts>li,.li4-how'),d+640,90);
    rise(el.querySelectorAll('.li4-meta>span'),d+820,70);
    rise(root.querySelectorAll('.li3-foot'),d+700,0);
  }
  function question(el,slide){
    var d=wait()+(slide?90:0);
    if(slide)anim(el,[{opacity:0,transform:'translateX(-48px)'},{opacity:1,transform:'none'}],{duration:280,delay:wait()+60});
    rise(el.querySelectorAll('.lq-meta,.qtext,.say'),d,70);
    var items=el.querySelectorAll('.opts>*,.ans,.pool>*');
    if(!items.length)items=[].filter.call(el.children,function(c){return !c.matches('.lq-meta,.qtext,.say')});
    rise(items,d+180,80);
    if(!slide)rise(root.querySelectorAll('.lfoot'),d+420,0);
  }
  function ghost(old){
    var cur=root.querySelector('.lmain');if(!cur||!old)return;
    old.className+=' fx52-ghost';old.setAttribute('aria-hidden','true');old.inert=true;
    old.querySelectorAll('[data-opt],[data-add],[data-un]').forEach(function(b){b.removeAttribute('data-opt');b.removeAttribute('data-add');b.removeAttribute('data-un')});
    [['position','absolute'],['top',cur.offsetTop+'px'],['height',cur.offsetHeight+'px'],['left','0'],['right','0'],['margin-inline','auto']].forEach(function(p){old.style.setProperty(p[0],p[1],'important')});
    root.appendChild(old);
    anim(old,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX(56px)'}],{duration:200,fill:'forwards',easing:'ease-in'});
    setTimeout(function(){old.remove()},210);
  }
  function answered(el,ok){
    var t=el.querySelector(ok?'.opt.right':'.opt.wrong')||el.querySelector('.ans,.opts')||el.querySelector('.qtext');
    if(ok){
      anim(t,[{transform:'none'},{transform:'scale(1.07)'},{transform:'scale(.97)'},{transform:'scale(1.02)'},{transform:'none'}],{duration:480,easing:'ease-out'});
      anim(el.querySelector('.say .mas'),[{transform:'none'},{transform:'translateY(-16px)'},{transform:'none'},{transform:'translateY(-7px)'},{transform:'none'}],{duration:620,easing:'ease-out'});
    }else{
      anim(t,[0,-12,11,-9,7,-4,0].map(function(x){return {transform:'translateX('+x+'px)'}}),{duration:430,easing:'ease-in-out'});
      var right=el.querySelector('.opt.right');
      if(right)anim(right,[{transform:'none'},{transform:'scale(1.05)'},{transform:'none'}],{duration:420,delay:430});
      anim(root.querySelector('.hearts'),[{transform:'none'},{transform:'scale(1.45)'},{transform:'none'}],{duration:420});
    }
  }
  function end(el){
    var d=wait();
    rise(el.querySelectorAll(':scope>h2,:scope>.rs-sub,:scope>.muted'),d+100,80);
    [].forEach.call(el.querySelectorAll('.rs-s,.statr>.stat'),function(x,i){
      anim(x,[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'none'}],{duration:420,delay:d+420+i*140,easing:POP});
    });
    rise(el.querySelectorAll('.rs-n'),d+850,110);
    rise(el.querySelectorAll('.rs-act>*'),d+1100,90);
    anim(el.querySelector(':scope>.mas'),[{opacity:0,transform:'translateY(60px) scale(.6)'},{opacity:1,transform:'none'}],{duration:520,delay:d,easing:POP});
  }

  function scan(records){
    if(root.hidden||off())return;
    var el;
    if((el=root.querySelector('.li3'))){if(!el.__fx){el.__fx=1;lastQ=null;intro(el)}return}
    if((el=root.querySelector('.rs'))){if(!el.__fx){el.__fx=1;lastQ=null;end(el)}return}
    el=root.querySelector(':scope>.lmain:not(.fx52-ghost)');
    if(!el||!el.querySelector('.qtext')||el.__fx||typeof L==='undefined'||!L||!L.queue)return;
    el.__fx=1;
    var q=L.queue[0],state=L.state;
    var moved=q!==lastQ||L.solved!==lastSolved||(state==='ask'&&lastState==='checked');
    if(moved){
      var slide=!!lastQ;
      if(slide){
        var old=null;
        (records||[]).forEach(function(r){[].forEach.call(r.removedNodes,function(n){if(n.nodeType===1&&n.classList.contains('lmain')&&!n.classList.contains('fx52-ghost')&&n.querySelector('.qtext'))old=n})});
        if(old)ghost(old);
      }
      question(el,slide);
    }else if(state==='checked'&&lastState==='ask')answered(el,!!L.ok);
    lastQ=q;lastState=state;lastSolved=L.solved;
  }

  var wasHidden=root.hidden;
  new MutationObserver(function(records){
    try{
      if(wasHidden&&!root.hidden){lastQ=null;if(typeof L!=='undefined'&&L)enter()}
      if(root.hidden){lastQ=null;holdUntil=0;var ov=document.querySelector('.fx52-in');if(ov)ov.remove()}
      wasHidden=root.hidden;
      scan(records);
    }catch(e){}
  }).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
})();
