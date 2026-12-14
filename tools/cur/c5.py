# -*- coding: utf-8 -*-
"""دفعة 5: تصحيحات من مسح أسئلة شائعة (أجوبة كانت تخرج عن السؤال)."""
from .base import e

E = []


def A(id, tests, groups, ar, en, fr, s='نور الفرقان', n=None, x=None):
    E.append(e(id, tests, groups, ar, en, fr, s, n=n, x=x, pri=2))


Q = lambda a, b, c: [a, b, c]

A('wudu_fard', ['كم عدد فروض الوضوء', 'ما هي فروض الوضوء', 'ما هي فرائض الوضوء'],
  [['فروض', 'فرائض', 'اركان', 'عدد'], ['وضوء', 'الوضوء']],
  'الفرائض المنصوص عليها في آية الوضوء أربع: غسل الوجه، وغسل اليدين إلى المرفقين، ومسح الرأس، وغسل الرجلين إلى الكعبين. ويزيد الجمهور النية والترتيب والموالاة. قال تعالى: ﴿فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾ (المائدة 6).',
  'The obligations named in the verse of wudu are four: washing the face, washing the arms up to the elbows, wiping the head, and washing the feet up to the ankles. Most scholars add intention, order and continuity. Allah says: “wash your faces and your forearms to the elbows, wipe your heads, and wash your feet to the ankles” (Al-Ma’idah 6).',
  'Les obligations citées dans le verset des ablutions sont au nombre de quatre : laver le visage, laver les bras jusqu’aux coudes, essuyer la tête et laver les pieds jusqu’aux chevilles. La majorité des savants ajoutent l’intention, l’ordre et la continuité. Allah dit : « lavez vos visages et vos avant-bras jusqu’aux coudes, essuyez-vous la tête et lavez-vous les pieds jusqu’aux chevilles » (Al-Ma’ida 6).',
  ['القرآن الكريم، المائدة 6', 'The Noble Quran, Al-Ma’idah 6', 'Le Noble Coran, Al-Ma’ida 6'])

A('wudu_def', ['ما هو الوضوء', 'ما معنى الوضوء', 'عرّف الوضوء'],
  [['ما', 'معني', 'تعريف', 'عرف'], ['وضوء', 'الوضوء']],
  'الوضوء طهارة بالماء تكون بغسل أعضاء مخصوصة هي الوجه واليدان والرجلان ومسح الرأس، ويُشترط لصحة الصلاة. وهو من أسباب تكفير الخطايا.',
  'Wudu is purification with water by washing specific limbs: the face, the arms and the feet, and wiping the head. It is required for the prayer to be valid.',
  'Les ablutions (woudou) sont une purification par l’eau : on lave le visage, les bras et les pieds et on essuie la tête. Elles sont nécessaires pour la validité de la prière.',
  n=['فروض', 'فرائض', 'نواقض', 'سنن', 'كيف', 'حكم'])

A('salah_wajibat', ['ما هي واجبات الصلاة', 'ما هي واجبات الصلاة عند الحنابلة'],
  [['واجبات', 'واجب'], ['صلاه', 'الصلاه']],
  'الواجبات عند الحنابلة (وتُجبر بسجود السهو إن تُركت سهوًا): التكبيرات غير تكبيرة الإحرام، وقول «سمع الله لمن حمده» للإمام والمنفرد، وقول «ربنا ولك الحمد»، وقول «سبحان ربي العظيم» في الركوع و«سبحان ربي الأعلى» في السجود، وقول «رب اغفر لي» بين السجدتين، والتشهد الأول والجلوس له. وللمذاهب الأخرى تفصيل مختلف في الأركان والواجبات.',
  'According to the Hanbalis the obligatory acts (compensated by a prostration of forgetfulness if forgotten) are: the takbirs other than the opening one, saying “Sami’ Allahu liman hamidah”, saying “Rabbana wa lakal-hamd”, “Subhana Rabbiyal-Azim” in bowing and “Subhana Rabbiyal-A’la” in prostration, “Rabbighfir li” between the two prostrations, and the first tashahhud with its sitting. Other schools classify pillars and obligations differently.',
  'Selon les hanbalites, les actes obligatoires (rattrapés par la prosternation d’oubli) sont : les takbirs autres que celui d’ouverture, « Sami’ Allahou liman hamidah », « Rabbana wa lakal-hamd », « Soubhana Rabbiyal-Azim » à l’inclinaison, « Soubhana Rabbiyal-A’la » à la prosternation, « Rabbighfir li » entre les deux prosternations, et le premier tachahhoud avec l’assise. Les autres écoles classent différemment piliers et obligations.',
  n=['وقت', 'نواقض'])

