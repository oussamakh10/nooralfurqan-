/* 28: اسمع وانظر — أسئلة بالصوت وبالصورة (للصغار خاصة) */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* كلمات بصور: [إيموجي، الكلمة] — كلها من حياة الطفل وما ذُكر في القرآن */
  var W=[['🌙','القمر'],['⭐','النجمة'],['☀️','الشمس'],['🕌','المسجد'],['📖','الكتاب'],['💧','الماء'],['🍎','التفاحة'],['🌳','الشجرة'],['🐪','الجمل'],['🐑','الخروف'],['🐝','النحلة'],['🐜','النملة'],['🍯','العسل'],['🌧️','المطر'],['🕋','الكعبة'],['🥛','الحليب'],['🌴','النخلة'],['🐦','الطائر']];
  /* عبارات تُسمَع ثم يختار الطفل متى تُقال */
  var P=[
   ['بسم الله',['قبل الأكل','بعد الأكل','عند العطاس'],'نقول «بسم الله» قبل أن نأكل.'],
   ['الحمد لله',['بعد الأكل','قبل النوم فقط','عند الدخول'],'نحمد الله بعد الطعام وعلى كل نعمة.'],
   ['السلام عليكم',['عند لقاء أحد','عند الأكل','عند العطاس'],'السلام تحيّة المسلمين عند اللقاء.'],
   ['جزاك الله خيرًا',['عند شكر أحد','عند الاستيقاظ','عند الأكل'],'هكذا نشكر من أحسن إلينا.'],
   ['يرحمك الله',['لمن عطس وحمد الله','لمن دخل البيت','لمن أكل'],'نقولها لمن عطس وقال «الحمد لله».']
  ];
  var K=6,SS=null,ov=null;
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function sn(){if(!S.sn)S.sn={best:0,n:0};return S.sn}
  function canSpeak(){return 'speechSynthesis' in window}
  function say(t){try{speakNow(t)}catch(e){}}
  function others(arr,idx,n){return shuf(arr.filter(function(_,i){return i!==idx})).slice(0,n)}
  function build(){
    var out=[],kinds=shuf(['hear','see','name','hear','see','phrase']);
    var used={};
    kinds.forEach(function(k){
      if(k==='phrase'){
        var p=P[Math.floor(Math.random()*P.length)];
        out.push({k:k,say:p[0],q:p[0],o:shuf(p[1].map(function(t,i){return {t:t,c:i===0}})),n:p[2]});return;
      }
      var i;do{i=Math.floor(Math.random()*W.length)}while(used[i]);used[i]=1;
      var w=W[i],ot=others(W,i,2),opts;
      if(k==='see')opts=[{t:w[1],c:1}].concat(ot.map(function(x){return {t:x[1]}}));      /* صورة ← كلمة */
      else if(k==='name')opts=[{t:w[0],c:1,big:1}].concat(ot.map(function(x){return {t:x[0],big:1}})); /* كلمة ← صورة */
      else opts=[{t:w[0],c:1,big:1}].concat(ot.map(function(x){return {t:x[0],big:1}}));   /* صوت ← صورة */
      out.push({k:k,w:w,say:w[1],o:shuf(opts),n:w[0]+' '+w[1]});
    });
    return out;
  }
  function css(){
    if(document.getElementById('sn-css'))return;var s=document.createElement('style');s.id='sn-css';
    s.textContent=
     '.sn-card{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;margin:10px 0;padding:10px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-align:start;cursor:pointer;box-shadow:0 3px 0 var(--line)}'+
     '.sn-card i{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-style:normal;font-size:1.5rem;background:color-mix(in srgb,var(--gold) 22%,transparent)}.sn-card b{display:block;font:800 1rem var(--display)}.sn-card span{display:block;font-size:.85rem;opacity:.75}'+
     '.sn-ov{position:fixed;inset:0;z-index:2400;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));overflow:auto}'+
     '.sn-top{display:flex;align-items:center;gap:10px;margin-bottom:8px}.sn-bar{flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden}.sn-bar i{display:block;height:100%;background:var(--accent);transition:width .3s}'+
     '.sn-x{width:44px;height:44px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font-size:1.1rem;cursor:pointer}'+
     '.sn-q{font:800 1.2rem/1.8 var(--display);text-align:center;margin:8px 2px}.sn-big{font-size:6rem;line-height:1.2;text-align:center;margin:6px 0}'+
     '.sn-ear{display:block;margin:10px auto;width:104px;height:104px;border-radius:50%;border:3px solid var(--accent);background:var(--surface);font-size:3rem;cursor:pointer;box-shadow:0 4px 0 var(--line)}'+
     '.sn-o{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:62px;margin:8px 0;padding:10px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);font:700 1.1rem/1.6 var(--text);cursor:pointer;box-shadow:0 3px 0 var(--line)}'+
     '.sn-o.big{font-size:3rem;min-height:84px;flex:1;margin:6px}.sn-row{display:flex;gap:6px}'+
     '.sn-o.ok{border-color:#2E9B63;background:color-mix(in srgb,#2E9B63 16%,var(--surface))}.sn-o.no{border-color:#C0503D;background:color-mix(in srgb,#C0503D 14%,var(--surface))}.sn-o.dim{opacity:.55}'+
     '.sn-fb{margin:10px 0;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--gold) 16%,var(--surface));border:2px solid color-mix(in srgb,var(--gold) 40%,transparent);line-height:1.9;font-weight:600;text-align:center}'+
     '.sn-go{margin-top:auto;min-height:54px;border-radius:16px;border:0;background:var(--accent);color:#fff;font:800 1.05rem var(--display);cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--accent) 60%,#000)}.sn-res{text-align:center;padding:20px 8px}';
    document.head.appendChild(s);
  }
  function close(){try{speechSynthesis.cancel()}catch(e){}if(ov){ov.remove();ov=null}}
  function frame(inner,pct){
    return '<div class="sn-top"><button class="sn-x" data-sn="x" aria-label="'+E(tt(['إغلاق','Close','Fermer']))+'">✕</button><div class="sn-bar"><i style="width:'+pct+'%"></i></div></div>'+inner;
  }
  function render(){
    if(!ov)return;var c=SS.i;
    if(c>=SS.list.length){
      var m=sn();m.n++;if(SS.ok>m.best)m.best=SS.ok;save();
      ov.innerHTML=frame('<div class="sn-res"><div>'+(window.hoopoe?hoopoe(SS.ok>=4?'cheer':'think',100):'')+'</div><h2>'+E(SS.ok+' / '+SS.list.length)+'</h2><p>'+E(SS.ok===SS.list.length?tt(['ما شاء الله! سمعك وعيناك ممتازتان','MashaAllah! Sharp ears and eyes','Machallah ! Bonnes oreilles et bons yeux']):tt(['أحسنت! العب مرة أخرى لتتحسّن','Well done! Play again to improve','Bravo ! Rejouez pour progresser']))+'</p></div><button class="sn-go" data-sn="again">'+E(tt(['العب مرة أخرى','Play again','Rejouer']))+'</button>',100);
      return;
    }
    var it=SS.list[c],an=SS.ans,h='';
    var noSound=!canSpeak();
    if(it.k==='hear'||it.k==='phrase'){
      h+='<div class="sn-q">'+E(it.k==='hear'?tt(['اسمع الكلمة ثم اختر صورتها','Listen, then pick the picture','Écoutez, puis choisissez l’image']):tt(['اسمع ثم اختر: متى نقولها؟','Listen: when do we say it?','Écoutez : quand la dit-on ?']))+'</div>'+
         '<button class="sn-ear" data-sn="spk" aria-label="'+E(tt(['اسمع','Listen','Écouter']))+'">🔊</button>'+((noSound||it.k==='phrase')?'<div class="sn-q">«'+E(it.say)+'»</div>':'');
    }else if(it.k==='see'){
      h+='<div class="sn-q">'+E(tt(['ما اسم هذه الصورة؟','What is this?','Qu’est-ce que c’est ?']))+'</div><div class="sn-big" aria-hidden="true">'+it.w[0]+'</div>';
    }else{
      h+='<div class="sn-q">'+E(tt(['أين صورة','Which picture is','Où est l’image de']))+' «'+E(it.w[1])+'»؟</div><button class="sn-ear" data-sn="spk" aria-label="'+E(tt(['اسمع','Listen','Écouter']))+'">🔊</button>';
    }
    var big=it.o[0].big;
    h+=(big?'<div class="sn-row">':'')+it.o.map(function(o,i){var cls=an==null?'':(o.c?' ok':(i===an?' no':' dim'));return '<button class="sn-o'+(big?' big':'')+cls+'" data-sn="o" data-i="'+i+'"'+(an!=null?' disabled':'')+'>'+E(o.t)+'</button>'}).join('')+(big?'</div>':'');
    if(an!=null){var good=it.o[an].c;h+='<div class="sn-fb" role="status"><b>'+E(good?tt(['أحسنت!','Well done!','Bravo !']):tt(['قريب! تعلّمتَ شيئًا جديدًا','Close! You learned something','Presque ! Vous avez appris']))+'</b><br>'+E(it.n)+'</div><button class="sn-go" data-sn="next">'+E(tt(['التالي','Next','Suivant']))+'</button>'}
    ov.innerHTML=frame(h,Math.round(c/SS.list.length*100));
    if(an==null&&!S.mute&&!SS.sp[c]&&(it.k==='hear'||it.k==='phrase'||it.k==='name')&&canSpeak()){SS.sp[c]=1;setTimeout(function(){say(it.say)},400)}
  }
  function start(){css();close();SS={list:build(),i:0,ok:0,ans:null,sp:{}};ov=document.createElement('div');ov.className='sn-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);render()}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-sn]');if(!b)return;var a=b.getAttribute('data-sn');
    if(a==='open'){e.preventDefault();start()}
    else if(a==='x')close();
    else if(a==='again')start();
    else if(a==='spk'&&SS){if(canSpeak())say(SS.list[SS.i].say);else toast(tt(['الصوت غير متاح على هذا الجهاز','Sound is not available on this device','Le son n’est pas disponible sur cet appareil']))}
    else if(a==='o'&&SS&&SS.ans==null){
      var i=+b.getAttribute('data-i'),it=SS.list[SS.i];SS.ans=i;
      if(it.o[i].c){SS.ok++;try{addXP(3)}catch(_){}try{SND&&SND.ok&&SND.ok()}catch(_){}}else{try{SND&&SND.wrong&&SND.wrong()}catch(_){}}
      save();render();
    }
    else if(a==='next'&&SS){SS.i++;SS.ans=null;render();if(ov)ov.scrollTop=0}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov)close()});
  function card(){
    var h=document.querySelector('.hm-hero');if(!h||!h.parentNode||document.querySelector('.sn-card'))return;css();
    var b=document.createElement('button');b.className='sn-card';b.setAttribute('data-sn','open');
    var m=sn();
    b.innerHTML='<i aria-hidden="true">👂</i><div style="flex:1;min-width:0"><b>'+E(tt(['اسمع وانظر','Listen & look','Écoute et regarde']))+'</b><span>'+E(tt(['أسئلة بالصوت والصور','Questions with sound and pictures','Questions avec sons et images']))+(m.best?' · '+N(m.best)+'/6':'')+'</span></div>';
    var ref=document.querySelector('.mn-card')||h;
    ref.parentNode.insertBefore(b,ref.nextSibling);
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{card()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
