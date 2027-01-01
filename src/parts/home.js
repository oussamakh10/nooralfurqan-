/* ===== الصفحة الرئيسية: يوم المسلم مرتّبًا حول الصلوات الخمس =====
   رسم واحد متزامن: لا ينتظر ملفات ولا يُعاد ترتيبه بعد الرسم.
   الترتيب: تحية وخط الصلوات ← متابعة الدرس ← تنبيهات ← اختصارات ← هدف اليوم ← آية وحديث ← بحث ← عن التطبيق. */
function pageHome(){
  const pg=document.getElementById('page');if(!pg)return;
  const kids=!!S.kids,dn=doneN();
  let alerts='';
  try{alerts=nfHomeAlerts(kids)}catch(e){}
  pg.innerHTML='<div class="h62'+(kids?' h-kids':'')+'" data-kids="'+(kids?1:0)+'"><h1 class="sr">نور الفرقان</h1>'+
    nfHomeDay(kids)+nfHomeGo(dn)+
    (alerts?'<div class="h-alerts">'+alerts+'</div>':'')+
    nfHomeTiles(kids)+
    (kids?'':nfHomeGoal(dn))+
    (kids?'':nfHomeQuotes()+nfHomeMore()+nfHomeCustom())+
    nfHomeBy()+'</div>';
  document.documentElement.classList.add('h62');
}

