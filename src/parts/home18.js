/* ===== home18: جولة تعريفية، تخصيص الرئيسية، ترتيب بالاستعمال، شارة «جديد»، ملفات العائلة ===== */
(function(){
  if(window.__nfH18)return;window.__nfH18=1;
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  function E(s){try{return esc(s)}catch(e){return String(s)}}
  var NEWK=['gm-card','kq-card','mn-card'];
  function key(t){return t.getAttribute('data-d17')||t.getAttribute('data-go')||t.getAttribute('data-act')||''}
  function css(){
    if(document.getElementById('h18css'))return;var s=document.createElement('style');s.id='h18css';
    s.textContent=
    '.hmt{position:relative}.hmt.h18-off{display:none!important}'+
    '.h18-new{position:absolute;top:6px;inset-inline-start:6px;font:800 .62rem/1 var(--display);font-style:normal;padding:3px 6px;border-radius:999px;background:var(--flame,#E8661A);color:#fff;pointer-events:none}'+
    '.d17-h{display:flex!important;align-items:center;justify-content:space-between;gap:8px}'+
    '.h18-edit{flex:none;font:700 .82rem var(--text);padding:4px 12px;border-radius:999px;border:1.5px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer}'+
    '.h18-edit:focus-visible,.h18-x:focus-visible,.h18-pf:focus-visible,.h18-btn:focus-visible,.h18-tn:focus-visible{outline:3px solid var(--focus);outline-offset:2px}'+
    '.h18-ov{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.5);display:flex;align-items:flex-end;justify-content:center}'+
    '.h18-sh{width:100%;max-width:520px;max-height:86vh;overflow:auto;background:var(--bg);color:var(--fg);border-radius:24px 24px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));border:2px solid var(--line);border-bottom:0;display:grid;gap:12px;animation:h18up .22s ease-out}'+
    '@keyframes h18up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}'+
    '.h18-sh h3{margin:0;font:800 1.2rem var(--display)}.h18-sh h4{margin:6px 0 0;font:800 1rem var(--display)}'+
    '.h18-hd{display:flex;align-items:center;justify-content:space-between}'+
    '.h18-x{width:40px;height:40px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font-size:1.1rem;cursor:pointer}'+
    '.h18-pfs{display:grid;gap:8px}.h18-pf{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:700 1rem var(--text);cursor:pointer;text-align:start}'+
    '.h18-pf[aria-current=true]{border-color:var(--accent);background:var(--accent-soft)}.h18-pf small{opacity:.7;font-weight:600}'+
    '.h18-rows{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
    '.h18-row{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;border:2px solid var(--line);background:var(--surface);font:600 .92rem var(--text);cursor:pointer;min-height:44px}.h18-row input{width:20px;height:20px;accent-color:var(--accent)}'+
    '.h18-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
    '.h18-btn{padding:12px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:700 .95rem var(--text);cursor:pointer;min-height:46px}.h18-btn.p{background:var(--accent);border-color:var(--accent-d);color:var(--on-accent)}'+
    '.h18-tour{position:fixed;inset:0;z-index:9600;touch-action:none;overscroll-behavior:contain}'+
    '.h18-sp{position:fixed;border-radius:18px;box-shadow:0 0 0 9999px rgba(0,0,0,.62),0 0 0 3px var(--gold);transition:all .28s ease;pointer-events:none}'+
    '.h18-tc{position:fixed;inset-inline:16px;max-width:420px;margin-inline:auto;background:var(--surface);color:var(--fg);border:2px solid var(--gold);border-radius:20px;padding:14px 16px;display:grid;gap:10px;box-shadow:0 12px 30px rgba(0,0,0,.4)}'+
    '.h18-tc b{font:800 1.1rem var(--display)}.h18-tc p{margin:0;font:500 .95rem/1.6 var(--text)}'+
    '.h18-tr{display:flex;align-items:center;justify-content:space-between;gap:8px}.h18-dots{display:flex;gap:5px}.h18-dots i{width:8px;height:8px;border-radius:50%;background:var(--line)}.h18-dots i.on{background:var(--accent)}'+
    '.h18-tn{padding:9px 18px;border-radius:12px;border:0;border-bottom:4px solid var(--accent-d);background:var(--accent);color:var(--on-accent);font:800 .95rem var(--text);cursor:pointer;min-height:44px}.h18-tn.s{background:transparent;border:0;color:var(--muted);font-weight:700}'+
    '@media (prefers-reduced-motion:reduce){.h18-sh,.h18-sp{animation:none;transition:none}}';
    document.head.appendChild(s);
  }
  /* ---------- الاستعمال والإخفاء والشارة ---------- */
  function apply(){
    var q=document.querySelector('.hm-quick');if(!q)return;css();
    var tl=[].slice.call(q.querySelectorAll('.hmt'));
    var use=S.use18||{},hid=S.hid18||{},tot=0;tl.forEach(function(t){tot+=use[key(t)]||0});
    tl.forEach(function(t,i){
      var k=key(t),off=!!hid[k];
      if(t.classList.contains('h18-off')!==off)t.classList.toggle('h18-off',off);
      var o=tot>=6?String((100-Math.min(use[k]||0,99))*100+i):'';
      if(t.style.order!==o)t.style.order=o;
      var want=NEWK.indexOf(k)>=0&&!use[k]&&S.tour18;
      var b=t.querySelector('.h18-new');
      if(want&&!b){t.insertAdjacentHTML('beforeend','<em class="h18-new" aria-hidden="true">'+E(G(['جديد','New','Nouveau']))+'</em>')}
      else if(!want&&b)b.remove();
    });
    var h=document.querySelector('.d17-h');
    if(h&&!h.querySelector('.h18-edit')){
      var bt=document.createElement('button');bt.className='h18-edit';bt.setAttribute('data-h18','open');bt.type='button';bt.textContent=G(['تخصيص','Customize','Personnaliser']);h.appendChild(bt);
    }
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('.hm-quick .hmt');if(!t)return;
    var k=key(t);if(!k)return;
    S.use18=S.use18||{};S.use18[k]=(S.use18[k]||0)+1;try{save()}catch(x){}
    var b=t.querySelector('.h18-new');if(b)b.remove();
  },true);
  /* ---------- الملفات ---------- */
  function PR(){
    try{var o=JSON.parse(localStorage.getItem('nf18-prof'));if(o&&o.list&&o.list.length)return o}catch(e){}
    return {active:'main',list:[{id:'main',name:(S.prof&&S.prof.name)||G(['أنا','Me','Moi'])}]};
  }
  function PW(o){try{localStorage.setItem('nf18-prof',JSON.stringify(o))}catch(e){}}
  function fresh(name){
    return JSON.stringify({prof:{name:name,age:8,done:true,goal:(S.prof&&S.prof.goal)||'learn'},welcomed:1,guided:1,tour18:1,consent:S.consent,lang:S.lang,ppin:S.ppin,city:S.city,method:S.method,theme:S.theme});
  }
  function switchTo(id){
    var pr=PR();if(id===pr.active)return;
    var tg=pr.list.filter(function(p){return p.id===id})[0];if(!tg)return;
    try{localStorage.setItem('nf18-snap-'+pr.active,JSON.stringify(S))}catch(e){}
    var snap=null;try{snap=localStorage.getItem('nf18-snap-'+id)}catch(e){}
    pr.active=id;PW(pr);
    try{save=function(){}}catch(e){}
    try{localStorage.setItem(KEY,snap||fresh(tg.name))}catch(e){}
    location.reload();
  }
  function addProfile(){
    nfPrompt(G(['اسم الطفل أو الفرد','Name','Prénom']),'',function(v){
      v=String(v||'').trim().slice(0,20);if(!v)return;
      var pr=PR();if(pr.list.length>=6)return;
      pr.list.push({id:'p'+Date.now().toString(36),name:v});PW(pr);openSheet();
    },{title:G(['إضافة ملف','Add profile','Ajouter un profil'])});
  }
  function delProfile(id){
    var pr=PR();if(id===pr.active||pr.list.length<2)return;
    var p=pr.list.filter(function(x){return x.id===id})[0];if(!p)return;
    nfConfirm(G(['حذف ملف «','Delete profile “','Supprimer le profil «'])+p.name+G(['» وتقدّمه؟','” and its progress?','» et sa progression ?']),function(){
      pr.list=pr.list.filter(function(x){return x.id!==id});PW(pr);try{localStorage.removeItem('nf18-snap-'+id)}catch(e){}openSheet();
    },{danger:1,ok:G(['حذف','Delete','Supprimer'])});
  }
  /* ---------- نافذة التخصيص ---------- */
  function closeSheet(){var o=document.querySelector('.h18-ov');if(o)o.remove();document.removeEventListener('keydown',onKey,true)}
  function onKey(e){if(e.key==='Escape'&&document.querySelector('.h18-ov')){e.stopPropagation();closeSheet()}}
  function openSheet(){
    closeSheet();css();
    var pr=PR(),hid=S.hid18||{};
    var tl=[].slice.call(document.querySelectorAll('.hm-quick .hmt')).filter(function(t){return key(t)!=='shop'});
    var pf=pr.list.map(function(p){
      var cur=p.id===pr.active;
      return '<div style="display:flex;gap:6px"><button class="h18-pf" style="flex:1" data-h18pf="'+E(p.id)+'" aria-current="'+cur+'"><span>'+E(p.name)+'</span><small>'+(cur?E(G(['الحالي','Current','Actuel'])):E(G(['بدّل','Switch','Changer'])))+'</small></button>'+
        (cur||pr.list.length<2?'':'<button class="h18-x" data-h18del="'+E(p.id)+'" aria-label="'+E(G(['حذف','Delete','Supprimer']))+'">✕</button>')+'</div>';
    }).join('');
    var rows=tl.map(function(t){
      var k=key(t),nm=t.querySelector('b')?t.querySelector('b').textContent:k;
      return '<label class="h18-row"><input type="checkbox" data-h18k="'+E(k)+'"'+(hid[k]?'':' checked')+'><span>'+E(nm)+'</span></label>';
    }).join('');
    var d=document.createElement('div');d.className='h18-ov';
    d.innerHTML='<div class="h18-sh" role="dialog" aria-modal="true" aria-label="'+E(G(['تخصيص الرئيسية','Customize home','Personnaliser l’accueil']))+'">'+
      '<div class="h18-hd"><h3>'+E(G(['تخصيص الرئيسية','Customize home','Personnaliser l’accueil']))+'</h3><button class="h18-x" data-h18="close" aria-label="'+E(G(['إغلاق','Close','Fermer']))+'">✕</button></div>'+
      '<h4>'+E(G(['الملفات','Profiles','Profils']))+'</h4><div class="h18-pfs">'+pf+'</div>'+
      (pr.list.length<6?'<button class="h18-btn" data-h18="add">+ '+E(G(['إضافة طفل أو فرد','Add a child or member','Ajouter un enfant ou membre']))+'</button>':'')+
      '<h4>'+E(G(['ما يظهر في «اكتشف»','Shown in Discover','Affiché dans Découvrir']))+'</h4><div class="h18-rows">'+rows+'</div>'+
      '<div class="h18-acts"><button class="h18-btn" data-h18="reset">'+E(G(['إعادة الترتيب الافتراضي','Reset order','Réinitialiser']))+'</button><button class="h18-btn" data-h18="tour">'+E(G(['إعادة الجولة','Replay tour','Revoir la visite']))+'</button></div>'+
      '<button class="h18-btn p" data-h18="close">'+E(G(['تم','Done','OK']))+'</button></div>';
    d.addEventListener('click',function(e){if(e.target===d)closeSheet()});
    document.body.appendChild(d);document.addEventListener('keydown',onKey,true);
    var f=d.querySelector('.h18-btn.p');if(f)f.focus();
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('[data-h18]');
    if(a){
      var v=a.getAttribute('data-h18');
      if(v==='open')openSheet();else if(v==='close')closeSheet();else if(v==='add')addProfile();
      else if(v==='reset'){S.use18={};S.hid18={};try{save()}catch(x){}closeSheet();apply()}
      else if(v==='tour'){closeSheet();S.tour18=0;try{save()}catch(x){}setTimeout(startTour,150)}
      return;
    }
    var p=e.target.closest&&e.target.closest('[data-h18pf]');if(p){switchTo(p.getAttribute('data-h18pf'));return}
    var dl=e.target.closest&&e.target.closest('[data-h18del]');if(dl){delProfile(dl.getAttribute('data-h18del'));return}
  });
  document.addEventListener('change',function(e){
    var c=e.target;if(!c||!c.getAttribute||c.getAttribute('data-h18k')==null)return;
    S.hid18=S.hid18||{};if(c.checked)delete S.hid18[c.getAttribute('data-h18k')];else S.hid18[c.getAttribute('data-h18k')]=1;
    try{save()}catch(x){}apply();
  });
  /* ---------- الجولة ---------- */
  var tour=null;
  function steps(){
    var nav=document.getElementById('nav');
    return [
      {s:'.hm-go',t:G(['تابع من حيث توقفت','Continue where you left','Reprenez où vous étiez']),p:G(['زر واحد يفتح الدرس التالي مباشرة.','One tap opens your next lesson.','Un appui ouvre la prochaine leçon.'])},
      {s:'#dqcard',t:G(['مهام اليوم','Today’s quests','Quêtes du jour']),p:G(['أتمّ المهام الثلاث لتفتح صندوق الهدايا.','Finish the three to open the daily chest.','Terminez les trois pour ouvrir le coffre.'])},
      {s:'.hm-quick',t:G(['اكتشف','Discover','Découvrir']),p:G(['ألعاب وتلاوة وآداب وأذكار في مكان واحد.','Games, recitation, manners and dhikr in one place.','Jeux, récitation, manières et dhikr au même endroit.'])},
      {s:'.h18-edit',t:G(['خصّصها كما تحب','Make it yours','Personnalisez']),p:G(['أخفِ ما لا تستعمله، وأضف ملفًا لكل طفل.','Hide what you don’t use and add a profile per child.','Masquez ce que vous n’utilisez pas, ajoutez un profil par enfant.'])},
      {el:nav,t:G(['التنقل','Navigation','Navigation']),p:G(['من هنا: تعلّم، قراءة، استماع، والمزيد.','Learn, read, listen and more from here.','Apprendre, lire, écouter et plus ici.'])}
    ];
  }
  var trk=0;
  function track(){
    if(trk||!tour)return;trk=requestAnimationFrame(function(){trk=0;if(!tour)return;
      var st=tour.st[tour.i],el=st.el||document.querySelector(st.s);if(!el)return;
      var r=el.getBoundingClientRect(),sp=tour.el.querySelector('.h18-sp'),tc=tour.el.querySelector('.h18-tc');if(!sp||!tc)return;
      sp.style.cssText='top:'+(r.top-6)+'px;left:'+(r.left-6)+'px;width:'+(r.width+12)+'px;height:'+(r.height+12)+'px;transition:none';
      var mid=r.top+r.height/2;tc.style.top=mid>innerHeight*.5?'16px':'auto';tc.style.bottom=mid>innerHeight*.5?'auto':'calc(86px + env(safe-area-inset-bottom,0px))';
    });
  }
  function noscroll(e){e.preventDefault()}
  function endTour(){if(tour){tour.el.removeEventListener('wheel',noscroll);tour.el.removeEventListener('touchmove',noscroll);tour.el.remove();window.removeEventListener('resize',place);window.removeEventListener('scroll',track,true);tour=null}S.tour18=1;try{save()}catch(e){}apply()}
  function place(){
    if(!tour)return;var st=tour.st[tour.i],el=st.el||document.querySelector(st.s);
    if(!el){tour.i++;if(tour.i>=tour.st.length)return endTour();return place()}
    try{el.scrollIntoView({block:'center',behavior:'auto'})}catch(e){}
    var r=el.getBoundingClientRect(),sp=tour.el.querySelector('.h18-sp'),tc=tour.el.querySelector('.h18-tc');
    sp.style.cssText='top:'+(r.top-6)+'px;left:'+(r.left-6)+'px;width:'+(r.width+12)+'px;height:'+(r.height+12)+'px';
    var last=tour.i===tour.st.length-1;
    tc.innerHTML='<b>'+E(st.t)+'</b><p>'+E(st.p)+'</p><div class="h18-tr"><div class="h18-dots">'+tour.st.map(function(_,j){return '<i'+(j===tour.i?' class="on"':'')+'></i>'}).join('')+'</div><div><button class="h18-tn s" data-h18t="skip">'+E(G(['تخطَّ','Skip','Passer']))+'</button> <button class="h18-tn" data-h18t="next">'+E(last?G(['فهمت','Got it','Compris']):G(['التالي','Next','Suivant']))+'</button></div></div>';
    var mid=r.top+r.height/2;tc.style.top=mid>innerHeight*.5?'16px':'auto';tc.style.bottom=mid>innerHeight*.5?'auto':'calc(86px + env(safe-area-inset-bottom,0px))';
    var nb=tc.querySelector('[data-h18t=next]');if(nb)nb.focus();
  }
  function startTour(){
    if(tour||!document.querySelector('.hm-quick'))return;css();
    var d=document.createElement('div');d.className='h18-tour';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
    d.innerHTML='<div class="h18-sp"></div><div class="h18-tc"></div>';document.body.appendChild(d);
    tour={el:d,i:0,st:steps()};window.addEventListener('resize',place);window.addEventListener('scroll',track,true);d.addEventListener('wheel',noscroll,{passive:false});d.addEventListener('touchmove',noscroll,{passive:false});
    d.addEventListener('click',function(e){
      var b=e.target.closest('[data-h18t]');if(!b)return;
      if(b.getAttribute('data-h18t')==='skip')return endTour();
      tour.i++;if(tour.i>=tour.st.length)return endTour();place();
    });
    place();
  }
  function maybeTour(){
    try{
      if(S.tour18||!S.prof||!S.prof.done||!S.welcomed||!S.guided)return;
      if(document.documentElement.getAttribute('data-tab')!=='home')return;
      if([].some.call(document.querySelectorAll('.modal,#nfdlg,.gm-ov,.kq-ov,.mn-ov,.h18-ov,.h18-tour,[role=dialog]'),function(x){return x.getClientRects().length>0&&getComputedStyle(x).visibility!=='hidden'}))return;
      if(!document.querySelector('.d17-h .h18-edit'))return;
      startTour();
    }catch(e){}
  }
  var r=0,tmr=0;
  new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{apply()}catch(e){}clearTimeout(tmr);tmr=setTimeout(maybeTour,1600)})}).observe(document.body,{childList:true,subtree:true});
  css();try{apply()}catch(e){}
})();
