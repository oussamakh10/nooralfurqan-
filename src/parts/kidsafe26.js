/* 26: أمان وضع الأطفال — بوابة الكبار الموحّدة، حجب الروابط الخارجية والموقع، حماية تعديل العمر والمسح والاستيراد، أخطاء لطيفة، تنبيه ضبط رمز الوالدين */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var FAIL=0,LOCK=0,PASS=false;
  function rnd(n){return Math.floor(Math.random()*n)}
  function T(){return tt(['وضع الأطفال','Kids mode','Mode enfants'])}
  function opts(){return {num:true,title:T(),ok:tt(['تأكيد','Confirm','Confirmer']),cancel:tt(['إلغاء','Cancel','Annuler'])}}
  function bad(){
    FAIL++;
    if(FAIL>=3){FAIL=0;LOCK=Date.now()+60000;try{toast(tt(['محاولات كثيرة. انتظر دقيقة ثم أعد المحاولة.','Too many tries. Wait a minute and try again.','Trop d’essais. Attendez une minute.']))}catch(e){}}
    else try{toast(tt(['غير صحيح','Incorrect','Incorrect']))}catch(e){}
  }
  /* بوابة الكبار: رمز الوالدين إن وُجد، وإلا سؤال ضرب لا يحلّه الصغار غالبًا */
  function gate(ok,force){
    if((!S.kids&&!force)||PASS){ok();return}
    if(Date.now()<LOCK){try{toast(tt(['انتظر قليلًا ثم أعد المحاولة.','Please wait a moment.','Patientez un instant.']))}catch(e){}return}
    if(S.ppin&&window.__nfHp){
      nfPrompt(tt(['للوالدين فقط: أدخل الرمز','Parents only: enter the code','Réservé aux parents : entrez le code']),'',function(v){
        if(window.__nfHp(String(v||''))===S.ppin){FAIL=0;ok()}else bad();
      },opts());return;
    }
    var a=17+rnd(13),c=4+rnd(6),d=11+rnd(30),q=a+' × '+c+' + '+d,r=a*c+d;
    nfPrompt(tt(['للوالدين فقط: كم ناتج '+q+' ؟','Parents only: what is '+q+'?','Réservé aux parents : combien font '+q+' ?']),'',function(v){
      if(+v===r){FAIL=0;ok()}else bad();
    },opts());
  }
  window.nfParentGate=gate;
  function pass(fn){var p=PASS;PASS=true;try{return fn()}finally{PASS=p}}
  window.__nfPass=pass;

  /* 1) إجراءات حسّاسة تُحمى في وضع الأطفال */
  var GUARD='[data-act="prof-edit"],[data-act="reset"],[data-act="fb-del"],[data-act="fb-out"],[data-act="prog-import"],[data-act="par-open"]';
  document.addEventListener('click',function(e){
    if(!S.kids||PASS)return;
    var b=e.target.closest&&e.target.closest(GUARD);if(!b)return;
    if(b.dataset.act==='par-open'&&S.ppin)return;
    e.stopImmediatePropagation();e.preventDefault();
    gate(function(){pass(function(){b.click()})});
  },true);

  /* 2) الروابط الخارجية خلف بوابة الكبار */
  document.addEventListener('click',function(e){
    if(!S.kids||PASS)return;
    var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(!h||h.charAt(0)==='#'||/^javascript:/i.test(h))return;
    var ext=/^(https?:|mailto:|tel:|sms:)/i.test(h)||a.target==='_blank'||/\.html?($|[?#])/i.test(h)||/\.pdf($|[?#])/i.test(h);
    if(!ext)return;
    e.stopImmediatePropagation();e.preventDefault();
    var url=a.href;
    gate(function(){pass(function(){window.open(url,'_blank','noopener')})});
  },true);
  var _wo=window.open;
  window.open=function(){
    var args=arguments;
    if(!S.kids||PASS)return _wo.apply(window,args);
    gate(function(){pass(function(){_wo.apply(window,args)})});
    return null;
  };

  /* 3) تعديل الملف الشخصي/العمر عبر أي مدخل */
  function wrapOO(){
    var o=window.openOnboard;if(typeof o!=='function'||o.__ks)return;
    var w=function(){var a=arguments,s=this;if(!S.kids||PASS)return o.apply(s,a);gate(function(){pass(function(){o.apply(s,a)})})};
    w.__ks=1;window.openOnboard=w;try{openOnboard=w}catch(e){}
  }
  wrapOO();

  /* 4) لا موقع جغرافي لطفل: المدينة تُختار يدويًا */
  try{
    var geo=navigator.geolocation;
    if(geo&&geo.getCurrentPosition){
      var _gp=geo.getCurrentPosition.bind(geo);
      geo.getCurrentPosition=function(ok,err,o){
        if(S.kids){try{toast(tt(['اختر مدينتك من القائمة.','Pick your city from the list.','Choisissez votre ville dans la liste.']))}catch(e){}if(err)try{err({code:1,message:'kids'})}catch(e){}return}
        return _gp(ok,err,o);
      };
    }
  }catch(e){}

  /* 5) أخطاء بلا ألم: كلمات لطيفة، مزاج هادئ، صوت ناعم */
  var KIND=[
    ['لا بأس! جرّب مرة أخرى 🌟','No worries! Try again 🌟','Pas de souci ! Réessaie 🌟'],
    ['قريب جدًا! أنت تتعلّم 💛','So close! You are learning 💛','Presque ! Tu apprends 💛'],
    ['أحسنت المحاولة، هيا نكمل','Nice try, let us go on','Bien essayé, continuons']];
  var _rl=renderLesson;
  renderLesson=function(){
    try{
      if(S.kids&&L&&L.mood==='sad'){
        L.mood='happy';
        if(!L._ks||L._ks!==L.wrongs){L._ks=L.wrongs;L.say=tt(KIND[L.wrongs%KIND.length])}
      }
    }catch(e){}
    return _rl.apply(this,arguments);
  };
  try{
    var _sw=SND.wrong;
    SND.wrong=function(){if(S.kids){try{SND.tap&&SND.tap()}catch(e){}return}return _sw.apply(this,arguments)};
  }catch(e){}


  /* بطاقة تنبيه ولي الأمر */
  var CSS='#ks-nag{position:fixed;inset:0;z-index:99998;display:flex;align-items:flex-end;justify-content:center;background:rgba(3,10,8,.62);padding:16px;padding-bottom:max(16px,env(safe-area-inset-bottom,0px))}'+
   '#ks-nag .ks-card{width:100%;max-width:420px;background:#0F2B24;color:#F4EBD0;border:2px solid rgba(242,201,76,.45);border-radius:28px;padding:22px 20px 18px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.45);animation:ksup .28s ease-out}'+
   '@keyframes ksup{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}@media(prefers-reduced-motion:reduce){#ks-nag .ks-card{animation:none}}'+
   '#ks-nag .ks-ic{width:64px;height:64px;margin:0 auto 10px;border-radius:50%;display:grid;place-items:center;background:rgba(242,201,76,.16);border:2px solid #F2C94C;color:#F2C94C}'+
   '#ks-nag h3{margin:0 0 6px;font-size:1.25rem}#ks-nag p{margin:0 0 12px;color:#D3DDD4;line-height:1.7}'+
   '#ks-nag ul{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:8px;text-align:start}'+
   '#ks-nag li{display:flex;gap:10px;align-items:flex-start;background:rgba(255,255,255,.07);border-radius:14px;padding:10px 12px;line-height:1.55}'+
   '#ks-nag li i{flex:none;font-style:normal;color:var(--gold,#F2C94C);font-weight:700}'+
   '#ks-nag button{width:100%;min-height:52px;border-radius:16px;font:inherit;font-weight:700;font-size:1.05rem;cursor:pointer}'+
   '#ks-nag .ks-go{background:#F2C94C;color:#1a1a1a;border:0;box-shadow:0 4px 0 rgba(0,0,0,.28)}'+
   '#ks-nag .ks-later{margin-top:8px;background:transparent;color:#D3DDD4;border:0}'+
   '#ks-nag button:focus-visible{outline:3px solid var(--gold,#F2C94C);outline-offset:2px}';
  function showNag(){
    if(document.getElementById('ks-nag'))return;
    if(!document.getElementById('ks-nag-css')){var st=document.createElement('style');st.id='ks-nag-css';st.textContent=CSS;document.head.appendChild(st)}
    function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
    var L3=[
     ['يحمي الإعدادات وتغيير العمر وفتح الروابط','Protects settings, age changes and links','Protège les réglages, l’âge et les liens'],
     ['تقرير أسبوعي بما تعلّمه طفلكم','Weekly report of what your child learned','Rapport hebdomadaire des apprentissages'],
     ['حدّ يومي لوقت الاستخدام','A daily time limit','Une limite de temps quotidienne']];
    var d=document.createElement('div');d.id='ks-nag';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','ks-nt');
    d.innerHTML='<div class="ks-card"><div class="ks-ic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg></div>'+
     '<h3 id="ks-nt">'+esc(tt(['ركن الوالدين','Parents’ corner','Espace parents']))+'</h3>'+
     '<p>'+esc(tt(['اضبطوا رمزًا سريًّا من 4 أرقام ليبقى تعلّم طفلكم آمنًا.','Set a secret 4-digit code to keep your child’s learning safe.','Définissez un code secret à 4 chiffres pour un apprentissage sûr.']))+'</p>'+
     '<ul>'+L3.map(function(x){return '<li><i aria-hidden="true">✓</i><span>'+esc(tt(x))+'</span></li>'}).join('')+'</ul>'+
     '<button type="button" class="ks-go">'+esc(tt(['اضبط الرمز الآن','Set the code now','Définir le code']))+'</button>'+
     '<button type="button" class="ks-later">'+esc(tt(['لاحقًا','Later','Plus tard']))+'</button></div>';
    document.body.appendChild(d);
    var go=d.querySelector('.ks-go'),lt=d.querySelector('.ks-later');try{go.focus()}catch(e){}
    function close(){try{d.remove()}catch(e){}}
    lt.onclick=close;d.addEventListener('click',function(e){if(e.target===d)close()});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
    go.onclick=function(){close();var b=document.createElement('button');b.dataset.act='par-open';b.hidden=true;document.body.appendChild(b);b.click();b.remove()};
  }

  /* 6) تنبيه لطيف لولي الأمر لضبط رمز الحماية (مرة واحدة) */
  function nag(){
    try{
      if(!S.kids||S.ppin||S.ppnag||!S.welcomed)return;
      if(document.getElementById('lesson')&&!document.getElementById('lesson').hidden)return;
      S.ppnag=1;save();
      showNag();
    }catch(e){}
  }
  var tries=0,iv=setInterval(function(){tries++;if(S.ppnag||S.ppin||tries>40)return clearInterval(iv);nag()},12000);
})();