A('first_prophet', ['من هو أول نبي', 'من هو أول الأنبياء', 'من هو أول رسول'],
  [['اول'], ['نبي', 'الانبياء', 'رسول', 'الرسل']],
  'أول الأنبياء آدم عليه السلام، وأول رسول أُرسل إلى أهل الأرض نوح عليه السلام. وأعلم الله أن الأنبياء كثيرون منهم من قصّ علينا ومنهم من لم يقصص.',
  'The first prophet was Adam, peace be upon him, and the first messenger sent to the people of the earth was Noah, peace be upon him.',
  'Le premier prophète est Adam, paix sur lui, et le premier messager envoyé aux habitants de la terre est Noé, paix sur lui.',
  n=['ايمن', 'صدق', 'شهيد', 'مؤذن', 'سوره', 'نزل', 'خليفه', 'وحي', 'اسلم', 'امراه', 'قتل'])

A('last_prophet', ['من هو آخر نبي', 'من هو خاتم الأنبياء', 'من هو آخر رسول'],
  [['اخر', 'خاتم'], ['نبي', 'الانبياء', 'رسول', 'الرسل']],
  'آخر الأنبياء والمرسلين محمد ﷺ. قال تعالى: ﴿مَّا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِّن رِّجَالِكُمْ وَلَٰكِن رَّسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ﴾ (الأحزاب 40).',
  'The last of the prophets and messengers is Muhammad ﷺ. Allah says: “Muhammad is not the father of any of your men, but the Messenger of Allah and the seal of the prophets” (Al-Ahzab 40).',
  'Le dernier des prophètes et des messagers est Muhammad ﷺ. Allah dit : « Muhammad n’est le père d’aucun de vos hommes, mais le Messager d’Allah et le sceau des prophètes » (Al-Ahzab 40).',
  ['القرآن الكريم، الأحزاب 40', 'The Noble Quran, Al-Ahzab 40', 'Le Noble Coran, Al-Ahzab 40'],
  n=['ايام', 'يوم', 'سوره', 'كلام', 'وصيه'])

A('abu_anbiya', ['من هو أبو الأنبياء', 'من أبو الأنبياء'],
  [['ابو', 'اب'], ['الانبياء', 'الأنبياء']],
  'يُلقَّب إبراهيم عليه السلام بـ«أبي الأنبياء» لأن كثيرًا من الأنبياء جاؤوا من ذريته، ومنهم إسماعيل وإسحاق ويعقوب ومحمد ﷺ. أما آدم عليه السلام فهو أبو البشر.',
  'Ibrahim (Abraham), peace be upon him, is called “the father of the prophets” because many prophets came from his descendants, including Ismail, Ishaq, Yaqub and Muhammad ﷺ. Adam, peace be upon him, is the father of mankind.',
  'Ibrahim (Abraham), paix sur lui, est appelé « le père des prophètes » car de nombreux prophètes sont issus de sa descendance, dont Ismaël, Isaac, Jacob et Muhammad ﷺ. Adam, paix sur lui, est le père de l’humanité.')

A('khalilullah', ['من هو خليل الله', 'من هو خليل الرحمن'],
  [['خليل'], ['الله', 'الرحمن']],
  'خليل الله هو إبراهيم عليه السلام. قال تعالى: ﴿وَاتَّخَذَ اللَّهُ إِبْرَاهِيمَ خَلِيلًا﴾ (النساء 125).',
  'The Friend of Allah (Khalilullah) is Ibrahim (Abraham), peace be upon him. Allah says: “And Allah took Abraham as an intimate friend” (An-Nisa 125).',
  'L’ami intime d’Allah (Khalilou Allah) est Ibrahim (Abraham), paix sur lui. Allah dit : « Allah a pris Abraham pour ami intime » (An-Nissa 125).',
  ['القرآن الكريم، النساء 125', 'The Noble Quran, An-Nisa 125', 'Le Noble Coran, An-Nissa 125'])

