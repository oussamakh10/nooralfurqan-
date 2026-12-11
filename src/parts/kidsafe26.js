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
  function gate(ok){
    if(!S.kids||PASS){ok();return}
    if(Date.now()<LOCK){try{toast(tt(['انتظر قليلًا ثم أعد المحاولة.','Please wait a moment.','Patientez un instant.']))}catch(e){}return}
    if(S.ppin&&window.__nfHp){
      nfPrompt(tt(['للوالدين فقط: أدخل الرمز','Parents only: enter the code','Réservé aux parents : entrez le code']),'',function(v){
        if(window.__nfHp(String(v||''))===S.ppin){FAIL=0;ok()}else bad();
      },opts());return;
    }
    var a=13+rnd(7),c=4+rnd(6);
    nfPrompt(tt(['للوالدين فقط: كم ناتج '+a+' × '+c+' ؟','Parents only: what is '+a+' × '+c+'?','Réservé aux parents : combien font '+a+' × '+c+' ?']),'',function(v){
      if(+v===a*c){FAIL=0;ok()}else bad();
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

  /* 6) تنبيه لطيف لولي الأمر لضبط رمز الحماية (مرة واحدة) */
  function nag(){
    try{
      if(!S.kids||S.ppin||S.ppnag||!S.welcomed)return;
      if(document.getElementById('lesson')&&!document.getElementById('lesson').hidden)return;
      S.ppnag=1;save();
      nfConfirm(tt(['للوالدين: هل تريدون ضبط رمز من 4 أرقام يحمي الإعدادات وتعديل العمر؟','Parents: set a 4-digit code that protects settings and the age?','Parents : définir un code à 4 chiffres qui protège les réglages et l’âge ?']),function(){
        var b=document.createElement('button');b.dataset.act='par-open';b.hidden=true;document.body.appendChild(b);pass(function(){b.click()});b.remove();
      });
    }catch(e){}
  }
  var tries=0,iv=setInterval(function(){tries++;if(S.ppnag||S.ppin||tries>40)return clearInterval(iv);nag()},12000);
})();
