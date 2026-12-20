/* رحلة البداية (الإصدار الثاني): فجر فوق المحراب. هدف ← أرقام حقيقية ← مستوى ← وقت ← تعارف ← تذكير ← بناء المسار ← خطة جاهزة ← أول درس */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var SEQ=['hi','goal','facts','lvl','mins','who','parent','rem','build','end'];
  var EDIT=['who','goal','lvl','mins'];
  var PROG=['goal','lvl','mins','who','rem'];
  var W={step:'hi',a:{},edit:false,hist:[]};
  var BT=0,FIRST=true;
  function rm(){try{return !!S.rm||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}}
  var P=function(b){return '<svg class="w2-i" viewBox="0 0 48 48" aria-hidden="true">'+b+'</svg>'};
  function pie(f,c){return '<circle cx="24" cy="24" r="19" fill="#fff"/><circle cx="24" cy="24" r="19" fill="none" stroke="'+c+'" stroke-opacity=".3" stroke-width="2"/><circle cx="24" cy="24" r="9.5" fill="none" stroke="'+c+'" stroke-width="19" stroke-dasharray="'+(f*59.7).toFixed(1)+' 59.7" transform="rotate(-90 24 24)"/>'}
  var OI={
   'i-learn':P('<path d="M24 8 3 19l21 11 21-11z" fill="#0E6B57"/><path d="M12 25v9c0 3.5 5.4 6.5 12 6.5S36 37.5 36 34v-9l-12 6z" fill="#18A184"/><path d="M43 20v13" stroke="#F2B94B" stroke-width="3.4" stroke-linecap="round"/><circle cx="43" cy="35" r="3.4" fill="#F2B94B"/>'),
   'i-quran':P('<path d="M4 11c7-2.4 14-1.4 20 3v27c-6-4.4-13-5.4-20-3z" fill="#F7D277"/><path d="M44 11c-7-2.4-14-1.4-20 3v27c6-4.4 13-5.4 20-3z" fill="#EDAE3C"/><path d="M24 14v27" stroke="#0E6B57" stroke-width="3"/><path d="M9 17c4-.8 8-.4 11 1.2M9 23c4-.8 8-.4 11 1.2M28 18.2c3-1.6 7-2 11-1.2M28 24.2c3-1.6 7-2 11-1.2" stroke="#B7791F" stroke-width="2" stroke-linecap="round" fill="none"/>'),
   'i-hifz':P('<rect x="9" y="9" width="30" height="30" rx="5" fill="#E8744F"/><rect x="9" y="9" width="30" height="30" rx="5" fill="#F4A07F" transform="rotate(45 24 24)"/><circle cx="24" cy="24" r="6.5" fill="#FFF3D6"/><circle cx="24" cy="24" r="2.8" fill="#E8744F"/>'),
   'i-review':P('<circle cx="24" cy="24" r="19" fill="#4F9BC4"/><path d="M14.5 25l7 7 12.5-14.5" stroke="#fff" stroke-width="5.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
   'i-all':P('<circle cx="24" cy="24" r="20" fill="#8B7CC8"/><circle cx="24" cy="24" r="13" fill="#fff"/><circle cx="24" cy="24" r="7" fill="#8B7CC8"/><circle cx="24" cy="24" r="2.6" fill="#fff"/>'),
   'i-seed':P('<path d="M24 41V24" stroke="#7A5230" stroke-width="4" stroke-linecap="round"/><path d="M24 26C12 26 8 18 8 11c10 0 16 5 16 15z" fill="#58C28F"/><path d="M24 30c10 0 15-6.5 15-12.5-9.5 0-15 3.5-15 12.5z" fill="#2E9E62"/><ellipse cx="24" cy="41" rx="10" ry="2.6" fill="#C9A26B"/>'),
   'i-sapling':P('<path d="M24 42V20" stroke="#7A5230" stroke-width="4.2" stroke-linecap="round"/><path d="M24 24C12 24 7 16 7 8c11 0 17 6 17 16z" fill="#58C28F"/><path d="M24 29c11 0 17-7 17-14-10.5 0-17 4-17 14z" fill="#2E9E62"/><path d="M24 20c-5-1-8-5-8-10 5 0 8 3 8 10z" fill="#8EDDB4"/><ellipse cx="24" cy="42" rx="11" ry="2.8" fill="#C9A26B"/>'),
   'i-tree':P('<rect x="21" y="26" width="6" height="16" rx="2.5" fill="#7A5230"/><circle cx="24" cy="19" r="14" fill="#2E9E62"/><circle cx="16" cy="22" r="8" fill="#58C28F"/><circle cx="32" cy="14" r="6" fill="#58C28F"/><circle cx="31" cy="24" r="5" fill="#1F7F4E"/>'),
   'i-compass':P('<circle cx="24" cy="24" r="19" fill="#4F9BC4"/><circle cx="24" cy="24" r="14.5" fill="#fff"/><path d="M31 17l-5 10-10 5 5-10z" fill="#E8744F"/><path d="M31 17l-5 10-4.5-4.5z" fill="#F4A07F"/><circle cx="24" cy="24" r="2.2" fill="#fff"/>'),
   'i-pie5':P(pie(1/6,'#17A184')),'i-pie10':P(pie(1/3,'#E7A92F')),'i-pie20':P(pie(2/3,'#E8744F')),'i-pie30':P(pie(1,'#4F9BC4')),
   'i-sunrise':P('<path d="M6 34a18 18 0 0 1 36 0z" fill="#F7B545"/><path d="M6 38h36" stroke="#E8744F" stroke-width="3.6" stroke-linecap="round"/><path d="M24 6v6M9 14l4 4M39 14l-4 4" stroke="#F7B545" stroke-width="3.6" stroke-linecap="round"/>'),
   'i-sun':P('<circle cx="24" cy="24" r="10" fill="#F7B545"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4" stroke="#F2A230" stroke-width="3.6" stroke-linecap="round"/>'),
   'i-sunset':P('<path d="M8 36a16 16 0 0 1 32 0z" fill="#E8744F"/><path d="M4 40h40" stroke="#8B7CC8" stroke-width="3.6" stroke-linecap="round"/><path d="M12 28l-4-3M36 28l4-3M24 16V10" stroke="#F4A07F" stroke-width="3.6" stroke-linecap="round"/>'),
   'i-moon':P('<path d="M38 28A16 16 0 1 1 20 8a13 13 0 0 0 18 20z" fill="#F2C94C"/><circle cx="35" cy="12" r="2.6" fill="#F2C94C"/><circle cx="41" cy="20" r="1.8" fill="#F2C94C"/>'),
   'i-bell':P('<path d="M24 6a12 12 0 0 0-12 12v8l-4 6h32l-4-6V18A12 12 0 0 0 24 6z" fill="#F2B94B"/><path d="M19 36a5 5 0 0 0 10 0z" fill="#C9951A"/><circle cx="24" cy="6" r="2.6" fill="#C9951A"/>'),
   'i-bellx':P('<path d="M24 6a12 12 0 0 0-12 12v8l-4 6h32l-4-6V18A12 12 0 0 0 24 6z" fill="#B9B3C9"/><path d="M19 36a5 5 0 0 0 10 0z" fill="#8F88A5"/><path d="M8 8l32 32" stroke="#E8744F" stroke-width="4.4" stroke-linecap="round"/>'),
   'i-q':P('<rect x="6" y="6" width="36" height="36" rx="9" fill="#17A184"/><path d="M15 25l6.5 6.5L34 17" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'),
   'i-fire':P('<path d="M24 44c9 0 15-6 15-14 0-6-4-10-6-16-3 3-5 5-6 9-2-5-2-9 1-13-9 4-15 11-15 20 0 8 5 14 11 14z" fill="#E8744F"/><path d="M24 44c5 0 8-3.5 8-8 0-4-3-6-4-9-3 2.5-4 4.5-4 8-2-2-2-4-1-7-4 3-7 6-7 10 0 4 3 6 8 6z" fill="#F7B545"/>'),
   'i-lock':P('<path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z" fill="#17A184"/><path d="M24 5l16 6v12c0 10-7 17-16 20z" fill="#0E6B57"/><rect x="17" y="21" width="14" height="11" rx="3" fill="#fff"/><path d="M20 21v-3a4 4 0 0 1 8 0v3" stroke="#fff" stroke-width="3" fill="none"/>'),
   'i-book':P('<rect x="9" y="6" width="28" height="36" rx="4" fill="#4F9BC4"/><rect x="13" y="6" width="24" height="36" rx="3" fill="#7DBBDD"/><path d="M19 15h13M19 22h13M19 29h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
   'i-sound':P('<path d="M7 18h8l10-8v28l-10-8H7z" fill="#8B7CC8"/><path d="M31 17c3 3 3 11 0 14M36 12c6 6 6 18 0 24" stroke="#B3A7E0" stroke-width="3.6" stroke-linecap="round" fill="none"/>'),
   'i-star':P('<path d="M24 4l6 12.5 13.5 1.8-9.8 9.5 2.4 13.7L24 35l-12.1 6.5 2.4-13.7-9.8-9.5L18 16.5z" fill="#F2B94B"/><path d="M24 4l6 12.5 13.5 1.8-9.8 9.5L24 35z" fill="#E9A32A"/>')
  };
  OI['i-user']='<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4.2" fill="currentColor" opacity=".28"/><circle cx="12" cy="8" r="4.2" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20c.6-3.7 3.7-5.8 7.5-5.8s6.9 2.1 7.5 5.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  function grTxt(n){n=String(n||'').trim();return n?esc(tt(['أهلًا بك يا ','Welcome, ','Bienvenue, '])+n):esc(tt(['كيف نناديك؟','What should we call you?','Comment vous appeler ?']))}
  function ico(n){return OI[n]||(function(){try{return icoSvg(n)}catch(e){return ''}})()}
  function icoOf(step,v){var o=Q[step].o.filter(function(x){return String(x[0])===String(v)})[0];return o?o[1]:''}
  function isNew(){return !(S.prof&&S.prof.done)&&!S.welcomed}
  function running(){return !!document.getElementById('wl')}
  function nm(){return (W.a.name||'').trim()}

  /* ---------- الأسئلة ---------- */
  var Q={
    goal:{h:['ما الذي تريده من نور الفرقان؟','What do you want from Nur al-Furqan?','Que voulez-vous de Nûr al-Furqân ?'],
      say:['اختر ما يهمّك الآن، ويمكنك تغييره في أي وقت.','Pick what matters now. You can change it any time.','Choisissez ce qui compte maintenant. Vous pourrez changer à tout moment.'],
      o:[['learn','i-learn',['أتعلّم الأساسيات','Learn the basics','Apprendre les bases'],['دروس قصيرة خطوة بخطوة','Short step-by-step lessons','Leçons courtes pas à pas'],'a'],
         ['khatma','i-quran',['أختم القرآن','Complete the Qur’an','Terminer le Coran'],['ورد يومي يوصلك للختم','A daily portion to the end','Un passage par jour'],'b'],
         ['hifz','i-hifz',['أحفظ القرآن','Memorise the Qur’an','Mémoriser le Coran'],['تكرار ومراجعة منتظمة','Repetition and steady review','Répétition et révision régulière'],'c'],
         ['review','i-review',['أراجع ما أعرفه','Review what I know','Réviser mes acquis'],['أسئلة تعيد لك ما نسيت','Questions that bring back what faded','Des questions qui rappellent ce qui s’oublie'],'d'],
         ['all','i-all',['كل ذلك','A bit of everything','Un peu de tout'],['مزيج متوازن','A balanced mix','Un mélange équilibré'],'e']]},
    lvl:{h:['كيف تقيّم معرفتك بالدين؟','How well do you know your faith?','Comment jugez-vous vos connaissances ?'],
      say:['لا حرج أبدًا، سنبدأ من حيث أنت.','No worries at all, we start where you are.','Aucun souci, on part de votre niveau.'],
      o:[['b','i-seed',['مبتدئ','Beginner','Débutant'],['أبدأ من الصفر','Starting from zero','Je pars de zéro'],'a'],
         ['m','i-sapling',['متوسط','Intermediate','Intermédiaire'],['أعرف الأساسيات','I know the basics','Je connais les bases'],'b'],
         ['a','i-tree',['متقدم','Advanced','Avancé'],['أريد التعمّق','I want to go deeper','Je veux approfondir'],'c'],
         ['test','i-compass',['لا أدري، اختبرني','Not sure, test me','Je ne sais pas, testez-moi'],['سؤالان سريعان بلا درجات','Two quick questions, no scores','Deux questions rapides, sans note'],'d']]},
    mins:{h:['كم دقيقة تناسبك كل يوم؟','How many minutes a day suit you?','Combien de minutes par jour ?'],
      say:['القليل الدائم خير من الكثير المنقطع.','A little, steadily, beats a lot, rarely.','Peu mais régulier vaut mieux que beaucoup, rarement.'],
      o:[[5,'i-pie5',['5','5','5'],['بداية خفيفة','Light start','Début léger'],'a'],
         [10,'i-pie10',['10','10','10'],['إيقاع مريح','Comfortable','Confortable'],'b'],
         [20,'i-pie20',['20','20','20'],['تقدّم أسرع','Faster','Plus rapide'],'c'],
         [30,'i-pie30',['30+','30+','30+'],['للمتفرّغ','Dedicated','Motivé'],'d']]},
    rem:{h:['متى أذكّرك بلطف؟','When shall I give you a gentle nudge?','Quand vous rappeler, en douceur ?'],
      say:['التذكير يحفظ سلسلتك، ومعه هديتي: درعٌ يحميها ليلةً واحدة.','A reminder protects your streak, plus my gift: a shield that guards it for one night.','Un rappel protège votre série, et mon cadeau : un bouclier pour une nuit.'],
      o:[['07:00','i-sunrise',['صباحًا · 7:00','Morning · 7:00','Matin · 7h00'],['ابدأ يومك بنور','Start the day with light','Commencez dans la lumière'],'a'],
         ['13:00','i-sun',['ظهرًا · 1:00','Noon · 1:00 pm','Midi · 13h00'],['استراحة قصيرة','A short break','Une courte pause'],'b'],
         ['17:00','i-sunset',['بعد العصر · 5:00','Afternoon · 5:00 pm','Après-midi · 17h00'],['قبل المغرب','Before sunset','Avant le coucher du soleil'],'c'],
         ['20:00','i-moon',['مساءً · 8:00','Evening · 8:00 pm','Soir · 20h00'],['ختام اليوم','End of the day','Fin de journée'],'d'],
         ['none','i-bellx',['لا تذكير','No reminder','Pas de rappel'],['يمكنك تفعيله لاحقًا','Turn it on later in Settings','À activer plus tard'],'e']]}
  };
  var TRY=[
    {q:['كم عدد أركان الإسلام؟','How many pillars does Islam have?','Combien de piliers compte l’islam ?'],o:[['3','3','3'],['4','4','4'],['5','5','5'],['6','6','6']],c:2},
    {q:['ما اسم أول سورة في ترتيب المصحف؟','Which surah comes first in the Mushaf?','Quelle est la première sourate du Coran ?'],o:[['الفاتحة','Al-Fatiha','Al-Fâtiha'],['البقرة','Al-Baqarah','Al-Baqara'],['الإخلاص','Al-Ikhlas','Al-Ikhlâs'],['الناس','An-Nas','An-Nâs']],c:0}
  ];
  function tState(){return W.t||(W.t={i:0,ok:0,sel:null,done:false})}

  /* ---------- حسابات ---------- */
  function lessons(){try{return ALL.length}catch(e){return 183}}
  function units(){try{return new Set(ALL.map(function(l){return l.unit})).size}catch(e){return 31}}
  function qcount(){try{return ALL.reduce(function(a,l){return a+((l.qs||[]).length)},0)}catch(e){return 1594}}
  function est(m){
    var d=Math.ceil(lessons()*3/(+m||10));
    if(d<=45)return tt(['نحو '+d+' يومًا','about '+d+' days','environ '+d+' jours']);
    var mo=Math.round(d/30);
    return tt(['نحو '+mo+' أشهر','about '+mo+' months','environ '+mo+' mois']);
  }
  function estHtml(){
    var m=W.a.mins,g=W.a.goal;if(!m)return '<p class="w2-hint">'+esc(tt(['اختر وقتًا لأريك كم يلزمك.','Pick a time and I’ll show how long it takes.','Choisissez un temps et je vous montre la durée.']))+'</p>';
    var week=m*7;
    var l1=tt([m+' دقيقة يوميًا = '+week+' دقيقة في الأسبوع',''+m+' min a day = '+week+' min a week',m+' min par jour = '+week+' min par semaine']);
    var l2=(g==='khatma'||g==='hifz')?tt(['القليل المنتظم يبني الختمة والحفظ.','Small, steady sessions build the khatma and memorisation.','Des séances courtes et régulières construisent la khatma et la mémorisation.'])
      :tt(['تُنهي منهج الدروس كله في '+est(m)+' تقريبًا.','You can finish the whole lesson path in '+est(m)+'.','Vous terminez tout le parcours en '+est(m)+'.']);
    return '<div class="w2-est"><b>'+esc(l1)+'</b><span>'+esc(l2)+'</span></div>';
  }
  function pvHtml(){
    var r=W.a.rem;if(!r||r==='none')return '';
    var o=Q.rem.o.filter(function(x){return x[0]===r})[0],tm=o?tt(o[2]).split('·')[1]||r:r;
    return '<div class="w2-pv" aria-hidden="true"><i>'+ico('i-bell')+'</i><div><b>'+esc(tt(['نور الفرقان','Nur al-Furqan','Nûr al-Furqân']))+' <em>'+esc(tm.trim())+'</em></b><span>'+esc(tt(['حان موعد درسك. دقائق قليلة تكفي.','Time for your lesson. A few minutes is enough.','C’est l’heure de votre leçon. Quelques minutes suffisent.']))+'</span></div></div>';
  }

  /* ---------- رسم ---------- */
  function langs(){
    return '<div class="w2-lang" role="group" aria-label="Language">'+[['ar','ع'],['en','EN'],['fr','FR']].map(function(x){
      return '<button class="w2-l'+(LANG===x[0]?' on':'')+'" data-wl-lang="'+x[0]+'" aria-pressed="'+(LANG===x[0])+'" aria-label="'+({ar:'العربية',en:'English',fr:'Français'})[x[0]]+'">'+x[1]+'</button>'}).join('')+'</div>';
  }
  function topRow(){
    var qi=PROG.indexOf(W.step===('try')?'lvl':W.step===('facts')?'goal':W.step),h='<div class="w2-top">';
    h+=(W.hist.length&&W.step!=='hi'?'<button class="w2-back" data-wl="back" aria-label="'+esc(tt(['رجوع','Back','Retour']))+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>':'<span class="w2-back ph"></span>');
    if(W.edit&&qi<0)qi=-1;
    var segs=PROG.map(function(_,i){return '<i class="'+(i<qi?'d':i===qi?'c':'')+'"></i>'}).join('');
    h+=(W.step==='hi'||W.step==='build'||W.step==='end'||(W.edit))?'<span class="w2-prog ph"></span>':'<div class="w2-prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+PROG.length+'" aria-valuenow="'+(qi+1)+'">'+segs+'</div>';
    return h+langs()+'</div>';
  }
  function band(s,mood,line){
    var big=s==='hi';
    return '<div class="w2-band'+(big?' big':'')+'" aria-hidden="false">'+topRow()+
      '<div class="w2-art" aria-hidden="true"><span class="w2-sun"></span><svg class="w2-arch" viewBox="0 0 220 150" preserveAspectRatio="xMidYMax meet"><path d="M10 150V84C10 44 62 30 110 4c48 26 100 40 100 80v66z" fill="rgba(255,255,255,.08)" stroke="rgba(255,236,170,.55)" stroke-width="2"/><path d="M30 150V88c0-30 40-42 80-64 40 22 80 34 80 64v62" fill="none" stroke="rgba(255,236,170,.28)" stroke-width="1.5"/></svg>'+
      '<div class="w2-bird '+(FIRST?'fly':'hop')+'" id="wlbird">'+hoopoe(mood,big?150:96)+'</div></div>'+
      (line?'<div class="w2-bub" aria-live="polite" id="wlsay">'+esc(line)+'</div>':'')+'</div>';
  }
  function optRows(step){
    return '<div class="w2-opts" role="radiogroup">'+Q[step].o.map(function(o){
      var on=String(W.a[step])===String(o[0]);
      return '<button class="w2-o t-'+o[4]+(on?' on':'')+'" role="radio" aria-checked="'+on+'" data-wl-opt="'+o[0]+'"><span class="w2-oi">'+ico(o[1])+'</span><span class="w2-ot"><b>'+esc(tt(o[2]))+'</b><small>'+esc(tt(o[3]))+'</small></span><span class="w2-ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button>'}).join('')+'</div>';
  }
  function minsGrid(){
    return '<div class="w2-mgrid" role="radiogroup">'+Q.mins.o.map(function(o){
      var on=String(W.a.mins)===String(o[0]);
      return '<button class="w2-m t-'+o[4]+(on?' on':'')+'" role="radio" aria-checked="'+on+'" data-wl-opt="'+o[0]+'">'+ico(o[1])+'<b>'+esc(tt(o[2]))+'</b><span>'+esc(tt(['دقيقة','min','min']))+'</span><small>'+esc(tt(o[3]))+'</small></button>'}).join('')+'</div><div id="w2est" aria-live="polite">'+estHtml()+'</div>';
  }
  function tBody(){
    var t=tState(),q=TRY[t.i],L=LANG==='ar'?['أ','ب','ج','د']:['A','B','C','D'];
    var dots='<div class="w2-qd" aria-hidden="true">'+TRY.map(function(_,i){return '<i class="'+(i<t.i?'d':i===t.i?'c':'')+'"></i>'}).join('')+'</div>';
    return dots+'<h2 class="w2-q">'+esc(tt(q.q))+'</h2><div class="w2-opts">'+q.o.map(function(o,i){
      var cls=t.sel==null?'':(i===q.c?' right':(i===t.sel?' wrong':''));
      return '<button class="w2-o t-'+'abcd'[i]+cls+'" data-wl-try="'+i+'"'+(t.sel!=null?' disabled':'')+'><span class="w2-oi w2-let">'+L[i]+'</span><span class="w2-ot"><b>'+esc(tt(o))+'</b></span><span class="w2-ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button>'}).join('')+'</div>';
  }
  function tSay(){
    var t=tState(),q=TRY[t.i];
    if(t.sel!=null){var ok=t.sel===q.c,ans=tt(q.o[q.c]);return ok?tt(['أحسنت! إجابة صحيحة.','Well done! Correct.','Bravo ! Bonne réponse.']):tt(['ليس تمامًا، والصحيح: '+ans,'Not quite, the answer is: '+ans,'Pas tout à fait, la réponse est : '+ans])}
    return t.i===0?tt(['سؤالان سريعان بلا درجات، لنعرف من أين نبدأ.','Two quick questions, no scores, to find where to start.','Deux questions rapides, sans note, pour savoir par où commencer.']):tt(['السؤال الأخير!','Last one!','Dernière question !']);
  }
  function summaryRows(){
    function lab(step,v){var o=Q[step].o.filter(function(x){return String(x[0])===String(v)})[0];return o?tt(o[2]):''}
    var m=W.a.mins?(tt([W.a.mins+' دقيقة يوميًا',W.a.mins+' min a day',W.a.mins+' min par jour'])):'';
    var mk=W.a.mins?'i-pie'+W.a.mins:'i-star';
    var rows=[[icoOf('goal',W.a.goal)||'i-all',tt(['هدفك','Your goal','Votre objectif']),lab('goal',W.a.goal)],
      [mk,tt(['وردك اليومي','Daily time','Temps quotidien']),m],
      [icoOf('lvl',W.a.lvl)||'i-seed',tt(['مستواك','Your level','Votre niveau']),lab('lvl',W.a.lvl)],
      [icoOf('rem',W.a.rem)||'i-bell',tt(['تذكيرك','Your reminder','Votre rappel']),lab('rem',W.a.rem)]].filter(function(r){return r[2]});
    if(!rows.length)rows=[['i-star',tt(['مسارك','Your path','Votre parcours']),tt(['جاهز للبدء','Ready to begin','Prêt à commencer'])]];
    return '<div class="w2-sum">'+rows.map(function(r,i){return '<div class="w2-sr" style="animation-delay:'+(.15+i*.12)+'s"><span class="w2-oi">'+ico(r[0])+'</span><span class="w2-ot"><small>'+esc(r[1])+'</small><b>'+esc(r[2])+'</b></span></div>'}).join('')+'</div>';
  }
  function ctaEnd(){var g=W.a.goal;return (g==='khatma'||g==='hifz')?tt(['افتح المصحف','Open the Qur’an','Ouvrir le Coran']):tt(['ابدأ أول درس','Start the first lesson','Commencer la première leçon'])}
  function sayFor(s){
    if(s==='hi')return '';
    if(s==='try')return tSay();
    if(s==='facts')return tt(['هذا ما ينتظرك، وكله مجاني وبلا إعلانات.','Here is what awaits you, all free and ad-free.','Voici ce qui vous attend, gratuit et sans pub.']);
    if(s==='who')return tt(['بماذا أناديك؟ يكفي اسم مستعار.','What should I call you? A nickname is enough.','Comment vous appeler ? Un pseudo suffit.']);
    if(s==='parent')return tt(['أحتاج وليّ أمرك لحظة، فهو من يحمي رحلتك.','I need a parent for a moment, they keep your journey safe.','Il me faut un parent un instant, il protège votre parcours.']);
    if(s==='build')return tt(['لحظة، أجهّز مسارك…','One moment, preparing your path…','Un instant, je prépare votre parcours…']);
    if(s==='end'){var n=nm();return tt(['مسارك جاهز'+(n?' يا '+n:'')+'!','Your path is ready'+(n?', '+n:'')+'!','Votre parcours est prêt'+(n?', '+n:'')+' !'])}
    return tt(Q[s].say);
  }
  function setSay(t){var e=document.getElementById('wlsay');if(e){e.textContent=t;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}}
  function pick(i){
    var t=tState(),q=TRY[t.i];if(t.sel!=null)return;
    t.sel=i;var ok=i===q.c;if(ok)t.ok++;
    document.querySelectorAll('[data-wl-try]').forEach(function(b,k){b.disabled=true;if(k===q.c)b.classList.add('right');else if(k===i)b.classList.add('wrong')});
    var bird=document.getElementById('wlbird');if(bird){bird.className='w2-bird hop';bird.innerHTML=hoopoe(ok?'cheer':'think',96)}
    setSay(tSay());
    var cta=document.querySelector('.w2-cta');if(cta){cta.disabled=false;cta.textContent=t.i>=TRY.length-1?tt(['أنهيتُ التجربة','Finish','Terminer']):tt(['التالي','Next','Suivant'])}
    try{ok?SND.correct():SND.wrong()}catch(e){}
  }
  function render(){
    clearTimeout(BT);
    var c=$('#cele'),s=W.step,hi=s==='hi';
    var mood=hi?'wow':s==='end'?'love':s==='try'?'happy':s==='build'?'think':(PROG.indexOf(s)%2?'happy':'cheer');
    var title='',sub='',body='',foot='';
    if(hi){
      title=tt(['تعلّم دينك في دقائق كل يوم','Learn your faith in minutes a day','Apprenez votre foi en quelques minutes par jour']);
      sub=tt(['دروس قصيرة، قرآن، أذكار ومواقيت الصلاة.','Short lessons, Qur’an, adhkar and prayer times.','Leçons courtes, Coran, adhkar et heures de prière.']);
      body='<ul class="w2-vals">'+[['i-q',['أسئلة متنوعة بتصحيح وشرح فوري','Varied questions with instant feedback','Des questions variées, corrigées et expliquées']],['i-fire',['سلسلة أيام تحفّزك كل يوم','A daily streak that keeps you going','Une série quotidienne qui motive']],['i-lock',['تقدّمك على جهازك، بلا إعلانات','Your progress stays on your device, no ads','Votre progression reste sur votre appareil, sans pub']]].map(function(v){return '<li><span class="w2-oi">'+ico(v[0])+'</span><span>'+esc(tt(v[1]))+'</span></li>'}).join('')+'</ul>';
      foot='<button class="w2-cta" data-wl="next">'+esc(tt(['ابدأ','Begin','Commencer']))+'</button>'+
        '<p class="w2-legal">'+esc(tt(['بالمتابعة توافق على','By continuing you accept the','En continuant vous acceptez la']))+' <a href="privacy.html" target="_blank" rel="noopener">'+esc(tt(['سياسة الخصوصية','Privacy policy','politique de confidentialité']))+'</a> '+esc(tt(['و','and','et']))+' <a href="terms.html" target="_blank" rel="noopener">'+esc(tt(['شروط الاستخدام','Terms of use','conditions d’utilisation']))+'</a></p>';
    }else if(s==='facts'){
      title=tt(['كل هذا بين يديك','All of this is yours','Tout cela est à vous']);
      var n=function(v){try{return N(v)}catch(e){return String(v)}};
      body='<div class="w2-stats">'+[['i-learn',units(),['وحدة','units','unités']],['i-book',lessons(),['درسًا قصيرًا','short lessons','leçons courtes']],['i-q',qcount(),['سؤالًا مشروحًا','explained questions','questions expliquées']]].map(function(x){return '<div class="w2-st"><i>'+ico(x[0])+'</i><b>'+esc(n(x[1]))+'</b><span>'+esc(tt(x[2]))+'</span></div>'}).join('')+'</div>'+
        '<ul class="w2-vals">'+[['i-book','a',['تعلّم دينك','Learn your faith','Apprenez votre foi'],['من أركان الإسلام إلى السيرة والأخلاق','From the pillars of Islam to the Seerah and manners','Des piliers de l’islam à la Sîra et aux bonnes manières']],['i-sound','b',['القرآن بين يديك','The Quran in your hands','Le Coran à portée de main'],['مصحف وتفسير وتلاوة وحفظ','Mushaf, tafsir, recitation and memorisation','Mushaf, tafsir, récitation et mémorisation']],['i-star','c',['كل يوم شيء جديد','Something new every day','Du nouveau chaque jour'],['أذكار ومواقيت الصلاة وألعاب للمراجعة','Adhkar, prayer times and review games','Adhkar, heures de prière et jeux de révision']]].map(function(v){return '<li class="v-'+v[1]+'"><span class="w2-oi">'+ico(v[0])+'</span><span class="w2-vt"><b>'+esc(tt(v[2]))+'</b><small>'+esc(tt(v[3]))+'</small></span></li>'}).join('')+'</ul>';
      foot='<button class="w2-cta" data-wl="next">'+esc(tt(['متابعة','Continue','Continuer']))+'</button>';
    }else if(s==='try'){
      body=tBody();var t0=tState();
      foot='<button class="w2-cta" data-wl="next"'+(t0.sel==null?' disabled':'')+'>'+esc(t0.sel==null?tt(['اختر إجابة','Pick an answer','Choisissez']):(t0.i>=TRY.length-1?tt(['أنهيتُ التجربة','Finish','Terminer']):tt(['التالي','Next','Suivant'])))+'</button><button class="w2-sec" data-wl="skiptry">'+esc(tt(['تخطَّ الاختبار','Skip the test','Passer le test']))+'</button>';
    }else if(s==='parent'){
      title=tt(['سلّم الهاتف لولي الأمر','Hand the phone to a parent','Passez le téléphone à un parent']);
      sub=tt(['هذه الخطوة للكبار: اضبطوا رمزًا من 4 أرقام يحمي إعدادات طفلكم.','This step is for adults: set a 4-digit code that protects your child’s settings.','Cette étape est pour les adultes : définissez un code à 4 chiffres qui protège les réglages de votre enfant.']);
      foot='<button class="w2-cta" data-wl="parent">'+esc(tt(['أنا ولي الأمر، اضبط الرمز','I am a parent, set the code','Je suis parent, définir le code']))+'</button><button class="w2-sec" data-wl="skip">'+esc(tt(['ليس الآن','Not now','Pas maintenant']))+'</button>';
    }else if(s==='build'){
      title=tt(['نبني مسارك','Building your path','Construction de votre parcours']);
      var steps=[tt(['نقرأ هدفك ومستواك','Reading your goal and level','Lecture de votre objectif et niveau']),tt(['نرتّب الدروس على وقتك','Fitting lessons to your time','Organisation des leçons selon votre temps']),tt(['نجهّز مراجعتك وسلسلتك','Preparing your review and streak','Préparation de la révision et de la série'])];
      body='<ul class="w2-build">'+steps.map(function(x,i){return '<li style="--d:'+(.5+i*.75)+'s"><span class="w2-bk"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span>'+esc(x)+'</span></li>'}).join('')+'</ul>';
      BT=setTimeout(function(){if(W.step==='build')go('end')},rm()?900:3200);
    }else if(s==='end'){
      title=tt(['خطتك الأولى','Your first plan','Votre premier plan']);
      body=summaryRows()+(W.a.goal==='khatma'||W.a.goal==='hifz'?'':'<div class="w2-est end"><b>'+esc(tt(['الوجهة','Destination','Destination']))+'</b><span>'+esc(tt(['منهج كامل من '+lessons()+' درسًا، تنهيه في '+est(W.a.mins||10)+'.','A full path of '+lessons()+' lessons, finished in '+est(W.a.mins||10)+'.','Un parcours de '+lessons()+' leçons, terminé en '+est(W.a.mins||10)+'.']))+'</span></div>')+
        '<div class="w2-gift">'+ico('i-fire')+'<span>'+esc(tt(['هديتي: درع يحمي سلسلتك ليلةً واحدة إن غبتَ يومًا.','My gift: a shield that protects your streak for one night if you miss a day.','Mon cadeau : un bouclier qui protège votre série une nuit si vous manquez un jour.']))+'</span></div>';
      foot='<button class="w2-cta" data-wl="finish">'+esc(ctaEnd())+'</button><button class="w2-sec" data-wl="explore">'+esc(tt(['أستكشف التطبيق أولًا','Explore the app first','Explorer d’abord']))+'</button>';
    }else{
      title=tt(Q[s]?Q[s].h:['','','']);
      if(s==='who'){
        title=tt(['تعارف سريع','Quick introduction','Faisons connaissance']);
        var ag0=+W.a.age||0,sv=ag0||18;
        body='<div class="w2-nc"><div class="w2-av"><b id="w2av">'+(W.a.name?esc(String(W.a.name).trim().charAt(0)):ico('i-user'))+'</b></div>'+
          '<label class="w2-ncf" for="wlin"><span>'+esc(tt(['اسمك','Your name','Votre prénom']))+'</span><input class="w2-name" type="text" id="wlin" maxlength="24" autocomplete="given-name" placeholder="'+esc(tt(['اكتب اسمك أو اسمًا مستعارًا','Type your name or a nickname','Votre prénom ou un pseudo']))+'" value="'+esc(W.a.name||'')+'"></label></div>'+
          '<p class="w2-gr" id="w2gr" aria-live="polite">'+grTxt(W.a.name)+'</p>'+
          '<div class="w2-fl"><span>'+esc(tt(['كم عمرك؟','How old are you?','Quel âge avez-vous ?']))+'</span><div class="w2-agebox'+(ag0?' set':'')+'" id="w2ab">'+
          '<div class="w2-ar" dir="ltr"><button type="button" class="w2-sb" data-wl-step="-1" aria-label="'+esc(tt(['أنقص سنة','One year less','Un an de moins']))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>'+
          '<output class="w2-ageval" id="w2ao" for="w2age">'+(ag0?esc(String(ag0)):'—')+'</output>'+
          '<button type="button" class="w2-sb" data-wl-step="1" aria-label="'+esc(tt(['زد سنة','One year more','Un an de plus']))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></div>'+
          '<small class="w2-al" id="w2al">'+(ag0&&ag0<13?esc(tt(['سنفعّل الوضع الآمن للأطفال','We will turn on the safe kids mode','Nous activerons le mode enfant sûr'])):(ag0?'':esc(tt(['مرّر المسطرة لاختيار عمرك','Swipe the ruler to set your age','Faites glisser la règle pour choisir votre âge']))))+'</small>'+
          '<div class="w2-rw" dir="ltr" aria-hidden="true"><div class="w2-rl" id="w2rl"><u></u>'+rulerTicks()+'<u></u></div><b class="w2-nd"></b></div>'+
          '<input type="range" id="w2age" class="w2-range" min="3" max="80" step="1" value="'+sv+'" dir="ltr" aria-label="'+esc(tt(['العمر','Age','Âge']))+'"><input type="hidden" id="wlin2" value="'+esc(W.a.age||'')+'"></div></div>'+
          '<p class="w2-note">'+esc(tt(['العمر يضبط الواجهة، وللأقل من 13 سنة وضع آمن خاص بإشراف ولي الأمر.','Age sets up the interface. Under 13 there is a safe mode supervised by a parent.','L’âge adapte l’interface. Sous 13 ans, un mode sûr supervisé par un parent est proposé.']))+'</p>';
      }else if(s==='mins')body=minsGrid();
      else if(s==='rem')body=optRows('rem')+'<div id="w2pv">'+pvHtml()+'</div>';
      else body=optRows(s);
      var need=(s==='goal'||s==='lvl'||s==='mins'||s==='rem');
      var txt=(W.edit&&s===EDIT[EDIT.length-1])?tt(['حفظ','Save','Enregistrer']):tt(['التالي','Next','Suivant']);
      foot='<button class="w2-cta" data-wl="next"'+(need&&W.a[s]==null?' disabled':'')+'>'+esc(txt)+'</button>'+
        (s==='goal'&&!W.edit?'<button class="w2-sec" data-wl="quick">'+esc(tt(['ابدأ الآن بإعدادات مقترحة','Start now with suggested settings','Commencer avec les réglages suggérés']))+'</button>':(s==='who'?'<button class="w2-sec" data-wl="skip">'+esc(tt(['تخطَّ هذه الخطوة','Skip this step','Passer cette étape']))+'</button>':''));
    }
    var line=(hi||s==='build'||s==='end'&&false)?'':sayFor(s);
    if(s==='end')line=sayFor('end');
    c.className='wl-full';
    c.innerHTML='<div class="w2'+(LANG==='ar'?'':' w2-ltr')+' s-'+s+'" id="wl" role="dialog" aria-modal="true" aria-label="'+esc(tt(['رحلة البداية','Getting started','Pour commencer']))+'">'+band(s,mood,line)+
      '<div class="w2-sheet"><div class="w2-scroll" key="'+s+'">'+(title?'<h1 class="w2-h">'+esc(title)+'</h1>':'')+(sub?'<p class="w2-sub">'+esc(sub)+'</p>':'')+body+'</div><div class="w2-foot">'+foot+'</div></div></div>';
    c.hidden=false;
    var inp=document.getElementById('wlin');
    if(inp){var go1=function(e){if(e.key==='Enter')next()};inp.addEventListener('keydown',go1);var i2=document.getElementById('wlin2');if(i2)i2.addEventListener('keydown',go1);if(!rm())setTimeout(function(){try{inp.focus({preventScroll:true})}catch(e){}},600)}
    if(s==='end'){try{confetti()}catch(e){}}
    FIRST=false;
    initRuler();
    fit();
    if(!W.edit){S.ws=s;S.wa=W.a;try{save()}catch(e){}}
  }
  var RW=12,RUL=0,RTOUCH=0;
  function rulerTicks(){var h='';for(var v=3;v<=80;v++){h+='<i'+(v%10===0?' class="m10"><s>'+v+'</s>':(v%5===0?' class="m5">':'>'))+'</i>'}return h}
  function rulerTo(v,smooth){var el=document.getElementById('w2rl');if(!el)return;RUL=1;el.scrollTo({left:(v-3)*RW,behavior:(smooth&&!rm())?'smooth':'auto'});clearTimeout(rulerTo.t);rulerTo.t=setTimeout(function(){RUL=0},smooth?420:120)}
  function initRuler(){var r=document.getElementById('w2age');if(!r)return;var go=function(){rulerTo(+r.value,false)};go();requestAnimationFrame(go);RTOUCH=0}
  function fit(){
    var r=document.getElementById('wl');if(!r)return;
    r.classList.remove('f1','f2','f3');
    var chk=function(){var s=r.querySelector('.w2-scroll');return s&&s.scrollHeight>s.clientHeight+2};
    ['f1','f2','f3'].some(function(k){if(!chk())return true;r.classList.add(k);return false});
  }
  window.addEventListener('resize',function(){if(running())fit()});
  function collect(){
    var a=document.getElementById('wlin');if(!a)return true;
    if(W.step==='who'){
      W.a.name=a.value.trim().slice(0,24);
      var b=document.getElementById('wlin2'),v=b?b.value.trim():'';
      if(v===''){W.a.age=''}else{var g=obAge(v);if(!g){toast(tt(['اكتب عمرك بالأرقام (من 3 إلى 99)','Type your age in numbers (3 to 99)','Saisissez votre âge en chiffres (3 à 99)']));return false}W.a.age=g}
    }
    return true;
  }
  function go(step){W.hist.push(W.step);W.step=step;render()}
  function after(step){
    if(W.edit){var i=EDIT.indexOf(step);return (i>=0&&i<EDIT.length-1)?EDIT[i+1]:'save'}
    var j=SEQ.indexOf(step),nx=SEQ[j+1];
    if(nx==='parent'&&!(+W.a.age>0&&+W.a.age<13))nx=SEQ[j+2];
    return nx;
  }
  function next(){
    if(W.step==='hi'){
      S.consent=S.consent||{v:1,t:Date.now()};try{save()}catch(e){}
      var m=document.getElementById('lgm');if(m)m.hidden=true;
    }
    if(W.step==='try'){
      var t=tState();if(t.sel==null)return;
      if(t.i<TRY.length-1){t.i++;t.sel=null;render();return}
      if(!t.done){t.done=true;try{addXP(10)}catch(e){}W.a.lvl=(t.ok===TRY.length?'m':'b')}
      W.hist.pop();go('mins');return;
    }
    if(!collect())return;
    if(W.step==='lvl'&&W.a.lvl==='test'){W.a.lvl=null;W.t=null;go('try');return}
    var n=after(W.step);
    if(n==='save')return commit(true);
    try{SND.nav()}catch(e){}
    go(n);
  }
  function back(){
    var p=W.hist.pop();if(!p)return;
    collect();W.step=p;render();
  }
  function commit(edit){
    OBD=Object.assign({},S.prof||{},W.a);
    var _c=window.celebrate;window.celebrate=function(){};
    try{obFinish()}catch(e){}finally{window.celebrate=_c}
    try{if(window.nfPathForGoal&&!S.path&&!edit){var pp=window.nfPathForGoal(W.a.goal);if(pp)S.path=pp}}catch(e){}
    S.welcomed=1;S.guided=1;S.toured=1;S.gs='';S.ws='';S.wa=null;
    if(!edit){
      if(!S.freeze&&!S.fgift){S.freeze=1;S.fgift=1}
      if(W.a.rem)S.remAsk=1;
      if(W.a.rem&&W.a.rem!=='none'){S.rem=W.a.rem;S.remd=null;
        try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().catch(function(){})}catch(e){}
        setTimeout(function(){try{window.nfSched&&window.nfSched()}catch(e){}},1200)}
    }
    try{save()}catch(e){}
    close();
    if(edit){try{toast(tt(['تم الحفظ','Saved','Enregistré']))}catch(e){}}
  }
  function close(){
    var c=$('#cele');c.hidden=true;c.className='';c.innerHTML='';
    clearTimeout(BT);
  }
  function finish(explore){
    commit(false);
    var g=W.a.goal;
    try{
      if(explore){go2('home');return}
      if(g==='khatma'||g==='hifz'){go2(g==='hifz'?'learn':'read');return}
      go2('learn');
      var pid=window.nfPathNext&&window.nfPathNext();
      if(pid){setTimeout(function(){window.nfStartPathLesson(pid)},350);return}
      var l=ALL.find(function(x){return !S.done[x.id]&&!unitLocked(x.unit)});
      if(l)setTimeout(function(){startLesson(l.id)},350);
    }catch(e){}
  }
  function go2(t){try{window.go?window.go(t):0}catch(e){}}

  var RAF=0,LT=0,LV=-1,LI=-1,PEN=[0,2,4,7,9];
  function ageTick(v){
    if(v===LV)return;var now=Date.now(),cross=(LV>=0&&((LV<13)!==(v<13)));LV=v;
    var idx=Math.min(14,Math.floor((v-3)/77*15));
    try{
      if(cross){var g=261.63*Math.pow(2,(PEN[idx%5]+12*Math.floor(idx/5))/12);tone(g,0,.22,'sine',.1);tone(g*1.5,.08,.3,'sine',.08);tone(g*2,.08,.2,'sine',.03);buzz(16);LT=now;LI=idx;return}
      buzz(3);
      if(idx!==LI&&now-LT>55){LI=idx;LT=now;var f0=261.63*Math.pow(2,(PEN[idx%5]+12*Math.floor(idx/5))/12);tone(f0,0,.2,'sine',.085);tone(f0*2,0,.09,'sine',.02)}
    }catch(e){}
  }
  document.addEventListener('scroll',function(e){
    var el=e.target;if(!el||el.id!=='w2rl'||!running()||RUL||!RTOUCH)return;
    if(el._r)return;el._r=requestAnimationFrame(function(){el._r=0;var v=Math.max(3,Math.min(80,3+Math.round(el.scrollLeft/RW))),r=document.getElementById('w2age');if(r&&(+r.value!==v||!document.getElementById('w2ab').classList.contains('set'))){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}))}})
  },true);
  ['pointerdown','touchstart','wheel','keydown'].forEach(function(n){document.addEventListener(n,function(e){if(e.target&&e.target.closest&&e.target.closest('.w2-rw'))RTOUCH=1},{passive:true,capture:true})});
  document.addEventListener('click',function(e){
    if(!running())return;var b=e.target.closest&&e.target.closest('[data-wl-step]');if(!b)return;
    var r=document.getElementById('w2age');if(!r)return;var set=document.getElementById('w2ab').classList.contains('set'),v=Math.max(3,Math.min(80,(+r.value)+(set?+b.dataset.wlStep:0)));
    r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));rulerTo(v,true);
  });
  document.addEventListener('input',function(e){
    if(!running()||!e.target||e.target.id!=='w2age'||RTOUCH)return;rulerTo(+e.target.value,true);
  });
  document.addEventListener('input',function(e){
    var t=e.target;if(!t||!running())return;
    if(t.id==='w2age'){
      var v=+t.value;if(RAF)cancelAnimationFrame(RAF);
      RAF=requestAnimationFrame(function(){RAF=0;var h=document.getElementById('wlin2'),o=document.getElementById('w2ao'),bx=document.getElementById('w2ab');if(h)h.value=v;if(o)o.textContent=v>=80?'80+':String(v);var al=document.getElementById('w2al');if(al)al.textContent=v<13?tt(['سنفعّل الوضع الآمن للأطفال','We will turn on the safe kids mode','Nous activerons le mode enfant sûr']):'';ageTick(v);if(bx){bx.classList.add('set');bx.classList.toggle('kid',v<13)}t.style.setProperty('--p',((v-3)/77*100)+'%')})}
    else if(t.id==='wlin'){var av=document.getElementById('w2av'),n=t.value.trim(),g=document.getElementById('w2gr');if(av)av.innerHTML=n?esc(n.charAt(0)):ico('i-user');if(g)g.innerHTML=grTxt(n)}
  });
  document.addEventListener('click',function(e){
    if(!running())return;
    var L=e.target.closest('[data-wl-lang]');
    if(L){var l=L.dataset.wlLang;if(l!==LANG){collect();setLang(l);render()}return}
    var tr=e.target.closest('[data-wl-try]');if(tr){pick(+tr.dataset.wlTry);return}
    var o=e.target.closest('[data-wl-opt]');
    if(o){
      var v=o.dataset.wlOpt;if(/^\d+$/.test(v))v=+v;W.a[W.step]=v;
      document.querySelectorAll('[data-wl-opt]').forEach(function(b){var on=b===o;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
      var cta=document.querySelector('.w2-cta');if(cta)cta.disabled=false;
      if(W.step==='mins'){var z=document.getElementById('w2est');if(z)z.innerHTML=estHtml()}
      if(W.step==='rem'){var p=document.getElementById('w2pv');if(p)p.innerHTML=pvHtml()}
      try{SND.tap&&SND.tap()}catch(x){}
      return;
    }
    var b=e.target.closest('[data-wl]');if(!b)return;
    var a=b.dataset.wl;
    if(a==='next')next();
    else if(a==='skiptry'){W.hist.pop();W.a.lvl=W.a.lvl||'b';go('mins')}
    else if(a==='skip'){collect();var n=after(W.step);if(n==='save')commit(true);else go(n)}
    else if(a==='parent'){if(window.nfParentGate)window.nfParentGate(function(){var b=document.createElement('button');b.dataset.act='par-open';b.hidden=true;document.body.appendChild(b);window.__nfPass?window.__nfPass(function(){b.click()}):b.click();b.remove();var n=0,iv=setInterval(function(){n++;var l=document.getElementById('lesson');if(n>3&&(!l||l.hidden)||n>7200){clearInterval(iv);if(W.step==='parent'){if(S.ppin)go(after('parent'));else render()}}},400)},true)}
    else if(a==='quick'){collect();if(W.a.goal==null)W.a.goal='learn';if(W.a.lvl==null)W.a.lvl='b';if(W.a.mins==null)W.a.mins=10;if(W.a.rem==null)W.a.rem='none';go('build')}
    else if(a==='back')back();
    else if(a==='finish')finish(false);
    else if(a==='explore')finish(true);
  });

  function start(edit){
    if(running())return;
    var ok=!edit&&S.ws&&SEQ.indexOf(S.ws)>0&&S.ws!=='end'&&S.ws!=='build';
    W={step:edit?'who':(ok?S.ws:'hi'),a:{},edit:!!edit,hist:[]};
    if(edit)W.a={name:(S.prof&&S.prof.name)||'',age:(S.prof&&S.prof.age)||'',goal:S.prof&&S.prof.goal||null,lvl:S.prof&&S.prof.lvl||null,mins:S.prof&&S.prof.mins||null};
    else if(ok&&S.wa)W.a=Object.assign({},S.wa);
    if(ok)W.hist=['hi'];
    render();
  }
  window.openOnboard=function(){
    if(running())return;
    if(isNew()){return start(false)}
    return start(true);
  };
  try{openOnboard=window.openOnboard}catch(e){}
  /* v173: the legacy question-asking onboarding is gone; any old caller opens the new flow */
  window.renderOnboard=function(){window.openOnboard()};
  try{renderOnboard=window.renderOnboard}catch(e){}
  (function boot(){
    if(!isNew())return;
    var w=function(){if(document.getElementById('splash'))return setTimeout(w,120);var m=document.getElementById('lgm');if(m)m.hidden=true;start(false)};
    setTimeout(w,60);
  })();

  var st=document.createElement('style');
  st.textContent=[
   '#cele.wl-full{display:block;padding:0;overflow:hidden;z-index:70;background:#0B4A3C!important}#cele.wl-full[hidden]{display:none}',
   '.w2{--br:#0E6B57;--br2:#0A4A3D;--gold:#F2B94B;--gold2:#FFE08A;--sheet:#FFFBF1;--ink:#17332C;--mute:#5B6F67;--card:#FFFFFF;--line:#E8E0C8;--coral:#E8744F;--sage:#DCEBE0;--sand:#FBEBC4;--sky:#D8EAF2;--rose:#F6DDD5;--lav:#E6E1F2;position:relative;height:100%;width:100%;display:flex;flex-direction:column;color:var(--ink);font-family:inherit;background:var(--sheet)}',
   'html[data-theme=dark] .w2{--sheet:#0F211C;--ink:#EEF3EC;--mute:#A5B8AE;--card:#173229;--line:#27463A;--sage:#1B3B30;--sand:#3A3216;--sky:#173543;--rose:#3F2620;--lav:#2B2646}',
   '@media (prefers-color-scheme:dark){html:not([data-theme]) .w2{--sheet:#0F211C;--ink:#EEF3EC;--mute:#A5B8AE;--card:#173229;--line:#27463A;--sage:#1B3B30;--sand:#3A3216;--sky:#173543;--rose:#3F2620;--lav:#2B2646}}',
   /* الشريط العلوي: فجر فوق المحراب */
   '.w2-band{position:relative;flex:0 0 auto;background:radial-gradient(120% 90% at 50% 100%,#17886D 0%,var(--br) 38%,var(--br2) 100%);color:#FFF6DB;padding:max(10px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) 40px max(16px,env(safe-area-inset-left,0px));overflow:hidden}',
   '.w2-band.big{padding-bottom:40px}',
   '.w2-top{position:relative;z-index:3;display:flex;align-items:center;gap:10px;min-height:44px}',
   '.w2-back{width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#FFF6DB;display:grid;place-items:center;cursor:pointer;flex:0 0 auto}.w2-back.ph{visibility:hidden}',
   '[dir=ltr] .w2-back svg,.w2-ltr .w2-back svg{transform:scaleX(-1)}',
   '.w2-prog{flex:1;display:flex;gap:5px}.w2-prog.ph{visibility:hidden;flex:1}.w2-prog i{flex:1;height:8px;border-radius:9px;background:rgba(255,255,255,.22);transition:background .3s}.w2-prog i.d{background:var(--gold)}.w2-prog i.c{background:linear-gradient(90deg,var(--gold),var(--gold2))}',
   '.w2-lang{display:flex;gap:2px;padding:3px;border-radius:99px;background:rgba(0,0,0,.22);flex:0 0 auto}',
   '.w2-l{min-width:40px;height:36px;padding:0 9px;border-radius:99px;border:0;background:transparent;color:#FFF6DB;font-weight:700;font-size:.85rem;font-family:inherit;cursor:pointer}.w2-l.on{background:var(--gold);color:#3A2A06}',
   '.w2-art{position:relative;display:flex;justify-content:center;align-items:flex-end;height:112px;margin-top:2px}',
   '.big .w2-art{height:min(20vh,165px)}',
   '.w2-sun{position:absolute;left:50%;bottom:-30%;width:170px;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,#FFE9A8 0%,#F7C95C 45%,rgba(247,201,92,0) 70%);opacity:.9}.big .w2-sun{width:230px;bottom:-34%}',
   '.w2-arch{position:absolute;bottom:-1px;left:50%;height:104%;transform:translateX(-50%);width:auto}',
   '.w2-bird{position:relative;z-index:2;margin-bottom:2px}.w2-bird svg{height:96px!important;width:auto!important;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}.big .w2-bird svg{height:min(17vh,142px)!important}',
   '.w2-bird.fly{animation:w2fly 1s .15s cubic-bezier(.25,1.4,.4,1) both}.w2-bird.hop{animation:w2hop .5s cubic-bezier(.3,1.5,.5,1) both}',
   '@keyframes w2fly{0%{opacity:0;transform:translate(-50px,34px) rotate(-12deg) scale(.55)}100%{opacity:1;transform:none}}@keyframes w2hop{0%{transform:translateY(8px) scale(.9)}60%{transform:translateY(-6px) scale(1.05)}100%{transform:none}}',
   '.w2-bub{position:relative;z-index:3;margin:8px 0 0;padding:9px 14px;border-radius:16px;background:rgba(255,251,241,.95);color:#17332C;font-size:1rem;line-height:1.7;font-weight:600;box-shadow:0 3px 0 rgba(0,0,0,.12)}',
   '.w2-bub:before{content:"";position:absolute;top:-6px;inset-inline-start:46%;width:12px;height:12px;background:inherit;transform:rotate(45deg);border-radius:3px 0 0 0}',
   '.w2-bub.pop{animation:w2pop .3s ease both}@keyframes w2pop{from{opacity:.2;transform:translateY(4px)}}',
   /* الورقة */
   '.w2-sheet{position:relative;z-index:4;flex:1;min-height:0;display:flex;flex-direction:column;margin-top:-26px;border-radius:28px 28px 0 0;background:var(--sheet);box-shadow:0 -8px 24px rgba(0,0,0,.12)}',
   '.w2-scroll{flex:1;min-height:0;overflow:auto;padding:22px 18px 8px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch;animation:w2in .4s cubic-bezier(.2,.8,.2,1) both}@keyframes w2in{from{opacity:0;transform:translateY(12px)}}',
   '.w2-scroll>*{flex-shrink:0}',
   '.w2-h{margin:0;font-size:1.55rem;line-height:1.5;font-weight:800;color:var(--ink);text-align:start}.s-hi .w2-h{font-size:1.6rem;text-align:center}.s-hi .w2-vals li{padding:7px 10px}.s-hi .w2-oi{width:38px;height:38px}.s-hi .w2-scroll{gap:8px;padding-top:18px}',
   '.s-hi .w2-scroll{gap:8px;padding-top:14px}.s-hi .w2-h{font-size:1.4rem;line-height:1.4}.s-hi .w2-sub{font-size:.92rem;line-height:1.6;margin:-2px 0 0}.s-hi .w2-vals{gap:6px}.s-hi .w2-vals li{padding:5px 10px}.s-hi .w2-oi{width:34px;height:34px}.s-hi .w2-oi svg{width:22px;height:22px}.big .w2-art{height:min(16vh,135px)}.big .w2-bird svg{height:min(14vh,118px)!important}',
   '.w2-sub{margin:-4px 0 0;color:var(--mute);line-height:1.8;font-size:1rem}.s-hi .w2-sub{text-align:center}',
   '.w2-vals{list-style:none;margin:2px 0 0;padding:0;display:grid;gap:8px}.w2-vals li{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:var(--card);border:2px solid var(--line);font-weight:700;line-height:1.5;font-size:.98rem}',
   '.w2-oi{flex:0 0 auto;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:var(--sage);color:var(--br)}.w2-oi svg{width:26px;height:26px}',
   'html[data-theme=dark] .w2-oi{color:var(--gold)}',
   '.w2-oi .ei,.w2-pv i .ei,.w2-gift .ei{display:block;flex:none;width:26px;height:26px}',
   '.w2-opts{display:flex;flex-direction:column;gap:9px}',
   '.w2-o{display:flex;align-items:center;gap:12px;width:100%;min-height:68px;padding:9px 12px;border-radius:18px;border:2px solid var(--line);border-bottom-width:4px;background:var(--card);color:var(--ink);text-align:start;cursor:pointer;font-family:inherit;transition:transform .12s,border-color .15s,background .15s}',
   '.w2-o:active{transform:scale(.98)}.w2-o.on{border-color:var(--br);background:var(--sage)}',
   '.w2-o.t-a .w2-oi,.w2-m.t-a{background:var(--sage)}.w2-o.t-b .w2-oi,.w2-m.t-b{background:var(--sand)}.w2-o.t-c .w2-oi,.w2-m.t-c{background:var(--rose)}.w2-o.t-d .w2-oi,.w2-m.t-d{background:var(--sky)}.w2-o.t-e .w2-oi{background:var(--lav)}',
   '.w2-ot{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.w2-ot b{font-size:1.08rem;font-weight:800}.w2-ot small{font-size:.92rem;color:var(--mute);line-height:1.5}',
   '.w2-let{font-weight:800;font-size:1.1rem}',
   '.w2-ck{flex:0 0 auto;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--line);color:transparent}.w2-o.on .w2-ck{background:var(--br);border-color:var(--br);color:#fff}',
   '.w2-o.on .w2-ck svg{animation:w2ck .3s cubic-bezier(.3,1.6,.5,1) both}@keyframes w2ck{from{transform:scale(0) rotate(-40deg)}}',
   '.w2-o.right{border-color:#2E9E62;background:rgba(46,158,98,.14)}.w2-o.right .w2-ck{background:#2E9E62;border-color:#2E9E62;color:#fff}.w2-o.wrong{border-color:#C4483C;background:rgba(196,72,60,.12)}.w2-o:disabled{cursor:default}',
   '.w2-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
   '.w2-m{display:flex;flex-direction:column;align-items:center;gap:0;padding:12px 8px;border-radius:20px;border:2px solid var(--line);border-bottom-width:4px;background:var(--card);color:var(--ink);font-family:inherit;cursor:pointer;min-height:104px;justify-content:center}',
   '.w2-m b{font-size:2.1rem;line-height:1.1;font-weight:800}.w2-m span{font-weight:700;font-size:.95rem}.w2-m small{color:var(--mute);font-size:.9rem;margin-top:3px}',
   '.w2-m:active{transform:scale(.98)}.w2-m.on{border-color:var(--br);box-shadow:0 0 0 3px rgba(14,107,87,.18)}',
   '.w2-est{display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:16px;background:var(--sand);border:2px solid var(--line);line-height:1.7;animation:w2in .35s both}.w2-est b{font-size:1rem}.w2-est span{color:var(--mute);font-size:.95rem}',
   '.w2-hint{margin:0;color:var(--mute);text-align:center;font-size:.95rem}',
   '.w2-pv{display:flex;gap:12px;align-items:center;padding:11px 14px;border-radius:18px;background:var(--card);border:2px solid var(--line);box-shadow:0 6px 16px rgba(0,0,0,.08);animation:w2in .35s both}.w2-pv i{flex:0 0 auto;width:40px;height:40px;border-radius:12px;background:var(--br);color:#FFE08A;display:grid;place-items:center}.w2-pv i svg{width:22px;height:22px}.w2-pv div{display:flex;flex-direction:column;min-width:0;line-height:1.6}.w2-pv b{font-size:.98rem}.w2-pv em{font-style:normal;color:var(--mute);font-weight:600;font-size:.9rem;margin-inline-start:6px}.w2-pv span{color:var(--mute);font-size:.92rem}',
   '.w2-stats{display:grid;grid-template-columns:repeat(3,1fr);border-radius:22px;border:2px solid var(--line);background:var(--card);box-shadow:0 8px 22px rgba(0,0,0,.12);overflow:hidden}.w2-st{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:16px 4px 14px;text-align:center}.w2-st+.w2-st{border-inline-start:2px solid var(--line)}.w2-st i{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:rgba(232,176,60,.16);color:#E8B03C;margin-bottom:2px}.w2-st i svg{width:20px;height:20px}.w2-st b{font-size:1.85rem;line-height:1.2;font-weight:800;color:#E8B03C}.w2-st span{font-size:.9rem;font-weight:700;line-height:1.4;color:var(--mute)}',
   '.w2-vals li.v-a{--vc:#4FB0E8}.w2-vals li.v-b{--vc:#A78BFA}.w2-vals li.v-c{--vc:#E8B03C}.w2-vals li .w2-oi{background:color-mix(in srgb,var(--vc) 18%,transparent)!important;border-radius:14px}.w2-vals li{border-inline-start:5px solid var(--vc)!important}.w2-vt{display:flex;flex-direction:column;gap:1px;min-width:0;line-height:1.55}.w2-vt b{font-size:1.02rem}.w2-vt small{color:var(--mute);font-size:.9rem;font-weight:600}',
   '.w2-nc{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:22px;border:2px solid var(--line);background:var(--card);box-shadow:0 6px 18px rgba(0,0,0,.07);transition:border-color .2s,box-shadow .2s}.w2-nc:focus-within{border-color:var(--br);box-shadow:0 0 0 4px rgba(14,107,87,.18),0 6px 18px rgba(0,0,0,.07)}',
   '.w2-av{flex:none;display:flex}.w2-av b{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#F7D072,#E3A236);color:#4A3200;font-size:1.8rem;font-weight:800;box-shadow:0 6px 16px rgba(227,162,54,.38),0 0 0 4px rgba(232,176,60,.22)}.w2-av b svg{width:30px;height:30px}',
   '.w2-ncf{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;cursor:text}.w2-ncf span{font-size:.85rem;font-weight:700;color:var(--mute)}',
   '.w2-name{width:100%;border:0!important;border-bottom:3px solid var(--line)!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);font:inherit;font-size:1.35rem;font-weight:800;height:46px;padding:0 2px!important;outline:0;transition:border-color .2s}.w2-name:focus,.w2-name:focus-visible{border-bottom-color:#E8B03C!important;outline:none!important;outline-offset:0!important}.w2-name::placeholder{color:var(--mute);font-weight:500;font-size:1rem;-webkit-text-fill-color:var(--mute)}',
   '.w2-gr{margin:0;text-align:center;font-size:1.05rem;font-weight:800;color:var(--br);min-height:1.7em}',
   '.w2-al{display:block;text-align:center;min-height:1.4em;font-size:.9rem;font-weight:700;color:#D98A1F}',
   '.w2-agebox{display:flex;flex-direction:column;gap:4px;padding:16px 16px 12px;border-radius:22px;border:2px solid var(--line);background:var(--card);box-shadow:0 6px 18px rgba(0,0,0,.07)}.w2-ageval{display:block;text-align:center;font-size:2.7rem;line-height:1.1;font-weight:800;color:var(--mute);font-variant-numeric:tabular-nums;transition:color .2s}.w2-agebox.set .w2-ageval{color:var(--br)}.w2-agebox.kid .w2-ageval{color:#D98A1F}',
   '.w2-range{--p:23%;-webkit-appearance:none;appearance:none;width:100%;height:44px;background:transparent;margin:0;cursor:grab;touch-action:pan-y;-webkit-tap-highlight-color:transparent;outline:0}.w2-range:active{cursor:grabbing}.w2-range::-webkit-slider-runnable-track{height:14px;border-radius:9px;background:linear-gradient(to right,#0E8F72 0,#F0B73F var(--p),var(--line) var(--p));box-shadow:inset 0 1px 3px rgba(0,0,0,.18)}.w2-range::-moz-range-track{height:14px;border-radius:9px;background:var(--line)}.w2-range::-moz-range-progress{height:14px;border-radius:9px;background:linear-gradient(to right,#0E8F72,#F0B73F)}.w2-range::-webkit-slider-thumb{-webkit-appearance:none;width:40px;height:40px;margin-top:-13px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#FFF 0 34%,#F7D072 36%);border:4px solid #0E6B57;box-shadow:0 4px 10px rgba(0,0,0,.28);transition:transform .15s,box-shadow .15s}.w2-range:active::-webkit-slider-thumb{transform:scale(1.18);box-shadow:0 6px 16px rgba(0,0,0,.34),0 0 0 8px rgba(14,107,87,.16)}.w2-range::-moz-range-thumb{width:32px;height:32px;border-radius:50%;background:#F7D072;border:4px solid #0E6B57;box-shadow:0 4px 10px rgba(0,0,0,.28)}.w2-range:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 5px rgba(232,176,60,.6)}',
   '.w2-tk{display:flex;justify-content:space-between;padding:0 18px;margin-top:-6px}.w2-tk i{width:2px;height:7px;border-radius:2px;background:var(--line)}',
   '.w2-rt{display:flex;justify-content:space-between;color:var(--mute);font-weight:700}.w2-rt small{font-size:.85rem}',
   '.w2-agebox{position:relative;display:flex;flex-direction:column;gap:8px!important;padding:14px 12px 10px!important;background:linear-gradient(180deg,color-mix(in srgb,var(--br) 10%,var(--card)),var(--card))!important;overflow:hidden}',
   '.w2-ar{display:flex;align-items:center;justify-content:center;gap:18px}.w2-sb{flex:none;width:48px;height:48px;border-radius:50%;border:2px solid var(--line);background:var(--card);color:var(--ink);display:grid;place-items:center;cursor:pointer;transition:transform .1s,background .15s}.w2-sb:active{transform:scale(.9);background:var(--line)}.w2-sb svg{width:22px;height:22px}',
   '.w2-ageval{width:84px;height:84px;margin:0!important;border-radius:50%;display:grid!important;place-items:center;font-size:2.4rem!important;line-height:1;font-weight:800;background:var(--line);color:var(--mute)!important;transition:background .25s,box-shadow .25s}.w2-agebox.set .w2-ageval{background:linear-gradient(145deg,#F7D072,#E3A236);color:#4A3200!important;box-shadow:0 8px 20px rgba(227,162,54,.4),0 0 0 5px rgba(232,176,60,.2)}.w2-agebox:not(.set) .w2-ageval{font-size:1.7rem!important}.w2-agebox .w2-al{min-height:1.3em;margin:0;color:var(--mute);font-weight:600}.w2-agebox.kid .w2-al{color:#D98A1F;font-weight:700}',
   '.w2-rw{position:relative;height:66px;margin:0 -12px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);mask-image:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent)}',
   '.w2-rl{display:flex;height:100%;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x;-webkit-tap-highlight-color:transparent;cursor:grab}.w2-rl::-webkit-scrollbar{display:none}.w2-rl u{flex:0 0 calc(50% - 6px)}',
   '.w2-rl i{flex:0 0 12px;position:relative;height:100%;scroll-snap-align:center;scroll-snap-stop:always}.w2-rl i:before{content:"";position:absolute;left:5px;top:8px;width:2px;height:16px;border-radius:2px;background:var(--line);filter:brightness(1.4)}.w2-rl i.m5:before{height:24px;background:var(--mute);opacity:.7}.w2-rl i.m10:before{height:30px;background:var(--mute);opacity:.9}.w2-rl i s{position:absolute;top:38px;left:50%;transform:translateX(-50%);text-decoration:none;font-size:.78rem;font-weight:700;color:var(--mute)}',
   '.w2-nd{position:absolute;left:50%;top:2px;width:5px;height:38px;margin-left:-2.5px;border-radius:4px;background:linear-gradient(#F7D072,#E3A236);box-shadow:0 0 12px rgba(232,176,60,.6);pointer-events:none}',
   '.w2-agebox .w2-range{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0;overflow:hidden;clip:rect(0 0 0 0);border:0;opacity:0}',
   '.w2.s-who .w2-nc{padding:14px 16px;background:linear-gradient(180deg,color-mix(in srgb,var(--br) 8%,var(--card)),var(--card))}.w2.s-who .w2-av b{width:64px;height:64px}.w2.s-who .w2-fl>span{padding-inline-start:4px;font-size:1.05rem;color:var(--ink)}',
   '.w2.f1 .w2-ageval,.w2.f2 .w2-ageval{width:70px;height:70px;font-size:2rem!important}.w2.f2 .w2-rw{height:58px}.w2.f2 .w2-sb{width:42px;height:42px}',
   '.w2-fl{display:flex;flex-direction:column;gap:5px}.w2-fl span{font-weight:700;font-size:.95rem;color:var(--mute)}',
   '.w2-in{width:100%;height:56px;border-radius:16px;border:2px solid var(--line)!important;background:var(--card)!important;color:var(--ink)!important;-webkit-text-fill-color:var(--ink);box-shadow:none;font-weight:700;font-size:1.15rem;font-family:inherit;padding:0 14px}.w2-in:focus{border-color:var(--br)!important;outline:0;box-shadow:0 0 0 3px rgba(14,107,87,.18)}.w2-in::placeholder{color:var(--mute);font-weight:500;-webkit-text-fill-color:var(--mute)}',
   '.w2-note{margin:0;color:var(--mute);font-size:.92rem;line-height:1.7}',
   '.w2-qd{display:flex;gap:6px;justify-content:center}.w2-qd i{width:30px;height:6px;border-radius:9px;background:var(--line)}.w2-qd i.c{background:var(--gold)}.w2-qd i.d{background:#2E9E62}.w2-q{margin:0;text-align:center;font-size:1.35rem;line-height:1.7;font-weight:800}',
   '.w2-build{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:12px}.w2-build li{display:flex;align-items:center;gap:12px;padding:14px;border-radius:18px;background:var(--card);border:2px solid var(--line);font-weight:700;opacity:.35;animation:w2lit .4s var(--d) forwards}',
   '.w2-bk{flex:0 0 auto;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--line);color:transparent;animation:w2bk .35s var(--d) forwards}@keyframes w2lit{to{opacity:1}}@keyframes w2bk{to{background:#2E9E62;border-color:#2E9E62;color:#fff}}',
   '.w2-sum{display:flex;flex-direction:column;gap:8px}.w2-sr{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:16px;border:2px solid var(--line);background:var(--card);animation:w2in .45s cubic-bezier(.2,.8,.2,1) backwards}.w2-sr .w2-ot small{font-size:.88rem}',
   '.w2-gift{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:16px;background:var(--sand);border:2px dashed #D9A93F;line-height:1.7;font-weight:600;font-size:.95rem}.w2-gift svg{flex:0 0 auto;width:26px;height:26px;color:var(--coral)}',
   '.w2-foot{flex:0 0 auto;display:flex;flex-direction:column;gap:6px;padding:10px 18px max(14px,env(safe-area-inset-bottom,0px));background:var(--sheet);border-top:1px solid var(--line)}',
   '.w2-cta{height:56px;border-radius:18px;border:0;border-bottom:4px solid #0A4A3D;background:var(--br);color:#FFF6DB;font-weight:800;font-size:1.12rem;font-family:inherit;cursor:pointer;transition:transform .1s}.w2-cta:active:not(:disabled){transform:translateY(3px);border-bottom-width:1px}.w2-cta:disabled{background:var(--line);border-bottom-color:#CFC6AA;color:var(--mute);cursor:not-allowed}',
   '.w2-sec{height:44px;border:0;background:transparent;color:var(--br);font-weight:800;font-size:.98rem;font-family:inherit;cursor:pointer}html[data-theme=dark] .w2-sec{color:var(--gold)}',
   '.w2-legal{margin:0;text-align:center;font-size:.8rem;color:var(--mute);line-height:1.7}.w2-legal a{color:var(--br);font-weight:700}',
   /* ملء الهاتف: أحجام تتبع ارتفاع الشاشة */
   '.w2-band{padding-bottom:44px}.w2-art{height:clamp(112px,17vh,176px)}.w2-bird svg{height:clamp(96px,14.5vh,150px)!important}.w2-sun{width:clamp(170px,26vh,250px)}',
   '.big .w2-art{height:clamp(170px,24vh,250px)}.big .w2-bird svg{height:clamp(140px,20vh,206px)!important}.big .w2-sun{width:clamp(240px,34vh,340px)}.w2-band.big{padding-bottom:50px}',
   '.w2-back,.w2-l{height:46px}.w2-back{width:46px}.w2-l{min-width:44px;font-size:.92rem}',
   '.w2-bub{font-size:1.1rem;padding:11px 16px;border-radius:18px}',
   '.w2-sheet{margin-top:-28px;border-radius:30px 30px 0 0}.w2-scroll{padding:24px 18px 10px;gap:clamp(10px,1.6vh,16px)}',
   '.w2-h{font-size:clamp(1.55rem,3.6vh,2.05rem)}.s-hi .w2-h{font-size:clamp(1.65rem,3.8vh,2.15rem)}.w2-sub{font-size:1.06rem}',
   '.w2-oi{width:clamp(52px,7.2vh,66px);height:clamp(52px,7.2vh,66px);border-radius:19px}.w2-oi .w2-i{width:74%;height:74%}.w2-oi .ei{width:70%;height:70%}',
   '.w2-i{display:block}',
   '.w2-opts{gap:clamp(9px,1.5vh,14px)}',
   '.w2-o{min-height:clamp(74px,9.8vh,98px);padding:10px 14px;gap:14px;border-radius:22px;border-width:2px;border-bottom-width:5px;box-shadow:0 2px 0 rgba(0,0,0,.02)}',
   '.w2-o .w2-ot b{font-size:clamp(1.12rem,2.4vh,1.3rem)}.w2-o .w2-ot small{font-size:1rem}',
   '.w2-o.on{border-color:var(--br);background:var(--sage);transform:translateY(-1px);box-shadow:0 0 0 3px rgba(14,107,87,.16)}',
   '.w2-o.on .w2-oi{box-shadow:0 0 0 3px #fff inset}',
   '.w2-ck{width:30px;height:30px;border-width:2.5px}',
   '.w2-m{min-height:clamp(128px,17vh,164px);border-radius:24px;border-bottom-width:5px;gap:2px}.w2-m .w2-i{width:clamp(42px,6vh,54px);height:clamp(42px,6vh,54px);margin-bottom:2px}.w2-m b{font-size:clamp(2.1rem,4.6vh,2.7rem)}.w2-m span{font-size:1.02rem}.w2-m small{font-size:.98rem}',
   '.w2-m.on{background:var(--sage);border-color:var(--br);box-shadow:0 0 0 3px rgba(14,107,87,.16)}',
   '.w2-vals li{min-height:clamp(60px,8vh,76px);border-radius:20px;border-bottom-width:4px;font-size:1.05rem}',
   '.w2-st{padding:clamp(16px,2.6vh,26px) 4px;border-radius:22px}.w2-st b{font-size:clamp(1.8rem,4vh,2.4rem)}',
   '.w2-sr{border-radius:20px;border-bottom-width:4px;padding:10px 14px}',
   '.w2-cta{height:clamp(58px,7.4vh,70px);border-radius:20px;border-bottom-width:5px;border-bottom-color:#08392F;background:linear-gradient(180deg,#16886E,#0E6B57);font-size:clamp(1.15rem,2.4vh,1.3rem);box-shadow:inset 0 2px 0 rgba(255,255,255,.22)}',
   '.w2-cta:active:not(:disabled){border-bottom-width:2px;transform:translateY(3px)}.w2-cta:disabled{background:var(--line);box-shadow:none;border-bottom-color:#CFC6AA}',
   '.w2-sec{height:50px;border-radius:16px;border:2px solid var(--line);border-bottom-width:4px;background:var(--card);color:var(--br);font-size:1rem}.w2-sec:active{transform:translateY(2px);border-bottom-width:2px}',
   '.w2-foot{gap:9px;padding-top:12px}',
   '.w2-pv{border-radius:20px}',
   /* شاشات الأسئلة: الهدهد بجانب فقاعته لتتّسع الورقة */
   '.w2-band:not(.big){display:grid;grid-template-columns:auto 1fr;column-gap:10px;align-items:center;padding-bottom:40px}.w2-band:not(.big) .w2-top{grid-column:1/-1}',
   '.w2-band:not(.big) .w2-art{width:clamp(96px,14vh,124px);height:clamp(92px,13vh,116px);margin:0}.w2-band:not(.big) .w2-bird svg{height:clamp(84px,12vh,108px)!important}.w2-band:not(.big) .w2-sun{width:clamp(120px,17vh,150px)}',
   '.w2-band:not(.big) .w2-bub{margin:0;align-self:center}.w2-band:not(.big) .w2-bub:before{top:50%;inset-inline-start:-6px;margin-top:-6px;transform:rotate(-45deg)}',
   '.w2-band:not(.big) .w2-art:last-child{grid-column:1/-1;margin:0 auto}',
   '@media (min-width:900px){.w2{max-width:520px;margin:0 auto}#cele.wl-full{background:#06120F!important}}',
   '@media (max-height:700px){.big .w2-art{height:min(24vh,170px)}.big .w2-bird svg{height:min(21vh,150px)!important}.w2-art{height:92px}.w2-bird svg{height:80px!important}.w2-h{font-size:1.4rem}}',
   '@media (max-height:600px){.w2-art{display:none}.w2-band{padding-bottom:30px}.w2-sun,.w2-arch{display:none}}',
   '.w2.f1 .w2-scroll{padding-top:16px;gap:8px}.w2.f1 .w2-h{font-size:1.35rem}.w2.f1 .w2-o{min-height:60px;padding:6px 12px;gap:10px}.w2.f1 .w2-o .w2-ot b{font-size:1.05rem}.w2.f1 .w2-o .w2-ot small{font-size:.9rem}.w2.f1 .w2-oi{width:40px;height:40px}.w2.f1 .w2-band{padding-bottom:34px}.w2.f1 .w2-band:not(.big) .w2-art{width:84px;height:80px}.w2.f1 .w2-band:not(.big) .w2-bird svg{height:72px!important}.w2.f1 .big .w2-art{height:130px}.w2.f1 .big .w2-bird svg{height:112px!important}.w2.f1 .w2-ageval{font-size:2.1rem}.w2.f1 .w2-nc{padding:10px 14px}.w2.f1 .w2-av b{width:50px;height:50px;font-size:1.5rem}.w2.f1 .w2-st{padding:10px 4px}.w2.f1 .w2-st b{font-size:1.5rem}.w2.f1 .w2-vals li{padding:7px 10px}',
   '.w2.f2 .w2-sub,.w2.f2 .w2-note,.w2.f2 .w2-gr,.w2.f2 .w2-tk{display:none}.w2.f2 .w2-h{font-size:1.25rem}.w2.f2 .w2-scroll{padding-top:12px;gap:6px}.w2.f2 .w2-o{min-height:50px;padding:4px 10px}.w2.f2 .w2-oi{width:34px;height:34px}.w2.f2 .w2-cta{height:52px}.w2.f2 .w2-sec{height:42px}.w2.f2 .w2-foot{gap:6px;padding-top:8px}.w2.f2 .w2-sr{padding:5px 10px}.w2.f2 .w2-gift{padding:7px 12px}.w2.f2 .big .w2-art{height:96px}.w2.f2 .big .w2-bird svg{height:84px!important}.w2.f2 .w2-range{height:36px}.w2.f2 .w2-st i{display:none}',
   '.w2.f3 .w2-o .w2-ot small,.w2.f3 .w2-sr .w2-ot small,.w2.f3 .w2-gift{display:none}.w2.f3 .w2-o{min-height:44px}.w2.f3 .w2-art{display:none}.w2.f3 .w2-band{padding-bottom:28px}.w2.f3 .w2-ageval{font-size:1.7rem}.w2.f3 .w2-al,.w2.f3 .w2-rt{display:none}',
   '@media (prefers-reduced-motion:reduce){.w2-bird,.w2-scroll,.w2-sr,.w2-est,.w2-pv,.w2-bub.pop{animation:none!important}.w2-build li{animation:none;opacity:1}.w2-bk{animation:none;background:#2E9E62;border-color:#2E9E62;color:#fff}.w2-prog i{transition:none}}'
  ].join('');
  document.head.appendChild(st);
})();
