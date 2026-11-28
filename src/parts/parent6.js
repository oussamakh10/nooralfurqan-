/* 19: ركن الوالدين — قفل رقمي محلي + تقرير أسبوعي (وقت، دقة، نقاط ضعف) + حدّ يومي للاستخدام */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function hp(s){var h=5381;s=String(s)+'nf';for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
  var buf='',mode='';
  window.__nfHp=hp;
  function mins(y){return Math.round(((S.tu||{})[y]||0)/60)}
  function days7(){var a=[],d=new Date();for(var i=6;i>=0;i--){var x=new Date();x.setDate(d.getDate()-i);var y=ymd(x);a.push({y:y,xp:S.xpd[y]||0,on:!!S.days[y],m:mins(y)})}return a}
  function report(){
    var d=days7(),act=d.filter(function(x){return x.on}).length,xp=d.reduce(function(a,x){return a+x.xp},0),acc=S.q?Math.round((S.qc||0)/S.q*100):0;
    var weak=[];try{Object.keys(S.ua||{}).forEach(function(k){var a=S.ua[k];if(a&&a[1]>=5&&DATA[k])weak.push({t:DATA[k].title,p:Math.round(a[0]/a[1]*100),n:a[1]})});weak.sort(function(a,b){return a.p-b.p});weak=weak.filter(function(x){return x.p<85}).slice(0,3)}catch(e){}
    return {d:d,act:act,xp:xp,acc:acc,lessons:doneN(),streak:streak(),mins:d.reduce(function(a,x){return a+x.m},0),weak:weak};
  }
  function text(r){
    return tt(['تقرير الأسبوع في «نور الفرقان»','Weekly report — Nur al-Furqan','Rapport hebdomadaire — Nur al-Furqan'])+'\n'+
     tt(['أيام النشاط','Active days','Jours actifs'])+': '+r.act+'/7\n'+tt(['الدقائق','Minutes','Minutes'])+': '+r.mins+'\n'+tt(['النقاط','Points','Points'])+': '+r.xp+'\n'+tt(['الدروس المكتملة','Lessons done','Leçons terminées'])+': '+r.lessons+'\n'+tt(['نسبة الإجابات الصحيحة','Correct answers','Réponses correctes'])+': '+r.acc+'%\n'+tt(['أيام متتالية','Streak','Série'])+': '+r.streak;
  }
  function pad4(){var h='<div class="center"><div class="mas">'+hoopoe('think',70)+'</div><h2>'+esc(tt(['ركن الوالدين','Parents’ corner','Espace parents']))+'</h2><p class="muted">'+esc(mode==='set'?tt(['اختر رمزًا من 4 أرقام','Choose a 4-digit code','Choisissez un code à 4 chiffres']):tt(['أدخل الرمز','Enter the code','Entrez le code']))+'</p><div style="font-size:2rem;letter-spacing:.5em;direction:ltr;min-height:2.4rem" aria-live="polite">'+'●'.repeat(buf.length)+'○'.repeat(4-buf.length)+'</div><div style="display:grid;grid-template-columns:repeat(3,64px);gap:10px;justify-content:center;direction:ltr;margin-top:10px">';
    [1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].forEach(function(k){h+='<button class="tag" style="height:56px;font-size:1.3rem" data-act="par-k" data-k="'+k+'">'+k+'</button>'});
    return h+'</div></div>'}
  function shell(inner){return '<div class="ltop"><button class="xbtn" data-act="par-x" aria-label="'+esc(tt(['إغلاق','Close','Fermer']))+'">'+IC.x+'</button></div><div class="lmain">'+inner+'</div>'}
  function view(){
    var r=report(),mx=Math.max.apply(null,r.d.map(function(x){return x.xp}).concat([1])),bars='<div style="display:flex;gap:6px;align-items:flex-end;height:90px;direction:ltr;margin:10px 0">'+
     r.d.map(function(x){return '<div style="flex:1;text-align:center"><div style="height:'+Math.max(4,Math.round(x.xp/mx*70))+'px;background:'+(x.on?'var(--accent)':'var(--line)')+';border-radius:6px 6px 2px 2px"></div><small class="muted">'+x.y.slice(8)+'</small></div>'}).join('')+'</div>';
    var mm=Math.max.apply(null,r.d.map(function(x){return x.m}).concat([1])),tb='<div style="display:flex;gap:6px;align-items:flex-end;height:80px;direction:ltr;margin:6px 0">'+
     r.d.map(function(x){return '<div style="flex:1;text-align:center"><small>'+(x.m||'')+'</small><div style="height:'+Math.max(3,Math.round(x.m/mm*52))+'px;background:#D9A63A;border-radius:6px 6px 2px 2px"></div><small class="muted">'+x.y.slice(8)+'</small></div>'}).join('')+'</div>';
    var lim=[0,15,30,45,60].map(function(m){return '<button class="tag" data-act="par-lim" data-m="'+m+'" aria-pressed="'+((S.plim|0)===m)+'">'+esc(m?m+' '+tt(['د','min','min']):tt(['بلا حد','No limit','Sans limite']))+'</button>'}).join(' ');
    var wk=r.weak.length?'<div class="card" style="margin:12px 0"><b>'+esc(tt(['تحتاج مراجعة','Needs review','À réviser']))+'</b>'+r.weak.map(function(x){return '<div class="setrow"><span>'+esc(x.t)+'</span><span class="muted">'+N(x.p)+'% · '+N(x.n)+'</span></div>'}).join('')+'</div>':'';
    function st(b,l){return '<div class="stat"><b>'+b+'</b><span>'+esc(l)+'</span></div>'}
    $('#lesson').innerHTML=shell('<h2 class="center">'+esc(tt(['تقرير الأسبوع','Weekly report','Rapport hebdomadaire']))+'</h2>'+bars+'<p class="muted center" style="margin:0">'+esc(tt(['الدقائق اليومية','Daily minutes','Minutes par jour']))+'</p>'+tb+
     '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">'+st(N(r.act)+'/7',tt(['أيام النشاط','Active days','Jours actifs']))+st(N(r.xp),tt(['النقاط','Points','Points']))+st(N(r.lessons),tt(['الدروس المكتملة','Lessons done','Leçons terminées']))+st(N(r.acc)+'%',tt(['الإجابات الصحيحة','Correct answers','Réponses correctes']))+st(N(r.mins),tt(['دقائق هذا الأسبوع','Minutes this week','Minutes cette semaine']))+st(N(r.streak),tt(['أيام متتالية','Day streak','Jours consécutifs']))+'</div>'+wk+'<div class="card" style="margin:12px 0"><b>'+esc(tt(['حدّ الاستخدام اليومي','Daily time limit','Limite quotidienne']))+'</b><p class="muted" style="margin:4px 0 8px">'+esc(tt(['عند بلوغ الحد يتوقف التطبيق بلطف حتى الغد، ويمكنك التمديد بالرمز.','At the limit the app pauses gently until tomorrow; you can extend with your code.','À la limite, l’app se met en pause jusqu’à demain ; vous pouvez prolonger avec votre code.']))+'</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+lim+'</div></div>'+
     '<div class="card" style="margin:12px 0"><div class="setrow"><span>'+esc(tt(['وضع الأطفال','Kids mode','Mode enfants']))+'</span><button class="tag" data-act="par-kids" aria-pressed="'+(!!S.kids)+'">'+esc(S.kids?tt(['مُفعّل','On','Activé']):tt(['مُغلق','Off','Désactivé']))+'</button></div></div>'+
     '<button class="btn" data-act="par-share">'+esc(tt(['مشاركة التقرير','Share report','Partager le rapport']))+'</button> <button class="btn ghost" data-act="par-reset" style="margin-top:8px">'+esc(tt(['تغيير الرمز','Change code','Changer le code']))+'</button>');
  }
  function open(){var c=$('#cele');if(c)c.hidden=true;openOverlay();buf='';if(!S.ppin){mode='set'}else mode='ask';$('#lesson').innerHTML=shell(pad4())}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-act^="par-"]');if(!b)return;var a=b.dataset.act;
    if(a==='par-open')return open();
    if(a==='par-x')return closeOverlay();
    if(a==='par-k'){var k=b.dataset.k;
      if(k==='⌫')buf=buf.slice(0,-1);else if(k==='✓'){}else if(buf.length<4)buf+=k;
      if(buf.length===4){
        if(mode==='set'){S.ppin=hp(buf);save();view();return}
        if(hp(buf)===S.ppin){view();return}
        buf='';try{toast(tt(['الرمز غير صحيح','Wrong code','Code incorrect']))}catch(_){}
      }
      $('#lesson').innerHTML=shell(pad4());return}
    if(a==='par-lim'){S.plim=+b.dataset.m||0;S.pext=null;save();view();try{toast(S.plim?tt(['تم ضبط الحد اليومي','Daily limit set','Limite définie']):tt(['أُلغي الحد اليومي','Limit removed','Limite supprimée']))}catch(_){}return}
    if(a==='par-kids'){S.kids=!S.kids;save();applyTheme();view();return}
    if(a==='par-reset'){S.ppin='';save();open();return}
    if(a==='par-share'){var t=text(report());if(navigator.share)navigator.share({text:t}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast(tt(['نُسخ التقرير','Report copied','Rapport copié']))}).catch(function(){});return}
  });
  /* صف في الإعدادات */
  var __r=0;new MutationObserver(function(){if(__r)return;__r=requestAnimationFrame(function(){__r=0;ins()})}).observe(document.body,{childList:true,subtree:true});
  function ins(){
    var c=document.getElementById('cele');if(!c||c.hidden||c.querySelector('[data-act="par-open"]'))return;
    var k=c.querySelector('[data-set="kids"]');if(!k)return;var row=k.closest('.setrow');if(!row)return;
    var d=document.createElement('div');d.className='setrow';d.innerHTML='<span>'+esc(tt(['ركن الوالدين (تقرير أسبوعي)','Parents’ corner (weekly report)','Espace parents (rapport)']))+'</span><button class="tag" data-act="par-open">'+esc(tt(['فتح','Open','Ouvrir']))+'</button>';
    row.parentNode.insertBefore(d,row.nextSibling);
  }

  /* ───── تتبّع الوقت والحدّ اليومي ───── */
  (function(){
    var last=Date.now(),acc=0,warned='';
    function used(){return Math.floor(((S.tu||{})[today()]||0))}
    function allowed(){var l=(S.plim|0)*60;if(!l)return 0;var e=S.pext&&S.pext.d===today()?S.pext.m*60:0;return l+e}
    function lockOn(){return !!document.getElementById('tlim')}
    function lockShow(){
      if(lockOn())return;
      try{speechSynthesis.cancel()}catch(e){}
      var d=document.createElement('div');d.id='tlim';d.setAttribute('role','alertdialog');d.setAttribute('aria-modal','true');
      d.style.cssText='position:fixed;inset:0;z-index:6000;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center';
      d.innerHTML='<div>'+hoopoe('sleep',110)+'</div><h2 style="margin:0">'+esc(tt(['انتهى وقت اليوم','Time is up for today','Le temps est écoulé pour aujourd’hui']))+'</h2><p class="muted" style="max-width:320px;line-height:1.9;margin:0">'+esc(tt(['أحسنت! تعلّمتَ اليوم كثيرًا. استرح وعُد غدًا بإذن الله.','Well done! You learned a lot today. Rest and come back tomorrow.','Bravo ! Vous avez beaucoup appris. Reposez-vous et revenez demain.']))+'</p><button class="btn ghost" data-act="par-ext">'+esc(tt(['للوالدين: تمديد 10 دقائق','Parents: extend 10 minutes','Parents : prolonger de 10 minutes']))+'</button>';
      document.body.appendChild(d);
    }
    function lockHide(){var d=document.getElementById('tlim');if(d)d.remove()}
    function tick(){
      var now=Date.now(),dt=Math.min(30,(now-last)/1000);last=now;
      if(document.hidden||lockOn())return;
      if(!S.tu)S.tu={};var k=today();S.tu[k]=(S.tu[k]||0)+dt;acc+=dt;
      if(acc>=30){acc=0;try{var ks=Object.keys(S.tu).sort();while(ks.length>35)delete S.tu[ks.shift()]}catch(e){}save()}
      var al=allowed();if(!al)return;var left=al-used();
      if(left<=0){save();lockShow()}
      else if(left<=300&&warned!==k){warned=k;try{toast(tt(['بقي 5 دقائق من وقت اليوم','5 minutes left for today','Il reste 5 minutes pour aujourd’hui']))}catch(e){}}
    }
    setInterval(tick,5000);document.addEventListener('visibilitychange',function(){last=Date.now()});
    document.addEventListener('click',function(e){
      var b=e.target.closest&&e.target.closest('[data-act="par-ext"]');if(!b)return;
      e.stopPropagation();e.preventDefault();
      if(!S.ppin){S.pext={d:today(),m:((S.pext&&S.pext.d===today()?S.pext.m:0)||0)+10};save();lockHide();return}
      nfPrompt(tt(['أدخل رمز الوالدين','Enter the parents’ code','Entrez le code parents']),'',function(v){
        if(hp(String(v||''))===S.ppin){S.pext={d:today(),m:((S.pext&&S.pext.d===today()?S.pext.m:0)||0)+10};save();lockHide()}
        else try{toast(tt(['الرمز غير صحيح','Wrong code','Code incorrect']))}catch(_){}
      },{num:true,title:tt(['تمديد الوقت','Extend time','Prolonger']),ok:tt(['تأكيد','Confirm','Confirmer']),cancel:tt(['إلغاء','Cancel','Annuler'])});
    },true);
    /* دقّة الإجابات لكل وحدة */
    var _cl=checkLesson;
    checkLesson=function(){
      var q0=S.q,r=_cl.apply(this,arguments);
      try{if(S.q>q0&&L&&L.lesson&&L.lesson.unit!=null){if(!S.ua)S.ua={};var a=S.ua[L.lesson.unit]||(S.ua[L.lesson.unit]=[0,0]);a[1]++;if(L.ok)a[0]++}}catch(e){}
      return r;
    };
  })();
})();
