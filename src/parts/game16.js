/* 22: ألعاب مصغّرة (طابق الصورة بالاسم، رتّب أحداث القصة) + تحدّي العائلة على جهاز واحد */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function ST(){return window.__SIRA_ST||[]}
  function clean(t){return String(t).replace(' أم المؤمنين','')}
  function css(){
    if(document.getElementById('gm-css'))return;var s=document.createElement('style');s.id='gm-css';
    s.textContent=
     '.gm-card{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;margin:10px 0;padding:10px 14px;border:2px solid var(--line);border-radius:18px;background:var(--surface);color:var(--fg);text-align:start;cursor:pointer;box-shadow:0 3px 0 var(--line);font:inherit}.gm-card i{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:color-mix(in srgb,#7C5CBF 20%,transparent);color:#7C5CBF}.gm-card b{display:block;font:800 1rem var(--display)}.gm-card span{display:block;font:600 .82rem var(--text);opacity:.75}'+
     '.gm-ov{position:fixed;inset:0;z-index:2400;background:var(--bg);color:var(--fg);display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));overflow:auto}'+
     '.gm-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.gm-top h2{flex:1;margin:0;font:800 1.15rem var(--display)}.gm-x{flex:none;width:44px;height:44px;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);display:grid;place-items:center;cursor:pointer}'+
     '.gm-b{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:58px;margin:7px 0;border-radius:18px;border:2px solid var(--line);background:var(--surface);color:var(--fg);font:800 1.02rem var(--display);cursor:pointer;box-shadow:0 3px 0 var(--line);padding:6px 14px;text-align:center}.gm-b.pri{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 4px 0 color-mix(in srgb,var(--accent) 60%,#000)}.gm-b[disabled]{opacity:.5}'+
     '.gm-g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0}.gm-p{position:relative;padding:0;border:3px solid var(--line);border-radius:18px;overflow:hidden;background:var(--surface);cursor:pointer;color:var(--fg);font:inherit}.gm-p .sr-art{margin:0;border:0;border-radius:0;box-shadow:none}.gm-p.sel{border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 35%,transparent)}.gm-p.ok{border-color:#2E9B63;opacity:.6}.gm-p.bad{animation:gmsh .4s}'+
     '.gm-n{min-height:56px;padding:6px 8px;border:2.5px solid var(--line);border-radius:16px;background:var(--surface);color:var(--fg);font:800 .95rem/1.4 var(--display);cursor:pointer}.gm-n.ok{border-color:#2E9B63;background:color-mix(in srgb,#2E9B63 16%,var(--surface));opacity:.7}.gm-n.bad{animation:gmsh .4s}'+
     '@keyframes gmsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'+
     '.gm-bd{position:absolute;top:6px;inset-inline-start:6px;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;display:grid;place-items:center;font:800 .95rem var(--display);box-shadow:0 2px 6px rgba(0,0,0,.4)}'+
     '.gm-q{font:800 1.1rem/1.8 var(--display);margin:6px 2px;text-align:center}.gm-fb{margin:8px 0;padding:10px 14px;border-radius:16px;background:color-mix(in srgb,var(--gold) 16%,var(--surface));border:2px solid color-mix(in srgb,var(--gold) 40%,transparent);font-weight:700;line-height:1.8;text-align:center}'+
     '.gm-in{width:100%;box-sizing:border-box;min-height:50px;margin:5px 0;border-radius:14px;border:2px solid var(--line);background:var(--surface);color:var(--fg);padding:6px 14px;font:700 1rem var(--text)}'+
     '.gm-sc{display:flex;align-items:center;gap:10px;padding:10px 14px;margin:6px 0;border-radius:16px;border:2px solid var(--line);background:var(--surface);font:800 1.05rem var(--display)}.gm-sc.w{border-color:var(--gold);background:color-mix(in srgb,var(--gold) 18%,var(--surface))}.gm-sc span{flex:1}'+
     '@media (prefers-reduced-motion:reduce){.gm-p.bad,.gm-n.bad{animation:none}}';
    document.head.appendChild(s);
  }
  var ov=null,G=null;
  function art(id){var m=window.__nfArtMap&&__nfArtMap[id],c=window.__nfArtCov&&__nfArtCov[id],nm=c||(m&&m[0]);return nm&&window.__nfArt?__nfArt(nm,null,id):''}
  function top(t){return '<div class="gm-top"><button class="gm-x" data-gm="x" aria-label="'+E(tt(['إغلاق','Close','Fermer']))+'"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2>'+E(t)+'</h2></div>'}
  function close(){if(ov){ov.remove();ov=null}G=null}
  function reward(kind){
    var d=today();if(!S.gmd)S.gmd={};var fresh=!S.gmd[d];S.gmd[d]=(S.gmd[d]||0)+1;
    if(fresh){try{addXP(10)}catch(e){}}save();return fresh;
  }
  /* ───── المركز ───── */
  function hub(){
    var wk=weekInfo();
    ov.innerHTML=top(tt(['ألعاب وتحدّيات','Games & challenges','Jeux et défis']))+
     '<button class="gm-b pri" data-gm="order">'+E(tt(['رتّب أحداث القصة','Order the story events','Remettre les événements dans l’ordre']))+'</button>'+
     '<button class="gm-b pri" data-sn="open">👂 '+E(tt(['اسمع وانظر','Listen & look','Écoute et regarde']))+'</button>'+
     '<button class="gm-b pri" data-mn="open">🤝 '+E(tt(['ركن الآداب','Manners corner','Coin des bonnes manières']))+'</button>'+
     '<button class="gm-b" data-gm="fam">'+E(tt(['تحدّي العائلة (جهاز واحد)','Family challenge (one device)','Défi en famille (un appareil)']))+'<small style="opacity:.7;font-weight:600"> · '+E(tt(['هذا الأسبوع ','This week ','Cette semaine ']))+wk.n+'/3</small></button>'+
     '<p class="muted" style="text-align:center;margin:8px 0">'+E(tt(['أول لعبة كل يوم تمنحك 10 نقاط.','The first game each day gives 10 points.','Le premier jeu du jour donne 10 points.']))+'</p>';
  }
  /* ───── 1) طابق ───── */
  function pickUnique(n,minPages){
    var seen={},out=[];
    shuf(ST().filter(function(x){return (window.__nfArtMap&&__nfArtMap[x.id])})).forEach(function(x){
      var m=__nfArtMap[x.id],c=(window.__nfArtCov&&__nfArtCov[x.id])||m[0];
      if(out.length<n&&!seen[c]&&(!minPages||m.length>=minPages)){seen[c]=1;out.push(x)}
    });
    return out;
  }
  function matchStart(){
    var ps=pickUnique(4);G={g:'match',items:ps,pic:null,done:{},names:shuf(ps),moves:0};matchRender();
  }
  function matchRender(){
    var h=top(tt(['طابق الصورة بالاسم','Match picture to name','Associer image et nom']))+'<p class="gm-q">'+E(tt(['اختر الصورة ثم اسم صاحبها','Pick a picture, then its name','Choisissez une image puis son nom']))+'</p><div class="gm-g">';
    G.items.forEach(function(x){h+='<button class="gm-p'+(G.done[x.id]?' ok':'')+(G.pic===x.id?' sel':'')+'" data-gm="pic" data-id="'+x.id+'" aria-label="'+E(tt(['صورة','Picture','Image']))+'">'+art(x.id)+'</button>'});
    h+='</div><div class="gm-g">';
    G.names.forEach(function(x){h+='<button class="gm-n'+(G.done[x.id]?' ok':'')+'" data-gm="nm" data-id="'+x.id+'"'+(G.done[x.id]?' disabled':'')+'>'+E(clean(x.t))+'</button>'});
    h+='</div>';
    if(Object.keys(G.done).length===G.items.length){var f=reward('match');h+='<p class="gm-fb" role="status">'+E(tt(['أحسنت! أتممتَ اللعبة','Well done! You finished','Bravo ! Terminé']))+(f?' +10':'')+'</p><button class="gm-b pri" data-gm="match">'+E(tt(['جولة جديدة','New round','Nouvelle manche']))+'</button><button class="gm-b" data-gm="hub">'+E(tt(['الألعاب','Games','Jeux']))+'</button>'}
    ov.innerHTML=h;
  }
  /* ───── 2) رتّب ───── */
  function orderStart(){
    var cand=shuf(ST().filter(function(x){var m=window.__nfArtMap&&__nfArtMap[x.id];if(!m)return false;var u=[];m.forEach(function(n){if(u.indexOf(n)<0)u.push(n)});return u.length>=4}))[0];
    if(!cand){hub();return}
    var m=__nfArtMap[cand.id],u=[];m.forEach(function(n){if(u.indexOf(n)<0)u.push(n)});
    var pick=[0,1,2,3].map(function(i){return u[Math.round(i*(u.length-1)/3)]});
    G={g:'order',st:cand,sc:pick,view:shuf(pick.map(function(n,i){return {n:n,i:i}})),next:0,got:{}};orderRender();
  }
  function orderRender(){
    var h=top(tt(['رتّب أحداث القصة','Order the story events','Remettre les événements dans l’ordre']))+'<p class="gm-q">'+E(clean(G.st.t))+'<br><small style="font-weight:600;opacity:.75">'+E(tt(['المس الصور بحسب ترتيب الأحداث','Tap the pictures in story order','Touchez les images dans l’ordre de l’histoire']))+'</small></p><div class="gm-g">';
    G.view.forEach(function(v){var on=G.got[v.i]!=null;h+='<button class="gm-p'+(on?' ok':'')+'" data-gm="ord" data-i="'+v.i+'" aria-label="'+E(tt(['صورة','Picture','Image']))+'">'+(on?'<span class="gm-bd">'+(G.got[v.i]+1)+'</span>':'')+(window.__nfArt?__nfArt(v.n,null,G.st.id):'')+'</button>'});
    h+='</div>';
    if(G.next>=4){var f=reward('order');h+='<p class="gm-fb" role="status">'+E(tt(['ممتاز! رتّبتَ القصة','Great! You ordered the story','Super ! Histoire remise en ordre']))+(f?' +10':'')+'</p><button class="gm-b pri" data-gm="order">'+E(tt(['قصة أخرى','Another story','Une autre histoire']))+'</button><button class="gm-b" data-gm="hub">'+E(tt(['الألعاب','Games','Jeux']))+'</button>'}
    ov.innerHTML=h;
  }
  /* ───── 3) تحدّي العائلة ───── */
  function wkKey(){var d=new Date(),t=new Date(d.getFullYear(),0,1),w=Math.floor(((d-t)/864e5+t.getDay())/7);return d.getFullYear()+'-'+w}
  function weekInfo(){var f=S.fc||{};return {n:f.w===wkKey()?(f.n||0):0}}
  function famSetup(){
    var names=(S.fc&&S.fc.names)||[tt(['اللاعب 1','Player 1','Joueur 1']),tt(['اللاعب 2','Player 2','Joueur 2'])];
    G={g:'fam',names:names.slice(0,4),stage:'setup'};famRender();
  }
  function pool(){
    var out=[];try{ALL.forEach(function(l){l.qs.forEach(function(q){if(!q.t&&q.c&&q.w&&q.w.length>=2&&String(q.q).length<150)out.push(q)})})}catch(e){}
    return out;
  }
  function famRender(){
    var s=G.stage,h;
    if(s==='setup'){
      h=top(tt(['تحدّي العائلة','Family challenge','Défi en famille']))+'<p class="gm-q">'+E(tt(['من يلعب؟ (2 إلى 4) ثم نتناوب على الأسئلة','Who plays? (2–4) then we take turns','Qui joue ? (2 à 4) puis chacun son tour']))+'</p>';
      G.names.forEach(function(n,i){h+='<input class="gm-in" data-gm="name" data-i="'+i+'" value="'+E(n)+'" maxlength="16" aria-label="'+E(tt(['الاسم','Name','Nom']))+' '+(i+1)+'">'});
      h+=(G.names.length<4?'<button class="gm-b" data-gm="addp">+ '+E(tt(['لاعب','Player','Joueur']))+'</button>':'')+'<button class="gm-b pri" data-gm="go">'+E(tt(['ابدأ (5 أسئلة لكل لاعب)','Start (5 questions each)','Commencer (5 questions chacun)']))+'</button>';
    }else if(s==='turn'){
      h=top(tt(['تحدّي العائلة','Family challenge','Défi en famille']))+'<div style="text-align:center;padding:30px 6px"><div style="font:800 1.6rem var(--display)">'+E(G.names[G.p])+'</div><p class="muted">'+E(tt(['أعطِ الجهاز لهذا اللاعب ثم اضغط ابدأ','Hand the device to this player, then press Start','Passez l’appareil à ce joueur puis appuyez sur Commencer']))+'</p></div><button class="gm-b pri" data-gm="start">'+E(tt(['ابدأ دوري','Start my turn','Commencer mon tour']))+'</button>';
    }else if(s==='q'){
      var q=G.cur;h=top(G.names[G.p]+' · '+(G.r+1)+'/5')+'<p class="gm-q">'+E(q.q)+'</p>';
      q.o.forEach(function(o,i){var cls=G.ans==null?'':(o.c?' ok':(i===G.ans?' bad':''));h+='<button class="gm-b'+cls+'" data-gm="ans" data-i="'+i+'"'+(G.ans!=null?' disabled':'')+'>'+E(o.t)+'</button>'});
      if(G.ans!=null)h+='<button class="gm-b pri" data-gm="nx">'+E(tt(['التالي','Next','Suivant']))+'</button>';
    }else{
      var rk=G.names.map(function(n,i){return {n:n,s:G.sc[i]}}).sort(function(a,b){return b.s-a.s}),best=rk[0].s;
      h=top(tt(['النتيجة','Result','Résultat']))+'<div style="text-align:center;margin:6px 0">'+hoopoe('cheer',90)+'</div>'+rk.map(function(x){return '<div class="gm-sc'+(x.s===best?' w':'')+'"><span>'+E(x.n)+'</span><b>'+x.s+'/5</b></div>'}).join('')+
       '<p class="gm-fb" role="status">'+E(tt(['فزتم جميعًا بالتعلّم معًا!','You all won by learning together!','Vous avez tous gagné en apprenant ensemble !']))+'</p><button class="gm-b pri" data-gm="fam">'+E(tt(['جولة جديدة','New round','Nouvelle manche']))+'</button><button class="gm-b" data-gm="hub">'+E(tt(['الألعاب','Games','Jeux']))+'</button>';
    }
    ov.innerHTML=h;
  }
  function famQ(){
    var q=G.qs[G.k++];G.cur={q:q.q,o:shuf([{t:q.c,c:true}].concat(shuf(q.w).slice(0,2).map(function(w){return {t:w,c:false}})))};G.ans=null;G.stage='q';famRender();
  }
  function famFinish(){
    G.stage='res';
    var f=S.fc||(S.fc={});if(f.w!==wkKey()){f.w=wkKey();f.n=0;f.rw=0}f.n++;f.total=(f.total||0)+1;f.names=G.names.slice();
    var fresh=reward('fam');
    if(f.n>=3&&!f.rw){f.rw=1;try{addXP(30)}catch(e){}try{toast(tt(['أتممتم 3 تحدّيات هذا الأسبوع! +30 نقطة','3 family games this week! +30 points','3 défis en famille cette semaine ! +30 points']),{type:'ok'})}catch(e){}}
    save();famRender();
  }
  /* ───── الأحداث ───── */
  function open(){css();close();ov=document.createElement('div');ov.className='gm-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.appendChild(ov);hub()}
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-gm]');if(!b)return;var a=b.getAttribute('data-gm');
    if(a==='open'){e.preventDefault();open();return}
    if(!ov)return;
    if(a==='x')close();
    else if(a==='hub'){G=null;hub()}
    else if(a==='match')matchStart();
    else if(a==='pic'&&G&&G.g==='match'){var id=+b.getAttribute('data-id');if(G.done[id])return;G.pic=G.pic===id?null:id;matchRender()}
    else if(a==='nm'&&G&&G.g==='match'){
      if(G.pic==null){try{toast(tt(['اختر صورة أولًا','Pick a picture first','Choisissez d’abord une image']),{type:'info'})}catch(_){}return}
      var id2=+b.getAttribute('data-id');
      if(id2===G.pic){G.done[id2]=1;G.pic=null;matchRender()}
      else{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}
    }
    else if(a==='order')orderStart();
    else if(a==='ord'&&G&&G.g==='order'){
      var i=+b.getAttribute('data-i');if(G.got[i]!=null)return;
      if(i===G.next){G.got[i]=G.next;G.next++;orderRender()}else{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}
    }
    else if(a==='fam')famSetup();
    else if(a==='addp'&&G&&G.g==='fam'){G.names.push(tt(['اللاعب ','Player ','Joueur '])+(G.names.length+1));famRender()}
    else if(a==='go'&&G&&G.g==='fam'){
      var pl=pool();if(pl.length<G.names.length*5){try{toast(tt(['لا توجد أسئلة كافية','Not enough questions','Pas assez de questions']))}catch(_){}return}
      G.qs=shuf(pl).slice(0,G.names.length*5);G.k=0;G.sc=G.names.map(function(){return 0});G.t=0;G.p=0;G.r=0;G.stage='turn';famRender();
    }
    else if(a==='start'&&G&&G.g==='fam')famQ();
    else if(a==='ans'&&G&&G.g==='fam'&&G.ans==null){var j=+b.getAttribute('data-i');G.ans=j;if(G.cur.o[j].c)G.sc[G.p]++;famRender()}
    else if(a==='nx'&&G&&G.g==='fam'){
      G.t++;if(G.t>=G.names.length*5){famFinish();return}
      G.r++;if(G.r>=5){G.r=0;G.p++;G.stage='turn';famRender()}else famQ();
    }
  });
  document.addEventListener('input',function(e){var t=e.target;if(t&&t.getAttribute&&t.getAttribute('data-gm')==='name'&&G&&G.g==='fam'){G.names[+t.getAttribute('data-i')]=t.value.slice(0,16)||tt(['لاعب','Player','Joueur'])}});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov)close()});
  function card(){
    var h=document.querySelector('.hm-hero');if(!h||!h.parentNode||document.querySelector('.gm-card'))return;css();
    var b=document.createElement('button');b.className='gm-card';b.setAttribute('data-gm','open');
    b.innerHTML='<i aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="11" rx="3"/><path d="M8 10v5M5.500 12.500h5M16 11.500h.01M18.500 14h.01"/></svg></i><div style="flex:1;min-width:0"><b>'+E(tt(['ألعاب وتحدّيات','Games & challenges','Jeux et défis']))+'</b><span>'+E(tt(['اسمع وانظر، رتّب، الآداب، وتحدّي العائلة','Listen, order, manners & family challenge','Écoute, ordre, manières et défi en famille']))+'</span></div>';
    h.parentNode.insertBefore(b,h.nextSibling);
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{card()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