A('prophet_age', ['كم عمر النبي عندما توفي', 'كم عاش النبي', 'كم كان عمر النبي عند وفاته'],
  [['كم'], ['عمر', 'عاش', 'سنه', 'سنين'], ['نبي', 'رسول', 'محمد'], ['توفي', 'وفاه', 'مات', 'عاش', 'وفاته']],
  'توفي النبي ﷺ وهو ابن ثلاث وستين سنة على أشهر الأقوال وأصحّها، وهو ما ثبت في الصحيحين.',
  'The Prophet ﷺ died at the age of sixty-three according to the most well-known and sound report, as confirmed in the two Sahihs.',
  'Le Prophète ﷺ est mort à l’âge de soixante-trois ans selon le récit le plus connu et le plus authentique, rapporté dans les deux Sahih.',
  'M')

A('makkah_years', ['كم سنة دعا النبي في مكة', 'كم بقي النبي في مكة', 'كم مدة الدعوة في مكة'],
  [['كم'], ['سنه', 'سنين', 'مده', 'بقي', 'مكث'], ['مكه'], ['نبي', 'رسول', 'دعا', 'دعوه']],
  'مكث النبي ﷺ في مكة بعد البعثة نحو ثلاث عشرة سنة يدعو إلى التوحيد، ثم هاجر إلى المدينة.',
  'After the first revelation the Prophet ﷺ stayed in Makkah about thirteen years calling to the oneness of Allah, then migrated to Madinah.',
  'Après la première révélation, le Prophète ﷺ est resté à La Mecque environ treize ans à appeler à l’unicité d’Allah, puis a émigré à Médine.')

A('makki_count', ['كم عدد السور المكية', 'كم سورة مكية', 'كم عدد السور المدنية'],
  [['كم', 'عدد'], ['مكيه', 'المكيه', 'مدنيه', 'المدنيه']],
  'المشهور في عدّ المصاحف أن السور المكية ست وثمانون سورة والمدنية ثمان وعشرون سورة، مع وجود خلاف بين العلماء في تصنيف بعض السور.',
  'According to the common count, there are eighty-six Makkan surahs and twenty-eight Madinan surahs, with some scholarly disagreement about the classification of a few surahs.',
  'Selon le décompte courant, il y a quatre-vingt-six sourates mecquoises et vingt-huit sourates médinoises, avec un désaccord entre savants sur le classement de quelques sourates.')

A('subhanallah_meaning', ['ما معنى سبحان الله', 'ما معنى التسبيح'],
  [['معني', 'تفسير', 'ما', 'ماذا'], ['سبحان', 'تسبيح', 'التسبيح']],
  'معنى «سبحان الله»: تنزيه الله تعالى عن كل نقص وعيب وعما لا يليق به، وإثبات الكمال له.',
  'The meaning of “Subhan Allah” is declaring Allah free of every flaw and of anything unbefitting Him, and affirming His perfection.',
  'Le sens de « Soubhan Allah » est de déclarer Allah exempt de tout défaut et de tout ce qui ne Lui convient pas, et d’affirmer Sa perfection.',
  n=['كم', 'عدد', 'بعد', 'فضل'])

A('allahuakbar_meaning', ['ما معنى الله أكبر', 'ما معنى التكبير'],
  [['معني', 'تفسير', 'ما', 'ماذا'], ['اكبر', 'تكبير', 'التكبير']],
  'معنى «الله أكبر»: الله أعظم وأجلّ من كل شيء، وأكبر من أن يُوصف أو تُدرك حقيقته.',
  'The meaning of “Allahu Akbar” is that Allah is greater and more majestic than everything, greater than can be described.',
  'Le sens de « Allahou Akbar » est qu’Allah est plus grand et plus majestueux que toute chose, plus grand que ce qu’on peut décrire.',
  n=['كم', 'عدد', 'بعد', 'فضل', 'تكبيرات'])

