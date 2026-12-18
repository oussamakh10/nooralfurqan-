/* ===== result20: شاشة ما بعد الإجابة ونهاية الدرس — أوضح وأكثر حيوية وأخف =====
   - لوحة التغذية الراجعة: عنوان متنوّع، شارات (نقاط، تتابع، قلوب، مراجعة)، بطاقة «الشرح»، زر إجراء + إبلاغ
   - نهاية الدرس: نجوم، بطاقات إحصاء بعدّ تصاعدي، شرح ما يعنيه التقدّم، «الدرس التالي» كإجراء رئيسي
   - حركة لمرة واحدة فقط وتحترم prefers-reduced-motion؛ لا مؤقتات دائمة. */
(function(){
  if(window.__nfR20)return;window.__nfR20=1;
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  function E(s){try{return esc(s)}catch(e){return String(s)}}
  function NN(n){try{return N(n)}catch(e){return String(n)}}
  var RM=false;try{RM=matchMedia('(prefers-reduced-motion:reduce)').matches}catch(e){}
  var CSS=
  /* ---- لوحة التغذية الراجعة ---- */
  '.fx{display:grid;gap:10px}'+
  '.fx-h{display:flex;align-items:center;gap:12px}'+
  '.fx-ic{flex:none;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font:900 1.5rem/1 var(--display);color:#fff;animation:fxpop .38s cubic-bezier(.2,1.4,.4,1) both}'+
  '.lfoot.bad .fx-ic{background:#E5484D}.lfoot:not(.bad) .fx-ic{background:#2E9D5B}'+
  '@keyframes fxpop{0%{transform:scale(.3);opacity:0}100%{transform:none;opacity:1}}'+
  '.fx-t{display:block;font:800 1.25rem/1.3 var(--display)}'+
  '.fx-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}'+
  '.fx-c{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:999px;font:800 .78rem/1.5 var(--text);background:rgba(255,255,255,.14);border:1.5px solid rgba(255,255,255,.22)}'+
  '.fx-c.xp{background:rgba(255,200,40,.22);border-color:rgba(255,200,40,.5)}'+
  '.fx-ans{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font:700 .9rem var(--text)}'+
  '.fx-ans b{padding:5px 14px;border-radius:12px;background:rgba(46,157,91,.28);border:2px solid #2E9D5B;font:800 1.02rem var(--text)}'+
  '.fx-why{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.09);border-inline-start:4px solid var(--gold,#E8B923);max-height:26vh;overflow:auto}'+
  '.fx-why>span{grid-row:1/3;font-size:1.25rem;line-height:1.4}.fx-why small{font:800 .74rem var(--text);opacity:.8}.fx-why p{margin:0;font:500 .95rem/1.7 var(--text)}'+
  '.lfoot:has(.fx) .in{display:grid!important;grid-template-columns:1fr 52px!important;grid-auto-flow:row!important;gap:10px!important}'+
  '.lfoot:has(.fx) .in>.fb{grid-column:1/-1}'+
  '.lfoot:has(.fx) .in>[data-act=next]{min-height:54px;font-size:1.05rem}'+
  '.lfoot:has(.fx) .in>[data-ux=rep]{min-height:54px}'+
  /* ---- نهاية الدرس ---- */
  '.rs{display:grid;gap:14px;justify-items:center;text-align:center;width:100%}'+
  '.rs .mas{animation:fxpop .5s cubic-bezier(.2,1.3,.4,1) both}'+
  '.rs .mas svg{width:96px;height:96px}.rs{gap:10px}.rs h2{margin:0;font:800 1.6rem/1.3 var(--display)}'+
  '.rs-sub{margin:0;opacity:.8;font:600 .95rem var(--text)}'+
  '.rs-stars{display:flex;gap:8px;direction:ltr}'+
  '.rs-stars svg{width:44px;height:44px;filter:drop-shadow(0 3px 0 rgba(0,0,0,.25))}'+
  '.rs-stars svg.on{fill:var(--gold,#E8B923);animation:fxpop .45s cubic-bezier(.2,1.5,.4,1) both}'+
  '.rs-stars svg.off{fill:rgba(255,255,255,.14)}'+
  '.rs-stars svg:nth-child(2){animation-delay:.15s}.rs-stars svg:nth-child(3){animation-delay:.3s}'+
  '.rs-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%}'+
  '.rs-s{padding:12px 6px;border-radius:16px;background:rgba(255,255,255,.09);border:2px solid rgba(255,255,255,.16);display:grid;gap:2px}'+
  '.rs-s b{font:900 1.5rem/1.2 var(--display)}.rs-s span{font:700 .78rem var(--text);opacity:.85}.rs-s i{font-style:normal;font-size:1.2rem}'+
  '.rs-list{display:grid;gap:8px;width:100%;text-align:start}'+
  '.rs-n{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.07)}'+
  '.rs-n>i{font-style:normal;font-size:1.3rem;line-height:1.4}.rs-n b{display:block;font:800 .95rem var(--text)}.rs-n p{margin:2px 0 0;font:500 .86rem/1.6 var(--text);opacity:.88}'+
  '.rs-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.16);overflow:hidden;margin-top:6px}.rs-bar b{display:block;height:100%;border-radius:99px;background:var(--gold,#E8B923);transition:width .6s ease-out}'+
  '.rs-act{display:grid;gap:10px;grid-template-columns:1fr 1fr;width:100%}'+
  '.rs-act .btn{min-height:52px}.rs-act .rs-main{grid-column:1/-1;min-height:60px;display:grid;gap:0;place-items:center;line-height:1.3}'+
  '.rs-act .rs-wide{grid-column:1/-1}.rs-main small{font:700 .78rem var(--text);opacity:.8;display:block}'+
  '#lesson:has(.rs) .lfoot{display:none}'+
  '#lesson:has(.rs) .lmain{align-items:stretch;justify-content:flex-start;overflow:auto;padding-bottom:24px}'+
  '@media (prefers-reduced-motion:reduce){.fx-ic,.rs .mas,.rs-stars svg.on{animation:none}.rs-bar b{transition:none}}';
  function css(){if(document.getElementById('r20css'))return;var s=document.createElement('style');s.id='r20css';s.textContent=CSS;document.head.appendChild(s)}

  /* ---------- لوحة التغذية الراجعة ---------- */
  var prevL=null,prevGain=0;
  var PRAISE=[['أحسنت!','Well done!','Bravo !'],['ممتاز!','Excellent!','Excellent !'],['بارك الله فيك!','Barakallahu feek!','Qu’Allah te bénisse !'],['مضبوط!','Spot on!','Exact !'],['رائع!','Great!','Super !']];
  function feedback(){
    var f=document.querySelector('.lfoot .in>.fb');
    if(!f||f.getAttribute('data-fx'))return;
    var h3=f.querySelector('h3');if(!h3||typeof L==='undefined'||!L)return;
    var bad=!!document.querySelector('.lfoot.bad');
    var ps=[].slice.call(f.querySelectorAll('p'));
    var ansP=null,note=null,why=[];
    ps.forEach(function(p){
      if(bad&&!ansP&&p.querySelector('b')&&!p.classList.contains('muted'))ansP=p;
      else if(p.classList.contains('muted'))note=p;
      else why.push(p);
    });
    if(L!==prevL){prevL=L;prevGain=0}
    var gain=(+L.gain||0)-prevGain;prevGain=+L.gain||0;
    var combo=+L.combo||0,hearts=L.hearts;
    var title=bad?G(['لا بأس، لنتعلّم منها','It’s okay, let’s learn from it','Pas grave, apprenons']):G(PRAISE[(combo+(+L.solved||0))%PRAISE.length]);
    var chips='';
    if(!bad&&gain>0)chips+='<span class="fx-c xp">⭐ +'+NN(gain)+'</span>';
    if(!bad&&combo>=2)chips+='<span class="fx-c">🔥 '+G(['تتابع ','Streak ','Série '])+NN(combo)+'</span>';
    if(bad&&typeof hearts==='number')chips+='<span class="fx-c">❤️ '+G(['تبقّى ','Left: ','Reste : '])+NN(hearts)+'</span>';
    if(bad)chips+='<span class="fx-c">🔁 '+G(['يعود غدًا للمراجعة','Returns tomorrow for review','Reviendra demain'])+'</span>';
    var html='<div class="fx"><div class="fx-h"><span class="fx-ic" aria-hidden="true">'+(bad?'!':'✓')+'</span><div><b class="fx-t">'+E(title)+'</b><div class="fx-chips">'+chips+'</div></div></div>';
    if(ansP)html+='<div class="fx-ans"><span>'+E(G(['الإجابة الصحيحة:','Correct answer:','Bonne réponse :']))+'</span>'+ansP.innerHTML.replace(/<b>/,'<b>')+'</div>';
    var wt=why.map(function(p){return p.textContent.trim()}).filter(Boolean).join(' ');
    /* في حالة الصحيح قد يكون h3 هو «صحيحة.» والشرح في p؛ وإن لم يوجد شرح نكتفي بالعنوان */
    if(wt)html+='<div class="fx-why"><span aria-hidden="true">💡</span><small>'+E(G(['الشرح','Why','Explication']))+'</small><p>'+E(wt)+'</p></div>';
    html+='</div>';
    f.setAttribute('data-fx','1');f.innerHTML=html;
    /* نص زر الإجراء */
    var nb=document.querySelector('.lfoot .in>[data-act=next]');
    if(nb&&nb.textContent.trim()==='متابعة'){
      var last=!bad&&L.queue&&L.queue.length<=1;
      nb.textContent=last?G(['إنهاء الدرس','Finish lesson','Terminer']):(bad?G(['فهمت، التالي','Got it, next','Compris, suivant']):G(['متابعة','Continue','Continuer']));
    }
  }

  /* ---------- نهاية الدرس ---------- */
  var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" stroke="rgba(0,0,0,.25)" stroke-width="1" stroke-linejoin="round"/></svg>';
  function countUp(el,to,suffix){
    if(RM||to<=0){el.textContent=NN(to)+(suffix||'');return}
    var t0=performance.now(),D=650;
    (function step(t){var k=Math.min(1,(t-t0)/D);el.textContent=NN(Math.round(to*(1-Math.pow(1-k,3))))+(suffix||'');if(k<1)requestAnimationFrame(step)})(t0);
  }
  function result(){
    var c=document.querySelector('#lesson .lmain .center'),B=null;
    var lr=document.querySelector('#lesson .lr-main');
    if(lr&&!lr.getAttribute('data-rs')&&typeof L!=='undefined'&&L&&L.lesson){B=lr;c=lr}
    if(!c||c.getAttribute('data-rs'))return;
    var h2=c.querySelector('h2');
    var xp,acc;
    if(B){
      var gb=B.querySelectorAll('.lr-grid b');
      acc=parseInt(String((gb[0]||{}).textContent||'').replace(/[^\d]/g,''),10);if(isNaN(acc))acc=Math.max(0,Math.round((L.total/(L.total+L.wrongs))*100));
      xp=parseInt(String((B.querySelector('.lr-pts')||{}).textContent||'').replace(/[^\d]/g,''),10)||+L.gain||0;
    }else{
      if(!h2||h2.textContent.indexOf('أتممت')!==0||typeof L==='undefined'||!L||!L.lesson)return;
      var stats=c.querySelectorAll('.stat b');if(stats.length<3)return;
      xp=parseInt(String(stats[0].textContent).replace(/[^\d]/g,''),10)||+L.gain||0;
      acc=Math.max(0,Math.round((L.total/(L.total+L.wrongs))*100));
    }
    var st=0;try{st=streak()}catch(e){}
    var rev=!!(L.review||L.hifzTest);
    var stars=acc>=90?3:acc>=70?2:1;
    var tt=acc>=90?G(['ممتاز! أتقنت الدرس','Excellent! You mastered it','Excellent ! Maîtrisé']):acc>=70?G(['أحسنت! أتممت الدرس','Well done! Lesson complete','Bravo ! Leçon terminée']):G(['أتممت الدرس، ويحتاج بعض التثبيت','Done — needs a little review','Terminé — à revoir un peu']);
    if(rev&&h2)tt=h2.textContent;
    var mas=c.querySelector('.mas');var masHtml=mas?mas.outerHTML:'';
    var sub=c.querySelector('p.muted');var subT=B?(h2?h2.textContent:''):(sub?sub.textContent:'');
    /* ما التالي */
    var notes='';
    var lessons=(typeof ALL!=='undefined'&&ALL)||[],idx=-1,next=null,uDone=0,uTot=0;
    for(var i=0;i<lessons.length;i++){if(lessons[i].id===L.lesson.id){idx=i;break}}
    if(!rev&&idx>=0){
      var u=lessons[idx].unit;
      lessons.forEach(function(x){if(x.unit===u){uTot++;if(S.done&&S.done[x.id])uDone++}});
      next=lessons[idx+1]||null;
      var ut='';try{ut=(DATA[u]&&DATA[u].title)||''}catch(e){}
      notes+='<div class="rs-n"><i aria-hidden="true">🧭</i><div><b>'+E(G(['تقدّمك في الوحدة','Unit progress','Progression de l’unité']))+(ut?' · '+E(ut):'')+'</b><p>'+NN(uDone)+' '+E(G(['من','of','sur']))+' '+NN(uTot)+' '+E(G(['دروس مكتملة','lessons done','leçons terminées']))+'</p><div class="rs-bar"><b style="width:'+(RM?Math.round(uDone/Math.max(1,uTot)*100):0)+'%" data-w="'+Math.round(uDone/Math.max(1,uTot)*100)+'"></b></div></div></div>';
    }
    if(L.wrongs>0)notes+='<div class="rs-n"><i aria-hidden="true">🔁</i><div><b>'+E(G(['أسئلة للمراجعة','Questions to review','Questions à revoir']))+'</b><p>'+E(G(['أخطأت في ','You missed ','Erreurs : ']))+NN(L.wrongs)+' '+E(G(['— سنعيدها لك غدًا في المراجعة لتثبيتها.','— we’ll bring them back tomorrow so they stick.','— elles reviendront demain pour être fixées.']))+'</p></div></div>';
    notes+='<div class="rs-n"><i aria-hidden="true">🔥</i><div><b>'+E(G(['سلسلة الأيام','Day streak','Série de jours']))+' · '+NN(st)+'</b><p>'+E(G(['أكمل درسًا واحدًا كل يوم لتبقى السلسلة مشتعلة.','Finish one lesson a day to keep it alive.','Terminez une leçon par jour pour la garder.']))+'</p></div></div>';
    var starsH='<div class="rs-stars" role="img" aria-label="'+stars+'/3">'+[1,2,3].map(function(k){return STAR.replace('<svg','<svg class="'+(k<=stars?'on':'off')+'"')}).join('')+'</div>';
    var act='<div class="rs-act">';
    var needEx=false;try{needEx=!rev&&idx>=0&&typeof examPassed==='function'&&uDone>=uTot&&!examPassed(lessons[idx].unit)&&(!next||next.unit!==lessons[idx].unit)}catch(e){}
    if(needEx)act+='<button class="btn rs-main" data-exam="'+lessons[idx].unit+'">'+E(G(['اختبار الوحدة','Unit exam','Examen de l’unité']))+'<small>'+E(G(['60% للنجاح وفتح الوحدة التالية','60% to pass and open the next unit','60 % pour réussir et ouvrir la suite']))+'</small></button><button class="btn ghost rs-wide" data-act="leave">'+E(G(['العودة للمسار','Back to path','Retour au parcours']))+'</button>';
    else if(next&&!rev)act+='<button class="btn rs-main" data-r20="next" data-id="'+E(next.id)+'">'+E(G(['الدرس التالي','Next lesson','Leçon suivante']))+'<small>'+E(next.title||'')+'</small></button><button class="btn ghost" data-r20="again" data-id="'+E(L.lesson.id)+'">'+E(G(['أعد الدرس','Redo lesson','Refaire']))+'</button><button class="btn ghost" data-lcert="'+E(L.lesson.id)+'">🎓 '+E(G(['الشهادة','Certificate','Certificat']))+'</button><button class="btn ghost rs-wide" data-act="leave">'+E(G(['العودة للمسار','Back to path','Retour au parcours']))+'</button>';
    else act+='<button class="btn rs-main" data-act="leave">'+E(G(['متابعة','Continue','Continuer']))+'</button>';
    act+='</div>';
    c.setAttribute('data-rs','1');
    c.className=B?'lmain rs':'rs';
    c.innerHTML=masHtml+starsH+'<h2>'+E(tt)+'</h2><p class="rs-sub">'+E(subT)+'</p>'+
      '<div class="rs-stats"><div class="rs-s"><i aria-hidden="true">⭐</i><b data-to="'+xp+'">0</b><span>'+E(G(['نقطة','XP','pts']))+'</span></div><div class="rs-s"><i aria-hidden="true">🎯</i><b data-to="'+acc+'" data-sf="%">0</b><span>'+E(G(['الدقة','Accuracy','Précision']))+'</span></div><div class="rs-s"><i aria-hidden="true">🔥</i><b data-to="'+st+'">0</b><span>'+E(G(['أيام متتالية','Day streak','Jours de suite']))+'</span></div></div>'+
      '<div class="rs-list">'+notes+'</div>'+act;
    [].forEach.call(c.querySelectorAll('.rs-s b'),function(b){countUp(b,+b.getAttribute('data-to'),b.getAttribute('data-sf')||'')});
    var bar=c.querySelector('.rs-bar b');if(bar&&!RM)requestAnimationFrame(function(){requestAnimationFrame(function(){bar.style.width=bar.getAttribute('data-w')+'%'})});
    var mb=c.querySelector('.rs-main');if(mb&&mb.focus)try{mb.focus({preventScroll:true})}catch(e){}
  }
  /* فشل الدرس: نفس منطق الأزرار الواضحة */
  function fail(){
    var c=document.querySelector('#lesson .lmain .center');
    if(!c||c.getAttribute('data-rs'))return;var h2=c.querySelector('h2');
    if(!h2||h2.textContent.trim()!=='نفدت القلوب'||typeof L==='undefined'||!L)return;
    c.setAttribute('data-rs','1');
    var p=c.querySelector('p');if(p)p.innerHTML=E(G(['أجبت صحيحًا عن ','You got ','Vous avez réussi ']))+NN(L.solved||0)+' '+E(G(['من ','of ','sur ']))+NN(L.total||0)+' '+E(G(['— التعلّم يحتاج إلى تكرار. راجع الدرس ثم حاول من جديد.','— learning takes repetition. Review, then try again.','— apprendre demande de la répétition. Révisez puis réessayez.']));
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-r20]');if(!b)return;
    var id=b.getAttribute('data-id'),k=b.getAttribute('data-r20');
    var lv=document.querySelector('#lesson [data-act=leave]');
    if(lv)lv.click();
    setTimeout(function(){try{startLesson(id)}catch(x){}},k==='next'?260:200);
  });
  var q=0;
  new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{feedback();result();fail()}catch(e){}})}).observe(document.getElementById('lesson')||document.body,{childList:true,subtree:true});
  css();
})();