function nfT(a){return g3(a)}
const NF_PR=[['fajr',['الفجر','Fajr','Fajr']],['dhuhr',['الظهر','Dhuhr','Dhuhr']],['asr',['العصر','Asr','Asr']],['maghrib',['المغرب','Maghrib','Maghrib']],['isha',['العشاء','Isha','Isha']]];
const NF_SEA={ramadan:['رمضان مبارك','Ramadan Mubarak','Ramadan Moubarak'],eid:['عيد مبارك','Eid Mubarak','Aïd Moubarak'],jumua:['جمعة مباركة، أكثروا من الصلاة على النبي ﷺ','Blessed Friday: send blessings on the Prophet ﷺ','Bon vendredi : priez sur le Prophète ﷺ']};
const NF_IC=(function(){
  const s=function(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'};
  return {
    wird:s('<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14"/>'),
    dhikr:s('<circle cx="12" cy="4.500" r="1.700"/><circle cx="6" cy="8.500" r="1.700"/><circle cx="18" cy="8.500" r="1.700"/><circle cx="6" cy="15.500" r="1.700"/><circle cx="18" cy="15.500" r="1.700"/><circle cx="12" cy="19.500" r="1.700"/>'),
    play:s('<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.500 12.500h5"/><circle cx="16" cy="11.500" r=".8"/><circle cx="18.500" cy="13.500" r=".8"/>'),
    ask:s('<path d="M20 4c-8 0-13 4-13 11l-3 5M20 4c0 7-4 12-11 12M10 14h6"/>'),
    ear:s('<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 2M10 10a2 2 0 0 1 4 0"/>'),
    mic:s('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    heart:s('<path d="M12 20s-7-4.500-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.500-9 9-9 9z"/>'),
    search:s('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    guide:s('<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>'),
    flame:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4-4 6-4 11a5.500 5.500 0 0 0 11 0c0-2-1-3-1.500-5-.5 1.500-1.500 2-2.500 2 1-3 0-6-3-8z" fill="currentColor"/></svg>',
    play1:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'
  };
})();

/* ---------- 1) اليوم: تحية وتاريخ وخط الصلوات ---------- */
function nfHomeDate(){
  const d=new Date();let wd='',h='';
  try{wd=new Intl.DateTimeFormat(nfT(['ar-DZ-u-nu-latn','en-GB','fr-FR']),{weekday:'long'}).format(d)}catch(e){}
  try{
    if(LANG==='ar'){const x=hijri();if(x)h=x.d+' '+HM[x.m-1]+' '+x.y+' هـ'}
    else h=new Intl.DateTimeFormat(nfT(['ar','en','fr'])+'-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'}).format(d);
  }catch(e){}
  return [wd,h].filter(Boolean).join(nfT(['، ',', ',', ']));
}
function nfPrayState(){
  const c=cityObj(),now=new Date(),t=prayerTimes(c[1],c[2],now,-now.getTimezoneOffset()/60,S.method),h=now.getHours()+now.getMinutes()/60;
  let i=NF_PR.findIndex(function(p){return t[p[0]]>h});
  const wrap=i<0;let diff,f=0;
  if(wrap){i=0;diff=t.fajr+24-h}
  else{diff=t[NF_PR[i][0]]-h;if(i>0){const a=t[NF_PR[i-1][0]],b=t[NF_PR[i][0]];f=(i-1+Math.max(0,Math.min(1,(h-a)/(b-a))))/4}}
  const ph=h<t.fajr||h>=t.isha?'night':h<t.sunrise?'fajr':h<t.dhuhr?'morn':h<t.asr?'noon':h<t.maghrib?'asr':'dusk';
  return {c:c,t:t,i:i,wrap:wrap,diff:diff,f:f||0,ph:ph,fri:now.getDay()===5};
}
function nfPray(s){
  const nm=function(k){return k==='dhuhr'&&s.fri?nfT(['الجمعة','Jumu’ah','Joumou’a']):nfT(NF_PR.find(function(p){return p[0]===k})[1])};
  const nk=NF_PR[s.i][0],m=Math.max(1,Math.round(s.diff*60)),hh=Math.floor(m/60),mm=m%60;
  const cd=nfT(['بعد ','in ','dans '])+(hh?N(hh)+nfT([' س ',' h ',' h ']):'')+(mm||!hh?N(mm)+nfT([' د',' min',' min']):'');
  const city=s.c[0]==='الجزائر'?nfT(['الجزائر','Algiers','Alger']):T(s.c[0]);
  return '<button class="h-pray" data-go="pray" data-nk="'+nk+'" aria-label="'+esc(nfT(['مواقيت الصلاة: ','Prayer times: ','Horaires de prière : '])+nm(nk)+' '+fmtT(s.t[nk])+' '+cd)+'">'+
    '<span class="h-nx"><span><b>'+esc(nm(nk))+'</b><em>'+esc(cd)+'</em></span><span class="h-city">'+esc(city)+'</span></span>'+
    '<span class="h-line" aria-hidden="true"><span class="h-track"><i style="width:'+(s.f*100).toFixed(1)+'%"></i></span>'+
    NF_PR.map(function(p,j){const done=!s.wrap&&j<s.i;return '<span class="h-p'+(j===s.i?' nx':done?' done':'')+'"><i></i><span>'+esc(nm(p[0]))+'</span><bdi dir="ltr">'+fmtT(s.t[p[0]])+'</bdi></span>'}).join('')+
    '</span></button>';
}
function nfHomeDay(kids){
  let ph='morn',pray='';
  try{const s=nfPrayState();ph=s.ph;if(!kids)pray=nfPray(s)}catch(e){}
  let sea='';try{sea=window.nfSeason?window.nfSeason():''}catch(e){}
  const nm=S.prof&&S.prof.name?String(S.prof.name):'';
  return '<section class="h-day h-ph-'+ph+'"><div class="h-top"><div class="h-hi"><p class="h-sal">'+esc(nfT(['السلام عليكم','Peace be upon you','Que la paix soit sur vous'])+(nm?nfT([' يا ',', ',', '])+nm:''))+'</p>'+
    '<p class="h-date">'+esc(nfHomeDate())+'</p>'+(NF_SEA[sea]?'<p class="h-sea">'+esc(nfT(NF_SEA[sea]))+'</p>':'')+'</div>'+
    '<button type="button" class="h-bird" '+(kids?'data-h62="outfit"':'data-go="shop"')+' aria-label="'+esc(nfT(['ملابس الهدهد','Hoopoe outfits','Tenues de la huppe']))+'">'+hoopoe('happy',kids?92:72)+'</button></div>'+pray+'</section>';
}

/* ---------- 2) متابعة الدرس ---------- */
function nfGoCard(attr,top,title,pc,sub){
  return '<button type="button" class="h-go" '+attr+'><span class="h-go-t"><small>'+esc(top)+'</small><b>'+esc(title)+'</b>'+
    '<span class="h-bar"><i style="width:'+Math.max(4,pc)+'%"></i></span>'+(sub?'<small>'+esc(sub)+'</small>':'')+
    '</span><span class="h-play" aria-hidden="true">'+NF_IC.play1+'</span></button>';
}
/* الوحدة التالية مقفلة حتى ينجح في اختبار السابقة: الرئيسية و«تعلّم» تعرضان الخطوة نفسها */
function nfGate(cur){
  if(!cur||!unitLocked(cur.unit))return null;
  const u=DATA[cur.unit];let p=cur.unit-1;while(p>=0&&!!DATA[p].lv!==!!u.lv)p--;
  return {p:p,ready:p>=0&&unitDone(DATA[p])>=DATA[p].lessons.length};
}
function nfHomeGo(dn){
  const cur=nfNext();
  if(!cur)return nfGoCard('data-go="learn"',nfT(['طريقك','Your path','Votre parcours']),nfT(['أحسنت! أتممت كل الدروس','Well done! All lessons complete','Bravo ! Toutes les leçons sont terminées']),100,'');
  const u=DATA[cur.unit],tot=u.lessons.length,n=u.lessons.findIndex(function(l){return l.id===cur.id})+1;
  /* الوحدة التالية مقفلة حتى ينجح في اختبار السابقة: الزر يفتح الاختبار مباشرة */
  const g=nfGate(cur);
  if(g){
    return nfGoCard(g.ready?'data-exam="'+g.p+'"':'data-go="learn"',nfT(['خطوتك التالية','Your next step','Votre prochaine étape']),
      nfT(['اختبار الوحدة','Unit exam','Examen de l’unité']),100,
      nfT(['انجح بنسبة 60% لتفتح: ','Score 60% to unlock: ','Obtenez 60 % pour débloquer : '])+T(u.title));
  }
  return nfGoCard('data-lesson="'+cur.id+'"',dn?nfT(['تابع من حيث توقفت','Continue where you stopped','Reprenez là où vous étiez']):nfT(['ابدأ رحلتك','Start your journey','Commencez votre parcours']),
    cur.title,Math.round(unitDone(u)*100/tot),nfT(['الدرس '+N(n)+' من '+N(tot),'Lesson '+N(n)+' of '+N(tot),'Leçon '+N(n)+' sur '+N(tot)]));
}

/* ---------- 3) ما يحتاج انتباهك الآن ---------- */
function nfNote(attr,ic,t,s){return '<button type="button" class="h-note" '+attr+'><span class="h-ni" aria-hidden="true">'+ic+'</span><span class="h-nt"><b>'+esc(t)+'</b><small>'+esc(s)+'</small></span></button>'}
function nfHomeAlerts(kids){
  let h='';
  if(!kids){
    try{if(window.nfLoop&&window.nfLoop.atRisk())h+=window.nfLoop.banner()}catch(e){}
    try{if(window.NF_SHOP&&NF_SHOP.restoreCard)h+=NF_SHOP.restoreCard()||''}catch(e){}
    const r=S.bxr;
    if(r&&r.tasks&&r.id!=='mock'&&!(r.exam&&Date.now()>=r.exam.end))h+=nfNote('data-bx="resume"',NF_IC.guide,String(r.title),nfT(['السؤال '+(r.i+1)+' من '+r.tasks.length,'Question '+(r.i+1)+' of '+r.tasks.length,'Question '+(r.i+1)+' sur '+r.tasks.length]));
  }
  const due=srDue().length;
  if(due)h+=nfNote('data-act="review-go"','↻',nfT(['مراجعة اليوم: '+N(due),'Today’s review: '+N(due),'Révision du jour : '+N(due)]),nfT(['دقيقتان تثبّتان ما تعلّمته','Two minutes to fix what you learned','Deux minutes pour ancrer vos acquis']));
  return h;
}

/* ---------- 4) هدف اليوم والأسبوع والمهام ---------- */
function nfGoalHtml(){
  const m=+(S.prof&&S.prof.mins)||10,g=m<=5?30:m<=10?50:m<=15?80:110,x=(S.xpd&&S.xpd[today()])||0,p=Math.min(100,Math.round(x*100/g)),n=streak();
  const line=x>=g?nfT(['أنجزت هدف اليوم، أحسنت!','Daily goal done, well done!','Objectif du jour atteint, bravo !']):nfT(['بقي '+N(g-x)+' نقطة','Only '+N(g-x)+' points to go','Plus que '+N(g-x)+' points']);
  return '<div class="h-goal"><span class="h-ring" style="--p:'+p+'"><em>'+(x>=g?'★':x?N(p)+'%':'☆')+'</em></span><span class="h-gt"><b>'+esc(nfT(['هدف اليوم','Today’s goal','Objectif du jour']))+'</b><small>'+esc(line)+'</small></span>'+
    (n?'<span class="h-streak" role="img" aria-label="'+esc(nfT(['سلسلة '+n+' يوم','Streak: '+n+' days','Série : '+n+' jours']))+'">'+NF_IC.flame+'<b>'+N(n)+'</b></span>':'')+'</div>';
}
function nfHomeGoal(dn){
  let week='',dq='';
  if(dn){
    const L=[['ح','ن','ث','ر','خ','ج','س'],['S','M','T','W','T','F','S'],['D','L','M','M','J','V','S']];
    for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const on=!!(S.days&&S.days[ymd(d)]);week+='<span class="'+(on?'on':'')+(i?'':' now')+'"><i></i>'+nfT([L[0][d.getDay()],L[1][d.getDay()],L[2][d.getDay()]])+'</span>'}
    week='<div class="h-week" aria-hidden="true">'+week+'</div>';
    try{if(window.nfLoop)dq=window.nfLoop.dq()}catch(e){}
  }
  return '<section class="h-today">'+nfGoalHtml()+week+'</section>'+dq;
}

/* ---------- 5) الاختصارات ---------- */
function nfTile(attr,ic,t){return '<button type="button" class="hmt" '+attr+'><i aria-hidden="true">'+ic+'</i><b>'+esc(t)+'</b></button>'}
function nfHomeTiles(kids){
  if(kids)return '<div class="hm-quick h-tiles">'+
    nfTile('data-sn="open"',NF_IC.ear,nfT(['اسمع وانظر','Listen & look','Écoute et regarde']))+
    nfTile('data-kq="open-card"',NF_IC.mic,nfT(['تلاوة الأطفال','Kids recitation','Récitation enfants']))+
    nfTile('data-act="dhikr-open"',NF_IC.dhikr,nfT(['الأذكار','Adhkar','Adhkar']))+
    nfTile('data-mn="open"',NF_IC.heart,nfT(['ركن الآداب','Manners corner','Coin des manières']))+'</div>';
  return '<div class="hm-quick h-tiles">'+
    nfTile('data-act="w5-open"',NF_IC.wird,nfT(['وردي','My wird','Mon wird']))+
    nfTile('data-act="dhikr-open"',NF_IC.dhikr,nfT(['الأذكار','Adhkar','Adhkar']))+
    nfTile('data-go="play"',NF_IC.play,nfT(['الألعاب','Games','Jeux']))+
    nfTile('data-act="ask-open"',NF_IC.ask,nfT(['اسأل هدهد','Ask Hudhud','Hudhud']))+'</div>';
}
/* زر تخصيص الاختصارات في أسفل الصفحة حتى لا يزاحم الأهم */
function nfHomeCustom(){return '<div class="d17-h h-cust"><button type="button" class="h18-edit" data-h18="open">'+esc(nfT(['تخصيص الاختصارات','Customize shortcuts','Personnaliser les raccourcis']))+'</button></div>'}

/* ---------- 6) آية اليوم وحديثه ---------- */
function nfQuote(cls,pill,body,src,extra){
  return '<article class="h-quote '+cls+'"><span class="pill">'+esc(pill)+'</span><p class="q">'+body+'</p><small>'+src+'</small><div class="h-acts">'+(extra||'')+'<button type="button" data-dshare="1">'+esc(nfT(['مشاركة','Share','Partager']))+'</button></div></article>';
}
function nfHomeQuotes(){
  const v=NF_VOD[dayNo()%NF_VOD.length],hd=HADS[dayNo()%HADS.length];
  return nfQuote('h-aya','آية اليوم',v[0]+' <span class="no">'+N(v[2])+'</span>','سورة '+SN[v[1]-1]+'، آية '+N(v[2]),
      '<button type="button" data-surah="'+v[1]+'" data-jump="'+v[2]+'">'+'افتحها في المصحف'+'</button>')+
    nfQuote('h-had','حديث اليوم',hd.t,hd.r);
}

/* ---------- 7) بحث ودليل وعن التطبيق ---------- */
function nfHomeMore(){
  const feats=[
   ['دروس ومراجعة ذكية',nfT([N(DATA.length)+' وحدة و'+N(ALL.length)+' درسًا، ومراجعة متباعدة تعيد إليك الأسئلة التي أخطأت فيها في الوقت المناسب.',N(DATA.length)+' units and '+N(ALL.length)+' lessons, with spaced review that brings back your missed questions at the right time.',N(DATA.length)+' unités et '+N(ALL.length)+' leçons, avec une révision espacée qui ramène vos erreurs au bon moment.'])],
   ['المصحف مع تفسيرين وترجمة','التفسير الميسر والجلالين تحت كل آية، وترجمة إنجليزية اختيارية، وعدّاد حسنات وورد يومي.'],
   ['خمسة عشر قارئًا','السورة كاملة أو آية بآية مع تتبّع النص، وأحاديث بقراءة آلية.'],
   ['حسناتك وإنجازاتك','حسنات اليوم والأسبوع والشهر والمسيرة كلها، وتحديات وأوسمة.'],
   ['ألعاب تنافسية','مع نفسك أو أصدقائك: أسئلة، أكمل الآية، غريب القرآن، ترتيب، وجولة ستين ثانية.'],
   ['حفظ وأذكار ومواقيت','مسار حفظ، سبحة وأذكار الصباح والمساء، ومواقيت الصلاة واتجاه القبلة.']
  ];
  return '<section id="gsearch" class="h-search"><div class="h-sbox">'+NF_IC.search+'<input type="search" id="gsq" placeholder="'+esc(nfT(['ابحث عن درس أو سورة أو حديث','Search a lesson, surah or hadith','Leçon, sourate ou hadith…']))+'" aria-label="'+esc(nfT(['بحث شامل','Search everything','Recherche globale']))+'" autocomplete="off"></div><div id="gsr" class="gsr"></div></section>'+
  '<button type="button" class="h-note h-guide" data-act="guide-open"><span class="h-ni" aria-hidden="true">'+NF_IC.guide+'</span><span class="h-nt"><b>'+esc(nfT(['دليل المبتدئين','Beginner’s guide','Guide du débutant']))+'</b><small>'+esc(nfT(['أساسيات الإسلام والوضوء والصلاة وأسئلة شائعة','Islam basics, wudu, prayer and common questions','Bases de l’islam, ablutions, prière et questions fréquentes']))+'</small></span></button>'+
  '<details class="h-about"><summary>'+esc(nfT(['عن التطبيق والمصادر','About the app and sources','À propos et sources']))+'</summary>'+
   '<h3>عن التطبيق</h3><p>نور الفرقان موقع تعليمي لأساسيات الدين الإسلامي، مبني على فكرة الدروس القصيرة والتكرار والتحفيز اليومي. يناسب المبتدئ والمسلم الجديد والطالب وكل من يريد أن يراجع ما تعلّمه. ومرشدك في كل صفحة هدهد، الطائر الذي ذُكر في سورة النمل.</p>'+
   '<h3>المميزات</h3><ul>'+feats.map(function(f){return '<li><b>'+f[0]+'</b><span>'+f[1]+'</span></li>'}).join('')+'</ul>'+
   '<h3>مصادر المحتوى</h3><ul>'+
   '<li>نص المصحف بالرسم العثماني من مشروع تنزيل (tanzil.net) عبر مستودع quran-json، ويُعرض دون تعديل وفق رخصة تنزيل.</li>'+
   '<li>التفسير الميسر (مجمع الملك فهد) وتفسير الجلالين، من مستودع tafsir_api. الترجمة الإنجليزية: بيكثال (يُتحقق من وضعها القانوني).</li>'+
   '<li>التلاوات مربوطة من موقعي EveryAyah وMP3Quran، ولا تُحفظ على هذا الموقع.</li>'+
   '<li>الدروس وبنك الأسئلة كتبها منشئ الموقع من مبادئ متفق عليها، وتُستحسن مراجعتها على يد أهل العلم.</li></ul></details>';
}
function nfHomeBy(){
  return '<footer class="h-by">'+hoopoe('cheer',52)+'<div><b>خلوفي أسامة</b><span>منشئ تطبيق نور الفرقان</span>'+
    '<small>'+esc(nfT(['مساعدة في الحماية والأمان: مصعب شكري','Security & safety assistance: Mosaab Chokri','Aide en protection et sécurité : Mosaab Chokri']))+'</small>'+
    '<small>'+esc(nfT(['مساعدة في التصميم: أسيل','Design assistance: Aseel','Aide en design : Aseel']))+'</small></div></footer>'+
    '<p class="fine">المحتوى للتعلّم والمراجعة. للفتوى والمسائل الخلافية راجع أهل العلم الموثوقين.</p>';
}

/* ---------- الأنماط والتحديث ---------- */
(function(){
  const STAR=(function(){const o=[];for(let i=0;i<16;i++){const r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
  const H='html.h62',P='html.h62 #page .h62',panel='background:#0F3022!important;border:1.5px solid rgba(242,201,76,.5)!important;box-shadow:none!important;color:#FAF1CC!important';
  const st=document.createElement('style');st.id='home';
  st.textContent=
  /* الشريط العلوي: الاسم كاملًا بلا قصّ (كل الصفحات) */
  '@media(max-width:460px){html body #top .brand small{display:none!important}}'+
  '@media(max-width:400px){html:not([lang="ar"]) body #top.top{padding-inline:12px!important}html:not([lang="ar"]) body #top .brand{min-width:0!important}html:not([lang="ar"]) body #top .brand b{white-space:normal!important;font-size:.98rem!important;line-height:1.15!important}}'+
  'html body #top .brand{min-width:max-content!important}html body #top .brand b{font-size:1.15rem!important;white-space:nowrap;overflow:visible!important;text-overflow:clip!important;max-width:none!important}'+
  'html body #top .brand>span{overflow:visible!important;max-width:none!important}'+
  /* سمة الرئيسية: أخضر الليل والذهب */
  H+'{color-scheme:dark;background:radial-gradient(120% 40% at 50% 0,rgba(242,201,76,.10),transparent 70%),#081F16!important}'+
  H+' body{background:transparent!important}'+H+' body::before,'+H+' body::after{opacity:0!important}'+
  H+' #page,'+H+' #top,'+H+' #nav,'+H+' #mini{--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--ink:#FAF1CC;--muted:#E3DEB9;--mut:#E3DEB9;--line:#4F9370;--accent:#F2C94C;--accent-t:#F2C94C;--accent-soft:#1F4D37;--on-accent:#1C1503;--gold:#F2C94C}'+
  H+' #top{background:#0A2A1D!important;border:0!important;border-bottom:1.5px solid rgba(242,201,76,.64)!important;box-shadow:none!important}'+
  H+' #top .brand span{color:#F7DE7A!important}'+
  H+':not([lang="ar"]) #top .brand span{white-space:normal!important;overflow:visible!important;font-size:.84rem!important;line-height:1.25!important}'+
  H+':not([lang="ar"]) #top .chip{padding-inline:7px!important}'+
  H+' #nav{background:#0A2A1D!important;border-color:rgba(242,201,76,.64)!important}'+
  H+' #nav button{color:#D6E3C6!important;background:transparent!important}'+
  H+' #nav button[aria-current],'+H+' #nav button.on,'+H+' #nav button[aria-pressed="true"]{color:#F7DE7A!important;background:#1C4A34!important}'+
  H+' #mini .mini{background:#123526!important;border:1.5px solid rgba(242,201,76,.9)!important;color:#FAF1CC!important}'+
  /* الهيكل */
  P+'{display:flex;flex-direction:column;gap:14px;padding-top:2px;color:#FAF1CC}'+
  P+'>*{margin:0!important}'+
  P+' p{margin:0}'+
  P+' button{font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}'+
  P+' button:focus-visible,'+P+' summary:focus-visible,'+P+' input:focus-visible{outline:3px solid #F6C344;outline-offset:3px}'+
  /* اليوم */
  P+' .h-day{display:grid;gap:12px;padding:14px 12px 12px;border-radius:28px;border:1.5px solid rgba(242,201,76,.78)}'+
  P+' .h-ph-night{background:linear-gradient(165deg,#122548,#0D2F2B)}'+
  P+' .h-ph-fajr{background:linear-gradient(165deg,#2B3A6B,#1B4A46)}'+
  P+' .h-ph-morn{background:linear-gradient(165deg,#16506A,#17523F)}'+
  P+' .h-ph-noon{background:linear-gradient(165deg,#17586B,#1A5942)}'+
  P+' .h-ph-asr{background:linear-gradient(165deg,#4C4A2C,#1C4A33)}'+
  P+' .h-ph-dusk{background:linear-gradient(165deg,#4D2F50,#1E433A)}'+
  P+' .h-top{display:flex;align-items:center;gap:10px;padding-inline:4px}'+
  P+' .h-hi{flex:1;min-width:0;display:grid;gap:3px}'+
  P+' .h-sal{font:800 1.35rem/1.5 var(--display);color:#FFF4D0}'+
  P+' .h-date{font-size:.86rem;color:#E6ECD6}'+
  P+' .h-sea{font-size:.82rem;color:#F7DE7A;font-weight:700}'+
  P+' .h-bird{flex:none;padding:0;border:0;background:none;line-height:0}'+
  P+' .h-pray{display:grid;gap:12px;width:100%;padding:12px 6px 10px;border-radius:20px;border:1.5px solid rgba(255,255,255,.35);background:rgba(3,18,13,.36);color:#FAF1CC;text-align:start}'+
  P+' .h-nx{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding-inline:8px}'+
  P+' .h-nx b{font:800 1.2rem var(--display);color:#F7DE7A}'+
  P+' .h-nx em{font-style:normal;font-size:.86rem;margin-inline-start:10px}'+
  P+' .h-city{font-size:.8rem;color:#DFE8D2}'+
  P+' .h-line{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}'+
  P+' .h-track{position:absolute;top:6px;inset-inline:10%;height:2px;background:rgba(255,255,255,.18)}'+
  P+' .h-track i{position:absolute;inset-block:0;inset-inline-start:0;background:#F2C94C}'+
  P+' .h-p{position:relative;display:grid;justify-items:center;gap:3px;font-size:.8rem;line-height:1.4;color:#DFE8D2}'+
  P+' .h-p i{width:14px;height:14px;box-sizing:border-box;border-radius:50%;background:#14332A;border:2px solid rgba(255,255,255,.7)}'+
  P+' .h-p.done i{background:#F2C94C;border-color:#F2C94C}'+
  P+' .h-p.nx{color:#FFF4D0;font-weight:800}'+
  P+' .h-p.nx i{background:#FFF1BC;border-color:#F2C94C;box-shadow:0 0 0 5px rgba(242,201,76,.28)}'+
  P+' .h-p bdi{font-size:.8rem;font-variant-numeric:tabular-nums}'+
  /* متابعة */
  P+' .h-go{display:flex;align-items:center;gap:14px;width:100%;padding:11px 16px;border:0;border-radius:24px;background:linear-gradient(180deg,#FFF1BC,#EBC555);color:#231B04;box-shadow:0 5px 0 #8A660E;text-align:start;margin-bottom:5px!important}'+
  P+' .h-go:active{transform:translateY(3px);box-shadow:0 2px 0 #8A660E}'+
  P+' .h-go-t{flex:1;min-width:0;display:grid;gap:3px}'+
  P+' .h-go small{font-size:.82rem;font-weight:700;color:#5A4708;opacity:1}'+
  P+' .h-go b{font:800 1.22rem/1.45 var(--display);color:#231B04}'+
  P+' .h-bar{display:block;height:7px;border-radius:9px;background:rgba(20,89,74,.22);overflow:hidden}'+
  P+' .h-bar i{display:block;height:100%;border-radius:9px;background:#14594A}'+
  P+' .h-play{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#14594A;color:#FFF3C4}'+
  P+' .h-play svg{width:24px;height:24px}'+
  '[dir="rtl"] .h62 .h-play svg{transform:scaleX(-1)}'+
  /* تنبيهات */
  P+' .h-alerts{display:grid;gap:10px}'+
  P+' .h-alerts>*{margin:0!important}'+
  P+' .h-alerts .card{'+panel+';background:#163C2C!important}'+
  P+' .h-note{display:flex;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 14px;border-radius:20px;text-align:start;'+panel+'}'+
  P+' .h-alerts .h-note{border-color:rgba(242,201,76,.85)!important;background:#163C2C!important}'+
  P+' .h-ni{flex:none;width:44px;display:grid;place-items:center;font-size:1.6rem;color:#F7DE7A}'+
  P+' .h-ni>svg{max-width:44px}'+
  P+' .h-ni>svg[viewBox="0 0 24 24"]{width:26px;height:26px}'+
  P+' .h-nt{flex:1;min-width:0;display:grid}'+
  P+' .h-nt b{font:800 .98rem/1.6 var(--display)}'+
  P+' .h-nt small{font-size:.82rem;color:#E3DEB9;opacity:1}'+
  /* هدف اليوم */
  P+' .h-today{display:grid;gap:12px;padding:14px;border-radius:22px;'+panel+'}'+
  P+' .h-goal{display:flex;align-items:center;gap:12px}'+
  P+' .h-ring{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#F2C94C calc(var(--p)*1%),rgba(255,255,255,.13) 0)}'+
  P+' .h-ring em{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#0F3022;font:800 .8rem var(--display);font-style:normal;color:#FFF4D0}'+
  P+' .h-gt{flex:1;min-width:0;display:grid}'+
  P+' .h-gt b{font:800 1.02rem var(--display)}'+
  P+' .h-gt small{font-size:.84rem;color:#E3DEB9;opacity:1}'+
  P+' .h-streak{display:flex;align-items:center;gap:4px;color:#F7A45C;font-size:1.15rem}'+
  P+' .h-streak svg{width:24px;height:24px}'+
  P+' .h-week{display:grid;grid-template-columns:repeat(7,1fr);justify-items:center;border-top:1.5px solid rgba(242,201,76,.44);padding-top:10px}'+
  P+' .h-week span{display:grid;justify-items:center;gap:4px;font-size:.74rem;color:#CBDCC2}'+
  P+' .h-week i{width:20px;height:20px;background:rgba(255,255,255,.13);clip-path:'+STAR+'}'+
  P+' .h-week .now{color:#F7DE7A;font-weight:800}'+
  P+' .h-week .now i{background:rgba(242,201,76,.45)}'+
  P+' .h-week .on i{background:#F2C94C}'+
  P+' #dqcard{margin:-4px 0 0!important;border-radius:20px!important;'+panel+'}'+
  /* الاختصارات */
  P+' .h-cust{display:flex!important;justify-content:center;margin:-4px 0!important}'+
  P+' .h-cust::before{display:none!important}'+
  P+' .h18-edit{min-height:40px;padding-inline:16px;background:none!important;border:0!important;box-shadow:none!important;color:#E3DEB9!important;font-size:.84rem!important;text-decoration:underline;text-underline-offset:4px}'+
  P+' .h-tiles{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);grid-template-columns:none!important;gap:8px!important}'+
  P+' .hmt{display:grid;justify-items:center;align-content:start;gap:8px;min-height:0!important;padding:12px 2px 10px!important;border-radius:18px!important;'+panel+'}'+
  P+' .hmt:active{transform:scale(.96)}'+
  P+' .hmt i{width:48px;height:48px;margin:0;display:grid;place-items:center;border-radius:0!important;background:#285A40!important;color:#FFE9A0!important;clip-path:'+STAR+'}'+
  P+' .hmt i svg{width:23px;height:23px}'+
  P+' .hmt b{font-size:.82rem!important;line-height:1.4;color:#FAF1CC}'+
  P+'.h-kids .h-tiles{grid-auto-flow:row;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}'+
  P+'.h-kids .hmt{padding:18px 6px!important;border-radius:26px!important}'+
  P+'.h-kids .hmt i{width:68px;height:68px}'+P+'.h-kids .hmt i svg{width:32px;height:32px}'+
  P+'.h-kids .hmt b{font-size:1.05rem!important}'+
  /* آية وحديث */
  P+' .h-quote{display:grid;justify-items:center;text-align:center;gap:10px;padding:18px 16px 14px;border-radius:24px}'+
  P+' .h-aya{background:linear-gradient(180deg,#FBF1D2,#F3E4B6);color:#231B04;border:1.5px solid #E9C25A;box-shadow:inset 0 0 0 5px #FBF1D2,inset 0 0 0 6px rgba(138,102,14,.4)}'+
  P+' .h-aya .q .no{color:#6d500c!important;border-color:#9c7414!important}'+
  P+' .h-had{'+panel+'}'+
  P+' .h-quote .pill{justify-self:center;background:#14594A!important;color:#FFF3C4!important}'+
  P+' .h-quote .q{font:400 1.45rem/2.1 var(--quran);padding:0;margin:0;background:none;border:0}'+
  P+' .h-had .q{font-size:1.25rem;line-height:2}'+
  P+' .h-quote small{font-size:.82rem;opacity:1;color:#6B5A1E}'+
  P+' .h-had small{color:#CBDCC2}'+
  P+' .h-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}'+
  P+' .h-acts button{min-height:44px;padding:6px 20px;border:0;border-radius:99px;background:#14594A;color:#FFF3C4;font-weight:700;font-size:.9rem}'+
  P+' .h-had .h-acts button{background:none;border:1.5px solid rgba(242,201,76,.78);color:#F7DE7A}'+
  /* بحث وعن التطبيق */
  P+' .h-sbox{position:relative;display:flex;align-items:center}'+
  P+' .h-sbox>svg{position:absolute;inset-inline-start:16px;width:20px;height:20px;color:#E3DEB9;pointer-events:none}'+
  P+' #gsq{width:100%;box-sizing:border-box;min-height:50px;padding-inline:46px 16px;border-radius:99px;border:1.5px solid rgba(242,201,76,.64)!important;background:#0F3022!important;color:#FAF1CC!important;font:600 .95rem var(--text)}'+
  P+' #gsq::placeholder{color:#CDD8B8}'+
  P+' #gsr:empty{display:none}'+
  P+' .h-about{padding:0 16px;border-radius:20px;'+panel+'}'+
  P+' .h-about summary{min-height:52px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font:800 .98rem var(--display);color:#F7DE7A;list-style:none}'+
  P+' .h-about summary::after{content:"+";font-size:1.3rem}'+P+' .h-about[open] summary::after{content:"−"}'+
  P+' .h-about summary::-webkit-details-marker{display:none}'+
  P+' .h-about h3{margin:10px 0 4px;font:800 .95rem var(--display);color:#F7DE7A}'+
  P+' .h-about p,'+P+' .h-about li{font-size:.88rem;line-height:1.9;color:#E6ECD6}'+
  P+' .h-about ul{margin:0 0 14px;padding-inline-start:18px}'+
  P+' .h-about li b{display:block;color:#FAF1CC}'+
  P+' .h-by{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:6px!important}'+
  P+' .h-by div{display:grid}'+
  P+' .h-by b{font:700 1.3rem var(--kufi);color:#F7DE7A}'+
  P+' .h-by span{font-size:.85rem}'+
  P+' .h-by small{font-size:.76rem;color:#CBDCC2;opacity:1}'+
  P+' .fine{color:#CDD8B8!important;margin:0!important;padding-bottom:8px}'+
  '@media (max-width:350px){'+P+' .h-sal{font-size:1.15rem}'+P+' .h-p,'+P+' .h-p bdi{font-size:.72rem}'+P+' .hmt b{font-size:.74rem!important}}';
  document.head.appendChild(st);

  /* إزالة سمة الرئيسية عند مغادرتها */
  const pg=document.getElementById('page');
  if(pg)new MutationObserver(function(){document.documentElement.classList.toggle('h62',!!pg.querySelector(':scope>.h62'))}).observe(pg,{childList:true});
  /* وضع الأطفال يتبدّل من الإعدادات دون إعادة رسم */
  new MutationObserver(function(){const h=pg&&pg.querySelector(':scope>.h62');if(h&&h.getAttribute('data-kids')!==(S.kids?'1':'0'))pageHome()}).observe(document.body,{attributes:true,attributeFilter:['class']});

  /* تحديث خط الصلوات كل نصف دقيقة، وجدولة الأذان كما كانت */
  let asT=0;
  function adhan(){clearTimeout(asT);asT=setTimeout(function(){try{if(window.__nfAdhanSchedule)window.__nfAdhanSchedule()}catch(e){}},2500)}
  setInterval(function(){
    if(document.hidden)return;const b=pg&&pg.querySelector('.h62 .h-pray');if(!b)return;
    try{const s=nfPrayState(),o=b.getAttribute('data-nk'),d=b.closest('.h-day'),foc=document.activeElement===b;
      b.outerHTML=nfPray(s);d.className='h-day h-ph-'+s.ph;if(foc)d.querySelector('.h-pray').focus({preventScroll:true});
      if(o!==NF_PR[s.i][0])adhan()}catch(e){}
  },30000);

  document.addEventListener('click',function(e){
    const b=e.target.closest&&e.target.closest('[data-h62]');if(!b)return;const a=b.getAttribute('data-h62');
    if(a==='outfit'){try{openSettings()}catch(x){}}
  });
  /* بعد تحميل كل الإضافات: رسمة أخيرة تُظهر المهام والمناسبة */
  document.addEventListener('DOMContentLoaded',function(){try{if(TAB==='home'){renderPage();adhan()}}catch(e){}});
  /* جسر لمن يحدّث هدف اليوم بعد الاحتفالات */
  window.nfHomeGoalPaint=function(){const g=pg&&pg.querySelector('.h62 .h-goal');if(g)g.outerHTML=nfGoalHtml()};
  const _rp=renderPage;
  renderPage=function(){const r=_rp.apply(this,arguments);if(TAB==='home')adhan();return r};
})();