A('touch_mushaf', ['ما حكم لمس المصحف', 'هل يجوز مس المصحف بدون وضوء', 'ما حكم مس المصحف'],
  [['مس', 'لمس', 'يمس', 'امس', 'المس'], ['مصحف', 'المصحف', 'القران']],
  'جمهور الفقهاء على اشتراط الطهارة لمسّ المصحف، لقوله تعالى: ﴿لَّا يَمَسُّهُ إِلَّا الْمُطَهَّرُونَ﴾ (الواقعة 79). وذهب بعض أهل العلم، ومنهم الظاهرية، إلى جواز مسّه بغير وضوء. أما القراءة غيبًا أو من الهاتف فأخفّ عند الكثيرين.',
  'Most jurists require purity (wudu) to touch the printed Quran, based on Allah’s words: “None touch it except the purified” (Al-Waqi’ah 79). Some scholars, such as the Zahiris, allowed touching it without wudu. Reciting from memory or from a phone is lighter according to many.',
  'La majorité des juristes exigent la pureté (woudou) pour toucher le Coran imprimé, d’après la parole d’Allah : « Nul ne le touche, hormis les purifiés » (Al-Waqi’a 79). Certains savants, comme les zahirites, l’ont autorisé sans woudou. La récitation par cœur ou sur téléphone est plus souple selon beaucoup.',
  ['القرآن الكريم، الواقعة 79', 'The Noble Quran, Al-Waqi‘ah 79', 'Le Noble Coran, Al-Waqi‘a 79'])

A('adhan_def', ['ما هو الأذان', 'ما معنى الأذان', 'ما هي الإقامة'],
  [['ما', 'معني', 'تعريف'], ['اذان', 'الاذان', 'اقامه', 'الاقامه']],
  'الأذان إعلام بدخول وقت الصلاة بألفاظ مخصوصة، والإقامة إعلام بالقيام إلى الصلاة. وكلاهما من شعائر الإسلام الظاهرة.',
  'The adhan is the call announcing that the time of prayer has begun, using specific words; the iqamah announces that the prayer is about to start. Both are visible rites of Islam.',
  'L’adhan est l’appel annonçant l’entrée du temps de la prière avec des termes précis ; l’iqama annonce que la prière va commencer. Les deux sont des rites apparents de l’islam.',
  n=['دعاء', 'يقال', 'بين', 'فضل', 'حكم', 'كيف'])

A('adhkar_after_salah', ['ما هي أذكار بعد الصلاة', 'كم مرة نسبح بعد الصلاة', 'ماذا أقول بعد الصلاة'],
  [['بعد'], ['صلاه', 'الصلاه', 'سلام'], ['اذكار', 'ذكر', 'نسبح', 'تسبيح', 'اقول', 'يقال', 'دعاء']],
  'من الأذكار بعد السلام من الفريضة: الاستغفار ثلاثًا، ثم «اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام»، ثم التسبيح ثلاثًا وثلاثين، والتحميد ثلاثًا وثلاثين، والتكبير ثلاثًا وثلاثين، ويُتمّ المئة بقول: «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير». ويُستحب قراءة آية الكرسي والمعوّذات.',
  'Among the remembrances after the obligatory prayer: seeking forgiveness three times, then “Allahumma Anta as-Salam wa minka as-salam, tabarakta ya Dhal-Jalali wal-Ikram”, then saying “SubhanAllah” thirty-three times, “Alhamdulillah” thirty-three times and “Allahu Akbar” thirty-three times, completing the hundred with “La ilaha illallahu wahdahu la sharika lah…”. Reciting Ayat al-Kursi and the last three surahs is also recommended.',
  'Parmi les invocations après la prière obligatoire : demander pardon trois fois, puis « Allahoumma Anta as-Salam wa minka as-salam, tabarakta ya Dhal-Jalali wal-Ikram », puis dire « Soubhan Allah » trente-trois fois, « Alhamdoulillah » trente-trois fois et « Allahou Akbar » trente-trois fois, et compléter la centaine par « La ilaha illallahou wahdahou la charika lah… ». Il est aussi recommandé de réciter Ayat al-Koursi et les trois dernières sourates.',
  'MS')

