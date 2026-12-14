# -*- coding: utf-8 -*-
"""دفعة 4ب: أدعية وأذكار (2) وإرشادات حياتية."""
from .base import e

E = []
A = E.append

_DUA = ['دعاء', 'الدعاء', 'ذكر', 'اذكار', 'اقول', 'يقال', 'ادعو', 'ادعيه', 'قول']

A(e('dua_hilal',
    ['ما دعاء رؤية الهلال', 'ماذا أقول عند رؤية الهلال', 'ما هو دعاء الهلال'],
    [['هلال', 'الهلال'], _DUA],
    'ثبت عن النبي ﷺ أنه كان إذا رأى الهلال دعا بهذا الدعاء:',
    'It is reported that when the Prophet ﷺ saw the new moon, he would make this supplication:',
    'Il est rapporté que lorsque le Prophète ﷺ voyait le nouveau croissant, il faisait cette invocation :',
    'TI',
    du=['اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْأَمْنِ وَالْإِيمَانِ، وَالسَّلَامَةِ وَالْإِسْلَامِ، رَبِّي وَرَبُّكَ اللَّهُ']))

A(e('dua_sleep',
    ['ما دعاء النوم', 'ما هي أذكار النوم', 'ماذا أقول قبل النوم'],
    [_DUA + ['اداب', 'سنن', 'ادب'], ['نوم', 'النوم', 'انام', 'ننام', 'اضطجع', 'فراش', 'الفراش', 'المنام', 'الاستيقاظ', 'استيقظ']],
    'من آداب النوم وأذكاره: أن يتوضأ وضوءه للصلاة، ويضطجع على شقّه الأيمن، وينفث في كفّيه فيقرأ الإخلاص والمعوذتين ويمسح بهما جسده، ويقرأ آية الكرسي (فلا يزال عليه من الله حافظ ولا يقربه شيطان حتى يصبح)، ثم يقول عند النوم، وعند الاستيقاظ:',
    'Among the etiquette and remembrances of sleep: making ablution as for prayer, lying on the right side, blowing into the cupped hands after reciting Surat al-Ikhlas and the two protection surahs and wiping the body with them, and reciting Ayat al-Kursi (a guardian from Allah will stay with you and Satan will not come near you until morning). Then say, when going to sleep and when waking up:',
    'Parmi les règles et invocations du sommeil : faire l’ablution comme pour la prière, se coucher sur le côté droit, souffler dans ses mains jointes après avoir récité la sourate al-Ikhlas et les deux sourates protectrices et s’en frotter le corps, et réciter le verset du Trône (un gardien d’Allah restera avec vous et le Diable ne s’approchera pas de vous jusqu’au matin). Puis dire, au moment de dormir et au réveil :',
    'BU',
    du=['بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ']))

A(e('dua_mosque',
    ['ما دعاء دخول المسجد', 'ماذا أقول عند الخروج من المسجد', 'ما هي آداب المسجد'],
    [_DUA + ['اداب', 'سنن', 'تحيه', 'ادب'], ['مسجد', 'المسجد', 'مساجد', 'المساجد', 'مسجدي']],
    'عند دخول المسجد يقدّم المسلم رجله اليمنى ويقول: «اللهم افتح لي أبواب رحمتك»، وعند الخروج يقدّم اليسرى ويقول: «اللهم إني أسألك من فضلك». ويصلّي ركعتين تحية المسجد قبل أن يجلس، قال ﷺ: «إذا دخل أحدكم المسجد فلا يجلس حتى يصلي ركعتين». ومن آداب المسجد: النظافة والطيب، والمشي بسكينة، وخفض الصوت، وترك البيع والشراء ورفع الصوت بالضالّة، وتجنب إيذاء المصلّين.',
    'When entering the mosque, a Muslim steps in with the right foot and says: “O Allah, open for me the doors of Your mercy”; when leaving, they step out with the left foot and say: “O Allah, I ask You of Your bounty.” Then pray two units as the greeting of the mosque before sitting; the Prophet ﷺ said: “When one of you enters the mosque, he should not sit until he has prayed two units.” Etiquette of the mosque: cleanliness and perfume, walking calmly, lowering the voice, not buying and selling or announcing lost items aloud, and avoiding disturbing the worshippers.',
    'En entrant à la mosquée, le musulman avance le pied droit et dit : « Ô Allah, ouvre-moi les portes de Ta miséricorde » ; en sortant, il avance le pied gauche et dit : « Ô Allah, je Te demande de Ta faveur. » Puis il prie deux unités en salutation à la mosquée avant de s’asseoir ; le Prophète ﷺ a dit : « Lorsque l’un de vous entre à la mosquée, qu’il ne s’assoie pas avant d’avoir prié deux unités. » Les règles de la mosquée : la propreté et le parfum, marcher calmement, baisser la voix, ne pas acheter ou vendre ni annoncer à voix haute un objet perdu, et éviter de déranger les fidèles.',
    ['رواه مسلم • متفق عليه', 'Narrated by Muslim • Agreed upon', 'Rapporté par Muslim • Rapporté par al-Boukhari et Muslim'],
    pri=6))

