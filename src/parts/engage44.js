/* 44: التفاعل على طريقة دولينجو — هدف يومي بحلقة، شاشات احتفال بعد الدرس (الهدف، السلسلة، المعالم)، هدية العودة بعد الغياب، إشعارات للغياب الطويل */
(function(){
  if(window.__nfE44)return;window.__nfE44=1;
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function ready(){return S.prof&&S.prof.done}
  function goal(){var m=+(S.prof&&S.prof.mins)||10;return m<=5?30:m<=10?50:m<=15?80:110}
  function xpToday(){return (S.xpd&&S.xpd[today()])||0}
  function lastActive(){
    var best=null,t=today();
    Object.keys(S.days||{}).forEach(function(k){if(S.days[k]&&/^\d{4}-\d\d-\d\d$/.test(k)&&k<=t&&(!best||k>best))best=k});
    if(!best)return null;var p=best.split('-');return new Date(+p[0],+p[1]-1,+p[2]);
  }
  function gapDays(){var l=lastActive();if(!l)return 0;var n=new Date();return Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-l)/864e5)}
  var FL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4-3 6-3 10a4 4 0 0 0 8 0c0-2-1-3-1-5 3 2 5 5 5 8a9 9 0 0 1-18 0c0-5 4-7 5-10 .6 1 1.500 1.500 2 3 .7-1.800.6-4.500 2-6z" fill="currentColor"/></svg>';

  /* ---------- الأنماط ---------- */
  var st=document.createElement('style');st.id='e44css';
  st.textContent=
    '.e44c{display:flex;align-items:center;gap:14px;margin:12px 0;padding:14px 16px;border-radius:22px;background:var(--surface,#fff);border:2px solid rgba(42,127,115,.28);box-shadow:0 3px 0 rgba(42,127,115,.18)}'+
    '.e44r{position:relative;flex:none;width:62px;height:62px}.e44r svg{display:block;width:100%;height:100%}.e44r .tr{stroke:rgba(42,127,115,.18)}.e44r .pg{stroke:#2A7F73;transition:stroke-dashoffset .8s ease}.e44c.ok .pg{stroke:#D8A93B}'+
    '.e44r b{position:absolute;inset:0;display:grid;place-items:center;font:800 .95em var(--display);color:#1F5148}.e44c.ok .e44r b{color:#B8860B}'+
    '.e44t{flex:1;min-width:0}.e44t b{display:block;font:800 1.05rem var(--display)}.e44t small{display:block;font:600 .85rem/1.6 var(--text);opacity:.85}'+
    '.e44s{display:flex;align-items:center;gap:6px;margin-top:4px;font:700 .82rem/1.5 var(--text);color:#C2652A}.e44s svg{flex:none;width:16px;height:16px}.e44c.ok .e44s{color:#2A7F73}'+
    '.e44sc{gap:6px}.e44fl{width:120px;height:120px;color:#E8782A;filter:drop-shadow(0 6px 14px rgba(232,120,42,.35));animation:e44f 1.6s ease-in-out infinite;transform-origin:50% 90%}.e44fl svg{width:100%;height:100%}'+
    '@keyframes e44f{0%,100%{transform:scale(1) rotate(0)}30%{transform:scale(1.07) rotate(-3deg)}60%{transform:scale(.97) rotate(2deg)}}'+
    '.e44n{font:900 4rem/1 var(--display);color:#E8782A;margin-top:-6px}.e44w{display:flex;justify-content:center;gap:8px;margin:14px 0 6px;direction:rtl}'+
    '.e44d{display:grid;justify-items:center;gap:4px;font:700 .75rem var(--text);opacity:.9}.e44d i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:2px solid rgba(42,127,115,.3);font-style:normal;font-weight:800;color:transparent}'+
    '.e44d.on i{background:#2A7F73;border-color:#2A7F73;color:#fff}.e44d.td i{border-color:#E8782A;box-shadow:0 0 0 4px rgba(232,120,42,.2)}.e44d.td.on i{background:#E8782A;border-color:#E8782A}'+
    '.e44gift{margin:10px auto 0;display:inline-block;padding:8px 16px;border-radius:99px;background:#FFF3D1;color:#5A4410;font:800 .9rem var(--text)}'+
    '.e44bg{position:fixed;inset:0;z-index:2600;display:grid;place-items:center;padding:20px;background:rgba(10,20,18,.78)}.e44m{width:min(420px,100%);padding:22px 20px;border-radius:26px;background:var(--surface,#fff);color:inherit;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.35)}.e44m h3{margin:6px 0;font:800 1.3rem var(--display)}.e44m p{margin:0 0 14px;font:600 .95rem/1.8 var(--text);opacity:.9}.e44m .btn{width:100%;margin-top:8px;min-height:48px}'+
    '@media (prefers-reduced-motion:reduce){.e44fl{animation:none}.e44r .pg{transition:none}}';
  document.head.appendChild(st);

  /* ---------- 1) هدف اليوم على الرئيسية ---------- */
  function ring(p,txt){
    var C=2*Math.PI*26;
    return '<div class="e44r"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="tr" cx="32" cy="32" r="26" fill="none" stroke-width="7"/><circle class="pg" cx="32" cy="32" r="26" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-Math.min(1,p))).toFixed(1)+'" transform="rotate(-90 32 32)"/></svg><b>'+txt+'</b></div>';
  }
  function paintCard(){
    try{
      if(!ready())return;
      var host=document.querySelector('#page .hm-hero');if(!host||!host.parentNode)return;
      var old=document.getElementById('e44card');
      var g=goal(),x=xpToday(),ok=x>=g,n=streak(),done=!!S.days[today()];
      var line=ok?tt(['أنجزت هدف اليوم، أحسنت!','Daily goal done, well done!','Objectif du jour atteint, bravo !']):
        (n>0&&!done?tt(['سلسلتك '+n+' يوم، درس واحد يحفظها','Your '+n+'-day streak: one lesson keeps it','Votre série de '+n+' jours : une leçon la garde']):
        tt(['بقي '+(g-x)+' نقطة لهدف اليوم','Only '+(g-x)+' points to today’s goal','Plus que '+(g-x)+' points pour l’objectif du jour']));
      var html=ring(x/g,ok?'★':String(Math.round(Math.min(1,x/g)*100))+'%')+'<div class="e44t"><b>'+tt(['هدف اليوم','Today’s goal','Objectif du jour'])+'</b><small>'+x+' / '+g+' '+tt(['نقطة','points','points'])+'</small><div class="e44s">'+(ok?'':FL)+'<span>'+line+'</span></div></div>';
      if(old){if(old.dataset.k===x+':'+g+':'+n+done)return;old.className='e44c'+(ok?' ok':'');old.dataset.k=x+':'+g+':'+n+done;old.innerHTML=html;return}
      var d=document.createElement('div');d.id='e44card';d.className='e44c'+(ok?' ok':'');d.dataset.k=x+':'+g+':'+n+done;d.innerHTML=html;
      host.parentNode.insertBefore(d,host.nextSibling);
    }catch(e){}
  }
  var _rp=renderPage;
  renderPage=function(){var r=_rp.apply(this,arguments);paintCard();return r};
  var rq=0;new MutationObserver(function(){if(rq)return;rq=requestAnimationFrame(function(){rq=0;if(!document.getElementById('e44card'))paintCard()})}).observe(document.body,{childList:true,subtree:true});

  /* ---------- 2) احتفال بلوغ هدف اليوم وهدايا المعالم (بعد شاشة السلسلة الموجودة) ---------- */
  var MS=[3,7,14,30,50,100,200,365];
  function celebrate(goalHit,ms,gift){
    var d=document.createElement('div');d.id='e44ov';d.className='e44bg';d.style.zIndex=9800;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
    var h='<div class="e44m"><div class="mas" style="display:grid;place-items:center">'+hoopoe('cheer',80)+'</div>';
    if(goalHit)h+=ring(1,'★').replace('class="e44r"','class="e44r" style="width:110px;height:110px;margin:6px auto;font-size:2rem"')+'<h3>'+tt(['أنجزت هدفك اليومي!','You reached your daily goal!','Objectif quotidien atteint !'])+'</h3><p>'+xpToday()+' / '+goal()+' '+tt(['نقطة اليوم','points today','points aujourd’hui'])+'</p>';
    if(ms)h+='<h3>'+tt([ms+' أيام متتالية، ما شاء الله','A '+ms+'-day streak, masha’Allah','Série de '+ms+' jours, masha’Allah'])+'</h3><p><span class="e44gift">'+tt(['هدية الإنجاز','Milestone gift','Cadeau d’étape'])+' +'+gift+'</span></p>';
    h+='<button class="btn" id="e44ok">'+tt(['متابعة','Continue','Continuer'])+'</button></div>';
    d.innerHTML=h;document.body.appendChild(d);
    try{SND.win();confetti()}catch(e){}
    var ok=document.getElementById('e44ok');
    function close(){d.remove();try{SND.tap();paintCard()}catch(e){}}
    ok.onclick=close;d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
    setTimeout(function(){try{ok.focus()}catch(e){}},50);
  }
  function whenFree(fn,tries){
    tries=tries||0;
    if(document.getElementById('c22')||document.getElementById('e44ov')||!document.querySelector('#lesson .rs,#lesson .center')){if(tries<60)setTimeout(function(){whenFree(fn,tries+1)},500);return}
    fn();
  }
  var _fl=finishLesson;
  finishLesson=function(){
    var was=!!S.days[today()],x0=xpToday(),g=goal();
    var r=_fl.apply(this,arguments);
    try{
      var goalHit=x0<g&&xpToday()>=g,ms=0,gift=0;
      if(!was){
        var n=streak();S.e44m=S.e44m||{};
        if(MS.indexOf(n)>=0&&!S.e44m[n]){S.e44m[n]=1;ms=n;gift=n>=30?50:n>=14?30:20;addXP(gift);try{save()}catch(e){}}
      }
      if(goalHit||ms)setTimeout(function(){whenFree(function(){celebrate(goalHit,ms,gift)})},2200);
      setTimeout(schedule,2500);
    }catch(e){}
    return r;
  };

  /* ---------- 3) هدية العودة بعد الغياب ---------- */
  function comeback(){
    try{
      if(!ready()||document.getElementById('e44cb'))return;
      var gap=gapDays();if(gap<3||S.e44cb===today())return;
      if(document.querySelector('#lesson.on,.lesson.on'))return;
      var big=gap>=7,gift=big?40:20;
      var d=document.createElement('div');d.id='e44cb';d.className='e44bg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
      d.innerHTML='<div class="e44m"><div class="mas" style="display:grid;place-items:center">'+hoopoe('happy',96)+'</div><h3>'+tt(['اشتقنا إليك!','We missed you!','Vous nous avez manqué !'])+'</h3><p>'+
        tt(['غبتَ '+gap+' أيام، والباب مفتوح دائمًا. هذه هدية صغيرة لتبدأ من جديد'+(big?' مع قلوب كاملة':''),'You were away '+gap+' days, the door is always open. Here is a small gift to start again'+(big?' with full hearts':''),'Vous étiez absent '+gap+' jours, la porte est toujours ouverte. Voici un petit cadeau pour reprendre'+(big?' avec des cœurs pleins':'')])+'</p><button class="btn" id="e44go">'+tt(['استلم +'+gift+' نقطة','Claim +'+gift+' points','Recevoir +'+gift+' points'])+'</button></div>';
      document.body.appendChild(d);
      document.getElementById('e44go').onclick=function(){
        S.e44cb=today();addXP(gift);if(big){try{S.hp=5;S.hpt=Date.now()}catch(e){}}
        try{save();SND.win();confetti();renderTop();paintCard()}catch(e){}
        d.remove();
      };
      d.addEventListener('click',function(ev){if(ev.target===d){S.e44cb=today();try{save()}catch(e){}d.remove()}});
      setTimeout(function(){var b=document.getElementById('e44go');b&&b.focus()},50);
    }catch(e){}
  }
  setTimeout(comeback,3000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(comeback,1200)});

  /* ---------- 4) إشعارات: تنبيه المساء للسلسلة، وللغياب الطويل (أندرويد، لمن فعّل التذكير) ---------- */
  var LNp=function(){return window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications};
  function schedule(){
    try{
      var LN=LNp();if(!LN||!ready())return;
      var ids=[905,910,911,912];
      LN.cancel({notifications:ids.map(function(i){return {id:i}})}).catch(function(){}).then(function(){
        if(!S.rem)return;
        return LN.checkPermissions().then(function(p){
          if(p.display!=='granted')return;
          var hm=String(S.rem).split(':'),h=+hm[0]||20,m=+hm[1]||0,n=streak(),now=Date.now(),list=[];
          if(n>=3&&!S.days[today()]){
            var at=new Date();at.setHours(21,30,0,0);
            if(at.getTime()>now+5000)list.push({id:905,title:tt(['سلسلتك في خطر 🔥','Your streak is at risk 🔥','Votre série est en danger 🔥']),body:tt(['سلسلة '+n+' يومًا تنتظر درسًا صغيرًا قبل منتصف الليل','Your '+n+'-day streak needs a small lesson before midnight','Votre série de '+n+' jours attend une petite leçon avant minuit']),schedule:{at:at}});
          }
          var l=lastActive();
          if(l){
            [[7,910,['اشتقنا إليك 💚','We miss you 💚','Vous nous manquez 💚'],['مرّ أسبوع، درس صغير يعيدك إلى الطريق','It has been a week, a small lesson brings you back','Une semaine déjà, une petite leçon vous remet sur la voie']],
             [14,911,['الهدهد ينتظرك 🦜','The Hoopoe is waiting 🦜','Le Hudhud vous attend 🦜'],['آيات جديدة تنتظرك، ونبدأ من حيث توقفت','New verses await, we start where you stopped','De nouveaux versets vous attendent, on reprend où vous vous êtes arrêté']],
             [30,912,['الباب مفتوح دائمًا 🌙','The door is always open 🌙','La porte est toujours ouverte 🌙'],['خمس دقائق من النور تكفي لتعود','Five minutes of light is enough to return','Cinq minutes de lumière suffisent pour revenir']]
            ].forEach(function(r){
              var at=new Date(l.getFullYear(),l.getMonth(),l.getDate()+r[0],h,m,0);
              if(at.getTime()>now+5000)list.push({id:r[1],title:tt(r[2]),body:tt(r[3]),schedule:{at:at}});
            });
          }
          if(list.length)return LN.schedule({notifications:list});
        });
      }).catch(function(){});
    }catch(e){}
  }
  window.nfSched2=schedule;setTimeout(schedule,8000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)setTimeout(schedule,1800)});
})();
