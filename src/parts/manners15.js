/* 18: ركن الآداب — مواقف قصيرة يختار فيها الطفل التصرّف الأفضل */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var SCN=[
   {id:1,a:'table',q:'جلستَ إلى المائدة وأمامك طعام لذيذ. ماذا تفعل قبل أن تبدأ؟',o:['أقول «بسم الله» ثم آكل','أبدأ الأكل فورًا','آكل وأنا أتكلم في الهاتف'],n:'نبدأ الطعام بـ«بسم الله»، فهي من آداب الأكل في الإسلام.'},
   {id:2,a:'table',q:'تريد أن تأخذ الطعام والشراب. بأي يد تأكل؟',o:['باليد اليمنى','باليد اليسرى','بأي يد'],n:'نأكل ونشرب باليد اليمنى، وهذا من هدي النبي ﷺ.'},
   {id:3,a:'table',q:'انتهيتَ من الطعام وشبعت. ماذا تقول؟',o:['الحمد لله','لا أقول شيئًا','هذا الطعام لا يعجبني'],n:'نحمد الله على نعمة الطعام، ونشكر من أعدّه لنا.'},
   {id:4,a:'madina',q:'عدتَ من المدرسة ودخلتَ البيت. ماذا تفعل أولًا؟',o:['ألقي السلام على أهل البيت','أدخل دون أن أتكلم','أرمي حقيبتي وأذهب للعب'],n:'نسلّم عند دخول البيت، فالسلام يجلب المحبة والبركة.'},
   {id:5,a:'tents',q:'باب غرفة أمك مغلق وتريد الدخول. ماذا تفعل؟',o:['أطرق الباب وأستأذن','أفتح الباب مباشرة','أنادي بصوت عالٍ جدًا'],n:'نستأذن قبل الدخول، وهذا أدب علّمنا إياه القرآن.'},
   {id:6,a:'tents',q:'أمك تناديك وأنت تلعب. ماذا تفعل؟',o:['ألبّي النداء وأذهب إليها بلطف','أتظاهر أني لم أسمع','أقول «بعد قليل!» بغضب'],n:'بر الوالدين من أعظم الأعمال، ونجيبهما بلطف واحترام.'},
   {id:7,a:'market',q:'رأيتَ جارةً كبيرة في السن تحمل أكياسًا ثقيلة. ماذا تفعل؟',o:['أعرض عليها المساعدة','أتجاهلها وأكمل طريقي','أضحك منها'],n:'نساعد الكبار والجيران، ففي ذلك أجر وكرم أخلاق.'},
   {id:8,a:'table',q:'كسرتَ كأسًا بالخطأ ولم يرك أحد. ماذا تفعل؟',o:['أخبر أمي بصدق','أخفي القطع','أقول إن أخي هو من كسرها'],n:'الصدق يهدي إلى الخير، والنبي ﷺ علّمنا أن نكون صادقين.'},
   {id:9,a:'market',q:'وجدتَ لعبة زميلك ساقطة على الأرض. ماذا تفعل؟',o:['أعيدها إليه','آخذها لنفسي','أتركها في مكانها'],n:'الأمانة من أخلاق المسلم، ونردّ الحقوق لأصحابها.'},
   {id:10,a:'mosque',q:'دخلتَ المسجد مع أبيك. كيف تتصرف؟',o:['أهدأ وأحترم المكان','أركض وألعب مع الأطفال','أرفع صوتي بالكلام'],n:'المسجد بيت الله، فنحافظ فيه على الهدوء والنظافة.'},
   {id:11,a:'orchard',q:'عطس صديقك وقال «الحمد لله». ماذا تقول له؟',o:['يرحمك الله','أضحك عليه','لا أقول شيئًا'],n:'إذا عطس المسلم وحمد الله قلنا له: «يرحمك الله».'},
   {id:12,a:'land',q:'رأيتَ حجرًا كبيرًا في الطريق قد يعثر به الناس. ماذا تفعل؟',o:['أزيله من الطريق','أتجاوزه وأمضي','أركله بقدمي'],n:'إزالة الأذى عن الطريق عمل صالح وصدقة.'},
   {id:13,a:'madina',q:'قابلتَ صديقًا في الطريق. ماذا تفعل؟',o:['أبتسم وأسلّم عليه','أنظر إلى الأرض وأمضي','أعبس في وجهه'],n:'التبسّم في وجه أخيك صدقة، والسلام يزيد المودة.'},
   {id:14,a:'city',q:'أخطأ زميلك في الإجابة أمام الصف. ماذا تفعل؟',o:['أشجّعه وأساعده بلطف','أسخر منه','أصحّح له بصوت عالٍ أمام الجميع'],n:'نتكلم بالكلمة الطيبة ولا نسخر من أحد.'},
   {id:15,a:'madina',q:'المعلّم يشرح الدرس. ماذا تفعل؟',o:['أنصت وأرفع يدي لأسأل','أتحدث مع زميلي','ألهو بأدواتي'],n:'نحترم المعلّم ونُنصت له، فالعلم يُؤخذ بالأدب.'},
   {id:16,a:'spring',q:'انتهيتَ من اللعب في التراب وسيحين وقت الأكل. ماذا تفعل؟',o:['أغسل يديّ بالماء والصابون','أمسحهما بثيابي','آكل مباشرة'],n:'الطُّهور شطر الإيمان، ونغسل أيدينا قبل الأكل وبعده.'},
   {id:17,a:'night',q:'حان وقت النوم. ماذا تفعل؟',o:['أقول «باسمك اللهم أموت وأحيا» وأنام','أبقى مستيقظًا حتى منتصف الليل','أنام وأنا أشاهد الشاشة'],n:'نذكر الله قبل النوم وننام مبكرًا ليرتاح الجسم.'},
   {id:18,a:'orchard',q:'أهداك صديقك هدية بسيطة. ماذا تقول؟',o:['جزاك الله خيرًا، شكرًا لك','لا أريدها','أصمت وآخذها'],n:'من لا يشكر الناس لا يشكر الله، فنقول: «جزاك الله خيرًا».'},
   {id:19,a:'mosquedusk',q:'سمعتَ الأذان وأنت تلعب. ماذا تفعل؟',o:['أتوقف وأستعد للصلاة','أكمل اللعب حتى أنتهي','أرفع صوت التلفاز'],n:'إذا سمعنا الأذان استعددنا للصلاة، فهي أحب الأعمال إلى الله.'},
   {id:20,a:'tents',q:'معك حلوى، وبجانبك صديق ليس معه شيء. ماذا تفعل؟',o:['أشاركه','آكلها وحدي','أخفيها عنه'],n:'التشارك يزيد المحبة بين الناس، وقد حثّنا الإسلام على الكرم والعطاء.'}
  ];
  var K=5,SS=null;
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function mn(){if(!S.mn)S.mn={seen:{}};return S.mn}
  function css(){
    if(document.getElementById('mn-css'))return;var s=document.createElement('style');s.id='mn-css';
    s.textContent=
     '.mn-card{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;margin:10px 0;padding:10px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-align:start;cursor:pointer;box-shadow:0 3px 0 var(--line);font:inherit}'+
     '.mn-card i{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--gold) 22%,transparent);color:var(--gold-t,var(--fg))}.mn-card b{display:block;font:800 1rem var(--display)}.mn-card span{display:block;font:600 .82rem var(--text);opacity:.75}'+
     '.mn-ov{position:fixed;inset:0;z-index:2400;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));overflow:auto}'+
     '.mn-top{display:flex;align-items:center;gap:10px;margin-bottom:8px}.mn-bar{flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden}.mn-bar i{display:block;height:100%;background:var(--accent);transition:width .3s}'+
     '.mn-x{width:44px;height:44px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);display:grid;place-items:center;cursor:pointer}'+
     '.mn-q{font:800 1.2rem/1.8 var(--display);margin:10px 2px}.mn-sp{display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer;margin-inline-start:8px;vertical-align:middle}'+
     '.mn-o{display:flex;align-items:center;gap:10px;width:100%;min-height:62px;margin:8px 0;padding:10px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-align:start;font:700 1.02rem/1.6 var(--text);cursor:pointer;box-shadow:0 3px 0 var(--line)}'+
     '.mn-o.ok{border-color:#2E9B63;background:color-mix(in srgb,#2E9B63 16%,var(--surface))}.mn-o.no{border-color:#C0503D;background:color-mix(in srgb,#C0503D 14%,var(--surface))}.mn-o.dim{opacity:.55}'+
     '.mn-fb{margin:10px 0;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--gold) 16%,var(--surface));border:2px solid color-mix(in srgb,var(--gold) 40%,transparent);line-height:1.9;font-weight:600}.mn-fb b{display:block;font:800 1rem var(--display);margin-bottom:2px}'+
     '.mn-go{margin-top:auto;min-height:54px;border-radius:16px;border:0;background:var(--accent);color:#fff;font:800 1.05rem var(--display);cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--accent) 60%,#000)}'+
     '.mn-res{text-align:center;padding:20px 8px}.mn-res h2{margin:6px 0}';
    document.head.appendChild(s);
  }
  function say(t){try{speakNow(t)}catch(e){}}
  function pick(){
    var m=mn(),fresh=SCN.filter(function(x){return !m.seen[x.id]}),pool=fresh.length>=K?fresh:SCN;
    return shuf(pool).slice(0,K).map(function(x){return {s:x,o:shuf(x.o.map(function(t,i){return {t:t,c:i===0}}))}});
  }
  var ov=null;
  function close(){try{speechSynthesis.cancel()}catch(e){}if(ov){ov.remove();ov=null}}
  function frame(inner,pct){
    return '<div class="mn-top"><button class="mn-x" data-mn="x" aria-label="'+E(tt(['إغلاق','Close','Fermer']))+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="mn-bar"><i style="width:'+pct+'%"></i></div></div>'+inner;
  }
  function render(){
    if(!ov)return;var c=SS.i;
    if(c>=SS.list.length){
      var k=Math.round(SS.ok/SS.list.length*3);
      ov.innerHTML=frame('<div class="mn-res"><div>'+hoopoe(SS.ok>=3?'cheer':'think',100)+'</div><h2>'+E(tt([SS.ok===SS.list.length?'ممتاز! أخلاقك رائعة':'أحسنت! تعلّمتَ آدابًا جديدة','Great manners!','Bravo !']))+'</h2><div style="font:800 1.6rem var(--display);color:var(--gold-t,var(--gold))">'+SS.ok+' / '+SS.list.length+'</div><p class="muted">'+E(tt(['كل موقف تتعلمه يجعلك أقرب إلى أخلاق النبي ﷺ.','Every lesson brings you closer to the Prophet’s ﷺ manners.','Chaque leçon vous rapproche des bonnes manières du Prophète ﷺ.']))+'</p></div><button class="mn-go" data-mn="again">'+E(tt(['مواقف جديدة','New situations','Nouvelles situations']))+'</button>',100);
      return;
    }
    var it=SS.list[c],an=SS.ans;
    var h='<div style="max-width:300px;margin:0 auto;width:100%">'+(window.__nfArt?__nfArt(it.s.a,{k:'s'},it.s.id):'')+'</div><div class="mn-q">'+E(it.s.q)+'<button class="mn-sp" data-mn="spk" aria-label="'+E(tt(['اسمع','Listen','Écouter']))+'">🔊</button></div>';
    it.o.forEach(function(o,i){var cls=an==null?'':(o.c?' ok':(i===an?' no':' dim'));h+='<button class="mn-o'+cls+'" data-mn="o" data-i="'+i+'"'+(an!=null?' disabled':'')+'><span>'+E(o.t)+'</span></button>'});
    if(an!=null){var good=it.o[an].c;h+='<div class="mn-fb" role="status"><b>'+E(good?tt(['أحسنت!','Well done!','Bravo !']):tt(['حاول مرة أخرى في المرة القادمة','Try again next time','Réessayez la prochaine fois']))+'</b>'+(good?'':'<span>'+E(tt(['الأفضل: ','Better: ','Mieux : ']))+'</span><span>'+E(it.o.filter(function(o){return o.c})[0].t)+'</span>. ')+'<span>'+E(it.s.n)+'</span></div><button class="mn-go" data-mn="next">'+E(c+1<SS.list.length?tt(['التالي','Next','Suivant']):tt(['النتيجة','Result','Résultat']))+'</button>'}
    ov.innerHTML=frame(h,Math.round(c/SS.list.length*100));
    if(an==null&&S.kids&&!S.mute&&!SS.sp[c]){SS.sp[c]=1;setTimeout(function(){say(it.s.q)},350)}
  }
  function start(){css();close();SS={list:pick(),i:0,ok:0,ans:null,sp:{}};ov=document.createElement('div');ov.className='mn-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);render()}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-mn]');if(!b)return;var a=b.getAttribute('data-mn');
    if(a==='open'){e.preventDefault();start()}
    else if(a==='x')close();
    else if(a==='again')start();
    else if(a==='spk'){say(SS.list[SS.i].s.q+'. '+SS.list[SS.i].o.map(function(o){return o.t}).join('. '))}
    else if(a==='o'&&SS&&SS.ans==null){
      var i=+b.getAttribute('data-i'),it=SS.list[SS.i];SS.ans=i;
      if(it.o[i].c){SS.ok++;var m=mn();if(!m.seen[it.s.id]){m.seen[it.s.id]=1;try{addXP(5)}catch(_){}}try{SND&&SND.ok&&SND.ok()}catch(_){}}
      save();render();
      var fb=ov.querySelector('.mn-fb');if(fb&&!S.mute&&S.kids)say(fb.innerText.replace(/\s+/g,' '));
    }
    else if(a==='next'&&SS){SS.i++;SS.ans=null;render();if(ov)ov.scrollTop=0}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov)close()});
  function card(){
    var h=document.querySelector('.hm-hero');if(!h||!h.parentNode||document.querySelector('.mn-card'))return;css();
    var b=document.createElement('button');b.className='mn-card';b.setAttribute('data-mn','open');
    var seen=Object.keys((S.mn&&S.mn.seen)||{}).length;
    b.innerHTML='<i aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.500-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.500-9 9-9 9z"/></svg></i><div style="flex:1;min-width:0"><b>'+E(tt(['ركن الآداب','Manners corner','Coin des bonnes manières']))+'</b><span>'+E(tt(['ماذا تفعل في هذا الموقف؟','What would you do?','Que feriez-vous ?']))+' · '+seen+'/'+SCN.length+'</span></div>';
    h.parentNode.insertBefore(b,h.nextSibling);
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{card()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
  window.__nfManners=SCN;
})();