A(e('qiyam_layl',
    ['ما هو التهجد', 'كيف أقوم الليل', 'كم ركعة صلاة التهجد'],
    [['تهجد', 'التهجد', 'تهجدا', 'متهجد']],
    'التهجد هو صلاة النافلة بالليل بعد النوم، وقيام الليل أعمّ منه. قال تعالى: ﴿وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَّكَ﴾، وقال ﷺ: «أفضل الصلاة بعد الفريضة صلاة الليل». وتُصلّى مثنى مثنى (ركعتين ركعتين)، وأقلّها ركعتان، وأكثر ما ثبت عن النبي ﷺ إحدى عشرة ركعة غالبًا مع الوتر. وأفضل وقته الثلث الأخير من الليل حين ينزل ربنا إلى السماء الدنيا فيقول: «من يدعوني فأستجيب له؟». وللمبتدئ أن يبدأ بركعتين قبل الفجر ثم يزيد شيئًا فشيئًا، فالمداومة على القليل خير من الكثير المنقطع.',
    'Tahajjud is the voluntary night prayer performed after sleeping, while “qiyam al-layl” (standing in the night) is a broader term. Allah says: “And from part of the night, pray with it as an additional prayer for you,” and the Prophet ﷺ said: “The best prayer after the obligatory prayers is the night prayer.” It is prayed in pairs (two units at a time), the minimum is two units, and what is most often reported from the Prophet ﷺ is eleven units including Witr. The best time is the last third of the night, when our Lord descends to the lowest heaven and says: “Who is calling upon Me that I may answer him?” A beginner can start with two units before Fajr and increase gradually; a little done regularly is better than a lot done irregularly.',
    'Le tahajjud est la prière surérogatoire de nuit accomplie après le sommeil, tandis que le « qiyam al-layl » (la veille de nuit) est un terme plus large. Allah dit : « Et une partie de la nuit, prie-la comme prière supplémentaire pour toi », et le Prophète ﷺ a dit : « La meilleure prière après les prières obligatoires est la prière de nuit. » Elle se fait par deux unités, le minimum est de deux unités, et ce qui est le plus souvent rapporté du Prophète ﷺ est onze unités avec le Witr. Le meilleur moment est le dernier tiers de la nuit, lorsque notre Seigneur descend au ciel inférieur et dit : « Qui M’invoque afin que Je lui réponde ? » Le débutant peut commencer par deux unités avant l’aube puis augmenter progressivement ; peu mais régulier vaut mieux que beaucoup mais irrégulier.',
    ['القرآن الكريم، الإسراء 79 • رواه مسلم • متفق عليه', 'The Noble Quran, Al-Isra 79 • Narrated by Muslim • Agreed upon', 'Le Noble Coran, Al-Isra 79 • Rapporté par Muslim • Rapporté par al-Boukhari et Muslim'],
    fq=0, n=['رمضان', 'تراويح', 'التراويح'],
    x=['قيام (?:ال)?ليل', 'اقوم (?:ال)?ليل', 'نقوم (?:ال)?ليل', 'صلاه (?:ال)?ليل']))