A('yawm_qiyama', ['ما هو يوم القيامة', 'ماذا يحدث يوم القيامة', 'ما معنى يوم القيامة'],
  [['ما', 'معني', 'ماذا', 'تعريف'], ['قيامه', 'القيامه']],
  'يوم القيامة هو اليوم الذي يبعث الله فيه الخلائق للحساب والجزاء، ثم يصير الناس إلى الجنة أو النار. قال تعالى: ﴿يَوْمَ يَقُومُ النَّاسُ لِرَبِّ الْعَالَمِينَ﴾ (المطففين 6).',
  'The Day of Resurrection is the day Allah raises all creation for reckoning and recompense, after which people go to Paradise or the Fire. Allah says: “The Day when mankind will stand before the Lord of the worlds” (Al-Mutaffifin 6).',
  'Le Jour de la Résurrection est le jour où Allah ressuscite les créatures pour le compte et la rétribution, après quoi les gens vont au Paradis ou au Feu. Allah dit : « Le jour où les gens se tiendront debout devant le Seigneur des mondes » (Al-Moutaffifin 6).',
  ['القرآن الكريم، المطففين 6', 'The Noble Quran, Al-Mutaffifin 6', 'Le Noble Coran, Al-Moutaffifin 6'],
  n=['علامات', 'اشراط', 'ظلم', 'فضل', 'حكم', 'عشر'])

A('jannah_doors', ['كم عدد أبواب الجنة', 'كم باب للجنة'],
  [['كم', 'عدد'], ['ابواب', 'باب'], ['جنه', 'الجنه']],
  'للجنة ثمانية أبواب، منها باب الريّان لا يدخله إلا الصائمون. قال النبي ﷺ: «فُتحت له أبواب الجنة الثمانية يدخل من أيّها شاء».',
  'Paradise has eight gates, among them the gate of Ar-Rayyan which only those who fast enter. The Prophet ﷺ said: “The eight gates of Paradise are opened for him; he may enter from whichever he wishes.”',
  'Le Paradis a huit portes, dont la porte d’Ar-Rayyan par laquelle n’entrent que ceux qui jeûnent. Le Prophète ﷺ a dit : « Les huit portes du Paradis lui sont ouvertes ; il entre par celle qu’il veut. »',
  'MS')

A('hawd', ['ما هو الحوض', 'ما هو حوض النبي', 'ما هو الحوض يوم القيامة'],
  [['ما', 'معني'], ['حوض', 'الحوض']],
  'الحوض حوض النبي ﷺ في عرصات القيامة يرده المؤمنون من أمته، ماؤه أشد بياضًا من اللبن وأحلى من العسل، ومن شرب منه شربة لم يظمأ بعدها أبدًا.',
  'Al-Hawd is the Prophet’s ﷺ basin on the Day of Resurrection from which the believers of his nation drink. Its water is whiter than milk and sweeter than honey, and whoever drinks from it will never be thirsty again.',
  'Al-Hawd est le bassin du Prophète ﷺ le Jour de la Résurrection, où viennent boire les croyants de sa communauté. Son eau est plus blanche que le lait et plus douce que le miel, et celui qui en boit ne connaîtra plus jamais la soif.')

A('mikail', ['من هو ميكائيل', 'من هو ميكال'],
  [['ميكائيل', 'ميكال', 'ميكائل']],
  'ميكائيل عليه السلام ملَك من الملائكة الكرام، وُكّل بالقطر (المطر) والنبات والأرزاق بإذن الله.',
  'Mikail (Michael), peace be upon him, is one of the noble angels entrusted by Allah’s permission with rain, vegetation and provisions.',
  'Mikaïl (Michel), paix sur lui, est l’un des anges nobles chargé, par la permission d’Allah, de la pluie, de la végétation et des subsistances.',
  n=['من الملك', 'القطر؟', 'ماهي', 'مسابقه'])

A('rajab', ['ما هو شهر رجب', 'ما فضل شهر رجب'],
  [['رجب']],
  'رجب هو الشهر السابع من السنة الهجرية، وأحد الأشهر الحرم الأربعة التي يعظم فيها الذنب والظلم. ولم يثبت حديث صحيح في تخصيصه بصلاة أو صيام معيّن.',
  'Rajab is the seventh month of the Hijri year and one of the four sacred months in which wrongdoing is especially grave. No authentic report singles it out for a specific prayer or fast.',
  'Rajab est le septième mois de l’année hégirienne et l’un des quatre mois sacrés où l’injustice est particulièrement grave. Aucun récit authentique ne lui attribue une prière ou un jeûne spécifique.')

