# -*- coding: utf-8 -*-
"""دفعة 4أ: أدعية وأذكار (1)."""
from .base import e

E = []
A = E.append

_DUA = ['دعاء', 'الدعاء', 'ذكر', 'اذكار', 'اقول', 'يقال', 'ادعو', 'ادعيه', 'قول']

A(e('dua_istiftah',
    ['ما دعاء الاستفتاح', 'ماذا أقول بعد تكبيرة الإحرام', 'ما هو دعاء افتتاح الصلاة'],
    [['استفتاح', 'الاستفتاح', 'افتتاح', 'الافتتاح'], _DUA + ['صلاه', 'الصلاه']],
    'دعاء الاستفتاح سنة يُقال في الصلاة بعد تكبيرة الإحرام وقبل قراءة الفاتحة، وقد ثبتت فيه صيغ متعددة، وللمصلّي أن يقول أيًّا منها. ومن أشهرها:',
    'The opening supplication (istiftah) is a Sunnah said in prayer after the opening takbir and before reciting al-Fatihah. Several wordings are authentically reported, and the worshipper may say any of them. Among the best known:',
    'L’invocation d’ouverture (istiftah) est une sunna qu’on prononce dans la prière après le takbir d’ouverture et avant la récitation d’al-Fatiha. Plusieurs formules sont rapportées de façon authentique, et le fidèle peut dire l’une d’elles. Parmi les plus connues :',
    ['رواه أبو داود والترمذي • متفق عليه', 'Narrated by Abu Dawud and at-Tirmidhi • Agreed upon', 'Rapporté par Abu Dawud et at-Tirmidhi • Rapporté par al-Boukhari et Muslim'],
    du=['سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ',
        'اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ، اللَّهُمَّ نَقِّنِي مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، اللَّهُمَّ اغْسِلْنِي مِنْ خَطَايَايَ بِالثَّلْجِ وَالْمَاءِ وَالْبَرَدِ'],
    x=['(?:ال)?استفتاح (?:في )?(?:ال)?صلاه', 'ماذا اقول بعد تكبيره (?:ال)?احرام', 'دعاء افتتاح']))

A(e('dua_home',
    ['ما دعاء دخول المنزل', 'ماذا أقول عند الخروج من البيت', 'ما دعاء الخروج من المنزل'],
    [_DUA, ['منزل', 'المنزل', 'بيت', 'البيت', 'دار', 'الدار', 'بيتي'], ['دخول', 'الدخول', 'خروج', 'الخروج', 'دخلت', 'خرجت', 'ادخل', 'اخرج', 'دخل', 'خرج']],
    'عند دخول البيت يُسمّي المسلم الله ثم يسلّم على أهله، قال ﷺ: «إذا دخل الرجل بيته فذكر الله عند دخوله وعند طعامه قال الشيطان: لا مبيت لكم ولا عشاء». ومما يُقال عند الدخول ثم عند الخروج:',
    'When entering the home, a Muslim mentions Allah’s name and greets the family. The Prophet ﷺ said: “When a man enters his house and mentions Allah when entering and when eating, Satan says: You have no place to spend the night and no dinner.” What is said when entering, and then when leaving:',
    'En entrant chez soi, le musulman mentionne le nom d’Allah puis salue sa famille. Le Prophète ﷺ a dit : « Lorsqu’un homme entre chez lui et mentionne Allah en entrant et en mangeant, le Diable dit : Vous n’avez ni gîte ni dîner. » Ce que l’on dit en entrant, puis en sortant :',
    ['رواه مسلم • رواه أبو داود', 'Narrated by Muslim • Narrated by Abu Dawud', 'Rapporté par Muslim • Rapporté par Abu Dawud'],
    du=['بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى رَبِّنَا تَوَكَّلْنَا',
        'بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ'],
    n=['الخلاء', 'الحمام', 'المرحاض', 'دوره', 'المسجد', 'مسجد'], pri=6))

A(e('dua_ride',
    ['ما دعاء الركوب', 'ما دعاء السفر', 'ماذا أقول عند ركوب السيارة'],
    [_DUA, ['ركوب', 'الركوب', 'سفر', 'السفر', 'سياره', 'السياره', 'طائره', 'الطائره', 'مركبه', 'دابه', 'ركبت', 'اركب', 'سافرت', 'مسافر', 'سافر']],
    'عند ركوب السيارة أو الدابة أو الطائرة يقول المسلم «بسم الله» ثم «الحمد لله»، ثم يقول دعاء الركوب الآتي ويكبّر الله ثلاثًا. وفي السفر يزيد دعاء السفر. وهذا ثابت في صحيح مسلم:',
    'When boarding a car, an animal or a plane, a Muslim says “Bismillah” then “Alhamdulillah”, then says the supplication of riding below and says “Allahu akbar” three times. On a journey, they add the travel supplication. This is established in Sahih Muslim:',
    'En montant dans une voiture, sur une monture ou dans un avion, le musulman dit « Bismillah » puis « Alhamdulillah », puis récite l’invocation de la monture ci-dessous et dit trois fois « Allahou akbar ». En voyage, il ajoute l’invocation du voyage. Cela est établi dans Sahih Muslim :',
    'MS',
    du=['سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
        'اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ'],
    pri=6))

