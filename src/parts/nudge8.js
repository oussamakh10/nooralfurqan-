/* سؤال التذكير: مرة واحدة بعد إتمام أول درس (نُقل من التعريف) */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var TIMES=[['07:00',['صباحًا · 7:00','Morning · 7:00','Matin · 7h00']],['13:00',['ظهرًا · 1:00','Noon · 1:00 pm','Midi · 13h00']],['17:00',['بعد العصر · 5:00','Afternoon · 5:00 pm','Après-midi · 17h00']],['20:00',['مساءً · 8:00','Evening · 8:00 pm','Soir · 20h00']]];
  var st=document.createElement('style');
  st.textContent='#nudgeRem{position:fixed;inset:0;z-index:80;display:flex;align-items:flex-end;justify-content:center;background:rgba(3,16,11,.66);animation:nrf .25s both}'+
    '#nudgeRem .nr-c{width:100%;max-width:520px;max-height:92vh;overflow:auto;padding:18px 18px max(16px,env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:linear-gradient(180deg,#14402D,#0B261A);border-top:2px solid #E9C25A;color:#FAF1CC;text-align:center;animation:nru .32s cubic-bezier(.2,.9,.3,1) both}'+
    '#nudgeRem h2{margin:8px 0 4px;font-size:1.3rem;line-height:1.6;color:#F7DE7A}#nudgeRem p{margin:0 0 12px;line-height:1.7;color:#D6E3C6}'+
    '#nudgeRem .nr-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
    '#nudgeRem button{min-height:54px;border-radius:16px;font:inherit;font-weight:800;cursor:pointer;background:#14402D;border:1.5px solid rgba(242,201,76,.85);border-bottom-width:4px;color:#FAF1CC}'+
    '#nudgeRem button:active{transform:translateY(2px);border-bottom-width:2px}'+
    '#nudgeRem .nr-no{width:100%;margin-top:10px;background:transparent;color:#F7DE7A}'+
    '@keyframes nrf{from{opacity:0}}@keyframes nru{from{transform:translateY(40px);opacity:0}}'+
    '@media (prefers-reduced-motion:reduce){#nudgeRem,#nudgeRem .nr-c{animation:none}}';
  document.head.appendChild(st);

  var lesson=document.getElementById('lesson'),cele=document.getElementById('cele'),was=false,T=0;
  function busy(){return (lesson&&!lesson.hidden)||(cele&&!cele.hidden)||document.getElementById('adhov')}
  function show(){
    if(S.rem||S.remAsk||busy()||document.getElementById('nudgeRem'))return;
    was=false;
    var bird='';try{bird=hoopoe('happy',86)}catch(e){}
    var d=document.createElement('div');d.id='nudgeRem';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
    var title=S.kids?tt(['أتريد أن أذكّرك كل يوم؟','Shall I remind you every day?','Voulez-vous un rappel chaque jour ?']):tt(['أحسنت في أول درس! متى أذكّرك؟','Great first lesson! When shall I remind you?','Belle première leçon ! Quand vous rappeler ?']);
    d.setAttribute('aria-label',title);
    d.innerHTML='<div class="nr-c">'+bird+'<h2>'+esc(title)+'</h2><p>'+esc(tt(['إشعار لطيف واحد في اليوم. يمكنك تغيير وقته من الإعدادات.','One gentle notification a day. You can change the time in Settings.','Une notification douce par jour. Heure modifiable dans les réglages.']))+'</p>'+
      '<div class="nr-g">'+TIMES.map(function(x){return '<button data-nr="'+x[0]+'">'+esc(tt(x[1]))+'</button>'}).join('')+'</div>'+
      '<button class="nr-no" data-nr="none">'+esc(tt(['لا، شكرًا','No, thanks','Non, merci']))+'</button></div>';
    document.body.appendChild(d);
  }
  function check(){
    if(S.rem||S.remAsk)return;
    if(lesson&&!lesson.hidden){was=true;return}
    if(was&&Object.keys(S.done||{}).length){clearTimeout(T);T=setTimeout(show,900)}
  }
  if(window.MutationObserver){
    var mo=new MutationObserver(check);
    if(lesson)mo.observe(lesson,{attributes:true,attributeFilter:['hidden']});
    if(cele)mo.observe(cele,{attributes:true,attributeFilter:['hidden']});
    mo.observe(document.body,{childList:true}); /* إغلاق نافذة الأذان */
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-nr]');if(!b)return;
    var v=b.dataset.nr;S.remAsk=1;
    if(v!=='none'){S.rem=v;S.remd=null;
      try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(function(){})}catch(_){}
      setTimeout(function(){try{window.nfSched&&window.nfSched()}catch(_){}},1200);
      try{toast(tt(['تم تفعيل التذكير','Reminder set','Rappel activé']))}catch(_){}
    }
    save();var n=document.getElementById('nudgeRem');if(n)n.remove();
  });
})();