A('week_days', ['كم يوم في الأسبوع', 'كم عدد أيام الأسبوع'],
  [['كم', 'عدد'], ['يوم', 'ايام'], ['اسبوع', 'الاسبوع']],
  'الأسبوع سبعة أيام: السبت والأحد والاثنين والثلاثاء والأربعاء والخميس والجمعة، وأفضلها يوم الجمعة.',
  'The week has seven days: Saturday, Sunday, Monday, Tuesday, Wednesday, Thursday and Friday, and the best of them is Friday.',
  'La semaine compte sept jours : samedi, dimanche, lundi, mardi, mercredi, jeudi et vendredi, et le meilleur est le vendredi.')

A('nifaq_def', ['ما هو النفاق', 'ما معنى النفاق'],
  [['ما', 'معني', 'تعريف'], ['نفاق', 'النفاق']],
  'النفاق إظهار الإيمان وإبطان الكفر، وهو نوعان: نفاق اعتقادي يُخرج من الملة، ونفاق عملي كالكذب وإخلاف الوعد وخيانة الأمانة. قال النبي ﷺ: «آية المنافق ثلاث: إذا حدّث كذب، وإذا وعد أخلف، وإذا اؤتمن خان».',
  'Hypocrisy (nifaq) is outwardly showing faith while hiding disbelief. It has two kinds: hypocrisy of belief, which takes one out of Islam, and hypocrisy of action such as lying, breaking promises and betraying trust. The Prophet ﷺ said: “The signs of a hypocrite are three: when he speaks he lies, when he promises he breaks it, and when he is trusted he betrays.”',
  'L’hypocrisie (nifaq) consiste à montrer la foi tout en cachant l’incroyance. Il y en a deux sortes : l’hypocrisie de croyance, qui sort de l’islam, et l’hypocrisie d’action comme le mensonge, la promesse non tenue et la trahison de la confiance. Le Prophète ﷺ a dit : « Les signes de l’hypocrite sont trois : quand il parle il ment, quand il promet il manque à sa promesse, et quand on lui confie quelque chose il trahit. »',
  'M', n=['حكم'])

A('prayer_times', ['متى يبدأ وقت صلاة الفجر', 'ما هو وقت صلاة الظهر', 'متى وقت المغرب'],
  [['وقت', 'متي', 'يبدا', 'ينتهي'], ['فجر', 'الفجر', 'ظهر', 'الظهر', 'عصر', 'العصر', 'مغرب', 'المغرب', 'عشاء', 'العشاء'], ['صلاه', 'وقت']],
  'أوقات الصلوات: الفجر من طلوع الفجر الصادق إلى طلوع الشمس، والظهر من زوال الشمس إلى أن يصير ظل كل شيء مثله، والعصر من ذلك إلى غروب الشمس، والمغرب من الغروب إلى مغيب الشفق الأحمر، والعشاء من مغيب الشفق إلى منتصف الليل. وتجد الأوقات الدقيقة لمدينتك في قسم الصلاة بالتطبيق.',
  'Prayer times: Fajr from true dawn until sunrise; Dhuhr from the sun’s decline until an object’s shadow equals its height; Asr from then until sunset; Maghrib from sunset until the red twilight disappears; Isha from then until midnight. See the Prayer section of the app for exact times in your city.',
  'Horaires des prières : Fajr de l’aube véritable au lever du soleil ; Dhouhr du déclin du soleil jusqu’à ce que l’ombre d’un objet égale sa hauteur ; Asr de là jusqu’au coucher du soleil ; Maghrib du coucher jusqu’à la disparition du crépuscule rouge ; Icha de là jusqu’à minuit. Consultez la section Prière de l’application pour les horaires exacts de votre ville.',
  n=['وتر', 'ركعه', 'ركعات', 'كم', 'عدد', 'وقت الوضوء'])
