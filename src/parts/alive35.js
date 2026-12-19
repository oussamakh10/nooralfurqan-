/* ===== alive35: هدهد أحيا — عيناه تتبعان إصبعك، يقفز ويتكلم عند اللمس، ويتلفّت من حين لآخر ===== */
(function(){
  if(window.__nfA35)return;window.__nfA35=1;
  var RM=false;try{RM=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
  var PH=[['أحسنت يا بطل!','Well done, champ!','Bravo, champion !'],['هيّا نتعلّم شيئًا جديدًا','Let\'s learn something new','Apprenons du nouveau'],['بسم الله نبدأ','Bismillah, let\'s begin','Bismillah, on commence'],['أنا فخور بك','I\'m proud of you','Je suis fier de toi'],['لا تنسَ أذكارك اليوم','Don\'t forget your adhkar','N\'oublie pas tes adhkar'],['خطوة صغيرة كل يوم تكفي','A small step every day is enough','Un petit pas chaque jour suffit'],['اضغط عليّ مجددًا!','Tap me again!','Touche-moi encore !']];
  var pi=0;
  var css=
   '.hp circle[fill="var(--hp-dark)"],.hp circle[fill="#fff"][r="2.500"]{transition:transform .25s ease-out}'+
   '.hp-big circle[fill="var(--hp-dark)"],.hp-big circle[fill="#fff"][r="2.500"]{transform:translate(var(--px,0px),var(--py,0px))}'+
   '.hp-big{cursor:pointer;-webkit-tap-highlight-color:transparent}'+
   '@media (prefers-reduced-motion:no-preference){'+
   '.hp-tap{animation:hptap .65s cubic-bezier(.3,1.5,.5,1)!important}.hp-tap .crest{animation:wig .3s ease-in-out 3!important}'+
   '.hp-look{animation:hplook 1.8s ease-in-out!important}'+
   '@keyframes hptap{0%{transform:translateY(0) scale(1)}30%{transform:translateY(-14px) scale(1.06,.94)}60%{transform:translateY(0) scale(.96,1.05)}100%{transform:none}}'+
   '@keyframes hplook{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}60%{transform:rotate(6deg)}}}'+
   '.hpb{position:fixed;z-index:9000;max-width:210px;padding:8px 14px;border-radius:16px;background:#FFF8E1;color:#3A2A08;border:2px solid #E2B03C;font:800 .92rem/1.5 var(--text);box-shadow:0 6px 16px rgba(0,0,0,.25);pointer-events:none;opacity:0;transform:translate(-50%,6px) scale(.9);transition:opacity .2s,transform .25s cubic-bezier(.3,1.5,.5,1)}'+
   '.hpb.on{opacity:1;transform:translate(-50%,0) scale(1)}.hpb:after{content:"";position:absolute;bottom:-8px;left:50%;margin-left:-7px;width:12px;height:12px;background:#FFF8E1;border-right:2px solid #E2B03C;border-bottom:2px solid #E2B03C;transform:rotate(45deg)}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function mark(){[].forEach.call(document.querySelectorAll('svg.hp'),function(s){if(s.getAttribute('data-a35'))return;s.setAttribute('data-a35','1');var w=parseFloat(s.getAttribute('width'))||0;if(w>=56)s.classList.add('hp-big')})}
  var raf=0;
  function look(x,y){
    [].forEach.call(document.querySelectorAll('svg.hp-big'),function(s){
      var r=s.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
      var dx=x-(r.left+r.width/2),dy=y-(r.top+r.height*.45),d=Math.hypot(dx,dy)||1,k=Math.min(1,d/160)*3.2;
      s.style.setProperty('--px',(dx/d*k).toFixed(2)+'px');s.style.setProperty('--py',(dy/d*k*.8).toFixed(2)+'px');
    });
  }
  function pt(e){var t=(e.touches&&e.touches[0])||e;if(raf)return;raf=requestAnimationFrame(function(){raf=0;look(t.clientX,t.clientY)})}
  addEventListener('pointermove',pt,{passive:true});addEventListener('touchstart',pt,{passive:true});addEventListener('pointerdown',pt,{passive:true});
  var bub=null,bt=0;
  function say(s){
    if(!bub){bub=document.createElement('div');bub.className='hpb';bub.setAttribute('role','status');document.body.appendChild(bub)}
    var r=s.getBoundingClientRect(),t=PH[pi++%PH.length];bub.textContent=(window.g3?g3(t):t[0]);
    bub.style.left=Math.min(innerWidth-110,Math.max(110,r.left+r.width/2))+'px';bub.style.top=Math.max(8,r.top-52)+'px';
    bub.classList.add('on');clearTimeout(bt);bt=setTimeout(function(){bub.classList.remove('on')},2400);
  }
  addEventListener('scroll',function(){if(bub&&bub.classList.contains('on')){bub.classList.remove('on');clearTimeout(bt)}},{passive:true,capture:true});
  document.addEventListener('click',function(e){
    var s=e.target.closest&&e.target.closest('svg.hp-big');if(!s)return;
    try{SND.tap&&SND.tap()}catch(x){}
    if(!RM){s.classList.remove('hp-tap');void s.getBoundingClientRect();s.classList.add('hp-tap');setTimeout(function(){s.classList.remove('hp-tap')},700)}
    say(s);
  });
  /* تلفّت عفوي كل 9–15 ثانية */
  (function idle(){setTimeout(function(){
    try{if(!RM&&!document.hidden){var l=[].filter.call(document.querySelectorAll('svg.hp-big'),function(s){var r=s.getBoundingClientRect();return r.width&&r.top>=0&&r.bottom<=innerHeight});
      if(l.length){var s=l[0];s.classList.add('hp-look');setTimeout(function(){s.classList.remove('hp-look')},1900)}}}catch(e){}
    idle()},9000+Math.random()*6000)})();
  var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;mark()})}).observe(document.body,{childList:true,subtree:true});mark();
})();