A(e('dua_rain',
    ['ما دعاء المطر', 'ماذا أقول عند نزول المطر', 'ما دعاء سماع الرعد'],
    [_DUA, ['مطر', 'المطر', 'الغيث', 'غيث', 'رعد', 'الرعد', 'برق', 'البرق', 'الرياح', 'الريح', 'رياح', 'عاصفه', 'العاصفه']],
    'عند نزول المطر يُستحب أن يقول المسلم: «اللهم صيّبًا نافعًا»، وبعد نزوله: «مُطرنا بفضل الله ورحمته». وإذا اشتد المطر وخيف ضرره قال: «اللهم حوالينا ولا علينا، اللهم على الآكام والظِّراب وبطون الأودية ومنابت الشجر». وعند هبوب الريح: «اللهم إني أسألك خيرها وخير ما فيها وخير ما أُرسلت به، وأعوذ بك من شرها وشر ما فيها وشر ما أُرسلت به». وعند سماع الرعد كان عبد الله بن الزبير رضي الله عنه يقول: «سبحان الذي يسبّح الرعد بحمده والملائكة من خيفته». ويحسن شكر الله على نعمة المطر.',
    'When rain falls, it is recommended to say: “O Allah, let it be a beneficial downpour.” After it has fallen: “We have been given rain by Allah’s grace and mercy.” If the rain becomes heavy and harmful: “O Allah, around us and not upon us; O Allah, on the hills, the mounds, the valley floors and the places where trees grow.” When the wind blows: “O Allah, I ask You for its good, the good in it and the good it was sent with, and I seek refuge in You from its evil, the evil in it and the evil it was sent with.” When hearing thunder, Abdullah ibn az-Zubayr, may Allah be pleased with him, used to say: “Glory to Him whom the thunder glorifies with His praise, and the angels out of awe of Him.” It is good to thank Allah for the blessing of rain.',
    'Lorsque la pluie tombe, il est recommandé de dire : « Ô Allah, fais-en une averse bénéfique. » Après qu’elle est tombée : « Il nous a plu par la grâce d’Allah et Sa miséricorde. » Si la pluie devient forte et nuisible : « Ô Allah, autour de nous et non sur nous ; ô Allah, sur les collines, les monticules, le fond des vallées et les lieux où poussent les arbres. » Quand le vent souffle : « Ô Allah, je Te demande son bien, le bien qu’il contient et le bien pour lequel il a été envoyé, et je cherche refuge auprès de Toi contre son mal, le mal qu’il contient et le mal pour lequel il a été envoyé. » En entendant le tonnerre, Abdallah ibn az-Zoubayr, qu’Allah l’agrée, disait : « Gloire à Celui que le tonnerre glorifie par Sa louange, ainsi que les anges par crainte de Lui. » Il est bon de remercier Allah pour le bienfait de la pluie.',
    ['رواه البخاري • رواه مسلم • موطأ مالك', 'Narrated by al-Bukhari • Narrated by Muslim • Muwatta Malik', 'Rapporté par al-Boukhari • Rapporté par Muslim • Muwatta de Malik'],
    pri=6))

A(e('dua_new_clothes',
    ['ما دعاء لبس الثوب الجديد', 'ماذا أقول عند لبس ثياب جديدة', 'ما دعاء لبس الملابس'],
    [_DUA, ['لبس', 'البس', 'لبست', 'ثوب', 'الثوب', 'ثياب', 'الثياب', 'ملابس', 'الملابس', 'قميص', 'كسوه', 'الكسوه']],
    'يُستحب عند لبس ثوب جديد أن يُسمّي المسلم الله ويحمده ويقول:',
    'When putting on new clothes, it is recommended to mention Allah’s name, praise Him and say:',
    'Lorsqu’on met un vêtement neuf, il est recommandé de mentionner le nom d’Allah, de Le louer et de dire :',
    'ADTI',
    du=['اللَّهُمَّ لَكَ الْحَمْدُ أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ خَيْرَهُ وَخَيْرَ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ']))

A(e('dua_sick',
    ['ما دعاء المريض', 'ماذا أقول عند زيارة المريض', 'ما دعاء الشفاء'],
    [['دعاء', 'الدعاء', 'اقول', 'يقال', 'ادعو', 'اذكار', 'ذكر', 'ادعيه', 'قول'], ['مريض', 'المريض', 'مرض', 'المرض', 'شفاء', 'الشفاء', 'اشفي', 'عياده', 'مريضه', 'وجع', 'الوجع', 'الالم']],
    'من السنة أن يرقي المريضُ نفسه، فيضع يده على موضع الألم ويقول: «بسم الله» ثلاثًا، ثم يقول سبع مرات: «أعوذ بالله وقدرته من شر ما أجد وأحاذر». وعند عيادة المريض يُستحب أن يقول له: «لا بأس، طهورٌ إن شاء الله»، ويدعو له بدعاء النبي ﷺ:',
    'It is a Sunnah for the sick person to treat themselves with the ruqyah: place a hand on the place of pain, say “Bismillah” three times, then say seven times: “I seek refuge in Allah and His power from the evil of what I feel and fear.” When visiting the sick, it is recommended to say to them: “No harm, it is a purification, Allah willing,” and to make the Prophet’s ﷺ supplication for them:',
    'Il est de la Sunna que le malade se fasse lui-même la ruqya : il pose la main sur l’endroit douloureux, dit trois fois « Bismillah », puis sept fois : « Je cherche refuge auprès d’Allah et de Sa puissance contre le mal de ce que je ressens et redoute. » En rendant visite à un malade, il est recommandé de lui dire : « Pas de mal, c’est une purification, si Allah le veut », et d’invoquer pour lui avec l’invocation du Prophète ﷺ :',
    ['متفق عليه • رواه مسلم', 'Agreed upon • Narrated by Muslim', 'Rapporté par al-Boukhari et Muslim • Rapporté par Muslim'],
    du=['اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا']))
