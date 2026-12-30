/* رحلة البداية (الإصدار الثاني): فجر فوق المحراب. تعارف ← هدف ← مستوى (أو 3 أسئلة متدرجة) ← وقت ← بناء المسار ← خطة جاهزة ← أول درس. للأقل من 13 كلام وأسئلة خاصة */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var SEQ=['hi','who','parent','goal','lvl','mins','build','end'];
  var EDIT=['who','goal','lvl','mins'];
  var PROG=['who','goal','lvl','mins'];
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
  function icoOf(step,v){var o=QQ(step).o.filter(function(x){return String(x[0])===String(v)})[0];return o?o[1]:''}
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
         ['test','i-compass',['لا أدري، اختبرني','Not sure, test me','Je ne sais pas, testez-moi'],['3 أسئلة تتدرّج في الصعوبة','3 questions, easy to hard','3 questions, de plus en plus difficiles'],'d']]},
    mins:{h:['كم دقيقة تناسبك كل يوم؟','How many minutes a day suit you?','Combien de minutes par jour ?'],
      say:['القليل الدائم خير من الكثير المنقطع.','A little, steadily, beats a lot, rarely.','Peu mais régulier vaut mieux que beaucoup, rarement.'],
      o:[[5,'i-pie5',['5','5','5'],['بداية خفيفة','Light start','Début léger'],'a'],
         [10,'i-pie10',['10','10','10'],['إيقاع مريح','Comfortable','Confortable'],'b'],
         [20,'i-pie20',['20','20','20'],['تقدّم أسرع','Faster','Plus rapide'],'c'],
         [30,'i-pie30',['30+','30+','30+'],['للمتفرّغ','Dedicated','Motivé'],'d']]}
  };
  /* مسار الطفل (أقل من 13): كلام أبسط بالمفاتيح والأيقونات نفسها */
  function isKid(){var a=+W.a.age||0;return a>0&&a<13}
  function kopt(step,list){return Q[step].o.map(function(o,i){return [o[0],o[1],list[i][0],list[i][1],o[4]]})}
  var KQ={
    goal:{h:['ماذا تحب أن تتعلّم؟','What would you like to learn?','Qu’aimeriez-vous apprendre ?'],
      say:['اختر ما تحبه، ويمكنك تغييره متى شئت.','Pick what you like. You can change it any time.','Choisissez ce que vous aimez. Vous pourrez changer.'],
      o:kopt('goal',[[['ديني وصلاتي','My faith and prayer','Ma religion et la prière'],['قصص ودروس قصيرة','Short stories and lessons','Histoires et petites leçons']],
        [['أقرأ القرآن','Read the Qur’an','Lire le Coran'],['قليلًا كل يوم','A little every day','Un peu chaque jour']],
        [['أحفظ السور','Memorise surahs','Apprendre des sourates'],['نكرّرها معًا','We repeat them together','On les répète ensemble']],
        [['أراجع ما تعلّمت','Review what I learned','Réviser ce que je sais'],['أسئلة ممتعة','Fun questions','Des questions amusantes']],
        [['كل شيء','Everything','Tout'],['قليل من كل شيء','A bit of each','Un peu de tout']]])},
    lvl:{h:['ماذا تعرف عن دينك؟','What do you know about your faith?','Que savez-vous de votre religion ?'],
      say:['لا بأس إن كنت في البداية، كلنا بدأنا من هنا.','It is fine to be just starting, we all began there.','C’est très bien de débuter, tout le monde commence là.'],
      o:kopt('lvl',[[['أنا في البداية','I am just starting','Je débute'],['سنبدأ معًا','We start together','On commence ensemble']],
        [['أعرف قليلًا','I know a little','Je sais un peu'],['مثل الوضوء والصلاة','Like wudu and prayer','Comme les ablutions et la prière']],
        [['أعرف كثيرًا','I know a lot','Je sais beaucoup'],['أحب التحدي','I like a challenge','J’aime les défis']],
        [['العب معي لنعرف','Play with me to find out','Jouons pour le découvrir'],['3 أسئلة بلا درجات','3 questions, no grades','3 questions, sans note']]])},
    mins:{h:['كم دقيقة تلعب معي كل يوم؟','How many minutes will you play with me each day?','Combien de minutes jouez-vous avec moi chaque jour ?'],
      say:['دقائق قليلة كل يوم تكفي.','A few minutes a day is enough.','Quelques minutes par jour suffisent.'],
      o:Q.mins.o}
  };
  function QQ(step){return (isKid()&&KQ[step])||Q[step]}

  /* اختبار من 3 أسئلة: سهل ثم متوسط ثم صعب */
  var TRY_A=[
    {q:['كم عدد أركان الإسلام؟','How many pillars does Islam have?','Combien de piliers compte l’islam ?'],o:[['3','3','3'],['4','4','4'],['5','5','5'],['6','6','6']],c:2},
    {q:['كم عدد أركان الإيمان؟','How many pillars does faith (iman) have?','Combien de piliers compte la foi ?'],o:[['5','5','5'],['6','6','6'],['7','7','7'],['8','8','8']],c:1},
    {q:['في أي سنة هجرية كانت غزوة بدر؟','In which Hijri year was the Battle of Badr?','En quelle année de l’Hégire eut lieu la bataille de Badr ?'],o:[['السنة 2','2 AH','An 2'],['السنة 3','3 AH','An 3'],['السنة 5','5 AH','An 5'],['السنة 8','8 AH','An 8']],c:0}
  ];
  var TRY_K=[
    {q:['كم صلاة نصلّيها في اليوم؟','How many prayers do we pray each day?','Combien de prières faisons-nous par jour ?'],o:[['3','3','3'],['4','4','4'],['5','5','5'],['6','6','6']],c:2},
    {q:['ماذا نقول قبل الأكل؟','What do we say before eating?','Que dit-on avant de manger ?'],o:[['بسم الله','Bismillah','Bismillah'],['الحمد لله','Alhamdulillah','Al-hamdoulillah'],['سبحان الله','Subhan Allah','Soubhan Allah'],['الله أكبر','Allahu akbar','Allahou akbar']],c:0},
    {q:['أي صلاة نصلّيها عند غروب الشمس؟','Which prayer do we pray at sunset?','Quelle prière fait-on au coucher du soleil ?'],o:[['الظهر','Dhuhr','Dhouhr'],['المغرب','Maghrib','Maghrib'],['العصر','Asr','Asr'],['الفجر','Fajr','Fajr']],c:1}
  ];
  function tq(){return isKid()?TRY_K:TRY_A}
  /* درس البداية بحسب عدد الإجابات الصحيحة المتتالية من الأسهل */
  function startFor(n){return (isKid()?['a1','a1','b1','A13']:['a1','b1','A13','e1'])[n]}
  function unitOf(id){try{var l=ALL.filter(function(z){return z.id===id})[0];return l?l.unit:0}catch(e){return 0}}
  function unitName(id){var i=unitOf(id);return tt(['الوحدة ','Unit ','Unité '])+N(i+1)+': '+T(DATA[i].title)}
  function tState(){return W.t||(W.t={i:0,ok:0,streak:0,sel:null,done:false,res:false})}

  /* ---------- حسابات ---------- */
  function lessons(){try{return ALL.length}catch(e){return 218}}
  function est(m){
    var d=Math.ceil(lessons()*3/(+m||10));
    if(d<=45)return tt(['نحو '+d+' يومًا','about '+d+' days','environ '+d+' jours']);
    var mo=Math.round(d/30);
    return tt([mo===1?'نحو شهر':mo===2?'نحو شهرين':'نحو '+mo+' أشهر','about '+mo+' months','environ '+mo+' mois']);
  }
  function estHtml(){
    var m=W.a.mins,g=W.a.goal;if(!m)return '<p class="w2-hint">'+esc(tt(['اختر وقتًا لأريك كم يلزمك.','Pick a time and I’ll show how long it takes.','Choisissez un temps et je vous montre la durée.']))+'</p>';
    var week=m*7;
    var l1=tt([m+' دقيقة يوميًا = '+week+' دقيقة في الأسبوع',''+m+' min a day = '+week+' min a week',m+' min par jour = '+week+' min par semaine']);
    var l2=(g==='khatma'||g==='hifz')?tt(['القليل المنتظم يبني الختمة والحفظ.','Small, steady sessions build the khatma and memorisation.','Des séances courtes et régulières construisent la khatma et la mémorisation.'])
      :tt(['تُنهي منهج الدروس كله في '+est(m)+' تقريبًا.','You can finish the whole lesson path in '+est(m)+'.','Vous terminez tout le parcours en '+est(m)+'.']);
    return '<div class="w2-est"><b>'+esc(l1)+'</b><span>'+esc(l2)+'</span></div>';
  }
  /* ---------- رسم ---------- */
  function langs(){
    return '<div class="w2-lang" role="group" aria-label="Language">'+[['ar','ع'],['en','EN'],['fr','FR']].map(function(x){
      return '<button class="w2-l'+(LANG===x[0]?' on':'')+'" data-wl-lang="'+x[0]+'" aria-pressed="'+(LANG===x[0])+'" aria-label="'+({ar:'العربية',en:'English',fr:'Français'})[x[0]]+'">'+x[1]+'</button>'}).join('')+'</div>';
  }
  var STARSVG=(function(){var d='';for(var i=0;i<16;i++){var r=i%2?13:16.5,a=i*Math.PI/8;d+=(i?'L':'M')+(18+r*Math.sin(a)).toFixed(1)+' '+(18-r*Math.cos(a)).toFixed(1)}return '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="'+d+'z"/></svg>'})();
  var ARCH='<svg class="w2-arch" viewBox="0 0 220 160" aria-hidden="true"><path d="M8 158V88C8 46 62 30 110 4c48 26 102 42 102 84v70z" fill="#0C3947" stroke="#F6C646" stroke-width="3.5"/><path d="M22 158V92c0-32 46-46 88-70 42 24 88 38 88 70v66" fill="none" stroke="#F6C646" stroke-width="1.6"/><path d="M52 62l2.4 5 5.4.7-4 3.800 1 5.4-4.800-2.6-4.800 2.6 1-5.400-4-3.800 5.4-.7z" fill="#FFF1BC"/><circle cx="163" cy="62" r="3" fill="#FFF1BC"/><circle cx="40" cy="108" r="2" fill="#FFF1BC"/><circle cx="180" cy="102" r="2" fill="#FFF1BC"/><circle cx="142" cy="40" r="1.800" fill="#FFF1BC"/></svg>';
  function topRow(){
    var qi=PROG.indexOf(W.step==='try'?'lvl':W.step),h='<div class="w2-top">';
    h+=(W.hist.length&&W.step!=='hi'?'<button class="w2-back" data-wl="back" aria-label="'+esc(tt(['رجوع','Back','Retour']))+'"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>':'<span class="w2-back ph"></span>');
    if(W.edit&&qi<0)qi=-1;
    var segs=PROG.map(function(_,i){return (i?'<s class="'+(i<=qi?'d':'')+'"></s>':'')+'<i class="'+(i<qi?'d':i===qi?'c':'')+'">'+STARSVG+'<b>'+(i+1)+'</b></i>'}).join('');
    h+=(W.step==='hi'||W.step==='build'||W.step==='end'||(W.edit))?'<span class="w2-prog ph"></span>':'<div class="w2-prog" role="progressbar" aria-valuemin="0" aria-valuemax="'+PROG.length+'" aria-valuenow="'+(qi+1)+'">'+segs+'</div>';
    return h+langs()+'</div>';
  }
  function head(s,mood,title,line){
    var hi=s==='hi';
    return '<div class="w2-head"><div class="w2-art" aria-hidden="true">'+(hi?ARCH:'')+
      '<div class="w2-bird '+(FIRST?'fly':'hop')+'" id="wlbird">'+hoopoe(mood,hi?150:96)+'</div></div>'+
      '<div class="w2-cart"><span class="w2-orn a" aria-hidden="true"></span><span class="w2-orn b" aria-hidden="true"></span><h1 class="w2-h">'+esc(title)+'</h1>'+
      (line?'<p class="w2-bub" aria-live="polite" id="wlsay">'+esc(line)+'</p>':'')+'</div></div>';
  }
  function optRows(step){
    return '<div class="w2-opts" role="radiogroup">'+QQ(step).o.map(function(o){
      var on=String(W.a[step])===String(o[0]);
      return '<button class="w2-o t-'+o[4]+(on?' on':'')+'" role="radio" aria-checked="'+on+'" data-wl-opt="'+o[0]+'"><span class="w2-oi">'+ico(o[1])+'</span><span class="w2-ot"><b>'+esc(tt(o[2]))+'</b><small>'+esc(tt(o[3]))+'</small></span><span class="w2-ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button>'}).join('')+'</div>';
  }
  function minsGrid(){
    return '<div class="w2-mgrid" role="radiogroup">'+QQ('mins').o.map(function(o){
      var on=String(W.a.mins)===String(o[0]);
      return '<button class="w2-m t-'+o[4]+(on?' on':'')+'" role="radio" aria-checked="'+on+'" data-wl-opt="'+o[0]+'">'+ico(o[1])+'<b>'+esc(tt(o[2]))+'</b><span>'+esc(tt(['دقيقة','min','min']))+'</span><small>'+esc(tt(o[3]))+'</small></button>'}).join('')+'</div><div id="w2est" aria-live="polite">'+estHtml()+'</div>';
  }
  function tBody(){
    var t=tState(),T3=tq(),q=T3[t.i],L=LANG==='ar'?['أ','ب','ج','د']:['A','B','C','D'];
    if(t.res){var id=W.a.startL,i=unitOf(id);
      return '<div class="w2-sum"><div class="w2-sr"><span class="w2-oi">'+ico('i-compass')+'</span><span class="w2-ot"><small>'+esc(tt(['ستبدأ من','You will start at','Vous commencez à']))+'</small><b>'+esc(unitName(id))+'</b></span></div></div>'+
        (i>0?'<p class="w2-note">'+esc(tt(['وما قبلها مفتوح لك، تعود إليه متى شئت.','Earlier units stay open, go back whenever you like.','Les unités précédentes restent ouvertes.']))+'</p>':'');
    }
    var dots='<div class="w2-qd" aria-hidden="true">'+T3.map(function(_,i){return '<i class="'+(i<t.i?'d':i===t.i?'c':'')+'"></i>'}).join('')+'</div>';
    return dots+'<div class="w2-opts">'+q.o.map(function(o,i){
      var cls=t.sel==null?'':(i===q.c?' right':(i===t.sel?' wrong':''));
      return '<button class="w2-o t-'+'abcd'[i]+cls+'" data-wl-try="'+i+'"'+(t.sel!=null?' disabled':'')+'><span class="w2-oi w2-let">'+L[i]+'</span><span class="w2-ot"><b>'+esc(tt(o))+'</b></span><span class="w2-ck" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span></button>'}).join('')+'</div>';
  }
  function tSay(){
    var t=tState(),q=tq()[t.i],n=nm();
    if(t.res)return tt([(n?n+'، ':'')+'عرفتُ من أين نبدأ!',(n?n+', ':'')+'I know where to start!',(n?n+', ':'')+'je sais par où commencer !']);
    if(t.sel!=null){var ok=t.sel===q.c,ans=tt(q.o[q.c]);return ok?tt(['أحسنت! إجابة صحيحة.','Well done! Correct.','Bravo ! Bonne réponse.']):tt(['ليس تمامًا، والصحيح: '+ans,'Not quite, the answer is: '+ans,'Pas tout à fait, la réponse est : '+ans])}
    return [tt(['3 أسئلة بلا درجات، نبدأ بالسهل.','3 questions, no grades. An easy one first.','3 questions sans note. D’abord une facile.']),tt(['الآن أصعب قليلًا.','Now a bit harder.','Un peu plus difficile.']),tt(['الأخير، وهو الأصعب!','Last and hardest!','La dernière, la plus difficile !'])][t.i];
  }
  function tCta(){
    var t=tState();
    if(t.res)return tt(['متابعة','Continue','Continuer']);
    if(t.sel==null)return tt(['اختر إجابة','Pick an answer','Choisissez']);
    return t.i>=tq().length-1?tt(['من أين أبدأ؟','Where do I start?','Par où commencer ?']):tt(['التالي','Next','Suivant']);
  }
  function summaryRows(){
    function lab(step,v){var o=QQ(step).o.filter(function(x){return String(x[0])===String(v)})[0];return o?tt(o[2]):''}
    var m=W.a.mins?(tt([W.a.mins+' دقيقة يوميًا',W.a.mins+' min a day',W.a.mins+' min par jour'])):'';
    var mk=W.a.mins?'i-pie'+W.a.mins:'i-star';
    var rows=[[icoOf('goal',W.a.goal)||'i-all',tt(['هدفك','Your goal','Votre objectif']),lab('goal',W.a.goal)],
      [mk,tt(['وردك اليومي','Daily time','Temps quotidien']),m],
      [icoOf('lvl',W.a.lvl)||'i-seed',tt(['مستواك','Your level','Votre niveau']),W.a.startL?'':lab('lvl',W.a.lvl)],
      ['i-compass',tt(['تبدأ من','You start at','Vous commencez à']),W.a.startL?unitName(W.a.startL):'']].filter(function(r){return r[2]});
    if(!rows.length)rows=[['i-star',tt(['مسارك','Your path','Votre parcours']),tt(['جاهز للبدء','Ready to begin','Prêt à commencer'])]];
    return '<div class="w2-sum">'+rows.map(function(r,i){return '<div class="w2-sr'+(r[0]==='i-compass'?' wide':'')+'" style="animation-delay:'+(.15+i*.12)+'s"><span class="w2-oi">'+ico(r[0])+'</span><span class="w2-ot"><small>'+esc(r[1])+'</small><b>'+esc(r[2])+'</b></span></div>'}).join('')+'</div>';
  }
  function ctaEnd(){var g=W.a.goal;return (g==='khatma'||g==='hifz')?tt(['افتح المصحف','Open the Qur’an','Ouvrir le Coran']):isKid()?tt(['هيا نبدأ!','Let’s go!','C’est parti !']):tt(['ابدأ أول درس','Start the first lesson','Commencer la première leçon'])}
  function sayFor(s){
    if(s==='hi')return '';
    if(s==='try')return tSay();
    if(s==='who')return tt(['السلام عليكم!','Peace be upon you!','As-salamou alaykoum !']);
    if(s==='parent')return tt(['أحتاج وليّ أمرك لحظة، فهو من يحمي رحلتك.','I need a parent for a moment, they keep your journey safe.','Il me faut un parent un instant, il protège votre parcours.']);
    if(s==='build')return tt(['لحظة، أجهّز مسارك…','One moment, preparing your path…','Un instant, je prépare votre parcours…']);
    if(s==='end'){var n=nm(),k=isKid();return tt([(k?'مغامرتك جاهزة':'مسارك جاهز')+(n?' يا '+n:'')+'!',(k?'Your adventure is ready':'Your path is ready')+(n?', '+n:'')+'!',(k?'Votre aventure est prête':'Votre parcours est prêt')+(n?', '+n:'')+' !'])}
    var who=nm(),say=tt(QQ(s).say);return !who?say:LANG==='ar'?who+'، '+say:who+', '+say.charAt(0).toLowerCase()+say.slice(1);
  }
  function setSay(t){var e=document.getElementById('wlsay');if(e){e.textContent=t;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}}
  function pick(i){
    var t=tState(),q=tq()[t.i];if(t.sel!=null||t.res)return;
    t.sel=i;var ok=i===q.c;if(ok){t.ok++;if(t.streak===t.i)t.streak++}
    document.querySelectorAll('[data-wl-try]').forEach(function(b,k){b.disabled=true;if(k===q.c)b.classList.add('right');else if(k===i)b.classList.add('wrong')});
    var bird=document.getElementById('wlbird');if(bird){bird.className='w2-bird hop';bird.innerHTML=hoopoe(ok?'cheer':'think',96)}
    setSay(tSay());
    var wl=document.getElementById('wl');if(wl)wl.setAttribute('data-r',ok?'ok':'bad');
    var cta=document.querySelector('.w2-cta');if(cta){cta.disabled=false;cta.textContent=tCta()}
    try{ok?SND.correct():SND.wrong()}catch(e){}
  }
  function render(){
    clearTimeout(BT);
    var c=$('#cele'),s=W.step,hi=s==='hi';
    var mood=hi?'wow':s==='end'?'love':s==='try'?(W.t&&W.t.res?'cheer':'happy'):s==='build'?'think':(PROG.indexOf(s)%2?'happy':'cheer');
    var title='',sub='',body='',foot='';
    if(hi){
      title=tt(['تعلّم دينك في دقائق كل يوم','Learn your faith in minutes a day','Apprenez votre foi en quelques minutes par jour']);
      sub=tt(['دروس قصيرة، قرآن، أذكار ومواقيت الصلاة.','Short lessons, Qur’an, adhkar and prayer times.','Leçons courtes, Coran, adhkar et heures de prière.']);
      body='<ul class="w2-vals">'+[['i-q',['أسئلة متنوعة بتصحيح وشرح فوري','Varied questions with instant feedback','Des questions variées, corrigées et expliquées']],['i-fire',['سلسلة أيام تحفّزك كل يوم','A daily streak that keeps you going','Une série quotidienne qui motive']],['i-lock',['تقدّمك على جهازك، بلا إعلانات','Your progress stays on your device, no ads','Votre progression reste sur votre appareil, sans pub']]].map(function(v){return '<li><span class="w2-oi">'+ico(v[0])+'</span><span>'+esc(tt(v[1]))+'</span></li>'}).join('')+'</ul>';
      foot='<button class="w2-cta" data-wl="next">'+esc(tt(['ابدأ','Begin','Commencer']))+'</button>'+
        '<p class="w2-legal">'+esc(tt(['بالمتابعة توافق على','By continuing you accept the','En continuant vous acceptez la']))+' <a href="privacy.html" target="_blank" rel="noopener">'+esc(tt(['سياسة الخصوصية','Privacy policy','politique de confidentialité']))+'</a> '+esc(tt(['و','and','et']))+' <a href="terms.html" target="_blank" rel="noopener">'+esc(tt(['شروط الاستخدام','Terms of use','conditions d’utilisation']))+'</a></p>';
    }else if(s==='try'){
      var t0=tState();body=tBody();
      foot='<button class="w2-cta" data-wl="next"'+(t0.sel==null&&!t0.res?' disabled':'')+'>'+esc(tCta())+'</button>'+(t0.res?'':'<button class="w2-sec" data-wl="skiptry">'+esc(tt(['تخطَّ الاختبار','Skip the test','Passer le test']))+'</button>');
    }else if(s==='parent'){
      title=tt(['سلّم الهاتف لولي الأمر','Hand the phone to a parent','Passez le téléphone à un parent']);
      sub=tt(['هذه الخطوة للكبار: اضبطوا رمزًا من 4 أرقام يحمي إعدادات طفلكم.','This step is for adults: set a 4-digit code that protects your child’s settings.','Cette étape est pour les adultes : définissez un code à 4 chiffres qui protège les réglages de votre enfant.']);
      foot='<button class="w2-cta" data-wl="parent">'+esc(tt(['أنا ولي الأمر، اضبط الرمز','I am a parent, set the code','Je suis parent, définir le code']))+'</button><button class="w2-sec" data-wl="skip">'+esc(tt(['ليس الآن','Not now','Pas maintenant']))+'</button>';
    }else if(s==='build'){
      title=tt(['نبني مسارك','Building your path','Construction de votre parcours']);
      var steps=[tt(['نقرأ هدفك ومستواك','Reading your goal and level','Lecture de votre objectif et niveau']),tt(['نرتّب الدروس على وقتك','Fitting lessons to your time','Organisation des leçons selon votre temps']),tt(['نجهّز مراجعتك وسلسلتك','Preparing your review and streak','Préparation de la révision et de la série'])];
      body='<ul class="w2-build">'+steps.map(function(x,i){return '<li style="--d:'+(.2+i*.4)+'s"><span class="w2-bk"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><span>'+esc(x)+'</span></li>'}).join('')+'</ul>';
      BT=setTimeout(function(){if(W.step==='build')go('end')},rm()?700:1800);
    }else if(s==='end'){
      title=isKid()?tt(['رحلتك','Your journey','Votre aventure']):tt(['خطتك الأولى','Your first plan','Votre premier plan']);
      body=summaryRows()+(W.a.goal==='khatma'||W.a.goal==='hifz'?'':'<div class="w2-est end"><b>'+esc(tt(['الوجهة','Destination','Destination']))+'</b><span>'+esc(tt(['منهج كامل من '+lessons()+' درسًا، تنهيه في '+est(W.a.mins||10)+'.','A full path of '+lessons()+' lessons, finished in '+est(W.a.mins||10)+'.','Un parcours de '+lessons()+' leçons, terminé en '+est(W.a.mins||10)+'.']))+'</span></div>')+
        '<div class="w2-gift">'+ico('i-fire')+'<span>'+esc(tt(['هديتي: درع يحمي سلسلتك ليلةً واحدة إن غبتَ يومًا.','My gift: a shield that protects your streak for one night if you miss a day.','Mon cadeau : un bouclier qui protège votre série une nuit si vous manquez un jour.']))+'</span></div>';
      foot='<button class="w2-cta" data-wl="finish">'+esc(ctaEnd())+'</button><button class="w2-sec" data-wl="explore">'+esc(tt(['أستكشف التطبيق أولًا','Explore the app first','Explorer d’abord']))+'</button>';
    }else{
      title=tt(Q[s]?QQ(s).h:['','','']);
      if(s==='who'){
        title=tt(['بماذا أناديك؟','What should I call you?','Comment vous appeler ?']);
        var ag0=+W.a.age||0,sv=ag0||18;
        body='<div class="w2-nc"><div class="w2-av"><b id="w2av">'+(W.a.name?esc(String(W.a.name).trim().charAt(0)):ico('i-user'))+'</b></div>'+
          '<label class="w2-ncf" for="wlin"><span>'+esc(tt(['اسمك','Your name','Votre prénom']))+'</span><input class="w2-name" type="text" id="wlin" maxlength="24" autocomplete="given-name" placeholder="'+esc(tt(['اكتب اسمك أو اسمًا مستعارًا','Type your name or a nickname','Votre prénom ou un pseudo']))+'" value="'+esc(W.a.name||'')+'"></label></div>'+
          '<div class="w2-fl"><span>'+esc(tt(['كم عمرك؟','How old are you?','Quel âge avez-vous ?']))+'</span><div class="w2-agebox'+(ag0?' set':'')+'" id="w2ab">'+
          '<div class="w2-ar" dir="ltr"><button type="button" class="w2-sb" data-wl-step="-1" aria-label="'+esc(tt(['أنقص سنة','One year less','Un an de moins']))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>'+
          '<output class="w2-ageval" id="w2ao" for="w2age">'+(ag0?esc(String(ag0)):tt(['؟','?','?']))+'</output>'+
          '<button type="button" class="w2-sb" data-wl-step="1" aria-label="'+esc(tt(['زد سنة','One year more','Un an de plus']))+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></div>'+
          '<small class="w2-al" id="w2al">'+(ag0&&ag0<13?esc(tt(['سنفعّل الوضع الآمن للأطفال','We will turn on the safe kids mode','Nous activerons le mode enfant sûr'])):(ag0?'':esc(tt(['مرّر المسطرة لاختيار عمرك','Swipe the ruler to set your age','Faites glisser la règle pour choisir votre âge']))))+'</small>'+
          '<div class="w2-rw" dir="ltr" aria-hidden="true"><div class="w2-rl" id="w2rl"><u></u>'+rulerTicks()+'<u></u></div><b class="w2-nd"></b></div>'+
          '<input type="range" id="w2age" class="w2-range" min="3" max="80" step="1" value="'+sv+'" dir="ltr" aria-label="'+esc(tt(['العمر','Age','Âge']))+'"><input type="hidden" id="wlin2" value="'+esc(W.a.age||'')+'"></div></div>'+
          '<p class="w2-note">'+esc(tt(['العمر يضبط الواجهة، وللأقل من 13 سنة وضع آمن خاص بإشراف ولي الأمر.','Age sets up the interface. Under 13 there is a safe mode supervised by a parent.','L’âge adapte l’interface. Sous 13 ans, un mode sûr supervisé par un parent est proposé.']))+'</p>';
      }else if(s==='mins')body=minsGrid();
      else body=optRows(s);
      var need=(s==='goal'||s==='lvl'||s==='mins');
      var txt=(W.edit&&s===EDIT[EDIT.length-1])?tt(['حفظ','Save','Enregistrer']):tt(['التالي','Next','Suivant']);
      foot='<button class="w2-cta" data-wl="next"'+(need&&W.a[s]==null?' disabled':'')+'>'+esc(txt)+'</button>'+
        (s==='goal'&&!W.edit?'<button class="w2-sec" data-wl="quick">'+esc(tt(['ابدأ الآن بإعدادات مقترحة','Start now with suggested settings','Commencer avec les réglages suggérés']))+'</button>':(s==='who'?'<button class="w2-sec" data-wl="skip">'+esc(tt(['تخطَّ هذه الخطوة','Skip this step','Passer cette étape']))+'</button>':''));
    }
    var line=sayFor(s);
    if(hi){line=sub;sub=''}
    else if(s==='try'){var ts=tState();title=ts.res?tt(['نقطة بدايتك','Your starting point','Votre point de départ']):tt(tq()[ts.i].q)}
    c.className='wl-full';
    c.innerHTML='<div class="w2'+(LANG==='ar'?'':' w2-ltr')+' s-'+s+'" id="wl" role="dialog" aria-modal="true" aria-label="'+esc(tt(['رحلة البداية','Getting started','Pour commencer']))+'">'+topRow()+
      '<div class="w2-scroll" key="'+s+'">'+head(s,mood,title,line)+(sub?'<p class="w2-sub">'+esc(sub)+'</p>':'')+body+'</div><div class="w2-foot">'+foot+'</div></div>';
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
      var wasKid=isKid();
      var b=document.getElementById('wlin2'),v=b?b.value.trim():'';
      if(v===''){W.a.age=''}else{var g=obAge(v);if(!g){toast(tt(['اكتب عمرك بالأرقام (من 3 إلى 99)','Type your age in numbers (3 to 99)','Saisissez votre âge en chiffres (3 à 99)']));return false}W.a.age=g}
      if(wasKid!==isKid())delete W.a.startL;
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
      var t=tState();
      if(t.res){go('mins');return}
      if(t.sel==null)return;
      if(t.i<tq().length-1){t.i++;t.sel=null;render();return}
      if(!t.done){t.done=true;try{addXP(10)}catch(e){}}
      W.a.startL=startFor(t.streak);W.a.lvl=(t.ok>=2?'m':'b');t.res=true;render();return;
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
    if(!edit||W.a.startL){var sl=(W.a.startL&&W.a.startL!=='a1')?W.a.startL:'';if(sl!==(S.startL||'')){S.startL=sl;try{UO=null}catch(e){}}}
    try{if(window.nfPathForGoal&&!S.path&&!edit&&!S.startL){var pp=window.nfPathForGoal(W.a.goal);if(pp)S.path=pp}}catch(e){}
    S.welcomed=1;S.guided=1;S.toured=1;S.gs='';S.ws='';S.wa=null;
    if(!edit){
      if(!S.freeze&&!S.fgift){S.freeze=1;S.fgift=1}
    }
    try{save()}catch(e){}
    try{renderPage()}catch(e){}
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
      var pid=!S.startL&&window.nfPathNext&&window.nfPathNext();
      if(pid){setTimeout(function(){window.nfStartPathLesson(pid)},350);return}
      var l=nfNext();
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
      var v=o.dataset.wlOpt;if(/^\d+$/.test(v))v=+v;W.a[W.step]=v;if(W.step==='lvl')delete W.a.startL;
      document.querySelectorAll('[data-wl-opt]').forEach(function(b){var on=b===o;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
      var cta=document.querySelector('.w2-cta');if(cta)cta.disabled=false;
      if(W.step==='mins'){var z=document.getElementById('w2est');if(z){z.innerHTML=estHtml();fit()}}
      try{SND.tap&&SND.tap()}catch(x){}
      return;
    }
    var b=e.target.closest('[data-wl]');if(!b)return;
    var a=b.dataset.wl;
    if(a==='next')next();
    else if(a==='skiptry'){W.hist.pop();W.step='lvl';W.t=null;W.a.lvl=W.a.lvl||'b';delete W.a.startL;go('mins')}
    else if(a==='skip'){collect();var n=after(W.step);if(n==='save')commit(true);else go(n)}
    else if(a==='parent'){if(window.nfParentGate)window.nfParentGate(function(){var b=document.createElement('button');b.dataset.act='par-open';b.hidden=true;document.body.appendChild(b);window.__nfPass?window.__nfPass(function(){b.click()}):b.click();b.remove();var n=0,iv=setInterval(function(){n++;var l=document.getElementById('lesson');if(n>3&&(!l||l.hidden)||n>7200){clearInterval(iv);if(W.step==='parent'){if(S.ppin)go(after('parent'));else render()}}},400)},true)}
    else if(a==='quick'){collect();if(W.a.goal==null)W.a.goal='learn';if(W.a.lvl==null)W.a.lvl='b';if(W.a.mins==null)W.a.mins=10;go('build')}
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

})();
