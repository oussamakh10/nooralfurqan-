/* ===== الصلاة 3: واجهة مواقيت جديدة بسيطة — سماء تتغيّر مع الوقت + قوس الشمس + قائمة الصلوات مع جرس الأذان + القبلة والإعدادات في نوافذ ===== */
(function(){
  const NM=[['fajr',['الفجر','Fajr','Fajr']],['sunrise',['الشروق','Sunrise','Lever du soleil']],['dhuhr',['الظهر','Dhuhr','Dhuhr']],['asr',['العصر','Asr','Asr']],['maghrib',['المغرب','Maghrib','Maghrib']],['isha',['العشاء','Isha','Isha']]];
  const IC=function(k,w){return typeof window.__nfIc==='function'?window.__nfIc(k,w):''};
  const BELL='<svg class="sl-bon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>'+
    '<svg class="sl-boff" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 17h12l-1.5-2.2V10a4.5 4.5 0 0 0-9 0v4.8z"/><path d="M10 20a2 2 0 0 0 4 0"/><path d="M4 4l16 16"/></svg>';
  const GEAR='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6"/></svg>';
  const COMP='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>';
  const CHK='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function cn(x){return x==='الجزائر'?g3(['الجزائر','Algiers','Alger']):T(x)}
  function nm(k,fri){if(k==='dhuhr'&&fri)return g3(['الجمعة','Jumu’ah','Joumou’a']);return g3(NM.find(function(n){return n[0]===k})[1])}
  function ad(){const a=S.adh||{};return {on:a.on===undefined?1:a.on,p:a.p||{},vol:a.vol===undefined?1:a.vol}}
  function cdTxt(h){const m=Math.max(1,Math.round(h*60)),a=Math.floor(m/60),b=m%60;
    return g3(['بعد ','in ','dans '])+(a?N(a)+g3([' س ',' h ',' h ']):'')+(b||!a?N(b)+g3([' د',' min',' min']):'')}
  /* قوس الشمس والقمر */
  function arc(t,nowH,night){
    const sr=t.sunrise,mg=t.maghrib;let f,moon=false;
    if(nowH>=sr&&nowH<mg){f=(nowH-sr)/(mg-sr)}
    else{moon=true;const len=(sr+24-mg);let el=nowH>=mg?nowH-mg:nowH+24-mg;f=el/len}
    f=Math.max(0,Math.min(1,f));
    const rtl=LANG==='ar',s=rtl?-1:1,a=Math.PI*f,x=150+(moon?1:-1)*s*130*Math.cos(a),y=100-78*Math.sin(a);
    const startR=(moon?!rtl:rtl),P=startR?'M280 100A130 78 0 0 0 20 100':'M20 100A130 78 0 0 1 280 100';
    const stars=night?'<g fill="#fff" opacity=".8"><circle cx="40" cy="26" r="1.4"/><circle cx="92" cy="14" r="1"/><circle cx="214" cy="20" r="1.5"/><circle cx="262" cy="40" r="1"/><circle cx="170" cy="8" r="1"/><circle cx="64" cy="58" r="1"/></g>':'';
    const body=moon?'<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><circle r="18" fill="#f6e4ae" opacity=".18"/><path d="M3-10a11 11 0 1 0 7.5 18.5A9 9 0 1 1 3-10z" fill="#f6e4ae"/></g>'
      :'<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><circle r="20" fill="#ffd36b" opacity=".28" class="sl-glow"/><circle r="10" fill="#ffd36b"/></g>';
    return '<svg class="sl-arc" viewBox="0 0 300 112" aria-hidden="true" focusable="false">'+stars+
      '<path d="'+P+'" fill="none" stroke="currentColor" stroke-opacity=".28" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>'+
      '<path d="'+P+'" pathLength="100" fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="3" stroke-linecap="round" stroke-dasharray="'+(f*100).toFixed(1)+' 200"/>'+
      '<path d="M8 100H292" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>'+body+'</svg>';
  }
  function phase(t,h){
    if(h<t.fajr||h>=t.isha)return ['night',1,0];
    if(h<t.sunrise)return ['fajr',1,0];
    if(h<t.dhuhr)return ['morn',0,0];
    if(h<t.asr)return ['noon',0,0];
    if(h<t.maghrib)return ['asr',0,0];
    return ['dusk',1,0];
  }
  renderPrayer=function(){
    const box=document.getElementById('ptbox');if(!box)return;
    const c=cityObj(),now=new Date(),tz=-now.getTimezoneOffset()/60,t=prayerTimes(c[1],c[2],now,tz,S.method);
    const nowH=now.getHours()+now.getMinutes()/60,fri=now.getDay()===5,A=ad();
    const order=['fajr','dhuhr','asr','maghrib','isha'];
    let nk=order.find(function(k){return t[k]>nowH}),diff;
    if(nk)diff=t[nk]-nowH;else{nk='fajr';diff=t.fajr+24-nowH}
    const ph=phase(t,nowH),night=ph[0]==='night'||ph[0]==='fajr'||ph[0]==='dusk';
    const qb=qiblaBearing(c[1],c[2]);
    box.className='card salah';
    box.innerHTML=
     '<div class="sl-hero sl-'+ph[0]+(ph[1]?' sl-dk':'')+'">'+
       '<div class="sl-top"><button class="sl-chip" data-pcity="open" aria-haspopup="dialog" aria-label="'+esc(g3(['تغيير المدينة','Change city','Changer de ville']))+'"><span aria-hidden="true">'+IC('pin',18)+'</span><b>'+esc(cn(c[0]))+'</b></button>'+
       '<button class="sl-chip sl-ico" data-sl="set" aria-haspopup="dialog" aria-label="'+esc(g3(['إعدادات الأذان والمواقيت','Adhan and times settings','Réglages de l’adhan et des horaires']))+'">'+GEAR+'</button></div>'+
       arc(t,nowH,night)+
       '<div class="sl-ends" aria-hidden="true">'+(function(){const a='<span>'+esc(nm('sunrise'))+' '+fmtT(t.sunrise)+'</span>',m='<span>'+esc(nm('maghrib'))+' '+fmtT(t.maghrib)+'</span>';return LANG==='ar'?m+a:a+m})()+'</div>'+
       '<div class="sl-next"><small>'+esc(g3(['الصلاة القادمة','Next prayer','Prochaine prière']))+'</small><h3>'+esc(nm(nk,fri))+'</h3><b class="sl-time">'+fmtT(t[nk])+'</b><span class="sl-cd">'+esc(cdTxt(diff))+'</span></div>'+
     '</div>'+
     '<ul class="sl-list" aria-label="'+esc(g3(['أوقات الصلاة اليوم','Today’s prayer times','Horaires de prière du jour']))+'">'+
      NM.map(function(n){const k=n[0],isS=k==='sunrise',past=t[k]<=nowH,isN=k===nk&&t[k]>nowH||(k===nk&&nowH>=t.isha),on=!!A.p[k]||A.p[k]===undefined&&!isS;
        const bell=isS?'<span class="sl-bs"></span>':'<button class="sl-bell" data-adh="p" data-k="'+k+'" aria-pressed="'+(on?'true':'false')+'" aria-label="'+esc(g3(['أذان ','Adhan · ','Adhan · '])+nm(k,fri))+'">'+BELL+'</button>';
        return '<li class="sl-row'+(isN?' nx':'')+(past&&!isN?' past':'')+(isS?' sl-sun':'')+'"><i class="sl-ri" aria-hidden="true">'+IC(k,24)+'</i><span class="sl-rn">'+esc(nm(k,fri))+'</span><b class="sl-rt">'+fmtT(t[k])+'</b>'+(past&&!isN&&!isS?'<span class="sl-ck" aria-hidden="true">'+CHK+'</span>':'<span class="sl-ck"></span>')+bell+'</li>'}).join('')+
     '</ul>'+
     '<div class="sl-act"><button class="sl-btn" data-sl="qibla">'+COMP+'<span>'+esc(g3(['القبلة','Qibla','Qibla']))+' · <bdi dir="ltr">'+N(Math.round(qb))+'°</bdi></span></button>'+
     '<button class="sl-btn" data-adh="test"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9v6h3.5L13 19V5L8.5 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg><span>'+esc(g3(['تجربة الأذان','Hear the adhan','Écouter l’adhan']))+'</span></button></div>'+
     (A.on?'':'<p class="sl-off">'+esc(g3(['الأذان متوقف. فعّله من الإعدادات ⚙️','Adhan is off. Turn it on in settings ⚙️','L’adhan est désactivé. Activez-le dans les réglages ⚙️']))+'</p>')+
     '<p class="sl-note">ⓘ '+esc(g3(['أوقات حسابية بتوقيت جهازك، فتحقق منها مع مسجدك. ','Calculated times by your device clock; check with your mosque. ','Horaires calculés selon l’heure de votre appareil ; vérifiez auprès de votre mosquée. ']))+esc(T(METH[S.method][0]))+'</p>';
    try{if(window.__nfPQ&&window.__nfPQ.on&&window.__nfHead)window.__nfHead()}catch(e){}
    try{if(typeof window.__nfAdhanSchedule==='function')window.__nfAdhanSchedule()}catch(e){}
  };
  /* نوافذ القبلة والإعدادات */
  function mk(label,inner){
    let s=document.getElementById('prsheet');if(s)s.remove();
    s=document.createElement('div');s.id='prsheet';s.className='pr-ov';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');s.setAttribute('aria-label',label);
    s.innerHTML='<div class="pr-sh"><div class="pr-grab" aria-hidden="true"></div><div class="pr-sh-h"><h3>'+esc(label)+'</h3><button class="iconbtn sm" data-pcity="close" aria-label="'+esc(g3(['إغلاق','Close','Fermer']))+'">✕</button></div>'+inner+'</div>';
    document.body.appendChild(s);return s;
  }
  function qiblaSheet(){
    const c=cityObj(),qb=qiblaBearing(c[1],c[2]),on=window.__nfPQ&&window.__nfPQ.on;
    mk(g3(['اتجاه القبلة','Qibla direction','Direction de la Qibla']),
     '<div class="sl-q"><div class="pr-dial sl-dial" aria-hidden="true"><div class="pr-ring"><em>N</em></div><i data-qb="'+qb.toFixed(1)+'" style="transform:rotate('+qb.toFixed(0)+'deg)"></i><u>'+IC('kaaba',22)+'</u></div>'+
     '<p class="sl-qd"><b><bdi dir="ltr">'+N(Math.round(qb))+'°</bdi></b> '+esc(g3(['من الشمال الحقيقي باتجاه عقارب الساعة','clockwise from true north','dans le sens horaire depuis le nord vrai']))+'</p>'+
     '<p class="pr-st" id="prst" role="status" aria-live="polite"></p>'+
     '<button class="sl-btn sl-pq" data-pq="1">'+COMP+'<span>'+esc(on?g3(['إيقاف البوصلة','Stop compass','Arrêter la boussole']):g3(['شغّل بوصلة الهاتف','Use phone compass','Activer la boussole']))+'</span></button></div>');
  }
  function row(label,ctl){return '<div class="sl-sr"><span>'+esc(label)+'</span>'+ctl+'</div>'}
  function sw(attr,on,lab){return '<button class="adh-sw" role="switch" '+attr+' aria-checked="'+(on?'true':'false')+'" aria-label="'+esc(lab)+'"><i></i></button>'}
  function setSheet(){
    const A=ad();
    mk(g3(['الأذان والمواقيت','Adhan & times','Adhan et horaires']),
     '<div class="sl-sl">'+
      row(g3(['تشغيل الأذان','Adhan alerts','Alertes d’adhan']),sw('data-adh="tog"',A.on,g3(['تشغيل الأذان','Adhan alerts','Alertes d’adhan'])))+
      '<label class="sl-sr"><span>'+esc(g3(['مستوى الصوت','Volume','Volume']))+'</span><input type="range" min="10" max="100" value="'+Math.round(A.vol*100)+'" data-adh="vol" aria-label="'+esc(g3(['مستوى الصوت','Volume','Volume']))+'"></label>'+
      row(g3(['تذكير بعد الصلاة','Reminder after prayer','Rappel après la prière']),sw('data-sl="apr"',!!S.apr,g3(['تذكير بعد الصلاة','Reminder after prayer','Rappel après la prière'])))+
      row(g3(['العصر بالمذهب الحنفي','Asr (Hanafi)','Asr (hanafite)']),sw('data-sl="asr"',!!S.asrh,g3(['العصر بالمذهب الحنفي','Asr (Hanafi)','Asr (hanafite)'])))+
      '<label class="sl-sr sl-col"><span>'+esc(g3(['طريقة الحساب','Calculation method','Méthode de calcul']))+'</span><select id="slmeth">'+Object.keys(METH).map(function(k){return '<option value="'+k+'"'+(S.method===k?' selected':'')+'>'+esc(T(METH[k][0]))+'</option>'}).join('')+'</select></label>'+
      '<p class="sl-note">'+esc(g3(['في التطبيق المثبّت يصلك إشعار بصوت الأذان عند كل وقت، وعند فتحه يُسمع الأذان كاملًا. الأوقات حسابية فتحقق منها مع مسجدك أو التقويم الرسمي.','In the installed app you get a notification with the adhan at each time, and opening it plays the full adhan. Times are calculated; check with your mosque or the official calendar.','Dans l’application installée, une notification avec l’adhan arrive à chaque heure, et son ouverture joue l’adhan complet. Les horaires sont calculés ; vérifiez auprès de votre mosquée ou du calendrier officiel.']))+'</p>'+
     '</div>');
  }
  document.addEventListener('click',function(e){
    const b=e.target.closest&&e.target.closest('[data-sl]');
    if(b){
      const k=b.dataset.sl;
      if(k==='set')setSheet();
      else if(k==='qibla')qiblaSheet();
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
  try{if(document.getElementById('ptbox'))renderPrayer()}catch(e){}
})();
