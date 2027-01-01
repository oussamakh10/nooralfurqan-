/* ===== settings34: إعدادات أرقى (بطاقات بأيقونات وترويسة) + إخفاء تحدي الوقت والأصدقاء والمتصدرين ===== */
(function(){
  if(window.__nfS34)return;window.__nfS34=1;
  var ICS=[
   '<path d="M12 3a9 9 0 1 0 0 18c1.700 0 2-1.200 1.300-2.200-.7-1 0-2.300 1.300-2.300H17a4 4 0 0 0 4-4c0-5-4-9.500-9-9.500z"/><circle cx="7.500" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.500" r="1"/>',
   '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>',
   '<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 23H20v-5"/>',
   '<path d="M20 14.500A8 8 0 1 1 9.500 4 6.500 6.500 0 0 0 20 14.500z"/>',
   '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.400 3.600-7 8-7s8 2.600 8 7"/>',
   '<circle cx="12" cy="12" r="9"/><path d="M12 11v6"/><circle cx="12" cy="7.500" r=".6" fill="currentColor"/>'];
  var COL=['#2A7F73','#BF9334','#5B7FB0','#7B62A8','#B5603A','#4C8D5A'];
  var css=
   '#cele .setcard{padding:0!important;overflow:auto;border-radius:26px}'+
   '#cele .setcard .sethd{position:relative;display:flex;align-items:center;gap:12px;margin:0;padding:16px 16px 18px;background:linear-gradient(135deg,#1F5F55,#2F8A7C);border-radius:26px 26px 22px 22px;color:#FFF3D6}'+
   '#cele .setcard .sethd svg{width:60px;height:60px;flex:none;border-radius:50%;background:rgba(255,255,255,.14);padding:4px}'+
   '#cele .setcard .sethd h2{margin:0;font:800 1.4rem var(--display);color:#FFE9A8}#cele .setcard .sethd small{display:block;margin-top:2px;font:700 .95rem var(--text);color:#F4E7B8;opacity:1}'+
   '.st34{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.st34 span{padding:3px 10px;border-radius:99px;background:rgba(255,255,255,.16);font:700 .78rem var(--text);color:#FFF3D6}'+
   '#cele .setcard .langrow{display:flex;justify-content:center;margin:14px 14px 6px}#cele .setcard .langrow>*{max-width:100%}'+
   '#cele .setcard .sg{margin:10px 14px!important;border:1.5px solid color-mix(in srgb,var(--line) 80%,transparent)!important;border-radius:20px!important;background:var(--surface,#fff)!important;overflow:hidden;box-shadow:0 2px 6px rgba(60,50,10,.06)}'+
   '#cele .setcard .sg[open]{border-color:color-mix(in srgb,var(--c34,#2A7F73) 55%,transparent)!important}'+
   '#cele .setcard .sg summary{padding:12px 14px;gap:12px;font:800 1.05rem var(--display)}'+
   '#cele .setcard .sg summary .ic{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;font-size:0;color:var(--c34,#2A7F73);background:color-mix(in srgb,var(--c34,#2A7F73) 16%,transparent)}'+
   '#cele .setcard .sg summary .ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'+
   '#cele .setcard .sgb{padding:2px 14px 12px;border-top:1.5px dashed color-mix(in srgb,var(--line) 70%,transparent)}'+
   '#cele .setcard .setfoot .btn{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;box-shadow:0 4px 0 #9B7410!important;border:0!important}'+
   '#cele .setcard .setfoot{position:sticky;bottom:0;padding:12px 14px calc(12px + env(safe-area-inset-bottom,0px));background:linear-gradient(0deg,var(--surface,#fff) 70%,transparent)}'+
   /* إخفاء: تحدي الوقت، تحدي الأصدقاء، المتصدرون */
   '.ln-tool[data-tm],.ln-tool.k-timer,.gsm{display:none!important}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function dec(){
    var c=document.querySelector('#cele .setcard');
    if(c&&!c.getAttribute('data-s34')){
      c.setAttribute('data-s34','1');
      [].forEach.call(c.querySelectorAll('.sg'),function(d,i){
        d.style.setProperty('--c34',COL[i%COL.length]);var ic=d.querySelector('summary .ic');
        if(ic)ic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICS[i%ICS.length]+'</svg>';
      });
      var hd=c.querySelector('.sethd>div');
      if(hd&&!hd.querySelector('.st34')){
        var t='',s=0;try{t=(window.nfTitle&&nfTitle())||''}catch(e){}try{s=streak()}catch(e){}
        var h='<div class="st34">'+(t?'<span>'+esc(t)+'</span>':'')+'<span>'+g3(['سلسلة','Streak','Série'])+' '+N(s)+'</span><span>'+N(S.xp||0)+' '+g3(['نقطة','pts','pts'])+'</span></div>';
        hd.insertAdjacentHTML('beforeend',h);
      }
    }
    /* المتصدرون والدائرة */
    [].forEach.call(document.querySelectorAll('#board,#circ'),function(e){var s=e.closest('section,.card,.sec');if(s&&s.id!=='page'){var h=s.previousElementSibling;e.style.display='none';if(h&&/^H[23]$/.test(h.tagName))h.style.display='none';if(s.querySelector('#board')&&s.querySelector('#circ'))s.style.display='none'}else{e.style.display='none';var p=e.previousElementSibling;if(p&&/^H[23]$/.test(p.tagName))p.style.display='none'}});
    /* غرفة الصديق في التحدي */
    [].forEach.call(document.querySelectorAll('#lesson h3.gh3'),function(h){
      if(/مع صديق|With a friend|Avec un ami/.test(h.textContent)){var n=h.nextElementSibling;while(n){var m=n.nextElementSibling;n.style.display='none';n=m}h.style.display='none'}
    });
  }
  var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{dec()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