A(e('suhur',
    ['ما فضل السحور', 'هل السحور واجب', 'متى وقت السحور'],
    [['سحور', 'السحور', 'تسحر', 'اتسحر', 'تسحروا', 'سحوري']],
    'السحور سنة مؤكدة وفيه بركة، قال ﷺ: «تسحّروا فإن في السحور بركة». ويحصل بما تيسّر ولو بتمرة أو جرعة ماء، ويُستحب تأخيره إلى قبيل الفجر، وكان بين سحور النبي ﷺ وقيامه إلى الصلاة قدر قراءة خمسين آية. ومن نام عن السحور فصيامه صحيح، لكنه فوّت فضلًا عظيمًا. وإذا أذّن الفجر وفي فمه طعام فليتمّه ولا يأكل بعده.',
    'Suhur (the pre-dawn meal) is a confirmed Sunnah and carries blessing. The Prophet ﷺ said: “Eat suhur, for in suhur there is blessing.” It is achieved with whatever is easy, even a date or a sip of water, and it is recommended to delay it until just before dawn; between the Prophet’s ﷺ suhur and his standing for prayer was about the time it takes to recite fifty verses. Whoever sleeps through suhur, their fast is still valid, but they have missed a great reward. If the call to Fajr is heard while there is food in the mouth, one finishes it and does not eat afterward.',
    'Le suhour (repas avant l’aube) est une sunna confirmée et porte une bénédiction. Le Prophète ﷺ a dit : « Prenez le suhour, car dans le suhour il y a une bénédiction. » On l’accomplit avec ce qui est facile, même une datte ou une gorgée d’eau, et il est recommandé de le retarder jusqu’à peu avant l’aube ; entre le suhour du Prophète ﷺ et son lever pour la prière, il y avait le temps de réciter cinquante versets. Celui qui s’endort et manque le suhour, son jeûne reste valide, mais il a manqué une grande récompense. Si l’appel de l’aube retentit alors qu’il a de la nourriture dans la bouche, il l’achève et ne mange plus ensuite.',
    'M'))

A(e('forgive_major_sins',
    ['هل يغفر الله الذنوب الكبيرة', 'هل يقبل الله توبتي بعد ذنب كبير', 'هل يغفر الله لي بعد أن عصيته'],
    [['يغفر', 'غفر', 'يقبل', 'تقبل', 'يسامح', 'غفران', 'يتوب'], ['ذنوب', 'الذنوب', 'ذنب', 'الذنب', 'كبائر', 'الكبائر', 'الكبيره', 'كبيره', 'عصيت', 'عصيته', 'عصيتك', 'معاصي', 'المعاصي', 'توبتي', 'التوبه', 'ذنوبي', 'الشرك']],
    'نعم، الله يغفر الذنوب جميعًا لمن تاب، مهما عظمت. قال تعالى: ﴿قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ﴾. وفي الحديث القدسي: «يا ابن آدم، لو أتيتني بقُراب الأرض خطايا ثم لقيتني لا تشرك بي شيئًا لأتيتك بقرابها مغفرة». وشروط التوبة: الإقلاع عن الذنب، والندم عليه، والعزم على عدم العودة، ورد الحقوق إلى أهلها إن كان الذنب متعلقًا بحقوق الناس. والشرك لا يُغفر لمن مات عليه دون توبة. فلا تيأس، وبادر بالتوبة اليوم.',
    'Yes, Allah forgives all sins for whoever repents, however great they are. Allah says: “Say: O My servants who have transgressed against themselves, do not despair of Allah’s mercy. Indeed Allah forgives all sins. He is the Forgiving, the Merciful.” In the hadith qudsi: “O son of Adam, if you came to Me with sins nearly as great as the earth and then met Me without associating anything with Me, I would come to you with nearly as much forgiveness.” The conditions of repentance: stopping the sin, regretting it, resolving not to return to it, and returning rights to their owners if the sin involved other people’s rights. Associating partners with Allah is not forgiven for someone who dies in that state without repenting. So do not despair, and hasten to repent today.',
    'Oui, Allah pardonne tous les péchés à celui qui se repent, aussi grands soient-ils. Allah dit : « Dis : Ô Mes serviteurs qui avez commis des excès à votre détriment, ne désespérez pas de la miséricorde d’Allah. Allah pardonne tous les péchés. C’est Lui le Pardonneur, le Miséricordieux. » Dans le hadith qudsi : « Ô fils d’Adam, si tu venais à Moi avec des péchés presque aussi grands que la terre, puis que tu Me rencontrais sans rien M’associer, Je viendrais à toi avec un pardon presque aussi grand. » Les conditions du repentir : cesser le péché, le regretter, se résoudre à ne pas y revenir, et rendre leurs droits à leurs titulaires si le péché concernait les droits d’autrui. L’association à Allah n’est pas pardonnée à celui qui meurt dans cet état sans s’être repenti. Ne désespérez donc pas et hâtez-vous de vous repentir aujourd’hui.',
    ['القرآن الكريم، الزمر 53 • رواه الترمذي', 'The Noble Quran, Az-Zumar 53 • Narrated by at-Tirmidhi', 'Le Noble Coran, Az-Zoumar 53 • Rapporté par at-Tirmidhi'],
    x=['ذنب كبير', 'ذنوب كبيره', 'ارتكبت (?:ذنب|معصيه)', 'فعلت ذنبا']))

