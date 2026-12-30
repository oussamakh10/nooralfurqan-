/* ===== exam45: */
/* 45: اختبار الوحدة — يحلّ محلّ شهادة الوحدة: أسئلة مهمة من دروس الوحدة بلا تلميحات ولا بطاقات قلب، والنجاح من 60% يفتح الوحدة التالية ويمنح الشهادة */
(function(){
  if(window.__nfE45)return;window.__nfE45=1;
  var PASS=60;
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function esc2(s){try{return esc(s)}catch(e){return String(s)}}
  function words(s){return String(s).trim().split(/\s+/).length}
  function exs(){S.ex=S.ex||{};return S.ex}
  function prevIdx(ui){var u=DATA[ui],p=ui-1;if(!u)return -1;while(p>=0&&!!DATA[p].lv!==!!u.lv)p--;return p}
  function nextIdx(ui){var u=DATA[ui],n=ui+1;while(n<DATA.length&&!!DATA[n].lv!==!!u.lv)n++;return n<DATA.length?n:-1}
  function allDone(ui){var u=DATA[ui];return !!u&&unitDone(u)>=u.lessons.length}
  window.examPassed=function(ui){var e=exs()[ui];return !!(e&&e.pass)};
  window.examBest=function(ui){var e=exs()[ui];return e?e.best||0:0};

  /* من أتمّ وحدة وبدأ التالية قبل هذا التحديث لا يُقفل عليه شيء */
  function grandfather(){
    try{
      if(S.exgf||!DATA||!S.done)return;S.exgf=1;
      DATA.forEach(function(u,ui){
        if(!allDone(ui))return;
        var n=nextIdx(ui);
        if(n>=0&&DATA[n].lessons.some(function(l){return S.done[l.id]}))exs()[ui]={pass:1,best:0,gf:1};
      });
      save();
    }catch(e){}
  }
  grandfather();

  /* قفل الوحدة التالية حتى اجتياز الاختبار */
  var _ul=unitLocked;
  unitLocked=function(ui){
    if(DATA[ui]&&!DATA[ui].lv&&ui<=nfStartIdx())return false;
    if(_ul(ui))return true;
    var p=prevIdx(ui);
    return p>=0&&!examPassed(p);
  };
  var _sl=startLesson;
  startLesson=function(id){
    try{
      var l=ALL.find(function(z){return z.id===id});
      if(l&&unitLocked(l.unit)){
        var p=prevIdx(l.unit);
        if(p>=0&&allDone(p)&&!examPassed(p)){toast(tt(['اجتز اختبار الوحدة السابقة (60%) لتفتح هذه الوحدة','Pass the previous unit’s exam (60%) to open this unit','Réussissez l’examen de l’unité précédente (60 %) pour ouvrir celle-ci']));return}
      }
    }catch(e){}
    return _sl.apply(this,arguments);
  };

  /* ---------- بناء الأسئلة ---------- */
  function eligible(q){
    if(!q||q.t==='card')return false;
    if(!q.t)return typeof q.c==='string'&&Array.isArray(q.w);
    return q.t==='ord'||q.t==='type'||q.t==='multi'||q.t==='match';
  }
  function shortAns(q){return !q.t&&words(q.c)<=2&&q.c.length<=16&&!/\d/.test(q.c)&&String(q.q).length<=90&&String(q.q).indexOf('___')<0}
  function build(ui){
    var u=DATA[ui],pool=[];
    u.lessons.forEach(function(l,li){
      l.qs.forEach(function(q){if(eligible(q))pool.push({q:q,li:li,s:Math.random()+(q.n?.5:0)})});
    });
    pool.sort(function(a,b){return b.s-a.s});
    var n=Math.min(pool.length,Math.max(12,Math.min(20,Math.round(pool.length*.4))));
    /* توزيع عادل على الدروس: دورة على الدروس تأخذ الأعلى درجةً من كل درس */
    var per=u.lessons.map(function(l,li){return pool.filter(function(x){return x.li===li})});
    var out=[],seen={},i=0,guard=0;
    while(out.length<n&&guard++<2000){
      var arr=per[i++%per.length];
      while(arr.length){var x=arr.shift();if(seen[x.q.q])continue;seen[x.q.q]=1;out.push(x.q);break}
    }
    /* أصعب: حوّل جزءًا من الأسئلة القصيرة إلى كتابة الإجابة */
    var maxType=Math.floor(out.length*.3),k=0;
    out=out.map(function(q){
      if(k<maxType&&shortAns(q)&&Math.random()<.6){k++;return Object.assign({},q,{t:'type',alt:[],w:[]})}
      return q;
    });
    return shuffle(out).map(function(q){var m=mkQ(q);m.hid=[];return m});
  }

  /* ---------- الأنماط ---------- */
  var st=document.createElement('style');st.id='e45css';
  st.textContent=
    '.exb{display:grid;justify-items:center;gap:10px;text-align:center;width:100%;max-width:420px;margin:0 auto}.exb h2{margin:2px 0;font:800 1.5rem/1.4 var(--display)}.exb p{margin:0}'+
    '.exl{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:8px;width:100%;text-align:start}.exl li{display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:16px;background:var(--surface,rgba(255,255,255,.08));border:2px solid rgba(42,127,115,.61);font:600 .95rem/1.6 var(--text)}'+
    '.exl i{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#2A7F73;color:#fff;font:800 .85rem var(--text);font-style:normal}'+
    '.exr{position:relative;width:150px;height:150px}.exr svg{width:100%;height:100%;display:block}.exr .tr{stroke:rgba(128,150,145,.25)}.exr .pg{stroke:#2A7F73;transition:stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)}.exr.no .pg{stroke:#D8A93B}.exr .mk{stroke:#fff;stroke-width:3}'+
    '.exr b{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;font:900 2.4rem/1 var(--display)}.exr b small{font:700 .72rem var(--text);opacity:.8;margin-top:2px}'+
    '.exg{display:inline-block;padding:7px 16px;border-radius:99px;background:#FFF3D1;color:#5A4410;font:800 .9rem var(--text)}.exg.ok{background:#DDF2EA;color:#1F5148}'+
    '.exm{width:100%;display:grid;gap:8px;text-align:start;margin-top:4px}.exm h4{margin:4px 0 0;font:800 .95rem var(--display)}.exm div{padding:10px 12px;border-radius:14px;background:var(--surface,rgba(255,255,255,.08));border:2px solid rgba(216,169,59,.78);font:600 .88rem/1.7 var(--text)}.exm b{display:block;color:#2A7F73}'+
    '.pt23-end .pt21-n.trophy.ex{animation:p23t 2.4s ease-in-out infinite}'+
    '@media (prefers-reduced-motion:reduce){.exr .pg{transition:none}}';
  document.head.appendChild(st);

  /* ---------- شاشة التمهيد ---------- */
  var PEND=null;
  function intro(ui){
    var u=DATA[ui];if(!u)return;
    if(!allDone(ui)){toast(tt(['أتمم كل دروس الوحدة أولًا','Finish all lessons of the unit first','Terminez d’abord toutes les leçons de l’unité']));return}
    var qs=build(ui);
    if(qs.length<5){toast(tt(['لا تتوفر أسئلة كافية','Not enough questions','Pas assez de questions']));return}
    PEND={ui:ui,qs:qs};
    var best=examBest(ui);
    try{openOverlay()}catch(e){}
    try{L=null}catch(e){}
    $('#lesson').innerHTML='<div class="ltop"><button class="xbtn" data-act="leave" aria-label="'+tt(['إغلاق','Close','Fermer'])+'">'+IC.x+'</button></div>'+
      '<div class="lmain"><div class="exb"><div class="mas">'+hoopoe('happy',110)+'</div><h2>'+tt(['اختبار الوحدة','Unit exam','Examen de l’unité'])+'</h2><p class="muted">'+esc2(T(u.title))+'</p>'+
      '<ul class="exl"><li><i>1</i><span>'+tt([N(qs.length)+' سؤالًا مختارة من أهم ما في دروس الوحدة',N(qs.length)+' questions chosen from the key points of the unit',N(qs.length)+' questions choisies parmi l’essentiel de l’unité'])+'</span></li>'+
      '<li><i>2</i><span>'+tt(['النجاح من '+N(PASS)+'% يفتح الوحدة التالية ويمنحك الشهادة','Score '+N(PASS)+'% or more to open the next unit and earn the certificate','Obtenez '+N(PASS)+' % ou plus pour ouvrir l’unité suivante et recevoir le certificat'])+'</span></li>'+
      '<li><i>3</i><span>'+tt(['بلا تلميحات ولا بطاقات، وتتغيّر الأسئلة في كل محاولة','No hints, no flashcards, and the questions change every attempt','Sans indices ni cartes, et les questions changent à chaque essai'])+'</span></li></ul>'+
      (best?'<p class="muted">'+tt(['أفضل نتيجة لك','Your best score','Votre meilleur score'])+': '+N(best)+'%</p>':'')+
      '</div></div><div class="lfoot"><div class="in" style="display:grid;gap:10px"><button class="btn" data-exam-go="'+ui+'">'+tt(['ابدأ الاختبار','Start the exam','Commencer l’examen'])+'</button><button class="btn ghost" data-act="leave">'+tt(['ليس الآن','Not now','Pas maintenant'])+'</button></div></div>';
  }
  function go(ui){
    if(!PEND||PEND.ui!==ui)return intro(ui);
    var qs=PEND.qs;PEND=null;
    L={lesson:{id:'_exam'+ui,title:tt(['اختبار الوحدة','Unit exam','Examen de l’unité'])+': '+T(DATA[ui].title)},exam:{ui:ui,ok:0,n:qs.length,miss:[]},review:true,queue:qs,total:qs.length,solved:0,hearts:99,gain:0,wrongs:0,state:'ask',sel:null,ans:[],ms:[],tv:'',force:false,ok:false,confirm:false,mood:'happy',say:'',combo:0,best:0};
    openOverlay();renderLesson();
  }

  /* ---------- سير الاختبار: بلا إعادة للخطأ ---------- */
  function ansText(q){
    try{
      if(q.t==='ord')return q.items.join(' ثم ');
      if(typeof QT!=='undefined'&&QT[q.t])return QT[q.t].ans(q);
      return Array.isArray(q.c)?q.c.join('، '):q.c;
    }catch(e){return ''}
  }
  var _nl=nextLesson;
  nextLesson=function(){
    if(L&&L.exam){
      var q=L.queue[0];
      if(L.ok)L.exam.ok++;else L.exam.miss.push({q:String(q.q).replace(/<[^>]*>/g,''),a:ansText(q)});
      L.queue.shift();L.solved++;
      if(!L.queue.length)return result();
      L.state='ask';L.sel=null;L.ans=[];L.ms=[];L.tv='';L.force=false;L.mood='happy';
      return renderLesson();
    }
    return _nl.apply(this,arguments);
  };

  /* ---------- النتيجة ---------- */
  function result(){
    var ex=L.exam,ui=ex.ui,u=DATA[ui],pct=Math.round(ex.ok/ex.n*100),pass=pct>=PASS;
    var rec=exs()[ui]||(exs()[ui]={best:0,tries:0});
    var first=pass&&!rec.pass;
    rec.best=Math.max(rec.best||0,pct);rec.tries=(rec.tries||0)+1;if(pass){rec.pass=1;rec.t=rec.t||Date.now()}
    var gift=0;if(first){gift=40;addXP(gift)}
    try{act(pass?'lesson':'review')}catch(e){}
    try{save()}catch(e){}
    var C=2*Math.PI*52,nx=nextIdx(ui);
    var ring='<div class="exr'+(pass?'':' no')+'" role="img" aria-label="'+N(pct)+'%"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="tr" cx="60" cy="60" r="52" fill="none" stroke-width="10"/><circle class="pg" id="e45pg" cx="60" cy="60" r="52" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+C.toFixed(1)+'" transform="rotate(-90 60 60)"/><line class="mk" x1="60" y1="3" x2="60" y2="17" transform="rotate('+(PASS*3.6)+' 60 60)"/></svg><b>'+N(pct)+'%<small>'+tt(['النجاح','Pass','Seuil'])+' '+N(PASS)+'%</small></b></div>';
    var miss=ex.miss.slice(0,5).map(function(m){return '<div>'+esc2(m.q)+'<b>'+esc2(m.a)+'</b></div>'}).join('');
    var h='<div class="lmain"><div class="exb"><div class="mas">'+hoopoe(pass?'cheer':'happy',100)+'</div>'+ring+'<h2>'+(pass?tt(['اجتزت اختبار الوحدة!','You passed the unit exam!','Examen de l’unité réussi !']):tt(['اقتربت، أعد المحاولة','Almost there, try again','Presque, réessayez']))+'</h2>'+
      '<p class="muted">'+tt(['أجبت صحيحًا عن '+N(ex.ok)+' من '+N(ex.n),'You answered '+N(ex.ok)+' of '+N(ex.n)+' correctly','Vous avez réussi '+N(ex.ok)+' sur '+N(ex.n)])+'</p>'+
      (pass?(gift?'<span class="exg">+'+N(gift)+' '+tt(['نقطة','points','points'])+'</span>':'')+(first&&nx>=0?'<span class="exg ok">'+tt(['فُتحت الوحدة التالية','Next unit unlocked','Unité suivante débloquée'])+': '+esc2(T(DATA[nx].title))+'</span>':''):'<p class="muted" style="max-width:32ch">'+tt(['راجع دروس الوحدة ثم أعد الاختبار، والأسئلة ستتغيّر.','Review the unit’s lessons and retake it; the questions will change.','Révisez les leçons de l’unité puis refaites l’examen; les questions changeront.'])+'</p>')+
      (miss?'<div class="exm"><h4>'+tt(['راجع هذه الأسئلة','Review these questions','Revoyez ces questions'])+'</h4>'+miss+'</div>':'')+
      '</div></div><div class="lfoot"><div class="in" style="display:grid;gap:10px">'+
      (pass?'<button class="btn" data-exam-cert="'+ui+'">'+tt(['شهادة الوحدة','Unit certificate','Certificat de l’unité'])+'</button><button class="btn ghost" data-act="leave">'+tt(['متابعة','Continue','Continuer'])+'</button>':'<button class="btn" data-exam="'+ui+'">'+tt(['أعد الاختبار','Retake the exam','Refaire l’examen'])+'</button><button class="btn ghost" data-act="leave">'+tt(['العودة إلى المسار','Back to the path','Retour au parcours'])+'</button>')+'</div></div>';
    L.state='done';
    $('#lesson').innerHTML=h;
    requestAnimationFrame(function(){requestAnimationFrame(function(){var c=document.getElementById('e45pg');if(c)c.style.strokeDashoffset=(C*(1-pct/100)).toFixed(1)})});
    try{pass?SND.win():SND.correct();if(pass)confetti()}catch(e){}
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-exam],[data-exam-go],[data-exam-cert],[data-cert]');if(!t)return;
    if(t.hasAttribute('data-exam')){e.stopImmediatePropagation();e.preventDefault();intro(+t.getAttribute('data-exam'));return}
    if(t.hasAttribute('data-exam-go')){e.stopImmediatePropagation();e.preventDefault();go(+t.getAttribute('data-exam-go'));return}
    if(t.hasAttribute('data-exam-cert')){
      e.stopImmediatePropagation();e.preventDefault();var ui=+t.getAttribute('data-exam-cert');
      var lv=document.querySelector('#lesson [data-act="leave"]');if(lv)lv.click();
      setTimeout(function(){try{certCard(ui)}catch(x){}},350);return;
    }
    /* أي زرّ شهادة قديم: لا شهادة قبل اجتياز الاختبار */
    var cu=+t.getAttribute('data-cert');
    if(!isNaN(cu)&&!examPassed(cu)){e.stopImmediatePropagation();e.preventDefault();intro(cu)}
  },true);
})();
