/* 16: القصص 2 — سرد صوتي متزامن، ملصقات، لمس الرسوم، رسوم الأسئلة، خريطة الرحلات */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function sv(d,sz){return '<svg width="'+(sz||20)+'" height="'+(sz||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'}
  var IPLAY='<path d="M7 4l13 8-13 8z" fill="currentColor"/>',IPAUSE='<path d="M7 5v14M17 5v14"/>',IMAP='<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',IMEDAL='<circle cx="12" cy="9" r="6"/><path d="M8.500 14L7 22l5-3 5 3-1.500-8"/>';
  function ST(){return window.__SIRA_ST||[]}
  function stInfo(id){return ST().filter(function(x){return x.id===id})[0]}
  function speakTxt(txt,cb){
    try{
      var u=new SpeechSynthesisUtterance(txt);u.lang={ar:'ar-SA',en:'en-US',fr:'fr-FR'}[window.LANG]||'ar-SA';
      var vs=[];try{vs=(speechSynthesis.getVoices()||[]).filter(function(v){return /^ar/i.test(v.lang)})}catch(e){}
      var vx=S.vx|0;if(vs.length&&(!window.LANG||LANG==='ar'))u.voice=vs[vx%vs.length];
      u.rate=S.kids?.85:(vx%2?.92:1);
      var done=false,fin=function(){if(done)return;done=true;clearTimeout(tm);cb&&cb()};
      var tm=setTimeout(fin,Math.max(3000,txt.length*130+2500));
      u.onend=fin;u.onerror=fin;
      speechSynthesis.cancel();speechSynthesis.speak(u);
    }catch(e){cb&&setTimeout(cb,400)}
  }

  /* ───── CSS ───── */
  var st=document.createElement('style');
  st.textContent=
   '.sr-x.nar-b.on{background:var(--accent);color:#fff;border-color:var(--accent)}'+
   '.nar-big{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;margin:10px 0 4px;border:2px solid var(--line);border-radius:16px;background:var(--surface);color:var(--fg);font:800 .98rem var(--display);cursor:pointer}.nar-big.on{background:var(--accent);color:#fff;border-color:var(--accent)}'+
   '.nar-s{border-radius:6px;transition:background .25s,box-shadow .25s}.nar-s.nar-on{background:color-mix(in srgb,var(--gold) 38%,transparent);box-shadow:0 0 0 3px color-mix(in srgb,var(--gold) 38%,transparent)}'+
   '.stk{position:relative;width:76px;height:76px;border-radius:50%;overflow:hidden;border:3px solid var(--gold);box-shadow:0 4px 10px -4px rgba(0,0,0,.5);background:#234}'+
   '.stk .sr-art{position:absolute;inset:0;margin:0;border:0;border-radius:0;box-shadow:none}.stk .sr-art svg{position:absolute;left:50%;top:0;transform:translateX(-50%);width:auto!important;height:100%!important}'+
   '.stk.lk{border-color:var(--line);filter:grayscale(1) brightness(.55);opacity:.55}.stk.s2{border-color:#B8C2CC}'+
   '.stk-pop{display:flex;flex-direction:column;align-items:center;gap:6px;margin:6px 0 4px;animation:stkp .6s cubic-bezier(.2,1.4,.4,1) both}.stk-pop .stk{width:96px;height:96px}.stk-pop b{font:800 .95rem var(--display);color:var(--gold-t,var(--fg));text-align:center}@keyframes stkp{from{transform:scale(.2) rotate(-25deg);opacity:0}to{transform:none;opacity:1}}'+
   '.stk-al{margin:12px 0;border:2px solid var(--line);border-radius:18px;background:var(--surface);overflow:hidden}.stk-al summary{cursor:pointer;list-style:none;padding:12px 14px;font:800 1rem var(--display);display:flex;align-items:center;gap:8px;min-height:48px}.stk-al summary::-webkit-details-marker{display:none}.stk-al summary span{margin-inline-start:auto;font:700 .85rem var(--text);opacity:.75}'+
   '.stk-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:12px 8px;padding:6px 12px 16px;justify-items:center}.stk-i{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;font:700 .72rem/1.3 var(--text);max-width:92px}.stk-i em{font-style:normal;color:var(--gold-t,var(--gold));letter-spacing:1px;font-size:.8rem}'+
   '.mp-open{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:50px;margin:10px 0;border:2px solid var(--line);border-radius:16px;background:var(--surface);color:var(--fg);font:800 .98rem var(--display);cursor:pointer;box-shadow:0 3px 0 var(--line)}'+
   '.mp-ov{position:fixed;inset:0;z-index:2500;background:var(--bg);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));overflow:auto;animation:mpin .25s ease}@keyframes mpin{from{opacity:0;transform:translateY(14px)}}'+
   '.mp-h{display:flex;align-items:center;gap:10px;margin-bottom:8px}.mp-h b{font:800 1.15rem var(--display);flex:1}.mp-x{width:44px;height:44px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);display:grid;place-items:center;cursor:pointer}'+
   '.mp-svg{direction:ltr;width:100%;height:auto;border-radius:18px;border:2px solid var(--line);background:#E9D9B2;display:block}.mp-svg .pn{cursor:pointer}'+
   '.mp-svg .rt{stroke-dasharray:1;stroke-dashoffset:1;animation:mpd 3.2s ease forwards}@keyframes mpd{to{stroke-dashoffset:0}}'+
   '.mp-ch{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.mp-ch button{min-height:44px;padding:8px 14px;border-radius:999px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:700 .9rem var(--text);cursor:pointer}.mp-ch button.on{background:var(--accent);border-color:var(--accent);color:#fff}'+
   '.mp-lg{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.mp-lg button{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 14px 6px 6px;border-radius:999px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:800 1rem var(--text);cursor:pointer}.mp-lg i{font-style:normal;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 .95rem var(--display)}'+
   '.mp-t{font:800 .9rem var(--display);margin:14px 2px 0;opacity:.8}.mp-ch{margin-top:6px!important}'+
   '.mp-n{font:600 .95rem/1.9 var(--text);margin:4px 2px}.mp-s{font:600 .78rem var(--text);opacity:.7;margin:6px 2px}'+
   '.qart{max-width:210px;margin:0 auto 8px}.kids .qart{max-width:270px}.qart .sr-art{margin:0}'+
   '.sr-nm{position:absolute;top:10px;inset-inline:10px;margin-inline:auto;width:max-content;max-width:calc(100% - 24px);display:grid;gap:3px;padding:9px 16px 10px;border-radius:16px;background:rgba(255,251,238,.97);color:#2B2A1C;text-align:center;line-height:1.5;pointer-events:none;box-shadow:0 8px 20px rgba(20,30,20,.28),0 0 0 1px rgba(191,147,52,.45);animation:srnm .22s ease both}.sr-nm::before{content:"";width:26px;height:3px;border-radius:3px;background:#D9A93F;margin:0 auto 3px}.sr-nm b{font:800 1rem var(--display);color:#1F5F55}.sr-nm small{font:500 .8rem/1.55 var(--text);color:#5D5A45}@keyframes srnm{from{opacity:0;transform:translateY(-6px)}}@media (prefers-reduced-motion:reduce){.sr-nm{animation:none}}'+
   '.sr-art .fg{cursor:pointer}.sr-art svg>rect{pointer-events:none}'+
   '.tap-hint{text-align:center;font:700 .8rem var(--text);opacity:.7;margin:-6px 0 8px}'+
   '@media (prefers-reduced-motion:reduce){.mp-svg .rt{animation:none;stroke-dashoffset:0}.stk-pop,.mp-ov{animation:none}}';
  document.head.appendChild(st);

  /* ───── 1) سرد صوتي متزامن ───── */
  var NAR={on:false,el:null,pend:null,tok:0,tm:0};
  function nbtn(){return document.querySelector('.nar-b')}
  function paint(){[].forEach.call(document.querySelectorAll('.nar-big'),function(x){x.classList.toggle('on',NAR.on);x.innerHTML=sv(NAR.on?IPAUSE:IPLAY,20)+'<span>'+(NAR.on?tt(['إيقاف الاستماع','Stop listening','Arrêter l\'écoute']):tt(['استمع للقصة','Listen to the story','Écouter l\'histoire']))+'</span>'});var b=nbtn();if(!b)return;b.classList.toggle('on',NAR.on);b.innerHTML=sv(NAR.on?IPAUSE:IPLAY,20);b.setAttribute('aria-pressed',NAR.on?'true':'false')}
  function stopNar(){NAR.on=false;NAR.tok++;NAR.el=null;clearTimeout(NAR.tm);try{speechSynthesis.cancel()}catch(e){}[].forEach.call(document.querySelectorAll('.nar-on'),function(x){x.classList.remove('nar-on')});paint()}
  function pieces(sl){
    var out=[],h2=sl.querySelector('.sr-banner h2');if(h2)out.push({el:null,t:h2.textContent.trim()});
    [].forEach.call(sl.querySelectorAll('.sr-pgc p,.sr-sum,.sr-fa li'),function(el){
      if(!el.dataset.nw){
        el.dataset.nw='1';
        var tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],n;while((n=tw.nextNode()))nodes.push(n);
        nodes.forEach(function(nd){
          var ps=nd.nodeValue.split(/(?<=[.!؟?])\s+/).filter(function(x){return x.trim()});if(!ps.length)return;
          var f=document.createDocumentFragment();
          ps.forEach(function(x,i){var sp=document.createElement('span');sp.className='nar-s';sp.textContent=x+(i<ps.length-1?' ':'');f.appendChild(sp)});
          nd.parentNode.replaceChild(f,nd);
        });
      }
      [].forEach.call(el.querySelectorAll('.nar-s'),function(sp){out.push({el:sp,t:sp.textContent.trim()})});
    });
    return out;
  }
  function narrate(sl){
    var tok=++NAR.tok;NAR.el=sl;var ps=pieces(sl);
    function go(i){
      if(tok!==NAR.tok||!NAR.on)return;
      [].forEach.call(document.querySelectorAll('.nar-on'),function(x){x.classList.remove('nar-on')});
      if(i>=ps.length){
        NAR.tm=setTimeout(function(){
          if(tok!==NAR.tok||!NAR.on)return;
          var nx=document.querySelector('.sr-rd [data-sira="pg"][data-d="1"]');
          if(nx)nx.click();else stopNar();
        },900);return}
      var p=ps[i];if(p.el){p.el.classList.add('nar-on');try{p.el.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}
      speakTxt(p.t,function(){go(i+1)});
    }
    go(0);
  }
  function addNarBtn(){
    var top=document.querySelector('.sr-rd .sr-top');
    if(!top){if(NAR.on)stopNar();return}
    if(!top.querySelector('.nar-b')){
      var b=document.createElement('button');b.className='sr-x nar-b';b.setAttribute('data-act','nar-toggle');
      b.setAttribute('aria-label',tt(['تشغيل القصة تلقائيًا بالصوت','Auto-play the story aloud','Lecture automatique de l\'histoire']));top.appendChild(b);paint();
    }
    var sl=document.getElementById('sr-slide');
    if(sl&&!sl.querySelector('.nar-big')&&sl.querySelector('.sr-pgc,.sr-sum,.sr-fa')){var nb=document.createElement('button');nb.type='button';nb.className='nar-big';nb.setAttribute('data-act','nar-toggle');var bn=sl.querySelector('.sr-banner');if(bn)bn.insertAdjacentElement('afterend',nb);else sl.insertBefore(nb,sl.firstChild);paint()}
    if(NAR.on&&sl&&sl!==NAR.el&&sl!==NAR.pend){var s2=sl;NAR.pend=s2;setTimeout(function(){NAR.pend=null;if(NAR.on&&document.getElementById('sr-slide')===s2&&NAR.el!==s2)narrate(s2)},500)}
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-act="nar-toggle"]');if(!b)return;
    e.stopPropagation();e.preventDefault();
    if(NAR.on){stopNar();return}
    NAR.on=true;paint();var sl=document.getElementById('sr-slide');NAR.el=null;if(sl)narrate(sl);
  },true);

  /* ───── 2) ملصقات ───── */
  function stk(){if(!S.stk)S.stk={};return S.stk}
  function cover(id){var m=window.__nfArtMap&&__nfArtMap[id],c=window.__nfArtCov&&__nfArtCov[id];var nm=c||(m&&m[0]);return nm&&window.__nfArt?__nfArt(nm,null,id):''}
  function stkHtml(id,k){return '<div class="stk'+(k?(k<3?' s2':''):' lk')+'">'+cover(id)+'</div>'}
  function onResult(){
    var r=document.querySelector('.sr-res:not([data-stk])');if(!r)return;r.setAttribute('data-stk','1');
    var d=document.querySelector('.sr-rd [data-sira="done"][data-id]'),sc=document.querySelector('.sr-score2');if(!d||!sc)return;
    var id=+d.getAttribute('data-id'),m=/(\d+)\s*\/\s*(\d+)/.exec(sc.textContent);if(!m||!+m[2])return;
    var n=+m[2],k=Math.round(+m[1]/n*3);if(+m[1]/n<.6)return;k=Math.max(2,k);
    var info=stInfo(id),old=stk()[id]||0,isNew=!old;
    if(k>old){S.stk[id]=k;if(isNew){try{addXP(10)}catch(e){}}save()}
    var holder=r.querySelector('.sr-stars');if(!holder)return;
    holder.insertAdjacentHTML('afterend','<div class="stk-pop">'+stkHtml(id,Math.max(k,old))+'<b>'+(isNew?tt(['ملصق جديد!','New sticker!','Nouvel autocollant !']):tt(['ملصقك','Your sticker','Votre autocollant']))+(info?' · '+E(info.t):'')+'</b></div>');
  }
  function album(){
    var tabs=document.querySelector('.sr-seg2');if(!tabs||document.querySelector('.stk-al'))return;
    var tot=ST().length,got=Object.keys(stk()).length;
    var d=document.createElement('details');d.className='stk-al';
    d.innerHTML='<summary>'+sv(IMEDAL,22)+tt(['ألبوم الملصقات','Sticker album','Album d\'autocollants'])+'<span>'+got+' / '+tot+'</span></summary><div class="stk-g"></div>';
    d.addEventListener('toggle',function(){
      var g=d.querySelector('.stk-g');if(!d.open||g.childElementCount)return;
      g.innerHTML=ST().map(function(x){var k=stk()[x.id]||0;return '<div class="stk-i">'+stkHtml(x.id,k)+'<span>'+E(x.t.replace(' أم المؤمنين',''))+'</span>'+(k?'<em aria-label="'+k+'">'+'★'.repeat(k)+'</em>':'')+'</div>'}).join('');
    });
    var mp=document.createElement('button');mp.className='mp-open';mp.setAttribute('data-mp','open');mp.innerHTML=sv(IMAP,22)+tt(['خريطة الرحلات','Journey map','Carte des voyages']);
    tabs.insertAdjacentElement('afterend',d);d.insertAdjacentElement('beforebegin',mp);
  }

  /* ───── 3) لمس الرسوم ───── */
  var SCN='garden الجنة|Paradise|Le paradis;land الأرض|The land|La terre;night الليل|The night|La nuit;high السماء|The sky|Le ciel;arkbuild بناء السفينة|Building the ark|La construction de l\'arche;flood الطوفان|The flood|Le déluge;arkend السفينة|The ark|L\'arche;ad قوم عاد|The people of Ad|Le peuple d\'Ad;wind الريح|The wind|Le vent;camelrock الناقة|The she-camel|La chamelle;ibsky النجوم|The stars|Les étoiles;fire النار|The fire|Le feu;kaaba الكعبة|The Kaaba|La Kaaba;city المدينة|The city|La ville;zamzam زمزم|Zamzam|Zamzam;tents الخيام|The tents|Les tentes;well البئر|The well|Le puits;caravan القافلة|The caravan|La caravane;palace القصر|The palace|Le palais;spring العين|The spring|La source;market السوق|The market|Le marché;nile النيل|The Nile|Le Nil;bush الشجرة المباركة|The blessed tree|L\'arbre béni;sea البحر|The sea|La mer;tur جبل الطور|Mount Tur|Le mont Tur;mountain الجبل|The mountain|La montagne;mtbirds الطيور|The birds|Les oiseaux;valley وادي النمل|Valley of the ants|La vallée des fourmis;hoopoe الهدهد|The hoopoe|La huppe;whale الحوت|The whale|La baleine;gourd اليقطين|The gourd|La courge;sanctuary الحرم|The sanctuary|Le sanctuaire;palm النخلة|The palm tree|Le palmier;table المائدة|The table|La table;fil عام الفيل|Year of the Elephant|L\'année de l\'éléphant;cave الغار|The cave|La grotte;ship السفينة|The ship|Le bateau;mosque المسجد|The mosque|La mosquée;mosquenight المسجد ليلًا|The mosque at night|La mosquée la nuit;mosquedusk المسجد عند الغروب|The mosque at sunset|La mosquée au coucher du soleil;madina المدينة المنورة|Madinah|Médine;orchard البستان|The orchard|Le verger;aqsa المسجد الأقصى|Al-Aqsa Mosque|La mosquée Al-Aqsa;miraj المعراج|The Miraj|Le Miraj;trench الخندق|The trench|La tranchée;scroll الصحيفة|The scroll|Le parchemin;arafat عرفة|Arafah|Arafat;banners الرايات|The banners|Les bannières;uhud جبل أحد|Mount Uhud|Le mont Uhud;tree الشجرة|The tree|L\'arbre;fivestars خمسة رسل|Five messengers|Cinq messagers'.split(';').reduce(function(o,x){var i=x.indexOf(' ');o[x.slice(0,i)]=x.slice(i+1).split('|');return o},{});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.sr-art');if(!a||e.target.closest('[data-sira],button'))return;
    a.classList.remove('tap');void a.offsetWidth;a.classList.add('tap');setTimeout(function(){a.classList.remove('tap')},600);
    var t=null,fgEl=e.target.closest&&e.target.closest('.fg');
    if(fgEl){
      var nx=document.querySelector('.sr-rd [data-sira="pg"][data-id],.sr-rd [data-sira="quiz"][data-id]'),info=nx&&stInfo(+nx.getAttribute('data-id')),lb=fgEl.getAttribute('data-lb'),sub='',shown='';
      if(lb){t=lb;shown=lb}
      else if(fgEl.classList.contains('fm')&&info){t=info.t.replace(' أم المؤمنين','');shown=info.t;sub=info.s||''}
      else{t=tt(['شخصية من أهل القصة','A person from the story','Un personnage de l’histoire']);shown=t}
      var old=a.querySelector('.sr-nm');if(old)old.remove();
      var c=document.createElement('div');c.className='sr-nm';c.innerHTML='<b>'+E(shown)+'</b>'+(sub&&!S.kids?'<small>'+E(sub)+'</small>':'');
      a.appendChild(c);setTimeout(function(){try{c.remove()}catch(x){}},4200);
    }
    if(!t&&SCN[a.getAttribute('data-sc')])t=tt(SCN[a.getAttribute('data-sc')]);
    if(t)speakTxt(t);
  });
  function hint(){
    var a=document.querySelector('.sr-rd .sr-art:not([data-h])');if(!a||!a.querySelector('.fg'))return;a.setAttribute('data-h','1');
    a.insertAdjacentHTML('afterend','<div class="tap-hint">'+tt(['المس الشخصية لتعرف من هي','Tap a character to see who it is','Touche un personnage pour savoir qui c’est'])+'</div>');
  }

  /* ───── 4) رسوم الأسئلة ───── */
  var KW=[
   [/الكعبة|البيت الحرام|الطواف|الحجر الأسود|المسجد الحرام/,'kaaba'],
   [/زمزم|الصفا والمروة|السعي/,'zamzam'],
   [/عرفة|عرفات|الحج|الإحرام|التلبية|مزدلفة/,'arafat'],
   [/غار حراء|غار ثور/,'cave'],
   [/المسجد الأقصى|بيت المقدس|الإسراء/,'aqsa'],
   [/المعراج/,'miraj'],
   [/الهجرة|قباء|الأنصار|المدينة المنورة/,'madina'],
   [/غزوة بدر|غزوة أحد|معركة أحد|جبل أحد|غزوة الخندق|الخندق|الراية/,'banners'],
   [/المسجد|الصلاة|صلاة|الأذان|الإقامة|الركعة|ركعات|السجود|الركوع|المحراب|الجمعة|التراويح|القبلة|الفجر|العصر|المغرب|العشاء|الظهر/,'mosque'],
   [/الصيام|الصوم|رمضان|الإفطار|السحور|الهلال|العيد|ليلة القدر|زكاة الفطر/,'mosquedusk'],
   [/الزكاة|الصدقة|الفقير|المسكين|الإنفاق|الربا/,'market'],
   [/الوضوء|الطهارة|الغسل|التيمم/,'spring'],
   [/القرآن|المصحف|السورة|الوحي|جبريل|التجويد|التلاوة/,'high'],
   [/النملة|النمل|الهدهد|سليمان/,'hoopoe'],
   [/الحوت|يونس/,'whale'],
   [/الطوفان|السفينة|نوح/,'flood'],
   [/إبراهيم|الأصنام/,'fire'],
   [/موسى|فرعون|النيل/,'nile'],
   [/ناقة|الإبل|ثمود|صالح/,'camelrock'],
   [/قوم عاد|الريح العقيم/,'wind'],
   [/الفيل|أبرهة/,'fil'],
   [/النجوم|الكواكب|القمر|الشمس|خلق السماوات/,'night'],
   [/الجنة|آدم|حواء/,'garden'],
   [/النخل|التمر|الثمر/,'orchard'],
   [/المائدة|عيسى|مريم/,'table'],
   [/السوق|التجارة|البيع|الأمانة|الغش/,'market'],
   [/البئر|الجب|يوسف/,'well'],
   [/ملكة سبأ|بلقيس|داود/,'palace']
  ];
  window.__nfQKW=KW;
  function qScene(q){var t=q.q||'';for(var i=0;i<KW.length;i++)if(KW[i][0].test(t))return KW[i][1];return null}
  var _rl=renderLesson;
  renderLesson=function(){
    _rl.apply(this,arguments);
    try{
      if(!L)return;
      var q=L.queue&&L.queue[0],m=document.querySelector('#lesson .lmain'),qt=m&&m.querySelector('.qtext');
      if(!q||!qt||m.querySelector('.qart'))return;
      var sc=qScene(q);if(!sc||!window.__nfArt)return;
      var h=__nfArt(sc,null,0);if(!h)return;
      qt.insertAdjacentHTML('beforebegin','<div class="qart">'+h+'</div>');
    }catch(e){}
  };

  /* ───── 5) خريطة الرحلات ───── */
  var P={ur:[46.1,31.0,'أور','Ur','Ur'],haran:[39.0,36.9,'حرّان','Harran','Harran'],khalil:[35.1,31.5,'الخليل','Hebron','Hébron'],misr:[31.2,30.0,'مصر','Egypt','Égypte'],makka:[39.8,21.4,'مكة','Makkah','La Mecque'],madyan:[35.0,28.3,'مدين','Madyan','Madyan'],tur:[33.6,28.5,'الطور','Mount Tur','Mont Tur'],madina:[39.6,24.5,'المدينة','Madinah','Médine'],quds:[35.2,31.8,'بيت المقدس','Jerusalem','Jérusalem'],saba:[44.2,15.4,'سبأ','Saba','Saba']};
  var RT=[
   ['ibrahim',['إبراهيم','Ibrahim','Ibrahim'],'#C0503D',['ur','haran','khalil','misr','khalil','makka'],'خرج إبراهيم عليه السلام من أرض العراق إلى الشام ثم مصر، وأسكن هاجر وابنه إسماعيل قرب مكة.'],
   ['musa',['موسى','Musa','Moussa'],'#2F7FB5',['misr','madyan','tur','misr'],'خرج موسى عليه السلام من مصر إلى مدين، ثم كلّمه الله عند الطور، ثم عاد إلى مصر.'],
   ['yusuf',['يوسف','Yusuf','Youssouf'],'#7C5CBF',['khalil','misr'],'حُمل يوسف عليه السلام من أرض كنعان إلى مصر.'],
   ['sulayman',['الهدهد','The hoopoe','La huppe'],'#1F8A70',['quds','saba','quds'],'طار الهدهد من بيت المقدس إلى سبأ وعاد إلى سليمان عليه السلام بالخبر.'],
   ['isra',['الإسراء','Al-Isra','Al-Isra'],'#B8892B',['makka','quds'],'أُسري بالنبي ﷺ من المسجد الحرام إلى المسجد الأقصى.'],
   ['hijra',['الهجرة','The Hijra','L\'Hégire'],'#2A9AA0',['makka','madina'],'هاجر النبي ﷺ وأبو بكر رضي الله عنه من مكة إلى المدينة.']
  ];
  function px(p){return ((p[0]-27)/28*320).toFixed(1)}
  function py(p){return ((39.5-p[1])/29*260).toFixed(1)}
  var LO={khalil:[7,11,'start'],quds:[7,-4,'start'],misr:[-7,-3,'end'],tur:[-6,11,'end'],madyan:[7,10,'start'],makka:[8,4,'start'],madina:[8,3,'start'],haran:[0,-9,'middle'],ur:[0,-9,'middle'],saba:[0,-9,'middle']};
  function poly(a){return a.map(function(p){return px(p)+','+py(p)}).join(' ')}
  var SEA={med:[[28,31],[31.3,31.2],[34.4,31.5],[35.5,33.9],[35.8,35.5],[36.2,36.6],[32,36.2],[28,36.6]],red:[[32.5,30],[33.6,27.6],[35.5,24],[37.2,21],[39,18],[41.5,14.8],[43.3,12.7],[43.8,12.2],[42.9,15.5],[41,18.6],[39.6,21.3],[38.6,23.6],[37,26],[35,29.2],[34.6,29.6]],gulf:[[47.8,30.2],[49.5,30],[50.8,29],[52,27.6],[54,26.4],[54,24.4],[51.5,24.8],[50,26.2],[48.5,28.5],[47.7,29.6]]};
  function mapHtml(k){
    var r=RT.filter(function(x){return x[0]===k})[0]||RT[0],pts=r[3];
    var d=pts.map(function(n,i){return (i?'L':'M')+px(P[n])+' '+py(P[n])}).join(' ');
    var xs=pts.map(function(n){return +px(P[n])}),ys=pts.map(function(n){return +py(P[n])}),x0=Math.min.apply(0,xs)-60,x1=Math.max.apply(0,xs)+60,y0=Math.min.apply(0,ys)-52,y1=Math.max.apply(0,ys)+52,w=Math.max(x1-x0,110),h=Math.max(y1-y0,w*.8125);
    if(h/w<.8125)h=w*.8125;else w=h/.8125;
    var cx=(x0+x1)/2,cy=(y0+y1)/2,vx=Math.max(0,Math.min(320-w,cx-w/2)),vy=Math.max(0,Math.min(260-h,cy-h/2));if(w>320){w=320;h=260;vx=0;vy=0}
    var vis={},uniq=[];pts.forEach(function(n,i){if(!vis[n]){vis[n]=[];uniq.push(n)}vis[n].push(i+1)});
    var K=w/320,sv2='<svg class="mp-svg" viewBox="'+vx.toFixed(1)+' '+vy.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1)+'" role="img" aria-label="'+E(tt(['خريطة مبسّطة','Simplified map','Carte simplifiée']))+'">'+
     '<rect x="-50" y="-50" width="420" height="360" fill="#E9D9B2"/>'+
     ['med','red','gulf'].map(function(z){return '<polygon points="'+poly(SEA[z])+'" fill="#8EC5E0" stroke="#6FAAC8" stroke-width="1.200"/>'}).join('')+
     '<polygon points="'+poly([[28,36.6],[36.2,36.6],[36.2,38],[28,38]])+'" fill="#DCC995" opacity=".6"/>'+
     '<path id="mprt" class="rt" pathLength="1" d="'+d+'" fill="none" stroke="'+r[2]+'" stroke-width="'+(3.5*K).toFixed(2)+'" stroke-linecap="round" stroke-linejoin="round"/>'+
     '<circle r="'+(5*K).toFixed(2)+'" fill="#FFE680" stroke="#B8892B" stroke-width="1.500"><animateMotion dur="5s" repeatCount="indefinite" path="'+d+'" rotate="0"/></circle>'+
     uniq.map(function(n){var p=P[n],v=vis[n].join('،');return '<g class="pn" data-mp="pt" data-n="'+n+'"><circle cx="'+px(p)+'" cy="'+py(p)+'" r="'+(11*K).toFixed(2)+'" fill="'+r[2]+'" stroke="#fff" stroke-width="'+(2.5*K).toFixed(2)+'"/><text x="'+px(p)+'" y="'+(+py(p)+4.2*K)+'" text-anchor="middle" font-size="'+((vis[n].length>1?9:12)*K).toFixed(2)+'" font-weight="800" fill="#fff" font-family="inherit">'+v+'</text>'+(function(){var o=LO[n]||[0,0,'start'],an=o[2],dx=an==='start'?15*K:an==='end'?-15*K:0,dy=an==='middle'?27*K:4.5*K;return '<text x="'+(+px(p)+dx).toFixed(1)+'" y="'+(+py(p)+dy).toFixed(1)+'" text-anchor="'+an+'" font-size="'+(12*K).toFixed(2)+'" font-weight="800" fill="#2a1c00" stroke="#fff6d8" stroke-width="'+(3*K).toFixed(2)+'" paint-order="stroke" stroke-linejoin="round" font-family="inherit">'+E(tt(p.slice(2)))+'</text>'})()+'</g>'}).join('')+'</svg>';
    return {svg:sv2,note:r[4],lg:'<ol class="mp-lg">'+pts.map(function(n,i){return '<li><button data-mp="pt" data-n="'+n+'"><i style="background:'+r[2]+'">'+(i+1)+'</i>'+E(tt(P[n].slice(2)))+'</button></li>'}).join('')+'</ol>'};
  }
  function openMap(k){
    var old=document.querySelector('.mp-ov');if(old)old.remove();
    k=k||'ibrahim';var m=mapHtml(k),ov=document.createElement('div');ov.className='mp-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
    ov.innerHTML='<div class="mp-h"><b>'+tt(['خريطة الرحلات','Journey map','Carte des voyages'])+'</b><button class="mp-x" data-mp="x" aria-label="'+tt(['إغلاق','Close','Fermer'])+'">'+sv('<path d="M6 6l12 12M18 6L6 18"/>',20)+'</button></div>'+m.svg+'<h3 class="mp-t">'+tt(['المحطات','Stops','Étapes'])+'</h3>'+m.lg+'<h3 class="mp-t">'+tt(['اختر رحلة','Choose a journey','Choisir un voyage'])+'</h3>'+
      '<div class="mp-ch">'+RT.map(function(x){return '<button data-mp="rt" data-k="'+x[0]+'" class="'+(x[0]===k?'on':'')+'">'+E(tt(x[1]))+'</button>'}).join('')+'</div><p class="mp-n">'+E(m.note)+'</p><p class="mp-s">'+tt(['خريطة تقريبية مبسّطة للتوضيح فقط.','A simplified approximate map, for illustration only.','Carte approximative simplifiée, à titre d\'illustration.'])+'</p>';
    document.body.appendChild(ov);var x=ov.querySelector('.mp-x');x&&x.focus();
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-mp]');if(!b)return;
    var a=b.getAttribute('data-mp');
    if(a==='open'){e.preventDefault();openMap('ibrahim')}
    else if(a==='x'){var o=document.querySelector('.mp-ov');o&&o.remove()}
    else if(a==='rt')openMap(b.getAttribute('data-k'));
    else if(a==='pt'){var p=P[b.getAttribute('data-n')];if(p)speakTxt(tt(p.slice(2)))}
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=document.querySelector('.mp-ov');if(o)o.remove()}});

  /* ───── مراقب DOM ───── */
  var raf=0;
  new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;try{addNarBtn();onResult();album();hint()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