A(e('dua_times',
    ['ما أفضل وقت للدعاء', 'متى يستجاب الدعاء', 'ما هي أوقات إجابة الدعاء'],
    [['وقت', 'اوقات', 'متي', 'افضل', 'احسن', 'ساعه', 'ساعات', 'اماكن'], ['دعاء', 'الدعاء', 'دعوه', 'استجابه', 'يستجاب', 'تستجاب', 'الاستجابه', 'دعائي', 'اجابه', 'الاجابه']],
    'من أوقات إجابة الدعاء: الثلث الأخير من الليل، وبين الأذان والإقامة، وفي السجود (قال ﷺ: «أقرب ما يكون العبد من ربه وهو ساجد فأكثروا الدعاء»)، وآخر ساعة من يوم الجمعة بعد العصر عند كثير من العلماء، ويوم عرفة، وعند فطر الصائم، وفي السفر، ودعوة المظلوم، ودعوة الوالد لولده. ومن آدابه: الإخلاص، وحسن الظن بالله، والإلحاح وعدم الاستعجال، والبدء بحمد الله والصلاة على النبي ﷺ، وطيب المطعم.',
    'Among the times when supplication is answered: the last third of the night, between the adhan and the iqamah, during prostration (the Prophet ﷺ said: “The closest a servant is to his Lord is when he is prostrating, so make many supplications”), the last hour of Friday after Asr according to many scholars, the day of Arafah, when the fasting person breaks the fast, while travelling, the supplication of the wronged, and a parent’s supplication for their child. Etiquette of supplication: sincerity, thinking well of Allah, persistence without impatience, beginning with praise of Allah and blessings on the Prophet ﷺ, and lawful earnings.',
    'Parmi les moments où l’invocation est exaucée : le dernier tiers de la nuit, entre l’appel à la prière et l’iqama, pendant la prosternation (le Prophète ﷺ a dit : « Le serviteur est au plus près de son Seigneur lorsqu’il est prosterné ; multipliez donc les invocations »), la dernière heure du vendredi après l’Asr selon de nombreux savants, le jour d’Arafa, lorsque le jeûneur rompt son jeûne, en voyage, l’invocation de l’opprimé et celle du père pour son enfant. Les règles de l’invocation : la sincérité, la bonne opinion d’Allah, la persévérance sans impatience, commencer par la louange d’Allah et les bénédictions sur le Prophète ﷺ, et la nourriture licite.',
    ['رواه مسلم • رواه أبو داود والترمذي', 'Narrated by Muslim • Narrated by Abu Dawud and at-Tirmidhi', 'Rapporté par Muslim • Rapporté par Abu Dawud et at-Tirmidhi'],
    n=['النهي', 'نهي']))

