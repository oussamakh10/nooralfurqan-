/* ===== ألعاب مصغّرة: 6 ألعاب تعليمية ===== */
(function(){
  const MG_LIST=[
    ['match','تطابق الأدلة','صِل كل دليل بما يناسبه'],
    ['order','رتّب الآية','أعد ترتيب كلمات الآية'],
    ['blank','أكمل الفراغ','اختر الكلمة الناقصة'],
    ['where','من أين الآية؟','حدّد السورة'],
    ['tf','صح أم خطأ','حسم سريع بالوقت'],
    ['race','سباق الحسنات','أسئلة تتسارع وثلاث فرص'],
    ['tafsir','تطابق التفسير','اختر المعنى الصحيح للآية'],
    ['who','من أنا؟','نبي أو صحابي من تلميحات']
  ];
  /* ترتيب محطات الرحلة (من الأسهل إلى الأصعب) */
  const JR=['match','blank','where','order','tafsir','tf','who','race'];
  const CH=[{g:[0,1,2],need:4,r:20},{g:[3,4,5],need:5,r:30},{g:[6,7],need:4,r:50}];
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  const KN={match:['تطابق الأدلة','Match the proofs','Associer les preuves'],order:['رتّب الآية','Order the verse','Remettre le verset'],blank:['أكمل الفراغ','Fill the blank','Compléter le blanc'],where:['من أين الآية؟','Which surah?','De quelle sourate ?'],tf:['صح أم خطأ','True or false','Vrai ou faux'],race:['سباق الحسنات','Good-deeds race','Course des bonnes actions'],tafsir:['تطابق التفسير','Match the meaning','Associer le sens'],who:['من أنا؟','Who am I?','Qui suis-je ?']};
  const KD={match:['صِل كل دليل بما يناسبه','Pair each proof with its topic','Associez chaque preuve à son thème'],order:['أعد ترتيب كلمات الآية','Put the words in order','Remettez les mots dans l’ordre'],blank:['اختر الكلمة الناقصة','Pick the missing word','Choisissez le mot manquant'],where:['حدّد السورة','Name the surah','Trouvez la sourate'],tf:['حسم سريع بالوقت','Quick, against the clock','Décidez vite, contre la montre'],race:['أسئلة تتسارع وثلاث فرص','Faster questions, three lives','Questions de plus en plus rapides, 3 vies'],tafsir:['اختر المعنى الصحيح للآية','Choose the verse’s meaning','Choisissez le sens du verset'],who:['نبي أو صحابي من تلميحات','A prophet or companion from clues','Un prophète ou compagnon d’après des indices']};
  function kn(k){return tt(KN[k])}
  function kd(k){return tt(KD[k])}
  /* من أنا؟ : [النوع، الاسم(ع،إ،ف)، تلميحات ع، إ، ف] */
  const WHO=[
    ['p',['آدم','Adam','Adam'],['أول البشر وأول الأنبياء','خلقه الله بيده وأسجد له الملائكة','أُسكن الجنة مع زوجه','أكل من الشجرة ثم تاب الله عليه'],['The first human and first prophet','Allah created him by His hand and the angels bowed to him','He lived in Paradise with his wife','He ate from the tree, then Allah accepted his repentance'],['Le premier être humain et premier prophète','Allah l’a créé de Sa main et les anges se sont prosternés devant lui','Il a vécu au Paradis avec son épouse','Il a mangé de l’arbre, puis Allah a accepté son repentir']],
    ['p',['نوح','Noah','Noé'],['بنى سفينة بأمر الله','لبث في قومه ألف سنة إلا خمسين عامًا','أُغرق قومه بالطوفان','من أولي العزم من الرسل'],['He built an ark by Allah’s command','He stayed among his people 950 years','His people were drowned in the Flood','One of the greatest messengers'],['Il a construit une arche sur ordre d’Allah','Il est resté 950 ans parmi son peuple','Son peuple fut noyé par le Déluge','L’un des plus grands messagers']],
    ['p',['إبراهيم','Abraham','Abraham'],['لقبه خليل الرحمن','ألقاه قومه في النار فكانت بردًا وسلامًا','حطّم أصنام قومه','رفع قواعد الكعبة مع ابنه إسماعيل'],['He is called the Friend of the Most Merciful','His people threw him in the fire and it became cool and safe','He broke his people’s idols','He raised the foundations of the Kaaba with his son Ishmael'],['Il est surnommé l’Ami du Tout-Miséricordieux','Son peuple l’a jeté au feu qui devint fraîcheur et paix','Il a brisé les idoles de son peuple','Il a élevé les fondations de la Kaaba avec son fils Ismaël']],
    ['p',['موسى','Moses','Moïse'],['من أكثر الأنبياء ذكرًا في القرآن','كلّمه الله تكليمًا','ألقته أمه في اليمّ','شقّ الله له البحر بعصاه'],['Among the most mentioned prophets in the Quran','Allah spoke to him directly','His mother placed him in the river','Allah split the sea for him with his staff'],['L’un des prophètes les plus cités dans le Coran','Allah lui a parlé directement','Sa mère l’a confié au fleuve','Allah a fendu la mer pour lui avec son bâton']],
    ['p',['عيسى','Jesus','Jésus'],['وُلد من غير أب','كلّم الناس في المهد','أُنزل عليه الإنجيل','رفعه الله إليه'],['He was born without a father','He spoke to people in the cradle','The Injil was revealed to him','Allah raised him up to Himself'],['Il est né sans père','Il a parlé aux gens dans le berceau','L’Évangile lui a été révélé','Allah l’a élevé auprès de Lui']],
    ['p',['يوسف','Joseph','Joseph'],['رأى أحد عشر كوكبًا ساجدة له','ألقاه إخوته في البئر','لبث في السجن سنين','تولّى خزائن مصر'],['He saw eleven stars bowing to him','His brothers threw him into the well','He spent years in prison','He was put in charge of Egypt’s storehouses'],['Il a vu onze étoiles se prosterner devant lui','Ses frères l’ont jeté dans le puits','Il a passé des années en prison','Il fut chargé des greniers d’Égypte']],
    ['p',['يونس','Jonah','Jonas'],['ذهب مغاضبًا','التقمه الحوت','نادى في الظلمات: لا إله إلا أنت سبحانك','لقبه ذو النون'],['He left in anger','The whale swallowed him','He called out in the darkness: there is no god but You, glory be to You','He is called the One of the Whale'],['Il est parti en colère','La baleine l’a avalé','Il a appelé dans les ténèbres : il n’y a de dieu que Toi, gloire à Toi','On l’appelle l’homme à la baleine']],
    ['p',['سليمان','Solomon','Salomon'],['سُخّرت له الريح','فهم منطق الطير','كلّم الهدهد','ورث الحكم عن أبيه داود'],['The wind was made to serve him','He understood the speech of birds','He spoke with the hoopoe','He inherited rule from his father David'],['Le vent fut mis à son service','Il comprenait le langage des oiseaux','Il a parlé à la huppe','Il a hérité du pouvoir de son père David']],
    ['p',['داود','David','David'],['قتل جالوت','آتاه الله الزبور','ألان الله له الحديد','كان أبًا لسليمان'],['He defeated Goliath','Allah gave him the Zabur','Allah softened iron for him','He was the father of Solomon'],['Il a vaincu Goliath','Allah lui a donné les Psaumes','Allah a assoupli le fer pour lui','Il était le père de Salomon']],
    ['p',['أيوب','Job','Job'],['يُضرب به المثل في الصبر','ابتُلي في جسده وماله','نادى ربه: أني مسّني الضر','كشف الله ضرّه ورزقه الخير'],['He is the example of patience','He was tested in his body and wealth','He called: affliction has touched me','Allah removed his harm and blessed him'],['Il est l’exemple de la patience','Il fut éprouvé dans son corps et ses biens','Il a invoqué : le mal m’a touché','Allah a levé son épreuve et l’a comblé']],
    ['c',['أبو بكر الصديق','Abu Bakr as-Siddiq','Abou Bakr as-Siddiq'],['رفيق النبي ﷺ في الهجرة وفي الغار','أول الخلفاء الراشدين','جُمع القرآن في عهده','لُقّب بالصدّيق'],['The Prophet’s ﷺ companion on the Hijra and in the cave','The first rightly guided caliph','The Quran was compiled in his time','He was named as-Siddiq'],['Compagnon du Prophète ﷺ durant l’Hégire et dans la grotte','Premier calife bien guidé','Le Coran a été compilé de son temps','Surnommé as-Siddiq']],
    ['c',['عمر بن الخطاب','Umar ibn al-Khattab','Omar ibn al-Khattab'],['لقبه الفاروق','ثاني الخلفاء الراشدين','فُتحت القدس في عهده','أسلم فعزّ الإسلام بإسلامه'],['His title was al-Faruq','The second rightly guided caliph','Jerusalem was opened in his time','Islam grew stronger when he accepted it'],['Surnommé al-Farouq','Deuxième calife bien guidé','Jérusalem fut ouverte de son temps','L’islam s’est fortifié par sa conversion']],
    ['c',['عثمان بن عفان','Uthman ibn Affan','Othmane ibn Affan'],['لقبه ذو النورين','جهّز جيش العسرة','جمع الناس على مصحف واحد','ثالث الخلفاء الراشدين'],['His title was Dhun-Nurayn','He equipped the army of hardship','He united people on one copy of the Quran','The third rightly guided caliph'],['Surnommé Dhoun-Nourayn','Il a équipé l’armée de la difficulté','Il a unifié les gens sur un seul exemplaire du Coran','Troisième calife bien guidé']],
    ['c',['علي بن أبي طالب','Ali ibn Abi Talib','Ali ibn Abi Talib'],['ابن عم النبي ﷺ','نام في فراش النبي ليلة الهجرة','زوج فاطمة رضي الله عنها','رابع الخلفاء الراشدين'],['The Prophet’s ﷺ cousin','He slept in the Prophet’s bed on the night of the Hijra','Husband of Fatima, may Allah be pleased with her','The fourth rightly guided caliph'],['Cousin du Prophète ﷺ','Il a dormi dans le lit du Prophète la nuit de l’Hégire','Époux de Fatima, qu’Allah l’agrée','Quatrième calife bien guidé']],
    ['c',['بلال بن رباح','Bilal ibn Rabah','Bilal ibn Rabah'],['حبشي الأصل','صبر على التعذيب وهو يقول: أحدٌ أحد','أول من أذّن في الإسلام','مؤذّن النبي ﷺ'],['Of Abyssinian origin','He endured torture saying: One, One','The first to call the adhan in Islam','The Prophet’s ﷺ muezzin'],['D’origine abyssine','Il a enduré la torture en disant : Unique, Unique','Premier à avoir appelé à la prière en islam','Muezzin du Prophète ﷺ']],
    ['c',['خالد بن الوليد','Khalid ibn al-Walid','Khalid ibn al-Walid'],['أسلم قبل فتح مكة','قاد الجيوش في الشام والعراق','شارك في معركة اليرموك','لقبه سيف الله المسلول'],['He accepted Islam before the conquest of Makkah','He led armies in Syria and Iraq','He took part in the Battle of Yarmouk','His title was the Drawn Sword of Allah'],['Il s’est converti avant la conquête de La Mecque','Il a mené des armées en Syrie et en Irak','Il a participé à la bataille du Yarmouk','Surnommé l’Épée dégainée d’Allah']],
    ['c',['حمزة بن عبد المطلب','Hamza ibn Abd al-Muttalib','Hamza ibn Abd al-Muttalib'],['عمّ النبي ﷺ','لقبه أسد الله','أسلم فقوّى الله به المسلمين','استُشهد في غزوة أُحد'],['The Prophet’s ﷺ uncle','His title was the Lion of Allah','He accepted Islam and Muslims grew stronger','He was martyred at the Battle of Uhud'],['Oncle du Prophète ﷺ','Surnommé le Lion d’Allah','Sa conversion a fortifié les musulmans','Il est tombé en martyr à Ouhoud']],
    ['p',['هود','Hud','Houd'],['أُرسل إلى قوم عاد','كانوا أصحاب قوة وبنيان عظيم','أُهلكوا بريح صرصر عاتية','سُمّيت سورة في القرآن باسمه'],['He was sent to the people of Aad','They were strong and great builders','They were destroyed by a fierce wind','A surah of the Quran is named after him'],['Il fut envoyé au peuple de Aad','Ils étaient puissants et grands bâtisseurs','Ils furent détruits par un vent violent','Une sourate du Coran porte son nom']],
    ['p',['صالح','Salih','Salih'],['أُرسل إلى قوم ثمود','جاءهم بناقة آيةً من الله','عقروا الناقة','أخذتهم الصيحة فأصبحوا في ديارهم جاثمين'],['He was sent to the people of Thamud','He brought them a she-camel as a sign from Allah','They slaughtered the she-camel','The cry seized them and they lay lifeless in their homes'],['Il fut envoyé au peuple de Thamoud','Il leur apporta une chamelle comme signe d’Allah','Ils tuèrent la chamelle','Le cri les saisit et ils gisaient dans leurs demeures']],
    ['p',['لوط','Lot','Loth'],['أُرسل إلى قوم يأتون الفاحشة','دعاهم إلى تقوى الله فلم يستجيبوا','نجّاه الله وأهله إلا امرأته','أمطر الله على قومه حجارة'],['He was sent to a people who committed indecency','He called them to fear Allah but they refused','Allah saved him and his family except his wife','Allah rained stones upon his people'],['Il fut envoyé à un peuple qui commettait l’indécence','Il les appela à craindre Allah mais ils refusèrent','Allah le sauva avec sa famille sauf son épouse','Allah fit pleuvoir des pierres sur son peuple']],
    ['p',['زكريا','Zachariah','Zacharie'],['نادى ربه نداءً خفيًّا','كبرت سنّه وكانت امرأته عاقرًا','رزقه الله ولدًا اسمه يحيى','كفل مريم'],['He called upon his Lord in secret','He was old and his wife was barren','Allah gave him a son named Yahya','He took care of Maryam'],['Il invoqua son Seigneur en secret','Il était âgé et son épouse stérile','Allah lui donna un fils nommé Yahya','Il prit Maryam en charge']],
    ['p',['يعقوب','Jacob','Jacob'],['أبو يوسف','ابيضّت عيناه من الحزن','قال: فصبرٌ جميل','هو إسرائيل'],['He was the father of Joseph','His eyes turned white from grief','He said: beautiful patience','He is Israel'],['Il était le père de Joseph','Ses yeux blanchirent de chagrin','Il dit : patience belle','Il est Israël']],
    ['p',['إسماعيل','Ishmael','Ismaël'],['ابن إبراهيم عليه السلام','وصفه الله بأنه صادق الوعد','نبع ماء زمزم عند موضعه مع أمه هاجر','شارك أباه في رفع قواعد الكعبة'],['The son of Abraham','Allah described him as true to his promise','The spring of Zamzam flowed near him and his mother Hajar','He helped his father raise the Kaaba’s foundations'],['Le fils d’Abraham','Allah l’a décrit comme fidèle à sa promesse','La source de Zamzam jaillit près de lui et de sa mère Hajar','Il aida son père à élever les fondations de la Kaaba']],
    ['c',['أبو هريرة','Abu Hurayrah','Abou Houraira'],['أكثر الصحابة رواية للحديث','لازم النبي ﷺ ملازمة شديدة','كُنّي بهرّة صغيرة كان يحملها','من أهل الصُّفّة'],['The companion who narrated the most hadith','He stayed very close to the Prophet ﷺ','His nickname refers to a kitten he carried','He was one of the People of the Suffa'],['Le compagnon qui a le plus rapporté de hadiths','Il est resté très proche du Prophète ﷺ','Son surnom évoque un chaton qu’il portait','Il faisait partie des gens de la Souffa']],
    ['c',['عائشة','Aisha','Aïcha'],['أم المؤمنين','ابنة أبي بكر الصديق','فقيهة روت كثيرًا من الحديث','توفي النبي ﷺ في بيتها'],['A Mother of the Believers','Daughter of Abu Bakr as-Siddiq','A scholar who narrated many hadiths','The Prophet ﷺ passed away in her home'],['Mère des croyants','Fille d’Abou Bakr as-Siddiq','Savante qui a rapporté de nombreux hadiths','Le Prophète ﷺ est décédé chez elle']],
    ['c',['سعد بن أبي وقاص','Sad ibn Abi Waqqas','Saad ibn Abi Waqqas'],['أول من رمى بسهم في سبيل الله','أحد العشرة المبشرين بالجنة','قاد المسلمين في معركة القادسية','اشتُهر بإجابة الدعاء'],['The first to shoot an arrow for Allah’s cause','One of the ten promised Paradise','He led the Muslims at the Battle of al-Qadisiyyah','Known for having his prayers answered'],['Le premier à avoir tiré une flèche dans le sentier d’Allah','L’un des dix promis au Paradis','Il commanda les musulmans à la bataille d’al-Qadisiyya','Connu pour ses invocations exaucées']],
    ['c',['مصعب بن عمير','Musab ibn Umayr','Moussab ibn Oumaïr'],['أول سفير في الإسلام','أرسله النبي ﷺ إلى المدينة يعلّم الناس','ترك نعيم الدنيا لأجل الإسلام','استُشهد في غزوة أُحد'],['The first ambassador in Islam','The Prophet ﷺ sent him to Madinah to teach people','He left a life of comfort for Islam','He was martyred at Uhud'],['Le premier ambassadeur de l’islam','Le Prophète ﷺ l’envoya à Médine enseigner les gens','Il a quitté une vie aisée pour l’islam','Il est tombé en martyr à Ouhoud']]
  ];

  const HAD=[
    ['«إنما الأعمال بالنيات»','النية'],
    ['«الدين النصيحة»','النصيحة'],
    ['«فليقل خيرًا أو ليصمت»','حفظ اللسان'],
    ['«لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه»','الأخوّة'],
    ['«الطهور شطر الإيمان»','الطهارة'],
    ['«بُني الإسلام على خمس»','أركان الإسلام'],
    ['«تبسمك في وجه أخيك صدقة»','الصدقة'],
    ['«خيركم من تعلّم القرآن وعلّمه»','فضل القرآن'],
    ['«الحياء من الإيمان»','الحياء'],
    ['«المسلم من سلم المسلمون من لسانه ويده»','صفة المسلم']
  ];
  const TFB=[
    ['عدد أركان الإسلام خمسة',1,'بُني الإسلام على خمس.'],
    ['عدد أركان الإيمان ستة',1,'الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر.'],
    ['الصلوات المفروضة في اليوم والليلة خمس',1,'الفجر والظهر والعصر والمغرب والعشاء.'],
    ['صيام رمضان من أركان الإسلام',1,'هو الركن الرابع.'],
    ['الحج واجب على كل مسلم في كل عام',0,'يجب مرة واحدة في العمر لمن استطاع.'],
    ['الزكاة تُصرف في ثمانية أصناف',1,'ذكرها الله في سورة التوبة.'],
    ['سورة الفاتحة تُسمّى أم الكتاب',1,'ومن أسمائها السبع المثاني.'],
    ['سورة الإخلاص تبدأ بـ «تبّت يدا»',0,'تلك سورة المسد، وسورة الإخلاص تبدأ بـ «قل هو الله أحد».'],
    ['عدد سور القرآن 114 سورة',1,'أولها الفاتحة وآخرها الناس.'],
    ['أطول سورة في القرآن هي البقرة',1,'وعدد آياتها 286.'],
    ['أقصر سورة في القرآن هي الكوثر',1,'وآياتها ثلاث.'],
    ['نزل القرآن أول مرة في شهر شعبان',0,'نزل في رمضان، في ليلة القدر.'],
    ['أول ما نزل من القرآن «اقرأ باسم ربك الذي خلق»',1,'من سورة العلق.'],
    ['الوضوء يبطله خروج شيء من السبيلين',1,'وهو من نواقض الوضوء.'],
    ['المغرب ثلاث ركعات',1,'والفجر ركعتان.'],
    ['صلاة الظهر خمس ركعات',0,'الظهر أربع ركعات.'],
    ['الفجر أربع ركعات',0,'الفجر ركعتان.'],
    ['الكعبة المشرّفة في المدينة المنورة',0,'في مكة المكرمة.'],
    ['المسجد النبوي في المدينة المنورة',1,'بناه النبي ﷺ بعد الهجرة.'],
    ['هاجر النبي ﷺ من مكة إلى المدينة',1,'وهي الهجرة النبوية.'],
    ['أبو بكر الصديق هو أول الخلفاء الراشدين',1,'ثم عمر ثم عثمان ثم علي رضي الله عنهم.'],
    ['الملك الموكّل بالوحي هو جبريل عليه السلام',1,'وهو الروح الأمين.'],
    ['نبي الله موسى عليه السلام أُرسل بالإنجيل',0,'الإنجيل لعيسى، وموسى أُنزلت عليه التوراة.'],
    ['أُنزلت الزبور على داود عليه السلام',1,'وهو من الكتب المنزلة.'],
    ['الحجر الأسود في الكعبة',1,'يبدأ منه الطواف.'],
    ['الأذان يُرفع لإعلام دخول وقت الصلاة',1,'وهو من شعائر الإسلام.'],
    ['صلاة الجمعة تُصلّى ركعتين بعد خطبتين',1,'تُصلّى في وقت الظهر يوم الجمعة.'],
    ['ليلة القدر خير من ألف شهر',1,'كما في سورة القدر.'],
    ['يجوز الأكل في نهار رمضان لغير عذر',0,'الصيام فرض على المسلم القادر المقيم.'],
    ['الصدقة تُطفئ الخطيئة كما يُطفئ الماء النار',1,'جاء في الحديث الشريف.']
  ];
  let M=null,QQ=null,TP=null;
  /* تقدّم الرحلة: نجوم كل لعبة وصناديق المكافآت */
  const FLAME='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2c1 4-3 6-3 10a4 4 0 0 0 8 0c0-2-1-3-1-5 3 2 5 5 5 8a9 9 0 0 1-18 0c0-5 4-7 5-10 .6 1 1.500 1.500 2 3 .7-1.800.6-4.500 2-6z" fill="currentColor"/></svg>';
  function mgp(k){S.mgp=S.mgp||{};return S.mgp[k]||(S.mgp[k]={s:0,n:0})}
  function starsOf(k,ok,total){
    if(k==='race')return ok>=10?3:ok>=6?2:ok>=3?1:0;
    const r=ok/Math.max(1,total);return r>=.9?3:r>=.6?2:r>=.3?1:0;
  }
  function chestHave(c){return c.g.reduce(function(a,i){return a+mgp(JR[i]).s},0)}
  function dailyKind(){return JR[Math.floor(new Date(today()).getTime()/864e5)%JR.length]}
  function dailyDone(){return S.mgd===today()}
  function hit(){M.st=(M.st||0)+1;M.bs=Math.max(M.bs||0,M.st);if(M.st===3||M.st===5||M.st===8){try{tone(660,0,.12,'sine',.1);tone(880,.1,.16,'sine',.1);buzz&&buzz(20)}catch(e){}}}
  function miss(){M.st=0;try{buzz&&buzz(35)}catch(e){}}
  window.MGS=function(){return M};
  window.MGTFB=TFB;
  function rnd(n){return Math.floor(Math.random()*n)}
  function words(v){return String(v).split(' ').filter(Boolean)}
  /* فهرس الآيات المتفرّدة (لتفادي آيات مكرّرة بين سور) */
  let UNIQ=null;
  function uniq(){
    if(UNIQ)return UNIQ;
    const c={};
    QQ.v.forEach(function(vs){vs.forEach(function(t){c[t]=(c[t]||0)+1})});
    UNIQ=c;return c;
  }
  function randVerse(minS,maxS,minW,maxW){
    const u=uniq();
    for(let g=0;g<400;g++){
      const s=minS+rnd(maxS-minS+1),vs=QQ.v[s-1],a=rnd(vs.length),w=words(vs[a]);
      if(w.length>=minW&&w.length<=maxW&&u[vs[a]]===1)return {s:s,a:a,w:w,t:vs[a]};
    }
    return null;
  }
  function pct15(ok,total){return Math.max(0,Math.round(15*ok/Math.max(1,total)))}
  function open(kind){
    loadQ().then(function(q){
      QQ=q;
      try{clearT()}catch(e){}
      M={kind:kind,i:0,ok:0,bad:0,total:0,lock:false,timer:0,state:'play'};
      openOverlay();
      M.st=0;M.bs=0;
      if(kind==='tafsir'){loadTF(tfKey()).then(function(){if(M&&M.kind==='tafsir')startTafsir()}).catch(function(){M=null;closeOverlay();toast(tt(['تعذّر تحميل التفسير','Could not load the tafsir','Impossible de charger le tafsir']))});return}
      ({match:startMatch,order:startOrder,blank:startBlank,where:startWhere,tf:startTF,race:startRace,who:startWho})[kind]();
    }).catch(function(){toast('تعذّر تحميل المصحف')});
  }
  function frame(inner,prog,extra){
    $('#lesson').innerHTML='<div class="ltop mgtop"><button class="xbtn" data-mg="quit" aria-label="خروج">'+IC.x+'</button><div class="bar'+(M.kind==='tf'||M.kind==='race'?' tm':'')+'" role="progressbar"><i id="mgbar" style="width:'+prog+'%"></i></div>'+(extra||'')+(M.st>=2?'<div class="chip mgcb" key="'+M.st+'"><span class="fl">'+FLAME+'</span><span>×'+N(M.st)+'</span></div>':'')+'</div><div class="lmain mgmain">'+inner+'</div>';
  }
  function say(mood){return '<div class="say" style="margin:0"><div class="mas">'+hoopoe(mood||'happy',56)+'</div></div>'}
  function clearT(){if(M&&M.timer){clearInterval(M.timer);M.timer=0}}
  function finish(title){
    clearT();
    const k=M.kind,tot=M.total||M.rounds||1;
    let pts=k==='race'?Math.min(30,M.ok*2):pct15(M.ok,tot);
    if((M.bs||0)>=5&&k!=='match')pts+=2;
    const st=starsOf(k,M.ok,tot),pr=mgp(k),old=pr.s;pr.n++;if(st>pr.s)pr.s=st;
    let dbl=false;
    if(k===dailyKind()&&!dailyDone()&&st>=1){dbl=true;pts*=2;S.mgd=today()}
    addXP(pts);
    const opened=[];S.mgc=S.mgc||{};
    CH.forEach(function(c,i){if(!S.mgc[i]&&chestHave(c)>=c.need){S.mgc[i]=1;addXP(c.r);opened.push(c.r)}});
    S.games=(S.games||0)+1;act('game');save();
    st>=1?SND.win():SND.lose();
    const stars='<div class="fsr" aria-label="'+N(st)+'/3">'+[0,1,2].map(function(i){return '<i class="'+(i<st?'on':'')+'" style="--n:'+i+'">★</i>'}).join('')+'</div>';
    const nx=JR[JR.indexOf(k)+1];
    const pills=(st>old&&st>0?'<span class="mgpill rec">'+(old===0?tt(['نجمة جديدة في هذه المحطة','New star on this station','Nouvelle étoile à cette étape']):tt(['رقم قياسي جديد','New personal best','Nouveau record']))+'</span>':'')+(dbl?'<span class="mgpill">'+tt(['لعبة اليوم: النقاط ×2','Game of the day: points ×2','Jeu du jour : points ×2'])+'</span>':'')+
      ((M.bs||0)>=3?'<span class="mgpill">'+tt(['أفضل تتابع','Best streak','Meilleure série'])+' ×'+N(M.bs)+'</span>':'')+
      opened.map(function(r){return '<span class="mgpill">'+tt(['فتحتَ صندوقًا','You opened a chest','Vous avez ouvert un coffre'])+' +'+N(r)+'</span>'}).join('');
    $('#lesson').innerHTML='<div class="lmain"><div class="center"><div class="mas">'+hoopoe(st>=1?'cheer':'sad',130)+'</div><h2>'+title+'</h2>'+stars+'<div class="statr"><div class="stat"><b>'+N(M.ok)+(k==='race'?'':'/'+N(tot))+'</b><span>'+(k==='who'?tt(['نقاط','Points','Points']):'إجابات صحيحة')+'</span></div><div class="stat"><b>+'+N(pts)+'</b><span>نقاط الحساب</span></div></div><div style="margin-top:10px">'+pills+'</div></div></div>'+
      '<div class="lfoot"><div class="in" style="display:grid;gap:10px">'+(nx&&st>=1?'<button class="btn" data-mg="open:'+nx+'">'+tt(['المحطة التالية','Next station','Étape suivante'])+': '+kn(nx)+'</button><div class="mgduo"><button class="btn ghost" data-mg="again">'+tt(['العب مرة أخرى','Play again','Rejouer'])+'</button><button class="btn ghost" data-mg="share">'+tt(['شارك','Share','Partager'])+'</button></div>':'<div class="mgduo"><button class="btn" data-mg="again">'+tt(['العب مرة أخرى','Play again','Rejouer'])+'</button><button class="btn ghost" data-mg="share">'+tt(['شارك','Share','Partager'])+'</button></div>')+'<button class="btn ghost" data-mg="quit">العودة إلى الألعاب</button></div></div>';
    M.share=kn(k)+' '+'★'.repeat(st)+'☆'.repeat(3-st)+' · '+tt(['نور الفرقان','Nur al-Furqan','Nour al-Furqan']);
    try{confetti()}catch(e){}
    M.state='done';
  }
  function next(delay,fn){const g=M;M.lock=true;setTimeout(function(){if(M&&M===g&&M.state==='play'){M.lock=false;fn()}},delay)}
  function optBtns(opts,done,sel,corr){
    return '<div class="opts">'+opts.map(function(o,i){
      let c='';if(done){if(i===corr)c=' right';else if(i===sel)c=' wrong'}
      return '<button class="opt'+c+'" data-mg="o:'+i+'"'+(done?' disabled':'')+'><span class="k">'+N(i+1)+'</span><span>'+o+'</span></button>'}).join('')+'</div>';
  }

  /* 1) تطابق الأدلة */
  function startMatch(){
    M.total=5;M.pairs=[];
    if(Math.random()<.5){
      const used=[];let g=0;
      while(M.pairs.length<5&&g++<80){
        const s=78+rnd(37),v=randVerse(s,s,3,7);
        if(!v||used.includes(s)||M.pairs.some(function(p){return p[0]===v.t}))continue;
        used.push(s);M.pairs.push(['﴿'+v.t+'﴾','سورة '+SN[s-1]]);
      }
    }
    if(M.pairs.length<5)M.pairs=shuffle(HAD).slice(0,5);
    M.L=shuffle(M.pairs.map(function(p,i){return {i:i,t:p[0]}}));
    M.R=shuffle(M.pairs.map(function(p,i){return {i:i,t:p[1]}}));
    M.sel=-1;M.done={};M.mis=0;
    renderMatch();
  }
  function renderMatch(){
    const n=Object.keys(M.done).length;
    const col=function(arr,side){return '<div class="mgcol">'+arr.map(function(x){
      const d=M.done[x.i],s=(side==='l'&&M.sel===x.i);
      return '<button class="mgm'+(d?' ok':'')+(s?' on':'')+'" data-mg="m:'+side+':'+x.i+'"'+(d?' disabled':'')+'>'+x.t+'</button>'}).join('')+'</div>'};
    frame('<h2 class="qtext">صِل كل دليل بما يناسبه</h2>'+say(M.mood)+'<div class="mgcols">'+col(M.L,'l')+col(M.R,'r')+'</div><p class="muted" style="text-align:center">أخطأت '+N(M.mis)+' مرة</p>',Math.round(n/5*100));
  }
  function tapMatch(side,i){
    if(M.lock||M.done[i])return;
    if(side==='l'){M.sel=(M.sel===i)?-1:i;SND.tap();return renderMatch()}
    if(M.sel<0){toast('اختر الدليل أولًا');return}
    if(M.sel===i){M.done[i]=1;M.sel=-1;M.mood='happy';SND.correct();if(Object.keys(M.done).length===5){M.ok=Math.max(0,5-M.mis);renderMatch();setTimeout(function(){finish('أحسنت!')},500);return}}
    else{M.mis++;M.mood='sad';SND.wrong();M.sel=-1}
    renderMatch();
  }

  /* 2) رتّب الآية */
  function startOrder(){M.rounds=6;M.total=6;M.i=0;nextOrder()}
  function nextOrder(){
    if(M.i>=M.rounds)return finish('انتهت الجولة!');
    const v=randVerse(78,114,4,7);if(!v){toast('تعذّر إيجاد آية');return finish('انتهت الجولة')}
    M.v=v;M.pos=0;M.hit=true;M.chips=shuffle(v.w.map(function(w,i){return {w:w,i:i}}));M.placed=[];
    renderOrder();
  }
  function renderOrder(){
    const bad=M.bad;M.bad=0;
    const placed=M.placed.map(function(i){return '<span class="chipw ok">'+M.v.w[i]+'</span>'}).join('');
    const chips=M.chips.map(function(c){const used=M.placed.includes(c.i);return '<button class="chipw'+(used?' used':'')+'" data-mg="c:'+c.i+'"'+(used?' disabled':'')+'>'+c.w+'</button>'}).join('');
    frame('<h2 class="qtext">رتّب كلمات الآية<small class="muted" style="display:block;font-size:.8rem">من سورة '+SN[M.v.s-1]+'</small></h2>'+say(M.mood)+'<div class="mgans'+(bad?' bad':'')+'">'+(placed||'<span class="muted">اضغط الكلمات بالترتيب</span>')+'</div><div class="mgchips">'+chips+'</div>'+(M.pos<M.v.w.length?'<button class="btn ghost sm" data-mg="hint">'+tt(['تلميح: أظهر الكلمة التالية','Hint: show the next word','Indice : montrer le mot suivant'])+'</button>':''),Math.round(M.i/M.rounds*100),'<div class="chip"><span>'+N(M.i+1)+'/'+N(M.rounds)+'</span></div>');
  }
  function hintOrder(){
    if(M.lock||M.pos>=M.v.w.length)return;M.hit=false;miss();
    const el=document.querySelector('[data-mg="c:'+M.pos+'"]');if(el){el.classList.add('mgpulse');SND.tap()}
  }
  function tapChip(i){
    if(M.lock)return;
    if(i===M.pos){M.placed.push(i);M.pos++;M.mood='happy';SND.tap();
      if(M.pos===M.v.w.length){if(M.hit){M.ok++;hit()}else miss();SND.correct();renderOrder();M.i++;return next(900,nextOrder)}}
    else{M.hit=false;miss();M.bad=1;M.mood='sad';SND.wrong();toast('ليست الكلمة التالية')}
    renderOrder();
  }

  /* 3) أكمل الفراغ */
  function startBlank(){M.rounds=8;M.total=8;M.i=0;nextBlank()}
  function nextBlank(){
    if(M.i>=M.rounds)return finish('انتهت الجولة!');
    const v=randVerse(50,114,5,11);if(!v)return finish('انتهت الجولة');
    const cand=[];v.w.forEach(function(w,i){if(i>0&&i<v.w.length-1&&w.length>=3)cand.push(i)});
    if(!cand.length)return nextBlank();
    const k=pick(cand),c=v.w[k],ws=[];
    QQ.v[v.s-1].forEach(function(t){words(t).forEach(function(x){if(x!==c&&x.length>=3&&!ws.includes(x))ws.push(x)})});
    const w3=shuffle(ws).slice(0,3);if(w3.length<3)return nextBlank();
    M.v=v;M.k=k;M.c=c;M.opts=shuffle([c].concat(w3));M.sel=-1;M.hint=false;M.answered=false;
    renderBlank();
  }
  function renderBlank(){
    const sh=M.v.w.map(function(w,i){return i===M.k?'<span class="blk">____</span>':w}).join(' ');
    const corr=M.opts.indexOf(M.c);
    frame('<h2 class="qtext">أكمل الآية<small class="muted" style="display:block;font-size:.8rem">من سورة '+SN[M.v.s-1]+'</small></h2>'+say(M.mood)+'<div class="mgverse">﴿ '+sh+' ﴾</div>'+optBtns(M.opts,M.answered,M.sel,corr)+
      (M.answered?'':'<button class="btn ghost sm" data-mg="hint"'+(M.hint?' disabled':'')+'>تلميح: احذف خيارًا</button>'),Math.round(M.i/M.rounds*100),'<div class="chip"><span>'+N(M.i+1)+'/'+N(M.rounds)+'</span></div>');
  }
  function answerBlank(i){
    if(M.lock||M.answered)return;
    M.answered=true;M.sel=i;const ok=M.opts[i]===M.c;
    if(ok){M.ok++;M.mood='happy';SND.correct();hit()}else{M.mood='sad';SND.wrong();miss()}
    renderBlank();M.i++;next(1100,nextBlank);
  }
  function hintBlank(){
    if(M.hint||M.answered)return;M.hint=true;
    const wrong=M.opts.map(function(o,i){return i}).filter(function(i){return M.opts[i]!==M.c});
    const rm=pick(wrong);M.opts[rm]='—';renderBlank();
  }

  /* 4) من أين الآية؟ */
  function startWhere(){M.rounds=8;M.total=8;M.i=0;nextWhere()}
  function nextWhere(){
    if(M.i>=M.rounds)return finish('انتهت الجولة!');
    const v=randVerse(50,114,4,10);if(!v)return finish('انتهت الجولة');
    const s=[v.s];let g=0;while(s.length<4&&g++<60){const x=50+rnd(65);if(!s.includes(x))s.push(x)}
    M.v=v;M.opts=shuffle(s.map(function(x){return 'سورة '+SN[x-1]}));M.c='سورة '+SN[v.s-1];M.sel=-1;M.answered=false;
    renderWhere();
  }
  function renderWhere(){
    frame('<h2 class="qtext">من أي سورة هذه الآية؟</h2>'+say(M.mood)+'<div class="mgverse">﴿ '+M.v.t+' ﴾</div>'+optBtns(M.opts,M.answered,M.sel,M.opts.indexOf(M.c))+(M.answered?'<p class="muted" style="text-align:center">'+M.c+'، الآية رقم '+N(M.v.a+1)+'</p>':''),Math.round(M.i/M.rounds*100),'<div class="chip"><span>'+N(M.i+1)+'/'+N(M.rounds)+'</span></div>');
  }
  function answerWhere(i){
    if(M.lock||M.answered)return;
    M.answered=true;M.sel=i;const ok=M.opts[i]===M.c;
    if(ok){M.ok++;M.mood='happy';SND.correct();hit()}else{M.mood='sad';SND.wrong();miss()}
    renderWhere();M.i++;next(1500,nextWhere);
  }

  /* 5) صح أم خطأ */
  function startTF(){M.rounds=10;M.total=10;M.i=0;M.qs=shuffle(TFB).slice(0,10);nextTF()}
  function nextTF(){
    if(M.i>=M.rounds)return finish('انتهت الجولة!');
    M.cur=M.qs[M.i];M.answered=false;M.sel=-1;M.t0=Date.now();M.left=8;
    renderTF();clearT();
    M.timer=setInterval(function(){
      M.left=Math.max(0,8-(Date.now()-M.t0)/1000);
      const b=$('#mgbar');if(b)b.style.width=(M.left/8*100)+'%';
      if(M.left<=0){clearT();answerTF(-1)}
    },100);
  }
  function renderTF(){
    const q=M.cur,a=M.answered;
    frame('<h2 class="qtext">'+q[0]+'</h2>'+say(M.mood)+'<div class="mgtf"><button class="opt'+(a&&q[1]===1?' right':'')+(a&&M.sel===1&&q[1]!==1?' wrong':'')+'" data-mg="t:1"'+(a?' disabled':'')+'>صح</button><button class="opt'+(a&&q[1]===0?' right':'')+(a&&M.sel===0&&q[1]!==0?' wrong':'')+'" data-mg="t:0"'+(a?' disabled':'')+'>خطأ</button></div>'+(a?'<p class="mgnote">'+esc(q[2])+'</p>':''),100,'<div class="chip"><span>'+N(M.i+1)+'/'+N(M.rounds)+'</span></div>');
    const b=$('#mgbar');if(b)b.style.width=(M.left/8*100)+'%';
  }
  function answerTF(v){
    if(M.answered)return;clearT();M.answered=true;M.sel=v;
    if(v===M.cur[1]){M.ok++;M.mood='happy';SND.correct();hit()}else{M.mood='sad';SND.wrong();miss()}
    renderTF();M.i++;next(1500,nextTF);
  }

  /* 6) سباق الحسنات */
  function startRace(){
    const pool=[];
    Object.keys(B).forEach(function(f){if(f==='order')return;Object.keys(B[f]).forEach(function(l){(B[f][l]||[]).forEach(function(x){pool.push(mkG(f,l,x))})})});
    M.pool=shuffle(pool);M.i=0;M.lives=3;M.dur=15;M.total=0;nextRace();
  }
  function nextRace(){
    if(M.lives<=0||M.i>=M.pool.length)return finish('انتهى السباق!');
    const q=prepG(M.pool[M.i]);M.cur=q;M.answered=false;M.sel=-1;M.t0=Date.now();M.left=M.dur;
    renderRace();clearT();
    M.timer=setInterval(function(){
      M.left=Math.max(0,M.dur-(Date.now()-M.t0)/1000);
      const b=$('#mgbar');if(b)b.style.width=(M.left/M.dur*100)+'%';
      const s=$('#mgsec');if(s)s.textContent=N(Math.ceil(M.left));
      if(M.left<=0){clearT();answerRace(-1)}
    },100);
  }
  function renderRace(){
    const q=M.cur,a=M.answered;
    let hearts='';for(let i=0;i<3;i++)hearts+='<span class="mgh'+(i<M.lives?'':' off')+'">'+IC.gem+'</span>';
    frame('<div class="gmeta"><span class="pill"><span id="mgsec">'+N(Math.ceil(M.left))+'</span> ثانية</span><span class="pill">'+N(M.ok)+' صحيحة</span><span class="pill mgls">'+hearts+'</span></div><h2 class="qtext">'+q.q+'</h2>'+say(M.mood)+optBtns(q.opts,a,M.sel,q.opts.indexOf(q.c)),100);
    const b=$('#mgbar');if(b)b.style.width=(M.left/M.dur*100)+'%';
  }
  function answerRace(i){
    if(M.answered)return;clearT();M.answered=true;M.sel=i;M.total++;
    const q=M.cur;
    if(i>=0&&q.opts[i]===q.c){M.ok++;M.mood='happy';SND.correct();hit();M.dur=Math.max(6,M.dur-.5)}
    else{M.lives--;M.mood='sad';SND.wrong();miss()}
    renderRace();M.i++;next(1100,nextRace);
  }


  /* 7) تطابق التفسير (العربية: الميسر، غيرها: ترجمة Pickthall) */
  function tfKey(){return LANG==='ar'?'muy':'en'}
  function cleanT(t){if(!t)return'';const i=t.indexOf('[التفسير]');if(i>=0)t=t.slice(i+9);return String(t).replace(/\s+/g,' ').trim()}
  function buildTP(){
    if(TP&&TP.k===tfKey())return TP.l;
    const T=TF[tfKey()],u=uniq(),l=[];
    for(let s=67;s<=114;s++){
      const arr=T&&T[s-1],vs=QQ.v[s-1];if(!arr)continue;
      const c={};arr.forEach(function(x,i){x=cleanT(x);c[x]=(c[x]||0)+1});
      arr.forEach(function(x,i){
        x=cleanT(x);const w=words(vs[i]||'').length;
        if(c[x]===1&&x.length>=22&&x.length<=(LANG==='ar'?200:170)&&w>=3&&w<=14&&u[vs[i]]===1)l.push({s:s,a:i,v:vs[i],t:x});
      });
    }
    TP={k:tfKey(),l:l};return l;
  }
  function startTafsir(){M.rounds=6;M.total=6;M.i=0;M.used={};nextTafsir()}
  function nextTafsir(){
    if(M.i>=M.rounds)return finish('انتهت الجولة!');
    const pool=buildTP();if(pool.length<10){toast(tt(['لا تتوفر بيانات كافية','Not enough data','Données insuffisantes']));return finish('انتهت الجولة')}
    let it,g=0;do{it=pick(pool)}while(M.used[it.s+':'+it.a]&&g++<50);
    M.used[it.s+':'+it.a]=1;
    const ds=shuffle(pool.filter(function(x){return x.s!==it.s})).slice(0,60).sort(function(a,b){return Math.abs(a.t.length-it.t.length)-Math.abs(b.t.length-it.t.length)}).slice(0,3);
    M.v=it;M.opts=shuffle([it.t].concat(ds.map(function(x){return x.t})));M.c=it.t;M.sel=-1;M.answered=false;
    renderTafsir();
  }
  function renderTafsir(){
    const sub=LANG==='ar'?'التفسير الميسر':(LANG==='fr'?'Traduction anglaise (Pickthall)':'Pickthall translation');
    frame('<h2 class="qtext">'+tt(['ما معنى هذه الآية؟','What does this verse mean?','Que signifie ce verset ?'])+'<small class="muted" style="display:block;font-size:.8rem">'+sub+'</small></h2>'+say(M.mood)+'<div class="mgverse">﴿ '+M.v.v+' ﴾</div><div class="mgtafs">'+optBtns(M.opts,M.answered,M.sel,M.opts.indexOf(M.c))+'</div>'+(M.answered?'<p class="muted" style="text-align:center">'+tt(['سورة','Surah','Sourate'])+' '+(LANG==='ar'?SN[M.v.s-1]:SN[M.v.s-1])+' · '+N(M.v.a+1)+'</p>':''),Math.round(M.i/M.rounds*100),'<div class="chip"><span>'+N(M.i+1)+'/'+N(M.rounds)+'</span></div>');
  }
  function answerTafsir(i){
    if(M.lock||M.answered)return;
    M.answered=true;M.sel=i;
    if(M.opts[i]===M.c){M.ok++;M.mood='happy';SND.correct();hit()}else{M.mood='sad';SND.wrong();miss()}
    renderTafsir();M.i++;next(2000,nextTafsir);
  }

  /* 8) من أنا؟ */
  function startWho(){M.rounds=6;M.total=18;M.i=0;M.sc=0;M.qs=shuffle(WHO).slice(0,6);nextWho()}
  function nextWho(){
    if(M.i>=M.rounds){M.ok=M.sc;return finish('انتهت الجولة!')}
    const q=M.qs[M.i];
    const ds=shuffle(WHO.filter(function(x){return x!==q&&x[0]===q[0]})).slice(0,3);
    M.cur=q;M.hn=1;M.answered=false;M.sel=-1;
    M.opts=shuffle([q].concat(ds));M.ci=M.opts.indexOf(q);
    renderWho();
  }
  function whoVal(){return [3,2,1,1][M.hn-1]}
  function renderWho(){
    const q=M.cur,L=LANG==='fr'?4:(LANG==='en'?3:2);
    let li='';for(let k=0;k<4;k++){if(k<M.hn||M.answered)li+='<li><b>'+N(k+1)+'</b>'+q[L][k]+'</li>'}
    if(!M.answered&&M.hn<4)li+='<li class="lk">'+new Array(5-M.hn).join('؟ ')+'</li>';
    frame('<h2 class="qtext">'+tt(['من أنا؟','Who am I?','Qui suis-je ?'])+'<small class="muted" style="display:block;font-size:.8rem">'+(q[0]==='p'?tt(['أنا نبي من أنبياء الله','I am a prophet of Allah','Je suis un prophète d’Allah']):tt(['أنا صحابي جليل','I am a noble companion','Je suis un noble compagnon']))+'</small></h2><ul class="whn">'+li+'</ul>'+
      (M.answered?'':'<p class="whv">'+tt(['قيمة السؤال الآن','This question is worth','Valeur de la question'])+' ★ ×'+N(whoVal())+'</p>')+
      '<div class="opts">'+M.opts.map(function(o,i){let c='';if(M.answered){if(i===M.ci)c=' right';else if(i===M.sel)c=' wrong'}return '<button class="opt'+c+'" data-mg="o:'+i+'"'+(M.answered?' disabled':'')+'><span class="k">'+N(i+1)+'</span><span>'+tt(o[1])+'</span></button>'}).join('')+'</div>'+
      (M.answered?'':'<button class="btn ghost sm" data-mg="hint"'+(M.hn>=4?' disabled':'')+'>'+tt(['تلميح آخر (تقلّ القيمة)','Another clue (worth less)','Un autre indice (vaut moins)'])+'</button>'),Math.round(M.i/M.rounds*100),'<div class="chip"><span>'+N(M.i+1)+'/'+N(M.rounds)+'</span></div>');
  }
  function moreWho(){if(M.answered||M.hn>=4)return;M.hn++;SND.tap();renderWho()}
  function answerWho(i){
    if(M.lock||M.answered)return;
    M.answered=true;M.sel=i;
    if(i===M.ci){M.sc+=whoVal();M.mood='happy';SND.correct();hit()}else{M.mood='sad';SND.wrong();miss()}
    renderWho();M.i++;next(1900,nextWho);
  }

  /* ---- ربط الأحداث ---- */
  document.addEventListener('click',function(e){
    const b=e.target.closest('[data-mg]');if(!b)return;
    const v=b.getAttribute('data-mg'),p=v.split(':');
    if(v.indexOf('open:')===0){e.stopPropagation();return open(p[1])}
    if(!M)return;
    e.stopPropagation();
    if(v==='quit'){clearT();const k=M.kind;M=null;closeOverlay();return}
    if(v==='again'){const k=M.kind;clearT();return open(k)}
    if(v==='share'){const t=M.share||'';if(navigator.share){navigator.share({text:t}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){toast(tt(['تم النسخ','Copied','Copié']))}).catch(function(){})}return}
    if(v==='hint')return M.kind==='order'?hintOrder():M.kind==='who'?moreWho():hintBlank();
    if(p[0]==='o'){const i=+p[1];return M.kind==='blank'?answerBlank(i):M.kind==='where'?answerWhere(i):M.kind==='tafsir'?answerTafsir(i):M.kind==='who'?answerWho(i):answerRace(i)}
    if(p[0]==='t')return answerTF(+p[1]);
    if(p[0]==='c')return tapChip(+p[1]);
    if(p[0]==='m')return tapMatch(p[1],+p[2]);
  },true);


  /* خريطة الرحلة + لعبة اليوم */
  const JC={match:'#2A7F73',blank:'#4A8FB5',where:'#8E6BB0',order:'#C77D4E',tafsir:'#3C9A6E',tf:'#B5527A',who:'#C49A2A',race:'#D0604A'};
  const CHEST='<svg viewBox="0 0 48 40" width="46" height="38" aria-hidden="true"><rect x="4" y="17" width="40" height="21" rx="5" fill="currentColor" opacity=".85"/><path d="M4 19a20 15 0 0 1 40 0z" fill="currentColor"/><rect x="21" y="19" width="6" height="9" rx="2" fill="#fff" opacity=".9"/></svg>';
  function starsHTML(n){let h='';for(let i=0;i<3;i++)h+='<i class="'+(i<n?'on':'')+'">★</i>';return h}
  function dailyHTML(){
    const dk=dailyKind(),dd=dailyDone();
    return '<section class="jdaily'+(dd?' done':'')+'"><div><span class="jdt">'+tt(['لعبة اليوم','Game of the day','Jeu du jour'])+'</span><b>'+kn(dk)+'</b><small>'+(dd?tt(['أنجزتها اليوم، عُد غدًا للعبة جديدة','Done today, come back tomorrow','Terminé aujourd’hui, revenez demain']):tt(['نقاط مضاعفة ×2 عند أول فوز اليوم','Points ×2 on your first win today','Points ×2 dès la première réussite du jour']))+'</small></div><button class="btn" data-mg="open:'+dk+'">'+(dd?tt(['العب ثانيةً','Play again','Rejouer']):tt(['ابدأ','Start','Commencer']))+'</button></section>';
  }
  function journeyHTML(){
    const dk=dailyKind(),dd=dailyDone();let total=0,cur=-1;

    JR.forEach(function(k,i){const s=mgp(k).s;total+=s;if(cur<0&&s===0)cur=i});
    let h='<h3 class="gh3">'+tt(['رحلة الألعاب','Games journey','Parcours des jeux'])+''+(total?'<span class="jtot">★ '+N(total)+'/'+N(JR.length*3)+'</span>':'')+'</h3><div class="jr">';
    JR.forEach(function(k,i){
      const pr=mgp(k);
      h+='<button class="jn s'+pr.s+(i===cur?' cur':'')+'" style="--c:'+JC[k]+'" data-mg="open:'+k+'"><span class="jc">'+N(i+1)+'</span><span class="jt"><b>'+kn(k)+'</b><small>'+kd(k)+'</small><em aria-label="'+N(pr.s)+'/3">'+starsHTML(pr.s)+'</em></span>'+(k===dk&&!dd?'<u class="jbad">×2</u>':'')+'</button>';
      CH.forEach(function(c,ci){
        if(c.g[c.g.length-1]!==i)return;
        const got=S.mgc&&S.mgc[ci],have=chestHave(c),rdy=have>=c.need;
        h+='<div class="jch'+(got?' got':rdy?' rdy':'')+'"><span class="jcs">'+CHEST+'</span><span>'+(got?tt(['صندوق مفتوح','Chest opened','Coffre ouvert'])+' · +'+N(c.r):tt(['اجمع','Collect','Récoltez'])+' ★ '+N(Math.min(have,c.need))+'/'+N(c.need)+' → +'+N(c.r))+'</span></div>';
      });
    });
    return h+'</div>';
  }
  (function(){
    const st=document.createElement('style');st.id='mg44css';
    st.textContent='.jdaily{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 20px;padding:16px;border-radius:22px;background:linear-gradient(135deg,#FFF3D1,#FBE3A5);color:#5A4410;border:2px solid #E6C468}.jdaily b{display:block;font:800 1.2rem var(--display)}.jdaily small{display:block;margin-top:2px;font:600 .85rem/1.5 var(--text)}.jdt{font:700 .78rem var(--text);opacity:.8}.jdaily>div{flex:1;min-width:0}.jdaily .btn{flex:none;width:auto!important;min-width:96px;min-height:48px;padding:0 20px}.jdaily.done{background:linear-gradient(135deg,#E6F4EF,#D2EBE3);border-color:#8CC9BA;color:#1F5148}'+
    '#page .gh h3.gh3 .jtot{float:inline-end;font:800 .9rem var(--text);color:#B8860B}'+
    '.jr{position:relative;padding:4px 0 8px}.jr:before{content:"";position:absolute;inset-block:14px;inset-inline-start:26px;border-inline-start:4px dotted rgba(42,127,115,.78)}'+
    '.jn{position:relative;display:flex;align-items:center;gap:14px;width:100%;margin:0 0 14px;padding:0;background:none;border:0;text-align:start;color:inherit;cursor:pointer;font:inherit}'+
    '.jn .jc{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;font:800 1.2rem var(--display);background:var(--surface,#fff);border:4px solid #2A7F73;color:#1F5148;box-shadow:0 4px 0 rgba(31,95,85,.3);z-index:1}'+
    '.jn.s1 .jc,.jn.s2 .jc{background:#2A7F73;color:#fff}.jn.s3 .jc{background:#E3B341;border-color:#C48F1E;color:#4A3508}'+
    '.jn .jt{flex:1;min-width:0;padding:10px 14px;border-radius:18px;background:var(--surface,#fff);border:2px solid rgba(42,127,115,.61);box-shadow:0 3px 0 rgba(42,127,115,.2)}'+
    '.jn:active .jt{transform:translateY(2px);box-shadow:none}.jt b{display:block;font:800 1.02rem var(--display)}.jt small{display:block;font:600 .8rem/1.5 var(--text);opacity:.8}'+
    '.jt em{display:block;margin-top:2px;font-style:normal;letter-spacing:2px;line-height:1}.jt em i{font-style:normal;color:#CBD1D3}.jt em i.on{color:#D8A93B}'+
    '.jn.cur .jc{animation:jpulse 1.8s ease-in-out infinite}@keyframes jpulse{0%,100%{box-shadow:0 0 0 0 rgba(42,127,115,.45)}50%{box-shadow:0 0 0 10px rgba(42,127,115,0)}}'+
    '.jbad{position:absolute;inset-inline-end:10px;top:-8px;padding:2px 10px;border-radius:99px;background:#E3B341;color:#4A3508;font:800 .8rem var(--text);text-decoration:none}'+
    '.jch{position:relative;display:flex;align-items:center;gap:14px;margin:0 0 14px;color:#B9BFC2;z-index:1}.jcs{flex:none;display:grid;place-items:center;width:56px;background:var(--bg,#fff);padding:4px 0}.jch>span:last-child{font:700 .85rem var(--text);color:#6B7B78}.jch.rdy{color:#D8A93B}.jch.got{color:#2A7F73}'+
    '.fsr{display:flex;justify-content:center;gap:8px;margin:4px 0}.fsr i{font-style:normal;font-size:2.8rem;line-height:1;color:#D3D8DA}.fsr i.on{color:#E3B341;animation:fpop .5s cubic-bezier(.3,1.6,.5,1) both;animation-delay:calc(var(--n)*.25s)}@keyframes fpop{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}'+
    '.mgpill{display:inline-block;margin:6px 4px 0;padding:6px 12px;border-radius:99px;font:700 .85rem var(--text);background:#FFF3D1;color:#5A4410}.mgcb{background:#FFE9A8!important;color:#5A4410!important}'+
    '.mgpulse{outline:3px solid #E3B341;animation:jpulse 1s 3}.mgtafs .opt span:last-child{font:600 .92rem/1.8 var(--text);text-align:start}'+
    '.whn{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:8px}.whn li{padding:10px 14px;border-radius:16px;background:var(--surface,#fff);border:2px solid rgba(42,127,115,.61);font:700 .98rem/1.7 var(--text)}.whn li.lk{opacity:.45;border-style:dashed;text-align:center}.whn li b{color:#2A7F73;margin-inline-end:8px}.whv{text-align:center;margin:0 0 8px;font:700 .8rem var(--text);opacity:.8}'+
    '.jn .jc{border-color:var(--c)!important;color:var(--c)}.jn.s1 .jc,.jn.s2 .jc{background:var(--c)!important;color:#fff}.jn .jt{border-color:color-mix(in srgb,var(--c) 35%,transparent);box-shadow:0 3px 0 color-mix(in srgb,var(--c) 25%,transparent)}.jn.s3 .jc{background:#E3B341!important;border-color:#C48F1E!important;color:#4A3508}'+
    '.jch.rdy .jcs svg{animation:jshake 1.2s ease-in-out infinite}@keyframes jshake{0%,100%{transform:rotate(0)}20%{transform:rotate(-8deg)}40%{transform:rotate(8deg)}60%{transform:rotate(-5deg)}}'+
    '#page .gh .gbig.gbig{margin:8px 0 14px!important;padding:14px 18px 50px!important}#page .gh .gbig.gbig small{display:none}#page .gh .gbig.gbig .gbi svg,#page .gh .gbig.gbig .gbi img{max-height:44px;width:auto}'+
    '#page .gh .ghh{margin-bottom:6px}'+
    '.opt.right{animation:mgpop .45s cubic-bezier(.3,1.5,.5,1)}.opt.wrong{animation:mgshake .4s}@keyframes mgpop{0%{transform:scale(1)}50%{transform:scale(1.04)}100%{transform:scale(1)}}@keyframes mgshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}'+
    '.mgans.bad{animation:mgshake .4s}.mgm.ok{animation:mgpop .45s}.mgcb{display:inline-flex;align-items:center;gap:4px;animation:mgpop .5s}.mgcb .fl{display:grid;color:#E0702A}'+
    '.lmain.mgmain>.qtext{animation:mgin .35s ease-out}@keyframes mgin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
    '.mgduo{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lfoot .mgduo .btn{min-height:48px}.mgpill.rec{background:#DDF2EA;color:#1F5148;font-weight:800}'+
    '@media (prefers-reduced-motion:reduce){.jn.cur .jc,.mgpulse,.fsr i.on,.jch.rdy .jcs svg,.opt.right,.opt.wrong,.mgans.bad,.mgm.ok,.mgcb,.lmain.mgmain>.qtext{animation:none!important}}';
    document.head.appendChild(st);
  })();

  /* بطاقات الألعاب في صفحة الألعاب */
  const _pp=pagePlay;
  pagePlay=function(){
    _pp();
    const pg=$('#page');if(!pg)return;
    const form=pg.firstElementChild;
    const hd=document.createElement('section');hd.className='sec gh';hd.style.marginTop='14px';
    hd.innerHTML='<div class="ghh"><div class="mas">'+hoopoe('happy',72)+'</div><div><h2>الألعاب</h2><p class="muted">اختر لعبة وابدأ فورًا</p></div></div><div class="orn" aria-hidden="true"><i></i><b>۞</b><i></i></div>'+dailyHTML()+
      '<button class="gbig" data-act="duel-open"><span class="gbt"><b>تحدَّ الهدهد</b><small>بمستويات سهل ومتوسط وصعب، دون إنترنت</small></span><span class="gbi">'+hoopoe('cheer',56)+'</span></button>'+
      '<div class="gsm"><button data-act="duel-open"><b>مع صديق</b><small>غرفة برمز</small></button><button data-act="gblitz"><b>60 ثانية</b><small>سباق الوقت</small></button><button data-act="gfr"><b>أصدقاء</b><small>جهاز واحد</small></button></div>'+
      '<div class="orn" aria-hidden="true"><i></i><b>۞</b><i></i></div>'+journeyHTML()+
      '<div class="orn" aria-hidden="true"><i></i><b>۞</b><i></i></div><button class="btn ghost gcu" data-act="gcust" aria-expanded="'+(!!GS.cust)+'">اختبار مخصّص: الميدان والمستوى والعدد '+(GS.cust?'▴':'▾')+'</button>';
    if(form&&form.tagName==='SECTION'){
      if(GS.cust){const t=form.querySelector('h2');if(t)t.remove();form.style.marginTop='8px';pg.insertBefore(hd,form)}
      else{form.remove();pg.appendChild(hd)}
    }else pg.insertBefore(hd,pg.firstChild);
  };
})();
