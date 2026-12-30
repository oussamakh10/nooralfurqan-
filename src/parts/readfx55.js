/* ===== readfx55: صفحة «القراءة»: مصحف مفتوح على رحل، ليل أخضر وذهب، وآيات على رقّ =====
   لا يحذف شيئًا. كل الحركات محدودة (مرة أو 3 مرات) وعلى transform/opacity فقط. */
(function(){
  if(window.__nfFx55)return;window.__nfFx55=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  var docEl=document.documentElement;
  function off(){return !page.animate||docEl.classList.contains('rm')||!!(mq&&mq.matches)}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();

  var H='html.lp55',P=H+' #page',R=P+' .rd2';
  var LIGHT='--bg:#F8EBC4;--surface:#F3E1AE;--fg:#2A2008;--muted:#6D5B2A;--mut:#6D5B2A;--line:#9E7D26;--accent:#14594A;--accent-t:#14594A;--accent-soft:#DCE8C6;--on-accent:#FFF6D5';
  var CSS=
  H+' body{background:transparent!important}'+
  H+'{color-scheme:dark;background:radial-gradient(120% 50% at 50% 0,rgba(242,201,76,.13),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),#081F16!important}'+
  H+' body::before,'+H+' body::after{opacity:0!important}'+
  P+','+P+' *,'+H+' #nav,'+H+' #nav *,'+H+' #mini,'+H+' #mini *{--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--muted:#E3DEB9;--mut:#E3DEB9;--line:#4F9370;--accent:#F2C94C;--accent-t:#F2C94C;--accent-soft:#1F4D37;--on-accent:#1C1503;--gold:#F2C94C;--g1:#8A7230}'+
  P+'{color:#FAF1CC}'+
  H+' #nav{background:#0A2A1D!important;border-color:rgba(242,201,76,.64)!important}'+
  H+' #nav button{color:#D6E3C6!important;background:transparent!important}'+
  H+' #nav button[aria-current],'+H+' #nav button.on,'+H+' #nav button[aria-pressed="true"]{color:#F7DE7A!important;background:#1C4A34!important}'+
  H+' #mini .mini{background:#123526!important;border:1.5px solid rgba(242,201,76,.9)!important;color:#FAF1CC!important}'+
  H+' #mini .mini b{color:#FFF4D0!important}'+H+' #mini .mini small{color:#E3DEB9!important}'+
  /* ── العنوان ── */
  R+' .r5-head{background:none!important;border:0!important;box-shadow:none!important;padding:8px 4px 0!important;overflow:visible!important}'+
  R+' .r5-head:before{display:none!important}'+
  R+' .r5-head b{color:#F7DE7A!important;text-shadow:0 0 24px rgba(242,201,76,.4)!important}'+
  R+' .r5-head p{margin-top:12px!important}'+
  R+' .r5-head p span{background:rgba(242,201,76,.1)!important;border:1.5px solid rgba(242,201,76,.61);color:#E9DCA8!important}'+
  /* ── المصحف على الرحل ── */
  R+' .rd-cont.l55{display:block!important;position:relative;margin:12px 0 20px!important;padding:0 4px!important;background:none!important;border:0!important;box-shadow:none!important;color:#2A2008!important;perspective:1100px;overflow:visible}'+
  R+' .rd-cont.l55:active{transform:scale(.985)}'+
  '.l55-glow{position:absolute;left:50%;top:-34px;width:320px;height:230px;margin-left:-160px;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,rgba(255,226,130,.34),transparent 100%)}'+
  R+' .l55-book{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;direction:rtl;padding:6px 6px 0;border-radius:14px;background:linear-gradient(180deg,#6A3F1C,#43250E);box-shadow:0 0 0 1.5px rgba(242,201,76,.55),0 16px 26px rgba(0,0,0,.45);transform-style:preserve-3d}'+
  R+' .l55-pg{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:142px;padding:12px 8px 16px;text-align:center;background:linear-gradient(180deg,#FFF6D6,#EFDCA4)}'+
  R+' .l55-pg::before{content:"";position:absolute;inset:6px;border:1.5px solid rgba(154,116,16,.9);border-radius:6px;box-shadow:inset 0 0 0 3px rgba(154,116,16,.14);pointer-events:none}'+
  R+' .l55-r{border-radius:4px 10px 0 0;transform-origin:left center;box-shadow:inset 14px 0 18px -10px rgba(90,60,10,.45),0 5px 0 #D5BC7A,0 8px 0 #B89A55}'+
  R+' .l55-l{border-radius:10px 4px 0 0;transform-origin:right center;box-shadow:inset -14px 0 18px -10px rgba(90,60,10,.45),0 5px 0 #D5BC7A,0 8px 0 #B89A55}'+
  R+' .l55-pg small{font:700 .72rem/1.5 var(--text);color:#7A6428!important;opacity:1}'+
  R+' .l55-pg b{font:700 1.6rem/1.6 var(--quran)!important;color:#1F3B28!important}'+
  R+' .l55-num{display:grid;place-items:center;width:52px;height:52px;background:linear-gradient(160deg,#F8DD76,#C9961F);color:#1C1503;font:900 1.15rem var(--display);clip-path:'+CLIP+'}'+
  R+' .l55-go{font:800 .8rem var(--display);padding:5px 14px;border-radius:99px;background:#14594A;color:#FFF3C4;margin-top:4px;position:relative}'+
  '.l55-flip{position:absolute;top:6px;right:50%;left:6px;bottom:0;z-index:2;border-radius:10px 4px 0 0;background:linear-gradient(90deg,#EFDCA4,#FFF6D6);transform-origin:right center;backface-visibility:visible;pointer-events:none;opacity:0;box-shadow:0 0 14px rgba(0,0,0,.18)}'+
  '.l55-mark{position:absolute;z-index:3;left:50%;bottom:-24px;width:13px;height:52px;margin-left:-6px;background:linear-gradient(90deg,#9C3B35,#C25A4C 50%,#8C2F2B);clip-path:polygon(0 0,100% 0,100% 100%,50% 82%,0 100%);transform-origin:top center}'+
  '.l55-rehal{display:block;width:86%;height:40px;margin:2px auto 0}'+
  '.l55-sparks{position:absolute;left:50%;top:70px;z-index:4;width:0;height:0;pointer-events:none}'+
  '.l55-sparks u{position:absolute;width:7px;height:7px;background:#FFE9A0;clip-path:'+CLIP+';opacity:0;animation:l55up 2.6s ease-out 3}'+
  '@keyframes l55up{0%{opacity:0;transform:translate(0,0) scale(.4)}25%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-110px) scale(1.1) rotate(90deg)}}'+
  /* ── الأبواب الثلاثة ── */
  R+' .r5-tiles{grid-template-columns:1fr!important;gap:12px!important}'+
  R+' .r5-tile{display:grid!important;grid-template-columns:52px 1fr;column-gap:12px;align-items:center;align-content:center;text-align:start;padding:14px!important;border:1.5px solid color-mix(in srgb,var(--c55) 75%,transparent)!important;background:linear-gradient(115deg,color-mix(in srgb,var(--c55) 34%,#0F3022),#0F3022 72%)!important;color:#FFF4D0!important;box-shadow:0 4px 0 #05170F!important;min-height:0!important}'+
  R+' .r5-tile[data-bk]{--c55:#2FA58F}'+R+' .r5-tile.r5-w{--c55:#D9A92E}'+R+' .r5-tile.r5-had{--c55:#9A7AD0}'+
  R+' .r5-tile:active{transform:translateY(3px)}'+
  R+' .r5-tile.r5-had{order:9!important}'+
  R+' .r5-tile .r6i{grid-column:1;grid-row:1/span 3;align-self:center;width:52px!important;height:52px!important;margin:0!important;border-radius:0!important;background:var(--c55)!important;color:#08170F!important;clip-path:'+CLIP+'}'+
  R+' .r5-tile>:not(.r6i){grid-column:2}'+
  R+' .r5-tile small{color:color-mix(in srgb,var(--c55) 55%,#FFF4D0)!important}'+
  R+' .r5-tile b{color:#FFF4D0!important}'+
  R+' .r5-tile>span:not(.r6i){color:#CFC9A6;opacity:1!important}'+
  R+' .r5-pb{display:block;height:8px;margin:8px 0 0;border-radius:99px;background:rgba(0,0,0,.35);overflow:hidden}'+
  R+' .r5-pb u{display:block;height:100%;background:linear-gradient(90deg,#F8DD76,#D5A52A)}'+
  R+' .r5-khat{justify-self:start;color:#F7DE7A!important;margin-top:4px}'+
  /* ── البحث وقائمة السور ── */
  R+' #rsearch{background-color:#0C2A1D!important;border:1.5px solid rgba(242,201,76,.78)!important;color:#FAF1CC!important;margin-top:18px;box-shadow:0 0 0 10px rgba(8,31,22,.94)!important}'+
  R+' #rsearch::placeholder{color:#C2CEB5}'+
  R+' #rlist .srow{display:flex!important;flex-direction:row;align-items:center;justify-items:start;gap:14px;text-align:start;padding:11px 14px 13px!important;margin:0 0 10px;min-height:68px;border:1.5px solid rgba(242,201,76,.53)!important;background:linear-gradient(135deg,#184530,#0F3022)!important;color:#FFF4D0!important;box-shadow:0 3px 0 #05170F!important}'+
  R+' #rlist .srow .num{width:46px;height:46px;border-radius:0!important;background:linear-gradient(160deg,#F8DD76,#C9961F)!important;color:#1C1503!important;clip-path:'+CLIP+'!important;font:800 .9rem var(--display)!important}'+
  R+' #rlist .srow:has(.r4-end.md) .num{background:linear-gradient(160deg,#8FE0CC,#2F9C86)!important}'+
  R+' #rlist .srow .num::before{display:none!important}'+
  R+' #rlist .srow>span:nth-child(2){flex:1;min-width:0}'+
  R+' #rlist .srow b{font:700 1.4rem/1.5 var(--quran)!important;color:#FFF4D0}'+
  R+' #rlist .srow small{display:block;margin-top:5px;color:#D6E3C6;opacity:1}'+
  R+' #rlist .srow .r4-end{margin-inline-start:auto}'+
  R+' #rlist .srow .r4-end.mk{background:rgba(242,201,76,.16)!important;color:#F7DE7A!important}'+
  R+' #rlist .srow .r4-end.md{background:rgba(95,200,175,.18)!important;color:#9CE5D2!important}'+
  R+' #rlist .srow .r4-bar u{background:#F2C94C}'+
  /* ── داخل السورة ── */
  P+' .rd-sban{border:1.5px solid rgba(242,201,76,.6)!important;border-image:none!important;border-radius:90px 90px 22px 22px!important;background:linear-gradient(180deg,#1B4A34,#0E3022)!important;box-shadow:inset 0 0 0 5px rgba(8,31,22,.55),inset 0 0 0 6px rgba(242,201,76,.22),0 10px 24px rgba(0,0,0,.35)!important}'+
  P+' .rd-sban .rhead h2{color:#F7DE7A!important;text-shadow:0 0 22px rgba(242,201,76,.45)}'+
  P+' .rd-sban .rd-meta{color:#E8DCAE!important;background:none!important;border-color:rgba(242,201,76,.71)!important}'+
  P+' .tag{background:rgba(242,201,76,.1)!important;color:#F7DE7A!important;border:1.5px solid rgba(242,201,76,.85)!important}'+
  P+' .tag[aria-pressed="true"]{background:#F2C94C!important;color:#1C1503!important}'+
  P+' .wird{background:linear-gradient(135deg,#1C4A34,#0F3022)!important;border:1.5px solid rgba(242,201,76,.85)!important;color:#FAF1CC!important}'+
  P+' .wird b{color:#F7DE7A}'+P+' .wird .muted{color:#E3DEB9!important}'+
  P+' .wird .pbar{background:rgba(0,0,0,.35)!important;overflow:hidden}'+
  P+' .wird .pbar i{background:linear-gradient(90deg,#F8DD76,#D5A52A)!important}'+
  P+' .bsm{color:#F7DE7A!important;text-align:center;text-shadow:0 0 22px rgba(242,201,76,.35)}'+
  P+'.r3s .ay,'+P+'.r3s .ay *{'+LIGHT+'}'+
  P+'.r3s .ay{background:linear-gradient(180deg,#FFF5D4,#F1DEA8)!important;border:1.5px solid #9E7D26!important;box-shadow:inset 0 0 0 4px rgba(154,116,16,.12),0 4px 0 #9A7A34,0 12px 20px rgba(0,0,0,.28)!important;color:#2A2008!important;margin:14px 0!important}'+
  P+'.r3s .ay.on{border:2.5px solid #F2C94C!important;background:linear-gradient(180deg,#FFFBE6,#F8E7B0)!important}'+
  P+'.r3s .ayt{color:#1F1703;text-align:center!important}'+
  P+'.r3s .ayt .no{display:inline-grid;place-items:center;vertical-align:middle;width:36px!important;height:36px!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0 6px;border:0!important;border-radius:0!important;background:linear-gradient(160deg,#F8DD76,#C9961F)!important;color:#1C1503!important;font:800 .8rem var(--display)!important;clip-path:'+CLIP+'}'+
  P+'.r3s .acts button{background:rgba(255,255,255,.55)!important;color:#3D2F08!important;border-color:#9E7D26!important}'+
  P+'.r3s .acts button[aria-pressed="true"]{background:#14594A!important;border-color:#14594A!important;color:#FFF3C4!important}'+
  P+'.r3s .acts .rd:not(.done){background:linear-gradient(180deg,#1F7A62,#12533F)!important;border-color:#12533F!important;color:#FFF3C4!important;box-shadow:0 3px 0 #0A2F23}'+
  P+'.r3s .acts .rd.done{background:#DCE8C6!important;color:#1F5130!important;border-color:#7FA862!important;opacity:1}'+
  P+'.r3s .tf{background:rgba(20,89,74,.08);border-radius:14px;color:#2A2008}'+
  P+'.r3s .fine{color:#9FAE93!important}'+
  P+'.r3s .btn.ghost{color:#F7DE7A!important;border-color:rgba(242,201,76,.9)!important;background:rgba(242,201,76,.08)!important}'+
  '.l55-bit{position:fixed;z-index:119;pointer-events:none;width:11px;height:11px;background:#F2C94C;clip-path:'+CLIP+'}'+
  '.l55-pre{opacity:0}'+
  '@media (prefers-reduced-motion:reduce){.l55-sparks{display:none}.l55-pre{opacity:1}}'+
  'html.rm .l55-sparks{display:none}html.rm .l55-pre{opacity:1}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

  var POP='cubic-bezier(.2,1.4,.4,1)',EASE='cubic-bezier(.2,.8,.2,1)';
  function anim(el,frames,o){if(!el)return null;o.fill=o.fill||'backwards';o.easing=o.easing||EASE;try{return el.animate(frames,o)}catch(e){return null}}

  /* ظهور العناصر عند وصول التمرير إليها */
  var io=null;
  if(window.IntersectionObserver)io=new IntersectionObserver(function(es){
    var k=0;es.forEach(function(en){
      if(!en.isIntersecting)return;var el=en.target;io.unobserve(el);el.classList.remove('l55-pre');
      anim(el,[{opacity:0,transform:'translateY(26px) scale(.95)'},{opacity:1,transform:'none'}],{duration:380,delay:Math.min(k++,6)*55});
    });
  },{rootMargin:'0px 0px 40px 0px'});
  function reveal(els){if(!io||off())return;[].forEach.call(els,function(el){el.classList.add('l55-pre');io.observe(el)})}

  /* المصحف المفتوح: يُبنى فوق زر «تابع من حيث توقفت» نفسه */
  var REHAL='<svg class="l55-rehal" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="l55w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9A6230"/><stop offset="1" stop-color="#4A2A10"/></linearGradient></defs>'+
    '<path d="M52 0H92L250 40H212Z" fill="url(#l55w)"/><path d="M248 0H208L50 40H88Z" fill="url(#l55w)"/><path d="M52 0H92L250 40M248 0H208L50 40" fill="none" stroke="rgba(242,201,76,.55)" stroke-width="1.5"/><circle cx="150" cy="20" r="7" fill="#F2C94C"/><circle cx="150" cy="20" r="3" fill="#6A3F1C"/></svg>';
  function book(b){
    if(!b||b.__l55)return;b.__l55=1;
    var s=+b.getAttribute('data-surah')||1,j=+b.getAttribute('data-jump')||0,name='';
    try{name=SN[s-1]}catch(e){}
    var label=(j?g3(['تابع من حيث توقفت','Continue reading','Reprendre']):g3(['ابدأ القراءة','Start reading','Commencer']));
    b.classList.add('l55');b.setAttribute('aria-label',label+' '+name+(j?' '+g3(['آية','verse','verset'])+' '+j:''));
    var sp='';[[-62,0],[-34,.5],[-12,1.1],[10,.2],[30,.8],[58,1.4],[0,1.7]].forEach(function(x){sp+='<u style="--dx:'+x[0]+'px;left:'+(x[0]*.5)+'px;animation-delay:'+(x[1]+.7)+'s"></u>'});
    b.innerHTML='<span class="l55-glow" aria-hidden="true"></span><span class="l55-book">'+
      '<span class="l55-pg l55-r"><small>'+esc(label)+'</small><b>'+esc(g3(['سورة ','',''])+name)+'</b></span>'+
      '<span class="l55-pg l55-l"><span class="l55-num">'+N(j||1)+'</span><small>'+esc(g3(['آية','verse','verset']))+'</small><span class="l55-go">'+esc(g3(['اقرأ الآن','Read now','Lire']))+'</span></span>'+
      '<span class="l55-flip" aria-hidden="true"></span><span class="l55-mark" aria-hidden="true"></span></span>'+REHAL+
      '<span class="l55-sparks" aria-hidden="true">'+sp+'</span>';
  }
  function flip(b,delay,dur){
    return anim(b.querySelector('.l55-flip'),[{opacity:1,transform:'rotateY(0deg)'},{opacity:1,transform:'rotateY(90deg)',offset:.5},{opacity:0,transform:'rotateY(165deg)'}],{duration:dur,delay:delay,easing:'ease-in-out',fill:'none'});
  }
  /* لمس المصحف: تُقلب الصفحة ثم تُفتح السورة */
  var go=false;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.rd-cont.l55');if(!b)return;
    if(go){go=false;return}
    if(off())return;
    e.stopPropagation();e.preventDefault();
    if(b.__busy)return;b.__busy=1;
    flip(b,0,420);
    setTimeout(function(){b.__busy=0;if(!b.isConnected)return;go=true;b.click()},360);
  },true);

  function entrance(sec){
    var h=sec.querySelector('.r5-head'),b=sec.querySelector('.rd-cont.l55');
    anim(h,[{opacity:0,transform:'translateY(-14px)'},{opacity:1,transform:'none'}],{duration:340});
    if(b){
      anim(b.querySelector('.l55-glow'),[{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'none'}],{duration:900,delay:250});
      anim(b.querySelector('.l55-rehal'),[{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:380,delay:60});
      anim(b.querySelector('.l55-book'),[{opacity:0,transform:'translateY(30px) scale(.9)'},{opacity:1,transform:'none'}],{duration:420,delay:120,easing:POP});
      anim(b.querySelector('.l55-r'),[{transform:'rotateY(-86deg)'},{transform:'none'}],{duration:620,delay:260,easing:POP});
      anim(b.querySelector('.l55-l'),[{transform:'rotateY(86deg)'},{transform:'none'}],{duration:620,delay:260,easing:POP});
      anim(b.querySelector('.l55-mark'),[{transform:'scaleY(0)'},{transform:'none'}],{duration:520,delay:760,easing:POP});
      flip(b,1350,800);
    }
    [].forEach.call(sec.querySelectorAll('.r5-tile'),function(el,i){
      anim(el,[{opacity:0,transform:'translateX('+(i%2?-46:46)+'px)'},{opacity:1,transform:'none'}],{duration:440,delay:420+i*110,easing:POP});
      anim(el.querySelector('.r6i'),[{transform:'scale(.2) rotate(-135deg)'},{transform:'none'}],{duration:560,delay:560+i*110,easing:POP});
    });
  }

  /* نجوم صغيرة تنتشر من زر «قرأتها»، وبطاقة الورد تتحدّث فورًا */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#page [data-rd]');if(!b||b.disabled||!docEl.classList.contains('lp55'))return;
    var r=b.getBoundingClientRect();
    var old=page.querySelector('.wird .pbar i'),ow=old?parseFloat(old.style.width)||0:0;
    setTimeout(function(){
      if(!b.classList.contains('done'))return;
      var card=page.querySelector('.wird');
      if(card){try{card.outerHTML=wirdCard()}catch(x){}
        var i=page.querySelector('.wird .pbar i'),nw=i?parseFloat(i.style.width)||0:0;
        if(i&&nw&&!off()){i.style.transformOrigin=docEl.dir==='rtl'?'right':'left';anim(i,[{transform:'scaleX('+Math.min(1,ow/nw)+')'},{transform:'none'}],{duration:500})}
      }
      if(off())return;
      var cx=r.left+r.width/2,cy=r.top+r.height/2;
      for(var k=0;k<8;k++){
        var d=document.createElement('i');d.className='l55-bit';d.style.left=(cx-5)+'px';d.style.top=(cy-5)+'px';document.body.appendChild(d);
        var g=k*Math.PI/4,q=anim(d,[{opacity:1,transform:'none'},{opacity:0,transform:'translate('+Math.cos(g)*58+'px,'+Math.sin(g)*44+'px) rotate(180deg) scale(.4)'}],{duration:620,fill:'forwards'});
        if(q)q.onfinish=(function(n){return function(){n.remove()}})(d);else d.remove();
      }
    },0);
  },true);

  function scan(){
    var list=page.querySelector('.rd2'),ay=page.querySelector('.ay'),had=page.querySelector('.hh-list'),silent=page.querySelector('.bk3');
    var loading=false;try{loading=!!RV.s&&page.children.length===1&&page.firstElementChild.tagName==='P'}catch(e){}
    var on=!silent&&!!(list||had||(ay&&page.querySelector('.rd-sban,.rhead'))&&page.classList.contains('r3s')||loading&&docEl.classList.contains('lp55'));
    docEl.classList.toggle('lp55',on);
    if(!on)return;
    if(list){
      book(list.querySelector('.rd-cont'));
      if(!list.__l55&&list.querySelector('.r5-tiles')){
        list.__l55=1;
        if(!off()){entrance(list);reveal(list.querySelectorAll('#rlist .srow'))}
      }
    }
    var first=page.querySelector('.ay');
    if(first&&!first.__l55&&page.querySelector('.rd-sban')){
      first.__l55=1;
      if(!off()){
        anim(page.querySelector('.rd-sban'),[{opacity:0,transform:'translateY(-30px) scale(.94)'},{opacity:1,transform:'none'}],{duration:440});
        anim(page.querySelector('.bsm'),[{opacity:0,transform:'scale(.8)'},{opacity:1,transform:'none'}],{duration:600,delay:220,easing:POP});
        reveal(page.querySelectorAll('.ay:not(.on)'));
      }
    }
    if(had&&!had.__l55){had.__l55=1;if(!off())reveal(had.children)}
  }
  new MutationObserver(function(){try{scan()}catch(e){}}).observe(page,{childList:true,subtree:true});
  scan();
})();