A(e('salah_count',
    ['كم صلاة في اليوم', 'كم عدد الصلوات المفروضة', 'كم صلاة نصلي في اليوم والليلة'],
    [['كم', 'عدد', 'كام', 'مره', 'مرات'], ['صلاه', 'صلوات', 'الصلوات', 'نصلي', 'اصلي', 'يصلي', 'تصلي']],
    'الصلوات المفروضة خمس في اليوم والليلة: الفجر، والظهر، والعصر، والمغرب، والعشاء، وهي الركن الثاني من أركان الإسلام. قال تعالى: ﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا﴾ (النساء 103).',
    'The obligatory prayers are five every day and night: Fajr, Dhuhr, Asr, Maghrib and Isha. They are the second pillar of Islam. Allah says: “Indeed, prayer has been decreed upon the believers at specified times” (An-Nisa 103).',
    'Les prières obligatoires sont au nombre de cinq par jour et par nuit : Fajr, Dhouhr, Asr, Maghrib et Icha. Elles sont le deuxième pilier de l’islam. Allah dit : « La prière est, pour les croyants, une prescription à temps déterminé » (An-Nisa 103).',
    ['القرآن الكريم، النساء 103', 'The Noble Quran, An-Nisa 103', 'Le Noble Coran, An-Nissa 103'],
    n=['ركعه', 'ركعات', 'سنه', 'سنن', 'نافله', 'وسطي', 'الوسطي', 'قضاء', 'اقضي', 'استغفار', 'ذكر', 'تسبيح', 'نسبح', 'بعد', 'سبح', 'نكبر', 'نحمد']))

A(e('istighfar_count',
    ['كم مرة أستغفر في اليوم', 'كم مرة يجب الاستغفار', 'كم عدد مرات الاستغفار'],
    [['كم', 'عدد', 'مره', 'مرات', 'كام'], ['استغفار', 'الاستغفار', 'استغفر', 'استغفره']],
    'ليس للاستغفار عدد محدد يجب الالتزام به، والإكثار منه سنّة. قال النبي ﷺ: «والله إني لأستغفر الله وأتوب إليه في اليوم أكثر من سبعين مرة».',
    'There is no fixed number of times you must seek forgiveness; doing it often is a sunnah. The Prophet ﷺ said: “By Allah, I seek Allah’s forgiveness and turn to Him in repentance more than seventy times a day.”',
    'Il n’existe aucun nombre fixe d’istighfar obligatoire ; en faire beaucoup est une sunna. Le Prophète ﷺ a dit : « Par Allah, je demande pardon à Allah et je reviens à Lui en repentir plus de soixante-dix fois par jour. »',
    ['رواه البخاري', 'Narrated by al-Bukhari', 'Rapporté par al-Boukhari'],
    ))

A(e('hijri_months',
    ['كم شهر في السنة الهجرية', 'ما هي الأشهر الهجرية', 'كم عدد الأشهر القمرية'],
    [['كم', 'عدد', 'ما', 'ماهي', 'اسماء', 'اشهر', 'ترتيب'], ['اشهر', 'الاشهر', 'شهر', 'الشهور', 'شهور']],
    'عدد الشهور اثنا عشر شهرًا، قال تعالى: ﴿إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ﴾ (التوبة 36). وهي: المحرّم، وصفر، وربيع الأول، وربيع الآخر، وجمادى الأولى، وجمادى الآخرة، ورجب، وشعبان، ورمضان، وشوال، وذو القعدة، وذو الحجة.',
    'The number of months is twelve. Allah says: “Indeed, the number of months with Allah is twelve months in the register of Allah” (At-Tawbah 36). They are: Muharram, Safar, Rabi al-Awwal, Rabi al-Thani, Jumada al-Ula, Jumada al-Akhirah, Rajab, Shaban, Ramadan, Shawwal, Dhu al-Qadah and Dhu al-Hijjah.',
    'Le nombre de mois est de douze. Allah dit : « Le nombre des mois auprès d’Allah est de douze mois dans le Livre d’Allah » (At-Tawba 36). Ce sont : Mouharram, Safar, Rabi al-Awwal, Rabi ath-Thani, Joumada al-Oula, Joumada ath-Thania, Rajab, Chaaban, Ramadan, Chawwal, Dhou al-Qida et Dhou al-Hijja.',
    ['القرآن الكريم، التوبة 36', 'The Noble Quran, At-Tawbah 36', 'Le Noble Coran, At-Tawba 36'],
    n=['هجره', 'حرم', 'حرام', 'رمضان كم', 'صيام']))
