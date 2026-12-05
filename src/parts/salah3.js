/* ===== الصلاة 3: صفحة «الصلاة» داخل «المزيد» + بطاقة مصغّرة في الرئيسية — سماء تتغيّر مع الوقت، قوس الشمس فوق أفق بمسجد ومآذن، قائمة الصلوات مع جرس الأذان، بوصلة قبلة، وإعدادات في نوافذ ===== */
(function(){
  const NM=[['fajr',['الفجر','Fajr','Fajr']],['sunrise',['الشروق','Sunrise','Lever du soleil']],['dhuhr',['الظهر','Dhuhr','Dhuhr']],['asr',['العصر','Asr','Asr']],['maghrib',['المغرب','Maghrib','Maghrib']],['isha',['العشاء','Isha','Isha']]];
  const IC=function(k,w){return typeof window.__nfIc==='function'?window.__nfIc(k,w):''};
  const BELL='<svg class="sl-bon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>'+
    '<svg class="sl-boff" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8z"/><path d="M10 20a2 2 0 0 0 4 0"/><path d="M4 4l16 16"/></svg>';
  const GEAR='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>';
  const COMP='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>';
  const CHK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CHEV='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  function cn(x){return x==='الجزائر'?g3(['الجزائر','Algiers','Alger']):T(x)}
  function nm(k,fri){if(k==='dhuhr'&&fri)return g3(['الجمعة','Jumu’ah','Joumou’a']);return g3(NM.find(function(n){return n[0]===k})[1])}
  function ad(){const a=S.adh||{};return {on:a.on===undefined?1:a.on,p:a.p||{},vol:a.vol===undefined?1:a.vol}}
  function cdTxt(h){const m=Math.max(1,Math.round(h*60)),a=Math.floor(m/60),b=m%60;
    return g3(['بعد ','in ','dans '])+(a?N(a)+g3([' س ',' h ',' h ']):'')+(b||!a?N(b)+g3([' د',' min',' min']):'')}
  function deg(q){return '<bdi dir="ltr">'+N(Math.round(q))+'°</bdi>'}
  function state(){
    const c=cityObj(),now=new Date(),tz=-now.getTimezoneOffset()/60,t=prayerTimes(c[1],c[2],now,tz,S.method);
    const nowH=now.getHours()+now.getMinutes()/60,order=['fajr','dhuhr','asr','maghrib','isha'];
    let nk=order.find(function(k){return t[k]>nowH}),diff;
    if(nk)diff=t[nk]-nowH;else{nk='fajr';diff=t.fajr+24-nowH}
    return {c:c,now:now,t:t,nowH:nowH,fri:now.getDay()===5,nk:nk,diff:diff};
  }
  function phase(t,h){
    if(h<t.fajr||h>=t.isha)return ['night',1];
    if(h<t.sunrise)return ['fajr',1];
    if(h<t.dhuhr)return ['morn',0];
    if(h<t.asr)return ['noon',0];
    if(h<t.maghrib)return ['asr',0];
    return ['dusk',1];
  }
  /* أفق: مسجد بقبّة ومئذنتين وبيوت صغيرة (يغطّي أطراف القوس فتبدو الشمس تشرق وتغرب خلفه) */
  function minaret(x,h){const y=100-h;return '<rect x="'+(x-2.6)+'" y="'+y+'" width="5.2" height="'+h+'"/><rect x="'+(x-5)+'" y="'+(y+8)+'" width="10" height="2.6" rx="1.2"/><path d="M'+(x-3.6)+' '+y+'Q'+x+' '+(y-15)+' '+(x+3.6)+' '+y+'z"/><rect x="'+(x-.7)+'" y="'+(y-15)+'" width="1.4" height="8"/>'}
  function dome(cx,r){return '<path d="M'+(cx-r)+' 100A'+r+' '+(r*1.02)+' 0 0 1 '+(cx+r)+' 100z"/><rect x="'+(cx-r-2)+'" y="95" width="'+(2*r+4)+'" height="5"/><rect x="'+(cx-.8)+'" y="'+(100-r*1.02-7)+'" width="1.6" height="7"/><circle cx="'+cx+'" cy="'+(100-r*1.02-8)+'" r="1.7"/>'}
  const SKY='<g class="sl-hill">'+minaret(30,42)+dome(60,17)+dome(86,8)+'<rect x="98" y="91" width="10" height="9"/><rect x="110" y="86" width="8" height="14"/><rect x="190" y="90" width="9" height="10"/><rect x="201" y="94" width="9" height="6"/>'+dome(232,13)+minaret(262,46)+'<rect x="274" y="92" width="10" height="8"/><rect x="0" y="100" width="300" height="24"/></g>';
  function arc(t,nowH,night){
    const sr=t.sunrise,mg=t.maghrib;let f,moon=false;
    if(nowH>=sr&&nowH<mg){f=(nowH-sr)/(mg-sr)}
    else{moon=true;const len=(sr+24-mg);const el=nowH>=mg?nowH-mg:nowH+24-mg;f=el/len}
    f=Math.max(0,Math.min(1,f));
    const rtl=LANG==='ar',s=rtl?-1:1,a=Math.PI*f,x=150+(moon?1:-1)*s*130*Math.cos(a),y=100-78*Math.sin(a);
    const startR=(moon?!rtl:rtl),P=startR?'M280 100A130 78 0 0 0 20 100':'M20 100A130 78 0 0 1 280 100';
    function at(h){const g=Math.max(0,Math.min(1,(h-sr)/(mg-sr))),b=Math.PI*g;return [150-s*130*Math.cos(b),100-78*Math.sin(b)]}
    const dots=moon?'':['dhuhr','asr'].map(function(k){const p=at(t[k]),done=nowH>=t[k];return '<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="3.2" fill="'+(done?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" opacity=".85"/>'}).join('');
    const stars=night?'<g fill="#fff"><circle cx="40" cy="26" r="1.4" opacity=".8"/><circle cx="92" cy="14" r="1" opacity=".6"/><circle cx="214" cy="20" r="1.5" opacity=".8"/><circle cx="262" cy="38" r="1" opacity=".6"/><circle cx="170" cy="8" r="1.1" opacity=".7"/><circle cx="64" cy="56" r="1" opacity=".5"/><circle cx="130" cy="30" r=".9" opacity=".5"/><circle cx="244" cy="62" r=".9" opacity=".5"/></g>':'';
    const body=moon?'<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><circle r="22" fill="url(#slmg)"/><path d="M3-10a11 11 0 1 0 7.5 18.5A9 9 0 1 1 3-10z" fill="#f6e4ae"/></g>'
      :'<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><circle r="26" fill="url(#slsg)" class="sl-glow"/><circle r="10.5" fill="#ffd36b"/><circle r="10.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/></g>';
    return '<svg class="sl-arc" viewBox="0 0 300 124" aria-hidden="true" focusable="false"><defs>'+
      '<radialGradient id="slsg"><stop offset="0" stop-color="#ffd36b" stop-opacity=".75"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient>'+
      '<radialGradient id="slmg"><stop offset="0" stop-color="#f6e4ae" stop-opacity=".45"/><stop offset="1" stop-color="#f6e4ae" stop-opacity="0"/></radialGradient></defs>'+stars+
      '<path d="'+P+'" fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2.4" stroke-dasharray="1.5 7" stroke-linecap="round"/>'+
      '<path d="'+P+'" pathLength="100" fill="none" stroke="currentColor" stroke-opacity=".8" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+(f*100).toFixed(1)+' 200"/>'+
      dots+body+SKY+'</svg>';
  }
  function ends(t){
    const a='<span>'+esc(nm('sunrise'))+' '+fmtT(t.sunrise)+'</span>',m='<span>'+esc(nm('maghrib'))+' '+fmtT(t.maghrib)+'</span>';
    return '<div class="sl-ends" aria-hidden="true">'+(LANG==='ar'?m+a:a+m)+'</div>';
  }
  function full(box){
    const st=state(),t=st.t,nk=st.nk,A=ad(),ph=phase(t,st.nowH),night=ph[0]==='night'||ph[0]==='fajr'||ph[0]==='dusk',qb=qiblaBearing(st.c[1],st.c[2]),fri=st.fri;
    box.className='card salah';
    box.innerHTML=
     '<div class="sl-hero sl-'+ph[0]+(ph[1]?' sl-dk':'')+'">'+
       '<div class="sl-top"><button class="sl-chip" data-pcity="open" aria-haspopup="dialog" aria-label="'+esc(g3(['تغيير المدينة','Change city','Changer de ville']))+'"><span aria-hidden="true">'+IC('pin',18)+'</span><b>'+esc(cn(st.c[0]))+'</b></button>'+
       '<button class="sl-chip sl-ico" data-sl="set" aria-haspopup="dialog" aria-label="'+esc(g3(['إعدادات الأذان والمواقيت','Adhan and times settings','Réglages de l’adhan et des horaires']))+'">'+GEAR+'</button></div>'+
       '<div class="sl-next"><small>'+esc(g3(['الصلاة القادمة','Next prayer','Prochaine prière']))+'</small><h3>'+esc(nm(nk,fri))+'</h3><b class="sl-time">'+fmtT(t[nk])+'</b><span class="sl-cd">'+esc(cdTxt(st.diff))+'</span></div>'+
       '<div class="sl-land">'+arc(t,st.nowH,night)+ends(t)+'</div>'+
     '</div>'+
     '<ul class="sl-list" aria-label="'+esc(g3(['أوقات الصلاة اليوم','Today’s prayer times','Horaires de prière du jour']))+'">'+
      NM.map(function(n){const k=n[0],isS=k==='sunrise',past=t[k]<=st.nowH,isN=k===nk,on=!!A.p[k]||A.p[k]===undefined&&!isS;
        const bell=isS?'<span class="sl-bs"></span>':'<button class="sl-bell" data-adh="p" data-k="'+k+'" aria-pressed="'+(on?'true':'false')+'" aria-label="'+esc(g3(['أذان ','Adhan · ','Adhan · '])+nm(k,fri))+'">'+BELL+'</button>';
        return '<li class="sl-row'+(isN?' nx':'')+(past&&!isN?' past':'')+(isS?' sl-sun':'')+'"><i class="sl-ri" aria-hidden="true">'+IC(k,24)+'</i><span class="sl-rn">'+esc(nm(k,fri))+'</span><b class="sl-rt">'+fmtT(t[k])+'</b>'+(past&&!isN&&!isS?'<span class="sl-ck" aria-hidden="true">'+CHK+'</span>':'<span class="sl-ck"></span>')+bell+'</li>'}).join('')+
     '</ul>'+
     '<div class="sl-act"><button class="sl-btn" data-sl="qibla">'+COMP+'<span>'+esc(g3(['القبلة','Qibla','Qibla']))+' · '+deg(qb)+'</span></button>'+
     '<button class="sl-btn" data-adh="test"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9v6h3.5L13 19V5L8.5 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg><span>'+esc(g3(['تجربة الأذان','Hear the adhan','Écouter l’adhan']))+'</span></button></div>'+
     (A.on?'':'<p class="sl-off">'+esc(g3(['الأذان متوقف. فعّله من الإعدادات ⚙️','Adhan is off. Turn it on in settings ⚙️','L’adhan est désactivé. Activez-le dans les réglages ⚙️']))+'</p>')+
     '<p class="sl-note">ⓘ '+esc(g3(['أوقات حسابية بتوقيت جهازك، فتحقق منها مع مسجدك. ','Calculated times by your device clock; check with your mosque. ','Horaires calculés selon l’heure de votre appareil ; vérifiez auprès de votre mosquée. ']))+esc(T(METH[S.method][0]))+'</p>';
    try{if(window.__nfPQ&&window.__nfPQ.on&&window.__nfHead)window.__nfHead()}catch(e){}
  }
  /* بطاقة مصغّرة للرئيسية: تفتح صفحة الصلاة */
  function mini(box){
    const st=state(),t=st.t,ph=phase(t,st.nowH),nk=st.nk;
    box.innerHTML='<button class="sl-mini sl-'+ph[0]+(ph[1]?' sl-dk':'')+'" data-go="pray" aria-label="'+esc(g3(['مواقيت الصلاة كاملة','Full prayer times','Horaires de prière complets'])+' — '+nm(nk,st.fri)+' '+fmtT(t[nk]))+'">'+
      '<span class="sl-mi" aria-hidden="true">'+IC(nk,34)+'</span>'+
      '<span class="sl-mt"><small>'+esc(g3(['الصلاة القادمة','Next prayer','Prochaine prière']))+' · '+esc(cn(st.c[0]))+'</small><b>'+esc(nm(nk,st.fri))+' <bdi dir="ltr">'+fmtT(t[nk])+'</bdi></b><em>'+esc(cdTxt(st.diff))+'</em></span>'+
      '<span class="sl-mg" aria-hidden="true">'+CHEV+'</span></button>';
  }
  renderPrayer=function(){
    const b=document.getElementById('ptbox');if(b)full(b);
    const m=document.getElementById('ptmini');if(m)mini(m);
    if(b||m){try{if(typeof window.__nfAdhanSchedule==='function')window.__nfAdhanSchedule()}catch(e){}}
  };
  /* نوافذ القبلة والإعدادات */
  function mk(label,inner){
    let s=document.getElementById('prsheet');if(s)s.remove();
    s=document.createElement('div');s.id='prsheet';s.className='pr-ov';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label',label);
    s.innerHTML='<div class="pr-sh"><div class="pr-grab" aria-hidden="true"></div><div class="pr-sh-h"><h3>'+esc(label)+'</h3><button class="iconbtn sm" data-pcity="close" aria-label="'+esc(g3(['إغلاق','Close','Fermer']))+'">✕</button></div>'+inner+'</div>';
    document.body.appendChild(s);return s;
  }
  function ring(){
    const L=g3(['ش','N','N']),E=g3(['ق','E','E']),Sx=g3(['ج','S','S']),W=g3(['غ','W','O']);
    let k='';for(let a=0;a<360;a+=5){if(a%90===0)continue;const len=a%30===0?10:a%10===0?6.5:4,w=a%30===0?1.8:1;k+='<line x1="100" y1="7" x2="100" y2="'+(7+len)+'" stroke-width="'+w+'" transform="rotate('+a+' 100 100)"/>'}
    return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><g stroke="currentColor" stroke-linecap="round" opacity=".55">'+k+'</g>'+
      '<path d="M100 5l6 12h-12z" fill="#d9534f"/><g font-family="inherit" font-weight="800" font-size="15" text-anchor="middle" fill="currentColor"><text x="100" y="40" fill="#d9534f">'+L+'</text><text x="168" y="105" opacity=".7">'+E+'</text><text x="100" y="176" opacity=".7">'+Sx+'</text><text x="32" y="105" opacity=".7">'+W+'</text></g></svg>';
  }
  function qiblaSheet(){
    const c=cityObj(),qb=qiblaBearing(c[1],c[2]),on=window.__nfPQ&&window.__nfPQ.on;
    mk(g3(['اتجاه القبلة','Qibla direction','Direction de la Qibla']),
     '<div class="sl-q"><div class="pr-dial sl-dial" aria-hidden="true"><div class="pr-ring">'+ring()+'</div><i data-qb="'+qb.toFixed(1)+'" style="transform:rotate('+qb.toFixed(0)+'deg)"></i><u></u></div>'+
     '<p class="sl-qd"><b>'+deg(qb)+'</b> '+esc(g3(['من الشمال الحقيقي باتجاه عقارب الساعة','clockwise from true north','dans le sens horaire depuis le nord vrai']))+'</p>'+
     '<p class="pr-st" id="prst" role="status" aria-live="polite"></p>'+
     '<button class="sl-btn sl-pq" data-pq="1">'+COMP+'<span>'+esc(on?g3(['إيقاف البوصلة','Stop compass','Arrêter la boussole']):g3(['شغّل بوصلة الهاتف','Use phone compass','Activer la boussole']))+'</span></button></div>');
  }
  function row(label,ctl){return '<div class="sl-sr"><span>'+esc(label)+'</span>'+ctl+'</div>'}
  function sw(attr,on,lab){return '<button class="adh-sw" role="switch" '+attr+' aria-checked="'+(on?'true':'false')+'" aria-label="'+esc(lab)+'"><i></i></button>'}
  function setSheet(){
    const A=ad();
    mk(g3(['الأذان والمواقيت','Adhan & times','Adhan et horaires']),
     '<div class="sl-sl"><div id="slhealth"></div>'+
      row(g3(['تشغيل الأذان','Adhan alerts','Alertes d’adhan']),sw('data-adh="tog"',A.on,g3(['تشغيل الأذان','Adhan alerts','Alertes d’adhan'])))+
      '<label class="sl-sr"><span>'+esc(g3(['مستوى الصوت','Volume','Volume']))+'</span><input type="range" min="10" max="100" value="'+Math.round(A.vol*100)+'" data-adh="vol" aria-label="'+esc(g3(['مستوى الصوت','Volume','Volume']))+'"></label>'+
      row(g3(['تذكير بعد الصلاة','Reminder after prayer','Rappel après la prière']),sw('data-sl="apr"',!!S.apr,g3(['تذكير بعد الصلاة','Reminder after prayer','Rappel après la prière'])))+
      row(g3(['العصر بالمذهب الحنفي','Asr (Hanafi)','Asr (hanafite)']),sw('data-sl="asr"',!!S.asrh,g3(['العصر بالمذهب الحنفي','Asr (Hanafi)','Asr (hanafite)'])))+
      '<label class="sl-sr sl-col"><span>'+esc(g3(['طريقة الحساب','Calculation method','Méthode de calcul']))+'</span><select id="slmeth">'+Object.keys(METH).map(function(k){return '<option value="'+k+'"'+(S.method===k?' selected':'')+'>'+esc(T(METH[k][0]))+'</option>'}).join('')+'</select></label>'+
      '<p class="sl-note">'+esc(g3(['في التطبيق المثبّت يصلك إشعار بصوت الأذان عند كل وقت، وعند فتحه يُسمع الأذان كاملًا. الأوقات حسابية فتحقق منها مع مسجدك أو التقويم الرسمي.','In the installed app you get a notification with the adhan at each time, and opening it plays the full adhan. Times are calculated; check with your mosque or the official calendar.','Dans l’application installée, une notification avec l’adhan arrive à chaque heure, et son ouverture joue l’adhan complet. Les horaires sont calculés ; vérifiez auprès de votre mosquée ou du calendrier officiel.']))+'</p>'+
     '<p class="sl-note">'+esc(g3(['إن لم يصلك الأذان والتطبيق مغلق: استثنِ التطبيق من توفير البطارية وفعّل «التشغيل التلقائي» (شاومي وهواوي وسامسونغ)، وافتح التطبيق مرة كل أسبوع.', 'If the adhan does not arrive while the app is closed: exempt the app from battery saving and enable “autostart” (Xiaomi, Huawei, Samsung), and open the app once a week.', 'Si l’adhan n’arrive pas quand l’appli est fermée : excluez-la de l’économie de batterie, activez le « démarrage automatique » (Xiaomi, Huawei, Samsung) et ouvrez-la une fois par semaine.']))+'</p>'+
     '</div>');
    try{if(window.__nfAdhanHealth)window.__nfAdhanHealth().then(function(h){const el=document.getElementById('slhealth');if(!el||!h)return;let o='';
      if(!h.perm)o+='<div class="sl-warn"><span>'+esc(g3(['الإشعارات غير مفعّلة، فلن يصلك الأذان.','Notifications are off, so the adhan will not arrive.','Les notifications sont désactivées, l’adhan n’arrivera pas.']))+'</span><button class="sl-btn" data-sl="fixperm">'+esc(g3(['تفعيل','Enable','Activer']))+'</button></div>';
      if(!h.exact)o+='<div class="sl-warn"><span>'+esc(g3(['المنبّه الدقيق مغلق، وقد يتأخر الأذان.','Exact alarms are off, so the adhan may be late.','Les alarmes exactes sont désactivées, l’adhan peut être en retard.']))+'</span><button class="sl-btn" data-sl="fixexact">'+esc(g3(['السماح','Allow','Autoriser']))+'</button></div>';
      el.innerHTML=o})}catch(e){}
  }
  document.addEventListener('click',function(e){
    const b=e.target.closest&&e.target.closest('[data-sl]');
    if(b){
      const k=b.dataset.sl;
      if(k==='set')setSheet();
      else if(k==='qibla')qiblaSheet();
      else if(k==='fixperm'||k==='fixexact'){try{window.__nfAdhanFix(k==='fixexact'?'exact':'perm').then(function(){setSheet()})}catch(x){}}
      else if(k==='apr'){S.apr=!S.apr;save();b.setAttribute('aria-checked',S.apr?'true':'false');try{window.__nfAdhanSchedule()}catch(x){}}
      else if(k==='asr'){S.asrh=S.asrh?0:1;save();b.setAttribute('aria-checked',S.asrh?'true':'false');renderPrayer();try{window.__nfAdhanSchedule()}catch(x){}}
      return;
    }
    const t=e.target.closest&&e.target.closest('[data-adh="tog"],[data-adh="p"]');
    if(t){setTimeout(renderPrayer,0);return}
    const q=e.target.closest&&e.target.closest('[data-pq]');
    if(q){setTimeout(function(){const s=q.querySelector('span');if(s&&window.__nfPQ)s.textContent=window.__nfPQ.on?g3(['إيقاف البوصلة','Stop compass','Arrêter la boussole']):g3(['شغّل بوصلة الهاتف','Use phone compass','Activer la boussole'])},60)}
  });
  document.addEventListener('change',function(e){
    if(e.target&&e.target.id==='slmeth'){S.method=e.target.value;save();renderPrayer();try{window.__nfAdhanSchedule()}catch(x){}}
  });
  /* تسجيل صفحة «الصلاة» ضمن «المزيد» */
  TABS.push(['pray','الصلاة']);
  NAVI.pray='<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3v3M15.5 4.5h3"/>';
  const _rp=renderPage;
  renderPage=function(){
    if(TAB!=='pray')return _rp.apply(this,arguments);
    if(pageTimer){clearInterval(pageTimer);pageTimer=0}
    try{document.body.dataset.tab=TAB;const hh=new Date().getHours();document.body.dataset.tod=hh>=4&&hh<8?'dawn':hh<16?'day':hh<19?'sunset':'night'}catch(e){}
    const pg=document.getElementById('page');if(!pg)return;
    pg.innerHTML='<section class="sec"><h1 class="sr">'+esc(g3(['الصلاة','Prayer','Prière']))+'</h1><div id="ptbox" class="card"></div></section>';
    renderPrayer();
    pageTimer=setInterval(function(){if(TAB==='pray'&&!document.getElementById('prsheet'))renderPrayer()},30000);
  };
  setInterval(function(){if(document.getElementById('ptmini')&&!document.hidden)renderPrayer()},30000);
  try{if(location.hash.slice(1)==='pray'){TAB='pray';renderNav();renderPage()}}catch(e){}
  try{if(document.getElementById('ptbox')||document.getElementById('ptmini'))renderPrayer()}catch(e){}
})();
