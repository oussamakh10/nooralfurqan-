/* 19: دون إنترنت — شريط حالة الاتصال + مركز التنزيلات (قصار السور) */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  var st=document.createElement('style');
  st.textContent=
   '#offb{position:fixed;z-index:3100;left:50%;transform:translateX(-50%);top:calc(8px + env(safe-area-inset-top,0px));max-width:92vw;padding:6px 14px;border-radius:99px;background:#5B4A2A;color:#FFF3D6;font:700 .82rem/1.5 var(--text);box-shadow:0 6px 16px -6px rgba(0,0,0,.6);text-align:center}#offb[hidden]{display:none}'+
   '.of-row{display:flex;align-items:center;gap:8px;padding:10px 12px;border:2px solid var(--line);border-radius:14px;background:var(--surface);margin:6px 0}.of-row span{flex:1;min-width:0;font:700 .95rem var(--text)}.of-row small{opacity:.7;font-weight:600}'+
   '.of-btn{min-height:44px;padding:6px 14px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:800 .9rem var(--text);cursor:pointer}.of-btn.pri{background:var(--accent);border-color:var(--accent);color:#fff}.of-btn[disabled]{opacity:.5}'+
   '.of-bar{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:8px 0}.of-bar i{display:block;height:100%;width:0;background:var(--accent);transition:width .3s}'+
   '.of-ok{color:#2E9B63;font-weight:800}.of-off{color:#C0503D;font-weight:800}';
  document.head.appendChild(st);

  /* شريط حالة الاتصال */
  var b=document.createElement('div');b.id='offb';b.hidden=true;b.setAttribute('role','status');b.setAttribute('aria-live','polite');document.body.appendChild(b);
  function offText(){return tt(['أنت دون إنترنت — الدروس والقصص تعمل، والصوتيات المحمّلة فقط','You are offline — lessons and stories work; only downloaded audio plays','Hors ligne — les leçons et histoires fonctionnent ; seul l’audio téléchargé se lit'])}
  function upd(first){
    if(navigator.onLine===false){b.textContent=offText();b.hidden=false}
    else{if(!b.hidden&&!first){try{toast(tt(['عاد الاتصال بالإنترنت','Back online','Connexion rétablie']),{type:'ok'})}catch(e){}}b.hidden=true}
    var o=document.getElementById('of-st');if(o)o.innerHTML=stat();
  }
  window.addEventListener('online',function(){upd()});window.addEventListener('offline',function(){upd()});
  upd(true);
  function stat(){return navigator.onLine===false?'<span class="of-off">'+E(tt(['غير متصل','Offline','Hors ligne']))+'</span>':'<span class="of-ok">'+E(tt(['متصل','Online','En ligne']))+'</span>'}

  /* قصار السور (من الأقصر إلى الأطول تقريبًا) */
  var SHORT=[108,112,103,110,105,114,113,111,109,107,106,102,101,104];
  function nm(n){try{return SN[n-1]}catch(e){return String(n)}}
  function urlOf(n){var r=recById(S.rec);return surahUrl(r,n)}
  function listCached(){
    if(!window.caches)return Promise.resolve([]);
    return caches.open('nf-audio').then(function(c){return c.keys()}).then(function(ks){
      return ks.map(function(k){var m=/(\d{3})\.mp3$/.exec(k.url);return m?{n:+m[1],u:k.url}:null}).filter(Boolean).sort(function(a,b){return a.n-b.n});
    }).catch(function(){return []});
  }
  function dlOne(n,cb){
    var u=urlOf(n);
    return fetch(u,{mode:'cors'}).then(function(r){if(!r.ok)throw 0;
      var tot=+r.headers.get('content-length')||0,rd=r.body&&r.body.getReader?r.body.getReader():null,ch=[],got=0;
      if(!rd)return r.blob();
      var pump=function(){return rd.read().then(function(x){if(x.done)return new Blob(ch,{type:'audio/mpeg'});ch.push(x.value);got+=x.value.length;cb&&cb(tot?got/tot:0);return pump()})};
      return pump();
    }).then(function(bl){return caches.open('nf-audio').then(function(c){return c.put(u,new Response(bl,{headers:{'Content-Type':'audio/mpeg'}}))})});
  }
  var busy=false,stop=false;
  function size(){
    if(!navigator.storage||!navigator.storage.estimate)return Promise.resolve('');
    return navigator.storage.estimate().then(function(e){return e&&e.usage?(Math.round(e.usage/1048576)+' MB'):''}).catch(function(){return ''});
  }
  function view(){
    var ov=document.querySelector('.of-ov');if(!ov)return;
    Promise.all([listCached(),size()]).then(function(r){
      var ls=r[0],sz=r[1],ov2=document.querySelector('.of-ov');if(!ov2)return;
      var body='<div class="of-row"><span>'+E(tt(['حالة الاتصال','Connection','Connexion']))+'</span><b id="of-st">'+stat()+'</b></div>'+
       '<div class="of-row"><span>'+E(tt(['الدروس والقصص والأذكار والنص','Lessons, stories, adhkar and text','Leçons, histoires, invocations et texte']))+'<br><small>'+E(tt(['تعمل دون إنترنت بعد أول فتح','Work offline after the first open','Fonctionnent hors ligne après la première ouverture']))+'</small></span><b class="of-ok">✓</b></div>'+
       '<h3 style="margin:16px 2px 4px;font:800 1rem var(--display)">'+E(tt(['الصوتيات المحمّلة','Downloaded audio','Audio téléchargé']))+'</h3><p class="muted" style="margin:0 2px 8px;font-size:.85rem">'+E(tt(['بصوت القارئ المختار حاليًا.','With the currently selected reciter.','Avec le récitant actuellement choisi.']))+(sz?' · '+E(sz):'')+'</p>'+
       (ls.length?ls.map(function(x){return '<div class="of-row"><span>'+E(nm(x.n))+'</span><button class="of-btn" data-of="del" data-n="'+x.n+'">'+E(tt(['حذف','Delete','Supprimer']))+'</button></div>'}).join(''):'<p class="muted" style="margin:6px 2px">'+E(tt(['لا توجد صوتيات محمّلة بعد.','No downloaded audio yet.','Aucun audio téléchargé.']))+'</p>')+
       '<div class="of-bar" hidden><i></i></div><p class="muted" id="of-msg" style="margin:4px 2px;min-height:1.4em"></p>'+
       '<button class="of-btn pri" data-of="short" style="width:100%;margin-top:6px"'+(busy?' disabled':'')+'>'+E(tt(['تنزيل قصار السور (14 سورة)','Download short surahs (14)','Télécharger les sourates courtes (14)']))+'</button>'+
       (ls.length?'<button class="of-btn" data-of="all" style="width:100%;margin-top:8px">'+E(tt(['حذف كل التنزيلات','Delete all downloads','Tout supprimer']))+'</button>':'');
      ov2.querySelector('.of-body').innerHTML=body;
    });
  }
  function open(){
    var old=document.querySelector('.of-ov');if(old)old.remove();
    var ov=document.createElement('div');ov.className='mp-ov of-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="mp-h"><b>'+E(tt(['الاستخدام دون إنترنت','Offline use','Utilisation hors ligne']))+'</b><button class="mp-x" data-of="x" aria-label="'+E(tt(['إغلاق','Close','Fermer']))+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="of-body"></div>';
    document.body.appendChild(ov);view();
  }
  function msg(t){var m=document.getElementById('of-msg');if(m)m.textContent=t}
  function prog(p){var bar=document.querySelector('.of-bar');if(!bar)return;bar.hidden=false;bar.firstChild.style.width=Math.round(p*100)+'%'}
  function bulk(){
    if(busy)return;
    if(!window.caches||!window.fetch){try{toast(tt(['التنزيل غير مدعوم في هذا المتصفح','Downloads not supported here','Téléchargement non pris en charge']))}catch(e){}return}
    if(navigator.onLine===false){try{toast(tt(['يلزم اتصال بالإنترنت للتنزيل','Internet needed to download','Connexion requise pour télécharger']))}catch(e){}return}
    busy=true;stop=false;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
    var i=0,okN=0,fail=0;
    listCached().then(function(have){
      var hv={};have.forEach(function(x){hv[x.n]=1});var todo=SHORT.filter(function(n){return !hv[n]});
      if(!todo.length){busy=false;msg(tt(['كل قصار السور محمّلة','All short surahs are downloaded','Toutes les sourates courtes sont téléchargées']));return}
      (function next(){
        if(stop||i>=todo.length||!document.querySelector('.of-ov')){busy=false;view();try{toast(okN?tt(['تم التنزيل: '+okN+' سورة','Downloaded '+okN+' surahs','Téléchargé : '+okN+' sourates']):tt(['تعذّر التنزيل (قد يمنعه الموقع المصدر)','Download failed (the source may block it)','Échec du téléchargement']),{type:okN?'ok':'err'})}catch(e){}return}
        var n=todo[i];msg(tt(['جارٍ تنزيل ','Downloading ','Téléchargement de '])+nm(n)+' ('+(i+1)+'/'+todo.length+')');
        dlOne(n,function(p){prog((i+p)/todo.length)}).then(function(){okN++}).catch(function(){fail++}).then(function(){i++;prog(i/todo.length);if(fail>=3&&!okN){i=todo.length}next()});
      })();
    });
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-of]');if(!t)return;var a=t.getAttribute('data-of');
    if(a==='open'){e.preventDefault();var c=document.getElementById('cele');if(c)c.hidden=true;open()}
    else if(a==='x'){stop=true;var o=document.querySelector('.of-ov');if(o)o.remove()}
    else if(a==='short')bulk();
    else if(a==='del'){var n=+t.getAttribute('data-n');caches.open('nf-audio').then(function(c){return c.delete(urlOf(n))}).then(view)}
    else if(a==='all'){caches.open('nf-audio').then(function(c){return c.keys().then(function(ks){return Promise.all(ks.map(function(k){return c.delete(k)}))})}).then(view)}
  });
  /* صف في الإعدادات */
  function ins(){
    var c=document.getElementById('cele');if(!c||c.hidden||c.querySelector('[data-of="open"]'))return;
    var k=c.querySelector('[data-set="kids"]');if(!k)return;var row=k.closest('.setrow');if(!row)return;
    var d=document.createElement('div');d.className='setrow';d.innerHTML='<span>'+E(tt(['الاستخدام دون إنترنت','Offline use','Utilisation hors ligne']))+'</span><button class="tag" data-of="open">'+E(tt(['فتح','Open','Ouvrir']))+'</button>';
    row.parentNode.insertBefore(d,row.nextSibling);
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{ins()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
