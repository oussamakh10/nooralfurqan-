/* 20: تلاوة الأطفال — استمع (مع تلوين الكلمة) ثم كرّر 3 مرات، آية آية، دون تسجيل صوت */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var SL=[112,114,113,108,103,110,1,106,105,107,111,109,104],REPS=3;
  function kq(){if(!S.kq)S.kq={};return S.kq}
  var ov=null,ST=null,AUD=null,BURL=null;
  function css(){
    if(document.getElementById('kq-css'))return;var s=document.createElement('style');s.id='kq-css';
    s.textContent=
     '.kq-card{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;margin:10px 0;padding:10px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-align:start;cursor:pointer;box-shadow:0 3px 0 var(--line);font:inherit}'+
     '.kq-card i{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 18%,transparent);color:var(--accent)}.kq-card b{display:block;font:800 1rem var(--display)}.kq-card span{display:block;font:600 .82rem var(--text);opacity:.75}'+
     '.kq-ov{position:fixed;inset:0;z-index:2400;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));overflow:auto}'+
     '.kq-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.kq-top h2{flex:1;margin:0;font:800 1.15rem var(--display)}.kq-bar{flex:1;height:10px;border-radius:99px;background:var(--line);overflow:hidden}.kq-bar i{display:block;height:100%;background:var(--accent);transition:width .3s}'+
     '.kq-x{flex:none;width:44px;height:44px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);display:grid;place-items:center;cursor:pointer}'+
     '.kq-s{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;margin:7px 0;padding:8px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);cursor:pointer;text-align:start;font:inherit;box-shadow:0 3px 0 var(--line)}'+
     '.kq-s b{flex:1;font:800 1.1rem var(--display)}.kq-s small{opacity:.7;font-weight:700}.kq-s .kq-ok{color:#2E9B63;font:800 1.1rem var(--display)}'+
     '.kq-ay{margin:12px 0;padding:18px 12px;border-radius:22px;background:var(--surface);border:2px solid color-mix(in srgb,var(--gold) 40%,transparent);text-align:center;font:400 2rem/2.5 var(--quran,serif)}'+
     '.kq-w{border-radius:9px;padding:0 3px;transition:background .15s,color .15s}.kq-w.on{background:color-mix(in srgb,var(--gold) 45%,transparent);color:var(--fg);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 45%,transparent)}'+
     '.kq-act{display:flex;gap:10px;margin:6px 0}.kq-b{flex:1;min-height:60px;border-radius:18px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:800 1.05rem var(--display);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 3px 0 var(--line)}'+
     '.kq-b.pri{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 4px 0 color-mix(in srgb,var(--accent) 60%,#000)}.kq-b[disabled]{opacity:.45}.kq-b.sm{flex:none;min-width:96px}.kq-b[aria-pressed=true]{background:color-mix(in srgb,var(--gold) 35%,var(--surface))}'+
     '.kq-dots{display:flex;justify-content:center;gap:10px;margin:8px 0}.kq-dots i{width:22px;height:22px;border-radius:50%;border:2.5px solid var(--gold);background:transparent}.kq-dots i.f{background:var(--gold)}'+
     '.kq-msg{text-align:center;font:700 1rem/1.8 var(--text);min-height:2.2em;margin:4px 0}.kq-msg.err{color:#C0503D}'+
     '.kq-res{text-align:center;padding:14px 6px}.kq-res h2{margin:6px 0}.kq-full .kq-ay{font-size:1.6rem;line-height:2.2;margin:6px 0;padding:10px 12px}.kq-ay.on{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,var(--surface))}'+
     '.kq-pg{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:8px 0}.kq-pg i{display:block;height:100%;width:0;background:var(--accent);transition:width .3s}';
    document.head.appendChild(s);
  }
  /* ───── الصوت ───── */
  function stopAudio(){
    if(AUD){var a=AUD;AUD=null;a.onended=a.onerror=a.ontimeupdate=null;try{a.pause()}catch(e){}}
    if(BURL){try{URL.revokeObjectURL(BURL)}catch(e){}BURL=null}
    try{speechSynthesis.cancel()}catch(e){}
  }
  function urlOf(s,a){return ayahUrl(recById(S.rec),s,a)}
  function srcFor(url){
    if(!window.caches)return Promise.resolve(url);
    return caches.open('nf-audio').then(function(c){return c.match(url)}).then(function(m){return m?m.blob().then(function(b){BURL=URL.createObjectURL(b);return BURL}):url}).catch(function(){return url});
  }
  function weights(spans){return spans.map(function(w){return String(w.textContent).replace(/[ً-ٰٟۖ-ۭـ]/g,'').length+1})}
  function play(url,spans,onEnd,onErr){
    stopAudio();var tok=++PT;
    srcFor(url).then(function(src){
      if(tok!==PT)return;
      var a=new Audio(src);AUD=a;a.preload='auto';a.playbackRate=ST&&ST.slow?.75:1;
      var wt=weights(spans),tot=wt.reduce(function(x,y){return x+y},0),cum=[],c=0;wt.forEach(function(x){c+=x;cum.push(c/tot)});
      var last=-1;
      function hl(i){if(i===last)return;last=i;spans.forEach(function(w,k){w.classList.toggle('on',k===i)})}
      a.ontimeupdate=function(){if(!a.duration||!isFinite(a.duration))return;var f=a.currentTime/a.duration,i=0;while(i<cum.length-1&&f>cum[i])i++;hl(i)};
      a.onended=function(){if(tok!==PT)return;hl(-1);onEnd()};
      a.onerror=function(){if(tok!==PT)return;hl(-1);onErr()};
      var p=a.play();if(p&&p.catch)p.catch(function(){if(tok===PT)onErr()});
    });
  }
  var PT=0;
  /* ───── الشاشات ───── */
  function close(){PT++;stopAudio();if(ov){ov.remove();ov=null}ST=null}
  function top(inner,right){return '<div class="kq-top"><button class="kq-x" data-kq="x" aria-label="'+E(tt(['إغلاق','Close','Fermer']))+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+inner+(right||'')+'</div>'}
  function listView(){
    var h=top('<h2>'+E(tt(['تلاوة الأطفال','Kids’ recitation','Récitation des enfants']))+'</h2>')+
     '<p class="muted" style="margin:0 2px 8px;line-height:1.8">'+E(tt(['اختر سورة: تسمع كل آية، ثم تكررها بصوتك ثلاث مرات.','Pick a surah: listen to each verse, then repeat it three times aloud.','Choisissez une sourate : écoutez chaque verset, puis répétez-le trois fois à voix haute.']))+'</p>';
    SL.forEach(function(s){var n=Q&&Q.ch[s-1]?Q.ch[s-1][2]:0,d=!!kq()[s];h+='<button class="kq-s" data-kq="open" data-s="'+s+'"><b>'+E(Q.ch[s-1][0])+'</b><small>'+N(n)+' '+E(tt(['آيات','verses','versets']))+'</small>'+(d?'<span class="kq-ok" aria-label="done">✓</span>':'')+'</button>'});
    h+='<div class="kq-pg" hidden><i></i></div><p class="kq-msg" id="kq-m"></p><button class="kq-b" data-kq="dl" style="width:100%;flex:none">'+E(tt(['تنزيل الصوتيات للاستخدام دون إنترنت','Download audio for offline use','Télécharger l’audio hors ligne']))+'</button>';
    return h;
  }
  function wordsHtml(t){return String(t).trim().split(/\s+/).map(function(w){return '<span class="kq-w">'+E(w)+'</span>'}).join(' ')}
  function pracView(){
    var s=ST.s,i=ST.i,n=ST.ay.length,pct=Math.round(i/n*100);
    var h=top('<div class="kq-bar"><i style="width:'+pct+'%"></i></div>','<b style="flex:none">'+N(i+1)+'/'+N(n)+'</b>')+
     '<h3 style="text-align:center;margin:4px 0;font:800 1rem var(--display);opacity:.8">'+E(Q.ch[s-1][0])+'</h3><div class="kq-ay" id="kq-t" lang="ar">'+wordsHtml(ST.ay[i])+'</div>';
    var dots='';for(var k=0;k<REPS;k++)dots+='<i class="'+(k<ST.rep?'f':'')+'"></i>';
    var step=!ST.heard?tt(['1. اضغط «استمع» وانظر إلى الكلمات','1. Press “Listen” and follow the words','1. Appuyez sur « Écouter » et suivez les mots']):(ST.rep<REPS?tt(['2. الآن كرّر الآية بصوتك، ثم اضغط «كرّرتُها»','2. Now repeat the verse aloud, then press “I repeated”','2. Répétez le verset à voix haute, puis appuyez sur « J’ai répété »']):tt(['أحسنت! أتقنتَ هذه الآية','Well done! You have this verse','Bravo ! Vous maîtrisez ce verset']));
    h+='<div class="kq-act"><button class="kq-b pri" data-kq="listen"'+(ST.playing?' disabled':'')+'>'+E(ST.playing?tt(['جارٍ الاستماع…','Listening…','Écoute…']):(ST.heard?tt(['استمع مرة أخرى','Listen again','Écouter encore']):tt(['استمع','Listen','Écouter'])))+'</button><button class="kq-b sm" data-kq="slow" aria-pressed="'+(!!ST.slow)+'">'+E(tt(['بطيء','Slow','Lent']))+'</button></div>'+
     '<div class="kq-dots" aria-label="'+ST.rep+'/'+REPS+'">'+dots+'</div><p class="kq-msg'+(ST.err?' err':'')+'" role="status">'+E(ST.err?tt(['تعذّر تشغيل الصوت. تحقق من الإنترنت، ويمكنك التكرار على كل حال.','Audio could not play. Check your internet; you can still repeat.','Lecture impossible. Vérifiez la connexion ; vous pouvez quand même répéter.']):step)+'</p>';
    if(ST.rep>=REPS)h+='<button class="kq-b pri" data-kq="next" style="width:100%;flex:none;margin-top:6px">'+E(i+1<n?tt(['الآية التالية','Next verse','Verset suivant']):tt(['إنهاء السورة','Finish','Terminer']))+'</button>';
    else h+='<button class="kq-b" data-kq="rep" style="width:100%;flex:none;margin-top:6px"'+((ST.heard&&!ST.playing)?'':' disabled')+'>'+E(tt(['كرّرتُها ✓','I repeated ✓','J’ai répété ✓']))+'</button>';
    return h;
  }
  function doneView(){
    return top('<h2>'+E(Q.ch[ST.s-1][0])+'</h2>')+'<div class="kq-res"><div>'+hoopoe('cheer',110)+'</div><h2>'+E(tt(['ما شاء الله! أتممتَ السورة','Mashaa Allah! You finished the surah','Mashallah ! Vous avez terminé la sourate']))+'</h2><div style="font-size:2rem;letter-spacing:6px;color:var(--gold-t,var(--gold))" aria-hidden="true">★★★</div></div>'+
     '<button class="kq-b pri" data-kq="full" style="width:100%;flex:none">'+E(tt(['اسمع السورة كاملة','Listen to the whole surah','Écouter toute la sourate']))+'</button><button class="kq-b" data-kq="again" style="width:100%;flex:none;margin-top:8px">'+E(tt(['سورة أخرى','Another surah','Une autre sourate']))+'</button>';
  }
  function fullView(){
    var h=top('<h2>'+E(Q.ch[ST.s-1][0])+'</h2>')+'<div class="kq-full">'+ST.ay.map(function(t,k){return '<div class="kq-ay" id="kq-a'+k+'">'+wordsHtml(t)+'</div>'}).join('')+'</div><p class="kq-msg'+(ST.err?' err':'')+'" role="status">'+E(ST.err?tt(['تعذّر تشغيل الصوت.','Audio could not play.','Lecture impossible.']):'')+'</p>'+
     '<button class="kq-b" data-kq="stop" style="width:100%;flex:none">'+E(tt(['إيقاف','Stop','Arrêter']))+'</button>';
    return h;
  }
  function render(){
    if(!ov||!ST)return;
    ov.innerHTML=ST.mode==='prac'?pracView():ST.mode==='done'?doneView():ST.mode==='full'?fullView():listView();
  }
  function listen(){
    if(ST.playing)return;ST.playing=true;ST.err=false;render();
    var spans=[].slice.call(ov.querySelectorAll('#kq-t .kq-w'));
    play(urlOf(ST.s,ST.i+1),spans,function(){ST.playing=false;ST.heard=true;render()},function(){ST.playing=false;ST.heard=true;ST.err=true;render()});
  }
  function playFull(k){
    if(!ST||ST.mode!=='full')return;
    if(k>=ST.ay.length){[].forEach.call(ov.querySelectorAll('.kq-ay.on'),function(x){x.classList.remove('on')});return}
    [].forEach.call(ov.querySelectorAll('.kq-ay.on'),function(x){x.classList.remove('on')});
    var box=ov.querySelector('#kq-a'+k);if(!box)return;box.classList.add('on');try{box.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
    play(urlOf(ST.s,k+1),[].slice.call(box.querySelectorAll('.kq-w')),function(){playFull(k+1)},function(){ST.err=true;var m=ov.querySelector('.kq-msg');if(m){m.classList.add('err');m.textContent=tt(['تعذّر تشغيل الصوت.','Audio could not play.','Lecture impossible.'])}});
  }
  function openSurah(s){
    ST={mode:'prac',s:s,ay:Q.v[s-1].slice(),i:0,rep:0,heard:false,playing:false,slow:false,err:false};render();
  }
  /* تنزيل دون إنترنت */
  var DL=false;
  function dlAll(){
    if(DL)return;
    if(!window.caches||!window.fetch){try{toast(tt(['التنزيل غير مدعوم في هذا المتصفح','Downloads not supported here','Téléchargement non pris en charge']))}catch(e){}return}
    if(navigator.onLine===false){try{toast(tt(['يلزم اتصال بالإنترنت للتنزيل','Internet needed to download','Connexion requise pour télécharger']))}catch(e){}return}
    DL=true;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
    var urls=[];SL.forEach(function(s){for(var a=1;a<=Q.ch[s-1][2];a++)urls.push(urlOf(s,a))});
    var i=0,ok=0,bad=0;
    function ui(){var b=ov&&ov.querySelector('.kq-pg'),m=ov&&ov.querySelector('#kq-m');if(b){b.hidden=false;b.firstChild.style.width=Math.round(i/urls.length*100)+'%'}if(m)m.textContent=tt(['جارٍ التنزيل… ','Downloading… ','Téléchargement… '])+i+'/'+urls.length}
    caches.open('nf-audio').then(function(c){
      (function next(){
        if(!ov||ST&&ST.mode!=='list'||i>=urls.length||(bad>=4&&!ok)){DL=false;var m=ov&&ov.querySelector('#kq-m');if(m)m.textContent=ok?tt(['تم تنزيل '+ok+' آية','Downloaded '+ok+' verses','Téléchargé : '+ok+' versets']):tt(['تعذّر التنزيل (قد يمنعه الموقع المصدر)','Download failed (the source may block it)','Échec du téléchargement']);return}
        var u=urls[i];
        c.match(u).then(function(h){if(h){return}return fetch(u,{mode:'cors'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(bl){return c.put(u,new Response(bl,{headers:{'Content-Type':'audio/mpeg'}}))}).then(function(){ok++})}).catch(function(){bad++}).then(function(){i++;ui();next()});
      })();
    }).catch(function(){DL=false});
  }
  function start(){
    css();close();
    ov=document.createElement('div');ov.className='kq-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);
    ST={mode:'list'};
    loadQ().then(function(){if(ov)render()}).catch(function(){if(ov){ov.innerHTML=top('')+'<p class="kq-msg err">'+E(tt(['تعذّر تحميل نص القرآن','Could not load the Quran text','Impossible de charger le texte']))+'</p>'}});
    ov.innerHTML=top('<h2>…</h2>');
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-kq]');if(!b)return;var a=b.getAttribute('data-kq');
    if(a==='open-card'){e.preventDefault();start();return}
    if(!ov||!ST)return;
    if(a==='x')close();
    else if(a==='open')openSurah(+b.getAttribute('data-s'));
    else if(a==='dl')dlAll();
    else if(a==='listen')listen();
    else if(a==='slow'){ST.slow=!ST.slow;b.setAttribute('aria-pressed',String(ST.slow));if(AUD)AUD.playbackRate=ST.slow?.75:1}
    else if(a==='rep'&&ST.heard&&ST.rep<REPS){ST.rep++;try{SND&&SND.ok&&SND.ok()}catch(_){}render()}
    else if(a==='next'){PT++;stopAudio();ST.i++;ST.rep=0;ST.heard=false;ST.err=false;ST.playing=false;
      if(ST.i>=ST.ay.length){ST.mode='done';var k=kq();if(!k[ST.s]){k[ST.s]=1;try{addXP(20)}catch(_){}}save()}
      render();if(ov)ov.scrollTop=0}
    else if(a==='full'){ST.mode='full';ST.err=false;render();playFull(0)}
    else if(a==='stop'){PT++;stopAudio();ST.mode='done';render()}
    else if(a==='again'){PT++;stopAudio();ST={mode:'list'};render()}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov)close()});
  function card(){
    var h=document.querySelector('.hm-hero');if(!h||!h.parentNode||document.querySelector('.kq-card'))return;css();
    var b=document.createElement('button');b.className='kq-card';b.setAttribute('data-kq','open-card');
    var n=Object.keys(S.kq||{}).length;
    b.innerHTML='<i aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/></svg></i><div style="flex:1;min-width:0"><b>'+E(tt(['تلاوة الأطفال','Kids’ recitation','Récitation des enfants']))+'</b><span>'+E(tt(['استمع ثم كرّر آية آية','Listen, then repeat verse by verse','Écoutez puis répétez verset par verset']))+' · '+n+'/'+SL.length+'</span></div>';
    h.parentNode.insertBefore(b,h.nextSibling);
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{card()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
