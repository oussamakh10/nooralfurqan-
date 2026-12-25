/* ===== cele50: */
/* ===== cele50: بطاقة الإتمام (سورة، ختمة، حفظ …) بتصميم أجمل ===== */
(function(){
  if(window.__nfC50)return;window.__nfC50=1;
  var _c=window.celebrate;
  var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 7.4L22 9l-6 4.800L18 22l-6-4.400L6 22l2-8.200L2 9l7.400-.6z" fill="#FFE08A" stroke="#C58A12" stroke-width="1.200" stroke-linejoin="round"/></svg>';
  var SP=[[8,18,16,0],[88,12,12,.6],[14,60,10,1.1],[84,58,14,.3],[50,4,10,.9]];
  window.celebrate=function(title,msg,mood){
    var c=document.getElementById('cele');if(!c||!window.hoopoe)return _c&&_c(title,msg,mood);
    var m=String(msg||'').match(/(\d[\d,.٬]*)\s*حسنة/),
        chip=m?'<div class="c50chip">'+STAR+'<b>+'+m[1]+'</b><span>'+tt50(['حسنة','good deeds','bonnes actions'])+'</span></div>':'';
    var sp='';SP.forEach(function(s){sp+='<i class="c50sp" style="left:'+s[0]+'%;top:'+s[1]+'%;width:'+s[2]+'px;height:'+s[2]+'px;animation-delay:'+s[3]+'s">'+STAR+'</i>'});
    c.innerHTML='<div class="card c50" role="dialog" aria-modal="true"><div class="c50rays"></div>'+sp+
      '<div class="c50hp">'+hoopoe(mood||'cheer',132)+'</div>'+
      '<h2 class="c50h">'+title+'</h2>'+
      (msg&&!(m&&/^أضفت/.test(msg))?'<p class="c50m">'+msg+'</p>':'')+chip+
      '<button class="btn c50b" data-act="cclose">'+tt50(['ما شاء الله','Mashallah','Machallah'])+'</button></div>';
    c.hidden=false;
    try{confetti()}catch(e){}
  };
  function tt50(a){try{return g3(a)}catch(e){return a[0]}}
  var st=document.createElement('style');
  st.textContent=
   '#cele .card.c50{position:relative;overflow:hidden;padding:26px 22px 22px;border:0;border-radius:30px;text-align:center;background:linear-gradient(180deg,#15614F 0%,#0E3E34 42%,#0C2A24 100%);box-shadow:inset 0 0 0 2px #E2B94E,0 26px 60px rgba(0,0,0,.55);display:grid;justify-items:center;gap:12px}'+
   '.c50rays{position:absolute;left:50%;top:-40px;width:560px;height:560px;margin-left:-280px;background:repeating-conic-gradient(rgba(255,224,138,.17) 0 9deg,transparent 9deg 22deg);-webkit-mask-image:radial-gradient(circle,#000 6%,transparent 58%);mask-image:radial-gradient(circle,#000 6%,transparent 58%);pointer-events:none}'+
   '.c50>*:not(.c50rays):not(.c50sp){position:relative}'+
   '.c50sp{position:absolute;display:block;pointer-events:none;opacity:.9}.c50sp svg{width:100%;height:100%}'+
   '.c50hp{display:grid;place-items:center;filter:drop-shadow(0 10px 14px rgba(0,0,0,.35))}'+
   '.c50 .c50h{margin:0;font:800 1.7rem/1.4 var(--display);color:#FFE9A8;text-shadow:0 3px 12px rgba(0,0,0,.45)}'+
   '.c50 .c50m{margin:0;padding:11px 14px;border-radius:16px;background:rgba(255,255,255,.08);color:#E9E4C6;font-size:1rem;line-height:1.7}'+
   '.c50chip{display:inline-flex;align-items:center;gap:7px;padding:8px 18px;border-radius:99px;background:linear-gradient(180deg,#FFE08A,#E2B531);color:#3B2A07;font:800 1.1rem var(--display);box-shadow:0 3px 0 #9B7410}.c50chip svg{width:22px;height:22px}.c50chip b{direction:ltr}.c50chip span{font-size:.95rem}'+
   '.c50 .c50b{width:100%;margin-top:6px;font-size:1.1rem}'+
   '@media (prefers-reduced-motion:no-preference){'+
   '#cele .card.c50{animation:c50pop .5s cubic-bezier(.2,.9,.3,1.25) both}@keyframes c50pop{from{opacity:0;transform:translateY(30px) scale(.82)}to{opacity:1;transform:none}}'+
   '.c50rays{animation:c50rot 30s linear infinite}@keyframes c50rot{to{transform:rotate(360deg)}}'+
   '.c50hp{animation:c50hop .8s .25s cubic-bezier(.3,.7,.4,1) both}@keyframes c50hop{0%{transform:scale(.4) translateY(30px);opacity:0}55%{transform:scale(1.1) translateY(-14px);opacity:1}100%{transform:none;opacity:1}}'+
   '.c50sp{animation:c50tw 1.8s ease-in-out infinite alternate}@keyframes c50tw{from{transform:scale(.5) rotate(0);opacity:.35}to{transform:scale(1.15) rotate(25deg);opacity:1}}'+
   '.c50h,.c50m,.c50chip,.c50b{animation:c50up .45s ease-out both}.c50h{animation-delay:.5s}.c50m{animation-delay:.62s}.c50chip{animation-delay:.74s}.c50b{animation-delay:.86s}@keyframes c50up{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'+
   '}';
  document.head.appendChild(st);
})();
