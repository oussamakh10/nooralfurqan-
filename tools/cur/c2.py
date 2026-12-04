# -*- coding: utf-8 -*-
"""دفعة 2: العقيدة والغيبيات والسيرة والتاريخ."""
from .base import e

E = []
A = E.append

# ---------------- العقيدة ----------------
A(e('qadar_free_will',
    ['هل الإنسان مسير أم مخير', 'هل نحن مخيرون أم مجبرون', 'هل الله كتب كل شيء علي'],
    [],
    'الإنسان مخيَّر في أفعاله من حيث الإرادة والاختيار، ومسيَّر من حيث إن كل شيء بعلم الله ومشيئته وخلقه، ولا تعارض بينهما: فالله يعلم ما سيفعله العبد دون أن يُجبره عليه، ولهذا يحاسبه على اختياره. قال تعالى: ﴿فَمَن شَاءَ فَلْيُؤْمِن وَمَن شَاءَ فَلْيَكْفُرْ﴾، وقال: ﴿وَمَا تَشَاءُونَ إِلَّا أَن يَشَاءَ اللَّهُ﴾. ولا يجوز الاحتجاج بالقدر على المعاصي، بل نفعل الأسباب ونتوكل على الله.',
    'A person has choice in their actions, in the sense of will and decision, and yet everything happens by Allah’s knowledge, will and creation. There is no contradiction: Allah knows what the servant will do without forcing them to do it, which is why He holds them accountable for their choice. Allah says: “So whoever wills, let him believe; and whoever wills, let him disbelieve,” and: “And you do not will except that Allah wills.” Fate must not be used as an excuse for sins; rather we take the means and rely on Allah.',
    'L’être humain a le choix de ses actes, au sens de la volonté et de la décision, et pourtant tout arrive par la science, la volonté et la création d’Allah. Il n’y a pas de contradiction : Allah sait ce que le serviteur fera sans l’y contraindre, et c’est pourquoi Il lui demande des comptes sur son choix. Allah dit : « Que celui qui le veut croie, et que celui qui le veut mécroie », et : « Vous ne voulez que ce qu’Allah veut. » On ne doit pas invoquer le destin pour justifier les péchés ; on met plutôt en œuvre les moyens et on s’en remet à Allah.',
    ['القرآن الكريم، الكهف 29 • الإنسان 30', 'The Noble Quran, Al-Kahf 29 • Al-Insan 30', 'Le Noble Coran, Al-Kahf 29 • Al-Insan 30'],
    x=['مسير.*مخير', 'مخير.*مسير', 'مخيرون', 'مجبرون', 'مجبور.*(?:ام|او) مخير', 'هل (?:انا|نحن|الانسان) (?:مخير|مسير|مجبر)', 'الجبر والاختيار', 'حريه الاراده', 'هل الله كتب كل شيء']))

A(e('jinn',
    ['هل الجن موجودون', 'ما هو الجن', 'من خلق الجن'],
    [],
    'الجن عالم غيبي حقيقي خلقه الله من نار وكلّفهم بعبادته، منهم المؤمن ومنهم الكافر، وإبليس منهم. قال تعالى: ﴿وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ﴾، وقال: ﴿وَخَلَقَ الْجَانَّ مِن مَّارِجٍ مِّن نَّارٍ﴾، وفي القرآن سورة باسمهم. ولا نعلم من أمرهم إلا ما أخبر به الوحي. ويتحصّن المسلم منهم بالأذكار وآية الكرسي والمعوذات.',
    'The jinn are a real unseen world that Allah created from fire and charged with worshipping Him; some are believers and some disbelievers, and Iblis is one of them. Allah says: “I did not create the jinn and humankind except to worship Me,” and: “And He created the jinn from a smokeless flame of fire,” and the Quran has a surah named after them. We know about them only what revelation tells us. A Muslim protects themselves through remembrance, Ayat al-Kursi and the two protective surahs.',
    'Les djinns sont un monde invisible réel qu’Allah a créé de feu et chargé de L’adorer ; il y a parmi eux des croyants et des mécréants, et Iblis en fait partie. Allah dit : « Je n’ai créé les djinns et les hommes que pour qu’ils M’adorent », et : « Et Il a créé les djinns d’une flamme de feu sans fumée » ; le Coran contient aussi une sourate qui porte leur nom. Nous ne savons d’eux que ce que la révélation nous apprend. Le musulman se protège par le dhikr, le verset du Trône et les deux dernières sourates protectrices.',
    ['القرآن الكريم، الذاريات 56 • الرحمن 15', 'The Noble Quran, Adh-Dhariyat 56 • Ar-Rahman 15', 'Le Noble Coran, Adh-Dhariyat 56 • Ar-Rahman 15'],
    x=['(?:^| )(?:ال)?جن(?: |$)', '(?:^| )(?:ال)?جان(?: |$)', 'عالم الجن', 'مخلوقات من نار']))

A(e('sihr',
    ['ما حكم السحر', 'هل السحر حقيقي', 'ما هو السحر وحكم تعلمه'],
    [],
    'السحر حقيقي في أثره بإذن الله، وهو محرّم وكبيرة من الكبائر، وعدّه النبي ﷺ من السبع الموبقات. وتعلّمه وتعليمه وممارسته حرام، وقد يصل إلى الكفر إن اشتمل على الشرك. قال تعالى: ﴿وَمَا يُعَلِّمَانِ مِنْ أَحَدٍ حَتَّىٰ يَقُولَا إِنَّمَا نَحْنُ فِتْنَةٌ فَلَا تَكْفُرْ﴾. وعلاجه بالرقية الشرعية والأذكار والتوكل على الله، لا بالذهاب إلى السحرة والمشعوذين.',
    'Magic has a real effect by Allah’s permission, but it is forbidden and one of the major sins; the Prophet ﷺ counted it among the seven destructive sins. Learning it, teaching it and practicing it are forbidden, and it can amount to disbelief if it involves associating partners with Allah. Allah says: “But the two angels did not teach anyone until they said, ‘We are only a trial, so do not disbelieve.’” Its treatment is lawful ruqyah, remembrance and trust in Allah, not going to sorcerers and charlatans.',
    'La magie a un effet réel avec la permission d’Allah, mais elle est interdite et fait partie des grands péchés ; le Prophète ﷺ l’a comptée parmi les sept péchés destructeurs. L’apprendre, l’enseigner et la pratiquer sont interdits, et cela peut aller jusqu’à la mécréance si elle comporte de l’association. Allah dit : « Mais ils n’enseignaient personne sans dire : “Nous ne sommes qu’une épreuve ; ne mécroyez donc pas.” » Son remède est la roqya légale, le dhikr et la confiance en Allah, et non le recours aux sorciers et aux charlatans.',
    ['القرآن الكريم، البقرة 102 • متفق عليه', 'The Noble Quran, Al-Baqarah 102 • Agreed upon', 'Le Noble Coran, Al-Baqara 102 • Rapporté par al-Boukhari et Muslim'],
    x=['(?:^| )(?:ب|ال|لل|و)?(?:سحر|ساحر|سحره|سحري)(?: |$)']))

A(e('ruqya',
    ['ما هي الرقية الشرعية', 'كيف أرقي نفسي', 'ما شروط الرقية الشرعية'],
    [],
    'الرقية الشرعية قراءة آيات القرآن والأدعية الثابتة لطلب الشفاء، بشروط: ألا تتضمن شركًا ولا ألفاظًا مجهولة المعنى، وأن يُعتقد أن الشافي هو الله. ومنها الفاتحة (فقد رقى بها صحابي لديغًا)، وآية الكرسي، وآخر سورة البقرة، والمعوذات. ويضع الراقي يده على موضع الألم ويقول: «بسم الله» ثلاثًا، ثم يقول سبع مرات:',
    'Lawful ruqyah is reciting Quranic verses and authentic supplications to seek healing, on conditions: it must contain no polytheism nor words of unknown meaning, and one must believe that the Healer is Allah. It includes al-Fatihah (a companion once used it to treat a man stung by a scorpion), Ayat al-Kursi, the end of Surat al-Baqarah and the two protective surahs. One places a hand on the place of pain, says “Bismillah” three times, then says seven times:',
    'La roqya légale consiste à réciter des versets du Coran et des invocations authentiques pour demander la guérison, à condition qu’elle ne comporte ni association ni formules au sens inconnu, et que l’on croie que le Guérisseur est Allah. Elle comprend al-Fatiha (un compagnon l’a utilisée pour soigner un homme piqué par un scorpion), le verset du Trône, la fin de la sourate Al-Baqara et les deux sourates protectrices. On pose la main à l’endroit de la douleur, on dit « Bismillah » trois fois, puis on dit sept fois :',
    'MS', du=['أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ'],
    x=['(?:^| )(?:ال)?رقيه', 'ارقي نفسي', 'ارقي(?: |$)']))

A(e('barzakh_grave',
    ['ما هو عذاب القبر', 'ما هو البرزخ', 'ماذا يحدث في القبر'],
    [],
    'عذاب القبر ونعيمه حق ثابت بالقرآن والسنة، وهو من أمور البرزخ (الحياة بين الموت والبعث) التي نؤمن بها دون أن نعرف كيفيتها. قال تعالى: ﴿النَّارُ يُعْرَضُونَ عَلَيْهَا غُدُوًّا وَعَشِيًّا﴾. وفي القبر يُسأل العبد عن ربه ودينه ونبيه، ويثبّت الله المؤمنين: ﴿يُثَبِّتُ اللَّهُ الَّذِينَ آمَنُوا بِالْقَوْلِ الثَّابِتِ فِي الْحَيَاةِ الدُّنْيَا وَفِي الْآخِرَةِ﴾. ويُستعاذ بالله من عذاب القبر بعد التشهد الأخير.',
    'The punishment and bliss of the grave are established by the Quran and the Sunnah. They belong to the barzakh (the life between death and resurrection), which we believe in without knowing its nature. Allah says: “The Fire; they are exposed to it morning and evening.” In the grave a person is asked about their Lord, religion and prophet, and Allah makes the believers firm: “Allah keeps firm those who believe, with the firm word, in worldly life and in the Hereafter.” One seeks refuge in Allah from the punishment of the grave after the final tashahhud.',
    'Le châtiment et la félicité de la tombe sont établis par le Coran et la Sunna. Ils relèvent du barzakh (la vie entre la mort et la résurrection), auquel nous croyons sans en connaître la nature. Allah dit : « Le Feu ! Ils y sont exposés matin et soir. » Dans la tombe, on est interrogé sur son Seigneur, sa religion et son prophète, et Allah raffermit les croyants : « Allah raffermit les croyants par la parole ferme, dans la vie immédiate et dans l’au-delà. » On cherche refuge auprès d’Allah contre le châtiment de la tombe après le dernier tachahhoud.',
    ['القرآن الكريم، غافر 46 • إبراهيم 27', 'The Noble Quran, Ghafir 46 • Ibrahim 27', 'Le Noble Coran, Ghafir 46 • Ibrahim 27'],
    x=['عذاب القبر', 'نعيم القبر', 'فتنه القبر', 'سؤال القبر', 'سؤال الملكين', 'منكر ونكير', 'البرزخ', 'ماذا يحدث في القبر', 'ما يحدث في القبر']))

A(e('sirat',
    ['ما هو الصراط', 'ما هو الصراط يوم القيامة', 'كيف نمر على الصراط'],
    [],
    'الصراط جسر ممدود على متن جهنم يمرّ عليه الناس يوم القيامة بحسب أعمالهم: منهم من يمرّ كلمح البصر، ومنهم كالريح، ومنهم من يمشي أو يزحف، ومنهم من يسقط. وهو حق ثابت في الأحاديث الصحيحة. ونور المؤمنين يضيء لهم في ذلك اليوم: ﴿يَسْعَىٰ نُورُهُم بَيْنَ أَيْدِيهِمْ وَبِأَيْمَانِهِم﴾. نسأل الله السلامة والثبات.',
    'The sirat is a bridge laid over Hell that people cross on the Day of Resurrection according to their deeds: some cross like the blink of an eye, some like the wind, some walk or crawl, and some fall. It is established in authentic hadiths. The believers’ light shines for them on that day: “Their light will run before them and on their right.” We ask Allah for safety and firmness.',
    'Le sirat est un pont dressé au-dessus de l’Enfer que les gens traversent le Jour de la Résurrection selon leurs actes : certains passent comme un clin d’œil, d’autres comme le vent, d’autres marchent ou rampent, et certains tombent. Il est établi par des hadiths authentiques. La lumière des croyants les éclaire ce jour-là : « Leur lumière courra devant eux et à leur droite. » Nous demandons à Allah la sauvegarde et la fermeté.',
    ['متفق عليه • القرآن الكريم، الحديد 12', 'Agreed upon • The Noble Quran, Al-Hadid 12', 'Rapporté par al-Boukhari et Muslim • Le Noble Coran, Al-Hadid 12'],
    x=['(?:^| )(?:ال)?صراط(?! (?:ال)?مستقيم)(?: |$)', 'الجسر علي جهنم']))

A(e('shafaah',
    ['ما هي الشفاعة', 'من الذي يشفع يوم القيامة', 'ما هي الشفاعة العظمى'],
    [],
    'الشفاعة هي التوسّط عند الله لجلب خير أو دفع شر، ولا تكون إلا بإذن الله ورضاه عن المشفوع له: ﴿مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ﴾. وأعظمها الشفاعة العظمى لنبينا محمد ﷺ لفصل القضاء يوم القيامة وهي «المقام المحمود». ثم شفاعته في أهل الجنة ليدخلوها، وفي بعض عصاة الموحدين. ويشفع غيره بإذن الله كالأنبياء والشهداء والصالحين. ولا شفاعة لمشرك.',
    'Intercession is pleading with Allah to bring about good or ward off harm, and it happens only with Allah’s permission and pleasure with the one interceded for: “Who is it that can intercede with Him except by His permission?” The greatest is the Great Intercession of our Prophet Muhammad ﷺ to begin the judgment on the Day of Resurrection, which is the “Praiseworthy Station.” Then his intercession for the people of Paradise to enter it, and for some sinners among the monotheists. Others also intercede by Allah’s permission, such as prophets, martyrs and the righteous. There is no intercession for a polytheist.',
    'L’intercession consiste à plaider auprès d’Allah pour obtenir un bien ou écarter un mal ; elle n’a lieu qu’avec la permission d’Allah et Son agrément pour celui en faveur de qui l’on intercède : « Qui peut intercéder auprès de Lui sans Sa permission ? » La plus grande est la Grande Intercession de notre Prophète Muhammad ﷺ pour que le jugement commence le Jour de la Résurrection, qui est la « Station louée ». Puis son intercession pour que les gens du Paradis y entrent, et pour certains pécheurs parmi les monothéistes. D’autres intercèdent aussi avec la permission d’Allah, comme les prophètes, les martyrs et les justes. Il n’y a pas d’intercession pour un polythéiste.',
    ['القرآن الكريم، البقرة 255 • متفق عليه', 'The Noble Quran, Al-Baqarah 255 • Agreed upon', 'Le Noble Coran, Al-Baqara 255 • Rapporté par al-Boukhari et Muslim'],
    x=['شفاعه', 'يشفع', 'المقام المحمود', 'شفيع']))

A(e('paradise_hell',
    ['ما الفرق بين الجنة والنار وكم درجاتها', 'ما هي الجنة وما نعيمها', 'كم باب للجنة'],
    [],
    'الجنة دار النعيم للمؤمنين، وفيها درجات عالية أعلاها الفردوس، قال ﷺ: «إذا سألتم الله فاسألوه الفردوس، فإنه أوسط الجنة وأعلى الجنة». ولها ثمانية أبواب. والنار دار العذاب لمن كفر وعصى، ولها سبعة أبواب ودركات متفاوتة أسفلها للمنافقين: ﴿إِنَّ الْمُنَافِقِينَ فِي الدَّرْكِ الْأَسْفَلِ مِنَ النَّارِ﴾. نسأل الله الجنة ونعوذ به من النار.',
    'Paradise is the home of bliss for the believers, with high levels, the highest being al-Firdaws. The Prophet ﷺ said: “When you ask Allah, ask Him for al-Firdaws, for it is the middle of Paradise and the highest part of Paradise.” It has eight gates. Hell is the home of punishment for those who disbelieved and disobeyed; it has seven gates and levels of different depth, the lowest for the hypocrites: “Indeed, the hypocrites will be in the lowest depth of the Fire.” We ask Allah for Paradise and seek refuge in Him from the Fire.',
    'Le Paradis est la demeure de la félicité pour les croyants ; il comporte des degrés élevés, dont le plus haut est al-Firdaws. Le Prophète ﷺ a dit : « Quand vous demandez à Allah, demandez-Lui al-Firdaws, car c’est le milieu du Paradis et sa partie la plus haute. » Il a huit portes. L’Enfer est la demeure du châtiment pour ceux qui ont mécru et désobéi ; il a sept portes et des niveaux de profondeur différents, le plus bas étant pour les hypocrites : « Les hypocrites seront au plus bas fond du Feu. » Nous demandons à Allah le Paradis et nous cherchons refuge auprès de Lui contre le Feu.',
    ['رواه البخاري • القرآن الكريم، النساء 145', 'Narrated by al-Bukhari • The Noble Quran, An-Nisa’ 145', 'Rapporté par al-Boukhari • Le Noble Coran, An-Nisa’ 145'],
    x=['درجات الجنه', 'درجات النار', 'ابواب الجنه', 'ابواب النار', 'الفرق بين الجنه والنار', 'كم (?:باب|درجه|درجات|دركات).*(?:ال|لل)?(?:جنه|نار)', 'اعلي (?:درجه في )?الجنه', 'الفردوس', 'صفه الجنه', 'وصف الجنه', 'وصف النار', 'نعيم الجنه', 'عذاب النار', 'ما هي الجنه', 'ما هي النار', 'ما هي جهنم', 'ما هو جهنم'], pri=6))

A(e('yajuj_majuj',
    ['من هم يأجوج ومأجوج', 'ما هو سد يأجوج ومأجوج', 'هل يأجوج ومأجوج موجودون'],
    [],
    'يأجوج ومأجوج أمتان عظيمتان من ذرية آدم، ذكرهما القرآن في قصة ذي القرنين الذي بنى سدًّا يحجزهم عن الناس. وخروجهم من علامات الساعة الكبرى؛ يخرجون بكثرة فيفسدون في الأرض، ثم يهلكهم الله بدعاء عيسى عليه السلام ومن معه. قال تعالى: ﴿حَتَّىٰ إِذَا فُتِحَتْ يَأْجُوجُ وَمَأْجُوجُ وَهُم مِّن كُلِّ حَدَبٍ يَنسِلُونَ﴾.',
    'Gog and Magog are two great nations from the descendants of Adam, mentioned in the Quran in the story of Dhul-Qarnayn, who built a barrier to hold them back from people. Their emergence is one of the major signs of the Hour; they come out in great numbers and cause corruption on earth, then Allah destroys them through the supplication of ‘Isa, peace be upon him, and those with him. Allah says: “Until, when Gog and Magog are let loose and they swarm down from every elevation.”',
    'Gog et Magog sont deux grandes nations issues de la descendance d’Adam, mentionnées dans le Coran dans le récit de Dhoul-Qarnayn, qui a bâti une barrière pour les retenir loin des gens. Leur sortie est l’un des grands signes de l’Heure ; ils sortent en grand nombre et sèment la corruption sur terre, puis Allah les anéantit par l’invocation de ‘Issa, paix sur lui, et de ceux qui sont avec lui. Allah dit : « Jusqu’à ce que Gog et Magog soient lâchés et qu’ils se précipitent de toute hauteur. »',
    ['القرآن الكريم، الأنبياء 96 • الكهف', 'The Noble Quran, Al-Anbiya’ 96 • Al-Kahf', 'Le Noble Coran, Al-Anbiya’ 96 • Al-Kahf'],
    x=['ياجوج', 'ماجوج']))

A(e('major_signs',
    ['ما هي علامات الساعة الكبرى', 'ما هي علامات القيامة', 'ما هي أشراط الساعة'],
    [],
    'علامات الساعة الكبرى عشر ذكرها النبي ﷺ في حديث حذيفة بن أسيد عند مسلم: الدخان، والدجال، والدابة، وطلوع الشمس من مغربها، ونزول عيسى ابن مريم، ويأجوج ومأجوج، وثلاثة خسوف: بالمشرق وبالمغرب وبجزيرة العرب، وآخر ذلك نار تخرج من اليمن تطرد الناس إلى محشرهم. أما العلامات الصغرى فكثيرة، وقد وقع بعضها كبعثة النبي ﷺ وانتشار الفتن.',
    'The major signs of the Hour are ten, mentioned by the Prophet ﷺ in the hadith of Hudhayfah ibn Asid in Sahih Muslim: the smoke, the Dajjal, the beast, the sun rising from the west, the descent of ‘Isa son of Maryam, Gog and Magog, three landslides (in the east, in the west and in the Arabian Peninsula), and last a fire coming out of Yemen that drives people to their gathering place. The minor signs are many, and some have already happened, such as the sending of the Prophet ﷺ and the spread of trials.',
    'Les grands signes de l’Heure sont au nombre de dix, cités par le Prophète ﷺ dans le hadith de Houdhayfa ibn Asîd chez Muslim : la fumée, le Dajjal, la bête, le lever du soleil à l’ouest, la descente de ‘Issa fils de Maryam, Gog et Magog, trois effondrements (à l’est, à l’ouest et dans la péninsule arabique), et enfin un feu sortant du Yémen qui chasse les gens vers leur lieu de rassemblement. Les signes mineurs sont nombreux, et certains se sont déjà produits, comme l’envoi du Prophète ﷺ et la propagation des épreuves.',
    'MS',
    x=['علامات الساعه', 'اشراط الساعه', 'علامات القيامه', 'الساعه الكبري', 'علامات يوم القيامه']))

A(e('prove_god',
    ['كيف أثبت وجود الله', 'هل الله موجود', 'ما الدليل على وجود الله'],
    [],
    'يدلّ على وجود الله الفطرة والعقل والكون: فكل مخلوق لا بد له من خالق، ولا يُعقل أن يخلق الشيء نفسه أو يوجد من العدم. قال تعالى: ﴿أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ﴾. ونظام الكون الدقيق، والفطرة التي تلجأ إلى الله عند الشدة، ثم الوحي الذي جاءت به الرسل، كلها تدل عليه. والأسئلة الصادقة مرحّب بها في الإسلام، فاسأل واطلب البرهان.',
    'The existence of Allah is shown by human nature, reason and the universe: every created thing must have a creator, and it makes no sense that something creates itself or comes from nothing. Allah says: “Or were they created by nothing, or were they the creators?” The precise order of the universe, the natural disposition that turns to Allah in hardship, and then the revelation brought by the messengers, all point to Him. Sincere questions are welcome in Islam, so ask and seek proof.',
    'L’existence d’Allah est démontrée par la nature innée, la raison et l’univers : toute chose créée a nécessairement un créateur, et il est impensable qu’une chose se crée elle-même ou surgisse du néant. Allah dit : « Ont-ils été créés à partir de rien, ou sont-ils les créateurs ? » L’ordre précis de l’univers, la nature innée qui se tourne vers Allah dans l’épreuve, puis la révélation apportée par les messagers, tout cela indique Son existence. Les questions sincères sont les bienvenues en Islam : posez-les et cherchez la preuve.',
    ['القرآن الكريم، الطور 35', 'The Noble Quran, At-Tur 35', 'Le Noble Coran, At-Tur 35'],
    x=['اثبات وجود (?:الله|الخالق)', 'دليل وجود (?:الله|الخالق)', 'الدليل علي وجود (?:الله|الخالق)', 'كيف (?:اثبت|اعرف|اتاكد).*وجود (?:الله|الخالق)', 'هل الله موجود', 'هل يوجد اله', 'هل يوجد خالق', 'ما دليل وجود الله', 'كيف اعرف ان الله موجود']))

A(e('evil_suffering',
    ['لماذا يوجد شر وألم في العالم', 'لماذا يسمح الله بالظلم', 'لماذا يعذب الله الأطفال'],
    [],
    'الدنيا دار ابتلاء لا دار جزاء، والألم فيها لا يعني غياب رحمة الله، فلله حِكَم يعلمها: يميّز الصابر من غيره، ويكفّر الذنوب، ويرفع الدرجات، ويُظهر قيمة النعمة. وكثير من الشرور سببه اختيارات البشر وظلمهم. وللمؤمن فيما يصيبه أجر، قال ﷺ: «ما يصيب المسلم من نصب ولا وصب ولا همّ ولا حزن ولا أذى ولا غمّ، حتى الشوكة يشاكها، إلا كفّر الله بها من خطاياه». والآخرة دار العدل الكامل.',
    'This world is a place of testing, not of final reward, and pain in it does not mean Allah’s mercy is absent. Allah has wisdoms we may know: to distinguish the patient, to expiate sins, to raise ranks and to show the value of blessings. Much evil also comes from human choices and injustice. A believer is rewarded for what befalls them. The Prophet ﷺ said: “No fatigue, illness, worry, grief, harm or distress befalls a Muslim, even the prick of a thorn, except that Allah expiates some of his sins through it.” The Hereafter is the home of perfect justice.',
    'Ce monde est un lieu d’épreuve et non de rétribution finale, et la douleur qu’on y subit ne signifie pas l’absence de la miséricorde d’Allah. Allah a des sagesses que nous pouvons connaître : distinguer le patient, expier les péchés, élever les degrés et montrer la valeur des bienfaits. Beaucoup de maux viennent aussi des choix des hommes et de leur injustice. Le croyant est récompensé pour ce qui l’atteint. Le Prophète ﷺ a dit : « Aucune fatigue, maladie, inquiétude, tristesse, nuisance ou détresse n’atteint le musulman, pas même l’épine qui le pique, sans qu’Allah n’expie par cela une partie de ses péchés. » L’au-delà est la demeure de la justice parfaite.',
    'M',
    x=['لماذا (?:يوجد|يسمح الله|يترك الله|يعذب الله|يخلق الله|الله يترك).*(?:شر|ظلم|الم|معانا|اطفال|مصائب|حروب|فقر|مرض|شرور|اشرار)', 'لماذا الشر', 'لماذا الالم', 'لماذا يوجد الشر', 'لماذا يوجد الم', 'لماذا يوجد ظلم', 'لماذا يعذب الله']))

A(e('trials_wisdom',
    ['ما الحكمة من الابتلاء', 'لماذا يبتلي الله المؤمن', 'ما حكمة المصائب'],
    [],
    'الابتلاء سنة الله في خلقه: ﴿وَلَنَبْلُوَنَّكُم بِشَيْءٍ مِّنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ مِّنَ الْأَمْوَالِ وَالْأَنفُسِ وَالثَّمَرَاتِ ۗ وَبَشِّرِ الصَّابِرِينَ﴾. وحكمته: اختبار الإيمان، وتكفير الذنوب، ورفع الدرجات، وتهذيب النفس والرجوع إلى الله. وقال ﷺ: «أشد الناس بلاءً الأنبياء، ثم الأمثل فالأمثل». والواجب على المؤمن الصبر والرضا مع الأخذ بالأسباب وحسن الظن بالله.',
    'Testing is Allah’s way with His creation: “And We will surely test you with something of fear and hunger and a loss of wealth, lives and fruits, but give good tidings to the patient.” Its wisdom: to test faith, expiate sins, raise ranks, refine the soul and bring a person back to Allah. The Prophet ﷺ said: “The people most severely tested are the prophets, then the next best, then the next.” What the believer must do is be patient and content while taking the means and thinking well of Allah.',
    'L’épreuve est la voie d’Allah avec Sa création : « Nous vous éprouverons par un peu de peur, de faim, de diminution de biens, de vies et de fruits. Mais annonce la bonne nouvelle aux patients. » Sa sagesse : mettre la foi à l’épreuve, expier les péchés, élever les degrés, purifier l’âme et ramener la personne vers Allah. Le Prophète ﷺ a dit : « Les gens les plus éprouvés sont les prophètes, puis les meilleurs après eux, puis ceux qui viennent ensuite. » Le croyant doit faire preuve de patience et de contentement, tout en prenant les moyens et en pensant du bien d’Allah.',
    ['القرآن الكريم، البقرة 155 • رواه الترمذي', 'The Noble Quran, Al-Baqarah 155 • Narrated by at-Tirmidhi', 'Le Noble Coran, Al-Baqara 155 • Rapporté par at-Tirmidhi'],
    x=['حكمه (?:ال)?(?:ابتلاء|بلاء|مصائب|مصيبه|مرض|اختبار)', 'الحكمه من (?:ال)?(?:ابتلاء|بلاء|مصائب|مصيبه|مرض|اختبار)', 'لماذا يبتلي', 'ما فائده الابتلاء', 'معني الابتلاء', 'لماذا ابتلاني', 'لماذا يبتلينا']))

A(e('kufr_meaning',
    ['ما هو الكفر', 'ما معنى الكفر', 'ما هي أنواع الكفر'],
    [],
    'الكفر في الشرع هو جحود ما علم من دين الله بالضرورة أو الإعراض عنه، وأصله في اللغة الستر والتغطية. وهو نوعان: كفر أكبر يُخرج من الملة كإنكار وجود الله أو الشرك به أو الاستهزاء بالدين، وكفر أصغر لا يُخرج من الملة كبعض الكبائر (ويسمى كفرًا دون كفر). والتكفير حكم خطير لا يتولاه إلا العلماء الراسخون، فلا يحل لنا أن نكفّر أحدًا بلا علم ودليل.',
    'In Islamic law, kufr (disbelief) is denying what is known as essential to Allah’s religion, or turning away from it; in language it means covering or concealing. It is of two kinds: major kufr, which takes a person out of Islam, such as denying that Allah exists, associating partners with Him or mocking the religion; and minor kufr, which does not take one out of Islam, such as some major sins (called “kufr less than kufr”). Declaring someone a disbeliever is a grave ruling that only deeply grounded scholars may handle, so we must not label anyone a disbeliever without knowledge and proof.',
    'En droit islamique, le koufr (mécréance) consiste à nier ce qui est connu comme essentiel dans la religion d’Allah, ou à s’en détourner ; en langue, il signifie couvrir ou voiler. Il est de deux sortes : le koufr majeur, qui fait sortir de l’Islam, comme nier l’existence d’Allah, Lui associer quelqu’un ou se moquer de la religion ; et le koufr mineur, qui ne fait pas sortir de l’Islam, comme certains grands péchés (appelé « koufr moindre »). Déclarer quelqu’un mécréant est un jugement grave que seuls les savants profondément enracinés peuvent prononcer ; nous ne devons donc taxer personne de mécréance sans science ni preuve.',
    'العقيدة الإسلامية',
    x=['ما هو الكفر', 'ما معني الكفر', 'تعريف الكفر', 'انواع الكفر', 'الكفر الاكبر', 'الكفر الاصغر', 'ما هو الكفر']))

A(e('islam_meaning',
    ['ما معنى الإسلام', 'ما هو الإسلام', 'ما هي حقيقة الإسلام'],
    [],
    'الإسلام معناه الاستسلام لله بالتوحيد والانقياد له بالطاعة والبراءة من الشرك. وهو دين جميع الأنبياء: ﴿إِنَّ الدِّينَ عِندَ اللَّهِ الْإِسْلَامُ﴾. وفي الاصطلاح: الشهادتان وأركان الإسلام الخمسة. وكلمة الإسلام من «السِّلم» و«السلام»، أي الاستسلام لله والسلامة بطاعته. وقد شرحه النبي ﷺ في حديث جبريل بأركانه الخمسة، ثم الإيمان بأركانه الستة، ثم الإحسان.',
    'Islam means submitting to Allah through belief in His oneness, obeying Him and being free of polytheism. It is the religion of all the prophets: “Indeed, the religion in the sight of Allah is Islam.” In technical terms it is the two testimonies and the five pillars of Islam. The word comes from “silm” and “salam”, meaning submission to Allah and safety through obeying Him. The Prophet ﷺ explained it in the hadith of Jibril through its five pillars, then faith with its six pillars, then ihsan.',
    'L’Islam signifie se soumettre à Allah par le monothéisme, Lui obéir et se désolidariser du polythéisme. C’est la religion de tous les prophètes : « Certes, la religion auprès d’Allah est l’Islam. » Au sens technique, ce sont les deux attestations de foi et les cinq piliers de l’Islam. Le mot vient de « silm » et de « salam », c’est-à-dire la soumission à Allah et la sécurité par l’obéissance envers Lui. Le Prophète ﷺ l’a expliqué dans le hadith de Jibril par ses cinq piliers, puis la foi avec ses six piliers, puis l’ihsan.',
    ['القرآن الكريم، آل عمران 19 • رواه مسلم', 'The Noble Quran, Al ‘Imran 19 • Narrated by Muslim', 'Le Noble Coran, Al ‘Imran 19 • Rapporté par Muslim'],
    x=['ما معني الاسلام', 'ما هو الاسلام', 'تعريف الاسلام', 'ما هي حقيقه الاسلام', 'ما هو الدين الاسلامي', 'ما معني كلمه الاسلام']))

A(e('nabi_rasul',
    ['ما الفرق بين النبي والرسول', 'هل كل نبي رسول'],
    [],
    'النبي من أوحى الله إليه بشرع يعمل به ويدعو إليه، والرسول من أوحى الله إليه بشرع وأمره بتبليغه، وأكثر العلماء على أن الرسول أُرسل إلى قوم مكذِّبين. فكل رسول نبي وليس كل نبي رسولًا. وأولو العزم من الرسل خمسة: نوح وإبراهيم وموسى وعيسى ومحمد ﷺ. ومحمد ﷺ خاتم النبيين، لا نبي بعده.',
    'A prophet (nabi) is one to whom Allah revealed a law that he follows and calls to, and a messenger (rasul) is one to whom Allah revealed a law and commanded him to convey it; most scholars add that a messenger was sent to people who denied. So every messenger is a prophet, but not every prophet is a messenger. The five messengers of firm resolve are Nuh, Ibrahim, Musa, ‘Isa and Muhammad ﷺ. Muhammad ﷺ is the Seal of the Prophets; there is no prophet after him.',
    'Le prophète (nabi) est celui à qui Allah a révélé une loi qu’il applique et à laquelle il appelle, et le messager (rasoul) est celui à qui Allah a révélé une loi en lui ordonnant de la transmettre ; la plupart des savants ajoutent que le messager est envoyé à des gens qui démentent. Tout messager est donc prophète, mais tout prophète n’est pas messager. Les cinq messagers doués de fermeté sont Nouh, Ibrahim, Moussa, ‘Issa et Muhammad ﷺ. Muhammad ﷺ est le sceau des prophètes ; il n’y a pas de prophète après lui.',
    'العقيدة الإسلامية',
    x=['الفرق بين النبي والرسول', 'الفرق بين الرسول والنبي', 'فرق بين النبي والرسول', 'هل النبي هو الرسول', 'هل كل نبي رسول', 'ما الفرق بين (?:ال)?(?:نبي|رسول)']))

A(e('doubts_faith',
    ['عندي شكوك في ديني', 'أشعر بشك في وجود الله', 'تأتيني أفكار كفرية'],
    [],
    'الشكوك والوساوس في الإيمان تعرض لكثير من الناس، وهي ليست كفرًا ما دمت تكرهها وتدفعها. شكا بعض الصحابة للنبي ﷺ وسوسةً في صدورهم فقال: «ذاك صريح الإيمان». والعلاج: الاستعاذة بالله من الشيطان، والانتهاء عن الاسترسال في الفكرة، وقول «آمنت بالله ورسله»، وسؤال أهل العلم الموثوقين، وقراءة ما يقوّي اليقين. فاسأل ما شئت، فالإسلام يرحّب بالسؤال الصادق.',
    'Doubts and whispers about faith come to many people, and they are not disbelief as long as you dislike them and push them away. Some companions complained to the Prophet ﷺ about whispers in their hearts, and he said: “That is the clear faith.” The remedy: seek refuge in Allah from Satan, stop following the thought further, say “I believe in Allah and His messengers,” ask trusted scholars, and read what strengthens certainty. So ask whatever you wish; Islam welcomes a sincere question.',
    'Les doutes et les insinuations concernant la foi touchent beaucoup de gens, et ils ne sont pas de la mécréance tant que vous les détestez et les repoussez. Des compagnons s’étaient plaints au Prophète ﷺ d’insinuations dans leurs cœurs, et il a dit : « C’est cela, la foi pure. » Le remède : chercher refuge auprès d’Allah contre Satan, cesser de suivre la pensée plus loin, dire « J’ai cru en Allah et en Ses messagers », interroger des savants de confiance et lire ce qui renforce la certitude. Posez donc vos questions : l’Islam accueille la question sincère.',
    'MS',
    x=['(?:عندي|لدي|اشعر ب|تراودني|تاتيني|اصابتني|عندنا) (?:ال)?(?:شكوك|شك|وساوس)', 'شكوك (?:في|حول|ب) (?:ال)?(?:دين|ايمان|الله|اسلام)', 'شك (?:في|ب) (?:ال)?(?:دين|ايمان|الله|اسلام|وجود الله)', 'افكار كفريه', 'وسوسه في (?:ال)?(?:ايمان|دين|عقيده|الله)', 'اشك في (?:الله|ديني|الدين|وجود)', 'هل الشك كفر']))

A(e('shaytan_protection',
    ['كيف أتحصن من الشيطان', 'كيف أبعد الشيطان عني', 'كيف أحمي نفسي من الشيطان'],
    [],
    'للتحصّن من الشيطان: الاستعاذة بالله منه: ﴿وَقُل رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ﴾، والمحافظة على أذكار الصباح والمساء، وقراءة آية الكرسي قبل النوم، والمعوذات، وقول «بسم الله» عند الأكل والدخول والخروج، والمحافظة على الصلاة في وقتها وعلى الجماعة. ومن قال «لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير» مئة مرة في اليوم كانت له حرزًا من الشيطان يومه ذلك، كما في الصحيحين.',
    'To protect yourself from Satan: seek refuge in Allah from him: “And say: My Lord, I seek refuge in You from the incitements of the devils”; keep up the morning and evening adhkar, recite Ayat al-Kursi before sleep and the two protective surahs, say “Bismillah” when eating, entering and leaving, and keep the prayers on time and in congregation. Whoever says “There is no god but Allah alone, without partner; His is the dominion and His is the praise, and He is capable of all things” a hundred times a day will have a shield from Satan for that day, as in the two Sahihs.',
    'Pour vous protéger de Satan : cherchez refuge auprès d’Allah contre lui : « Et dis : Seigneur, je cherche refuge auprès de Toi contre les incitations des diables » ; maintenez les adhkar du matin et du soir, récitez le verset du Trône avant de dormir ainsi que les deux sourates protectrices, dites « Bismillah » en mangeant, en entrant et en sortant, et accomplissez les prières à l’heure et en groupe. Celui qui dit « Il n’y a de divinité qu’Allah, seul, sans associé ; à Lui la royauté et à Lui la louange, et Il est capable de toute chose » cent fois par jour aura une protection contre Satan pour cette journée, comme dans les deux Sahih.',
    ['القرآن الكريم، المؤمنون 97 • متفق عليه', 'The Noble Quran, Al-Mu’minun 97 • Agreed upon', 'Le Noble Coran, Al-Mou’minoun 97 • Rapporté par al-Boukhari et Muslim'],
    x=['(?:اتحصن|التحصن|تحصين|احصن|حصن) (?:نفسي )?(?:من )?(?:ال)?(?:شيطان|حسد|عين|جن)', 'ابعد الشيطان', 'اطرد الشيطان', 'كيف اتخلص من الشيطان', 'الاستعاذه من الشيطان', 'كيف احمي نفسي من الشيطان', 'الحمايه من الشيطان']))

A(e('hadith_qudsi',
    ['ما هو الحديث القدسي', 'ما الفرق بين الحديث القدسي والنبوي والقرآن'],
    [],
    'الحديث القدسي ما يرويه النبي ﷺ عن ربه عز وجل، ولفظه من النبي ﷺ ومعناه من الله على الراجح، ومنه: «يا عبادي، إني حرّمت الظلم على نفسي وجعلته بينكم محرمًا فلا تظالموا». وهو يختلف عن القرآن الذي هو كلام الله لفظًا ومعنى، المتعبَّد بتلاوته، المعجز، المتواتر، والذي لا يمسّه إلا طاهر. وأما الحديث النبوي فما صدر عن النبي ﷺ من قول أو فعل أو تقرير أو صفة.',
    'A hadith qudsi is what the Prophet ﷺ narrates from his Lord, the Mighty and Majestic; its wording is from the Prophet ﷺ and its meaning from Allah, according to the preferred view. An example: “O My servants, I have forbidden injustice for Myself and made it forbidden among you, so do not wrong one another.” It differs from the Quran, which is Allah’s speech in wording and meaning, recited as worship, inimitable and mutawatir, and touched only in purity. A prophetic hadith is whatever came from the Prophet ﷺ in word, action, approval or description.',
    'Le hadith qoudsi est ce que le Prophète ﷺ rapporte de son Seigneur, le Puissant et Majestueux ; sa formulation vient du Prophète ﷺ et son sens d’Allah, selon l’avis retenu. Exemple : « Ô Mes serviteurs, J’ai interdit l’injustice à Moi-même et Je l’ai rendue interdite entre vous ; ne vous opprimez donc pas les uns les autres. » Il diffère du Coran, qui est la parole d’Allah dans sa formulation et son sens, récitée comme adoration, inimitable et mutawatir, et que l’on ne touche qu’en état de pureté. Le hadith prophétique est tout ce qui émane du Prophète ﷺ en parole, en acte, en approbation ou en description.',
    'رواه مسلم',
    x=['الحديث القدسي', 'حديث قدسي', 'القدسي']))

A(e('death_fear',
    ['أنا أخاف من الموت', 'كيف أتغلب على الخوف من الموت', 'لماذا أخاف من الموت'],
    [],
    'الخوف من الموت أمر فطري، ويخفّ بالاستعداد له: التوبة، وحسن الظن بالله، والإكثار من الأعمال الصالحة، وتذكّر أن الموت انتقال إلى رحمة الله لمن آمن. قال ﷺ: «أكثروا من ذكر هاذم اللذات: الموت»، وقال الله تعالى في الحديث القدسي: «أنا عند ظن عبدي بي». وإن كان الخوف شديدًا ويعطّل حياتك فتحدث مع شخص تثق به أو مع مختص نفسي، فهذا لا ينافي الإيمان.',
    'Fear of death is natural, and it eases with preparation: repentance, thinking well of Allah, many good deeds, and remembering that death is a transition to Allah’s mercy for the believer. The Prophet ﷺ said: “Remember often the destroyer of pleasures: death,” and Allah says in a hadith qudsi: “I am as My servant thinks of Me.” If the fear is intense and disrupts your life, talk to someone you trust or a mental health professional; this does not contradict faith.',
    'La peur de la mort est naturelle et s’apaise par la préparation : le repentir, la bonne opinion d’Allah, les bonnes actions abondantes et le rappel que la mort est un passage vers la miséricorde d’Allah pour le croyant. Le Prophète ﷺ a dit : « Rappelez-vous souvent le destructeur des plaisirs : la mort », et Allah dit dans un hadith qoudsi : « Je suis auprès de l’idée que Mon serviteur se fait de Moi. » Si la peur est intense et perturbe votre vie, parlez-en à une personne de confiance ou à un spécialiste de la santé mentale ; cela ne contredit pas la foi.',
    ['رواه الترمذي • متفق عليه', 'Narrated by at-Tirmidhi • Agreed upon', 'Rapporté par at-Tirmidhi • Rapporté par al-Boukhari et Muslim'],
    x=['(?:اخاف|اخشي|ارهب|اهاب)(?: من)? (?:ال)?موت', 'خوفي من (?:ال)?موت', 'الخوف من (?:ال)?موت', 'رهاب (?:ال)?موت', 'لماذا (?:نخاف|اخاف) من (?:ال)?موت']))

A(e('dreams_ruya',
    ['ما تفسير الأحلام', 'ما الفرق بين الرؤيا والحلم', 'ماذا أفعل إذا رأيت حلما مزعجا'],
    [],
    'قال ﷺ: «الرؤيا الصالحة من الله، والحلم من الشيطان». فالرؤيا الصالحة بشرى من الله، أما الحلم المزعج فمن الشيطان، وهناك أيضًا حديث النفس. وإذا رأى المسلم ما يكره فيُسنّ له: أن يتفل عن يساره ثلاثًا تفلًا خفيفًا، ويستعيذ بالله من شرها ومن شر الشيطان، ولا يحدّث بها أحدًا، ويتحول عن جنبه الذي كان عليه، وإن شاء قام فصلّى؛ فإنها لا تضره بإذن الله. ويحدّث بالرؤيا الحسنة من يحب. وتفسير الرؤى لا يُقطع به.',
    'The Prophet ﷺ said: “A good dream is from Allah, and a bad dream is from Satan.” A good dream is glad news from Allah, while a disturbing dream is from Satan, and there is also the self’s own talk. If a Muslim sees something they dislike, it is recommended to spit lightly three times to the left, seek refuge in Allah from its evil and from Satan, not tell anyone about it, turn to the other side, and, if they wish, get up and pray; by Allah’s permission it will not harm them. A good dream may be told to someone you love. Interpreting dreams is never certain.',
    'Le Prophète ﷺ a dit : « Le bon rêve vient d’Allah, et le mauvais rêve vient de Satan. » Le bon rêve est une bonne nouvelle d’Allah, tandis que le rêve troublant vient de Satan, et il y a aussi les propos de l’âme. Si le musulman voit quelque chose qu’il déteste, il est recommandé de cracher légèrement trois fois sur sa gauche, de chercher refuge auprès d’Allah contre son mal et contre Satan, de n’en parler à personne, de se tourner de l’autre côté et, s’il le souhaite, de se lever et de prier ; avec la permission d’Allah, cela ne lui nuira pas. On peut raconter un bon rêve à quelqu’un que l’on aime. L’interprétation des rêves n’est jamais certaine.',
    'M',
    x=['تفسير (?:ال)?(?:احلام|حلم|رويا)', 'معني (?:ال)?(?:احلام|حلم|رويا)', 'الرويا الصالحه', 'الفرق بين الرويا والحلم', 'الاحلام في الاسلام', 'حكم تفسير الاحلام', 'رايت (?:في )?(?:ال)?(?:منام|حلم)', 'حلم مزعج', 'كابوس']))

# ---------------- السيرة والتاريخ ----------------
A(e('prophet_wives',
    ['من هي زوجات النبي', 'كم عدد زوجات الرسول', 'من هن أمهات المؤمنين'],
    [],
    'تزوّج النبي ﷺ إحدى عشرة امرأة، توفيت اثنتان في حياته (خديجة وزينب بنت خزيمة)، وتوفي عن تسع: عائشة، وحفصة، وأم سلمة، وسودة، وزينب بنت جحش، وجويرية، وأم حبيبة، وصفية، وميمونة رضي الله عنهن. وأولهن خديجة بنت خويلد، ولم يتزوج عليها حتى ماتت. ويُسمَّين أمهات المؤمنين، قال تعالى: ﴿النَّبِيُّ أَوْلَىٰ بِالْمُؤْمِنِينَ مِنْ أَنفُسِهِمْ ۖ وَأَزْوَاجُهُ أُمَّهَاتُهُمْ﴾.',
    'The Prophet ﷺ married eleven women. Two died in his lifetime (Khadijah and Zaynab bint Khuzaymah), and he left nine at his death: ‘A’ishah, Hafsah, Umm Salamah, Sawdah, Zaynab bint Jahsh, Juwayriyah, Umm Habibah, Safiyyah and Maymunah, may Allah be pleased with them. The first was Khadijah bint Khuwaylid, and he did not marry another wife while she was alive. They are called the Mothers of the Believers. Allah says: “The Prophet is closer to the believers than their own selves, and his wives are their mothers.”',
    'Le Prophète ﷺ a épousé onze femmes. Deux sont décédées de son vivant (Khadija et Zaynab bint Khouzayma), et il en a laissé neuf à sa mort : ‘A’icha, Hafsa, Oumm Salama, Sawda, Zaynab bint Jahch, Jouwayriya, Oumm Habiba, Safiyya et Maymouna, qu’Allah les agrée. La première fut Khadija bint Khouwaylid, et il n’a pas pris d’autre épouse tant qu’elle était en vie. Elles sont appelées les Mères des croyants. Allah dit : « Le Prophète a plus de droit sur les croyants qu’eux-mêmes, et ses épouses sont leurs mères. »',
    ['السيرة النبوية • القرآن الكريم، الأحزاب 6', 'The Prophet’s biography • The Noble Quran, Al-Ahzab 6', 'La biographie du Prophète • Le Noble Coran, Al-Ahzab 6'],
    x=['زوجات (?:ال)?(?:نبي|رسول)', 'ازواج (?:ال)?(?:نبي|رسول)', 'امهات المومنين', 'نساء (?:ال)?(?:نبي|رسول)', 'كم (?:عدد )?(?:زوجه|زوجات|زوجة).*(?:نبي|رسول)', 'من هي زوجات', 'عدد زوجات']))

A(e('prophet_death',
    ['متى توفي النبي', 'كيف مات النبي ﷺ', 'ما هي وفاة الرسول'],
    [],
    'توفي النبي ﷺ يوم الاثنين الثاني عشر من ربيع الأول سنة 11 هـ (نحو 632م) على الأشهر، وله ثلاث وستون سنة، في بيت عائشة رضي الله عنها بالمدينة المنورة، بعد مرض أيام. ودُفن في حجرتها. ولما بلغ أبا بكر الخبر قال: «من كان يعبد محمدًا فإن محمدًا قد مات، ومن كان يعبد الله فإن الله حيّ لا يموت»، وتلا: ﴿وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ﴾.',
    'The Prophet ﷺ died on Monday, the twelfth of Rabi‘ al-Awwal in the year 11 AH (about 632 CE) according to the most famous view, at the age of sixty-three, in the house of ‘A’ishah, may Allah be pleased with her, in Madinah, after an illness of some days. He was buried in her chamber. When the news reached Abu Bakr, he said: “Whoever worshipped Muhammad, Muhammad has died; and whoever worships Allah, Allah is Living and never dies,” and recited: “Muhammad is but a messenger; messengers have passed away before him.”',
    'Le Prophète ﷺ est décédé le lundi douze de Rabi‘ al-Awwal de l’an 11 de l’Hégire (vers 632) selon l’avis le plus connu, à l’âge de soixante-trois ans, dans la maison de ‘A’icha, qu’Allah l’agrée, à Médine, après une maladie de quelques jours. Il a été enterré dans sa chambre. Quand la nouvelle est parvenue à Abou Bakr, il a dit : « Que celui qui adorait Muhammad sache que Muhammad est mort ; et que celui qui adore Allah sache qu’Allah est Vivant et ne meurt pas », puis il a récité : « Muhammad n’est qu’un messager ; des messagers l’ont précédé. »',
    ['رواه البخاري • القرآن الكريم، آل عمران 144', 'Narrated by al-Bukhari • The Noble Quran, Al ‘Imran 144', 'Rapporté par al-Boukhari • Le Noble Coran, Al ‘Imran 144'],
    x=['(?:متي|كيف|اين) (?:توفي|مات|وفاه) (?:ال)?(?:نبي|رسول|محمد)', 'وفاه (?:ال)?(?:نبي|رسول)', 'موت (?:ال)?(?:نبي|رسول)', 'متي توفي', 'متي مات (?:ال)?(?:نبي|رسول)', 'كيف مات (?:ال)?(?:نبي|رسول)'], pri=3))

A(e('ten_promised',
    ['من هم العشرة المبشرون بالجنة', 'اذكر المبشرين بالجنة'],
    [],
    'العشرة المبشَّرون بالجنة: أبو بكر الصديق، وعمر بن الخطاب، وعثمان بن عفان، وعلي بن أبي طالب، وطلحة بن عبيد الله، والزبير بن العوام، وعبد الرحمن بن عوف، وسعد بن أبي وقاص، وسعيد بن زيد، وأبو عبيدة بن الجراح رضي الله عنهم أجمعين. وقد جاء ذكرهم في حديث سعيد بن زيد رضي الله عنه.',
    'The ten promised Paradise are: Abu Bakr as-Siddiq, ‘Umar ibn al-Khattab, ‘Uthman ibn ‘Affan, ‘Ali ibn Abi Talib, Talhah ibn ‘Ubaydillah, az-Zubayr ibn al-‘Awwam, ‘Abd ar-Rahman ibn ‘Awf, Sa‘d ibn Abi Waqqas, Sa‘id ibn Zayd and Abu ‘Ubaydah ibn al-Jarrah, may Allah be pleased with them all. They are listed in the hadith of Sa‘id ibn Zayd, may Allah be pleased with him.',
    'Les dix à qui le Paradis a été promis sont : Abou Bakr as-Siddîq, ‘Omar ibn al-Khattab, ‘Outhman ibn ‘Affan, ‘Ali ibn Abi Talib, Talha ibn ‘Oubaydillah, az-Zoubayr ibn al-‘Awwam, ‘Abderrahmane ibn ‘Awf, Sa‘d ibn Abi Waqqas, Sa‘îd ibn Zayd et Abou ‘Oubayda ibn al-Jarrah, qu’Allah les agrée tous. Ils sont cités dans le hadith de Sa‘îd ibn Zayd, qu’Allah l’agrée.',
    'ADTI',
    x=['العشره المبشر', 'المبشرين بالجنه', 'المبشرون بالجنه', 'العشره المبشره']))

A(e('salahuddin',
    ['من هو صلاح الدين الأيوبي', 'ما هي معركة حطين', 'من حرر بيت المقدس'],
    [],
    'صلاح الدين الأيوبي (532–589هـ) قائد مسلم عُرف بشجاعته وعدله ورحمته، أسّس الدولة الأيوبية وجمع كلمة المسلمين في مصر والشام. انتصر على الصليبيين في معركة حطين سنة 583هـ، ثم حرّر بيت المقدس في رجب من العام نفسه (1187م) وعامل أهله بالرحمة. وتوفي في دمشق، وعُرف بزهده وحبه للجهاد والعلم.',
    'Salah ad-Din al-Ayyubi (532–589 AH) was a Muslim commander known for his courage, justice and mercy. He founded the Ayyubid state and united the Muslims of Egypt and the Levant. He defeated the Crusaders at the Battle of Hattin in 583 AH, then liberated Jerusalem in Rajab of the same year (1187 CE) and treated its people with mercy. He died in Damascus and was known for his simplicity and his love of jihad and knowledge.',
    'Salah ad-Din al-Ayyoubi (532–589 de l’Hégire) était un chef musulman connu pour son courage, sa justice et sa clémence. Il fonda l’État ayyoubide et unifia les musulmans d’Égypte et du Levant. Il vainquit les croisés à la bataille de Hattin en 583 de l’Hégire, puis libéra Jérusalem en Rajab de la même année (1187) et traita ses habitants avec clémence. Il mourut à Damas et était connu pour sa simplicité et son amour du jihad et de la science.',
    'السيرة النبوية',
    x=['صلاح الدين', 'معركه حطين', 'حطين', 'تحرير بيت المقدس', 'تحرير القدس', 'من حرر (?:بيت المقدس|القدس)']))

A(e('ahl_badr',
    ['من هم أهل بدر', 'كم عدد الصحابة في غزوة بدر', 'ما فضل أهل بدر'],
    [],
    'أهل بدر هم الصحابة الذين شهدوا غزوة بدر الكبرى في السابع عشر من رمضان من السنة الثانية للهجرة، وعددهم نحو 313 رجلًا، قاتلوا جيش قريش الذي بلغ نحو ألف مقاتل فنصرهم الله. ولهم فضل عظيم؛ قال ﷺ: «لعل الله اطّلع على أهل بدر فقال: اعملوا ما شئتم فقد غفرت لكم»، وهم من أفضل الصحابة، ومنهم عدد من العشرة المبشرين.',
    'The people of Badr are the companions who took part in the great Battle of Badr on the seventeenth of Ramadan in the second year after the Hijrah. They numbered about 313 men and fought the army of Quraysh, which was about a thousand fighters, and Allah gave them victory. They have great virtue. The Prophet ﷺ said: “Perhaps Allah has looked at the people of Badr and said: Do what you wish, for I have forgiven you.” They are among the best of the companions, and a number of the ten promised Paradise were among them.',
    'Les gens de Badr sont les compagnons qui ont pris part à la grande bataille de Badr, le dix-sept Ramadan de la deuxième année de l’Hégire. Ils étaient environ 313 hommes et ont combattu l’armée de Quraych, d’environ mille combattants, et Allah leur a accordé la victoire. Ils ont un grand mérite. Le Prophète ﷺ a dit : « Peut-être qu’Allah a regardé les gens de Badr et a dit : Faites ce que vous voulez, Je vous ai pardonné. » Ils comptent parmi les meilleurs compagnons, et plusieurs des dix à qui le Paradis a été promis étaient parmi eux.',
    'متفق عليه',
    x=['اهل بدر', 'اصحاب بدر', 'البدريين', 'عدد (?:المسلمين|الصحابه|الجيش) في (?:غزوه )?بدر', 'كم عدد (?:المسلمين|الصحابه|الجيش) في (?:غزوه )?بدر']))

A(e('fatima_zahra',
    ['من هي فاطمة الزهراء', 'من هي بنت النبي فاطمة'],
    [],
    'فاطمة الزهراء رضي الله عنها هي أصغر بنات النبي ﷺ من خديجة رضي الله عنها، زوجُ علي بن أبي طالب وأمّ الحسن والحسين وزينب وأم كلثوم. قال ﷺ: «فاطمة بضعة مني». وهي من سيدات نساء أهل الجنة، وكانت تشبه أباها في مشيته، وعُرفت بالصبر والزهد وحسن الخلق. وتوفيت بعده بنحو ستة أشهر.',
    'Fatimah az-Zahra, may Allah be pleased with her, was the youngest daughter of the Prophet ﷺ and Khadijah, may Allah be pleased with her. She was the wife of ‘Ali ibn Abi Talib and mother of al-Hasan, al-Husayn, Zaynab and Umm Kulthum. The Prophet ﷺ said: “Fatimah is a part of me.” She is among the leading women of Paradise, resembled her father in his walk, and was known for patience, simplicity and good character. She died about six months after him.',
    'Fatima az-Zahra, qu’Allah l’agrée, était la plus jeune fille du Prophète ﷺ et de Khadija, qu’Allah l’agrée. Elle était l’épouse de ‘Ali ibn Abi Talib et la mère d’al-Hassan, d’al-Houssayn, de Zaynab et d’Oumm Koulthoum. Le Prophète ﷺ a dit : « Fatima est une partie de moi. » Elle compte parmi les maîtresses des femmes du Paradis, ressemblait à son père dans sa démarche et était connue pour sa patience, sa simplicité et son bon caractère. Elle est décédée environ six mois après lui.',
    'متفق عليه',
    x=['فاطمه الزهراء', 'فاطمه بنت (?:محمد|رسول الله|النبي)', 'بنت (?:ال)?نبي فاطمه', 'من هي فاطمه']))

A(e('ansar_muhajirun',
    ['من هم الأنصار والمهاجرون', 'ما الفرق بين المهاجرين والأنصار', 'من هم الأنصار'],
    [],
    'المهاجرون هم الصحابة الذين هاجروا من مكة إلى المدينة تاركين ديارهم وأموالهم نصرةً لدين الله، والأنصار هم أهل المدينة من الأوس والخزرج الذين آووا النبي ﷺ والمهاجرين ونصروهم. وقد آخى النبي ﷺ بينهم فقاسم الأنصار المهاجرين أموالهم ودورهم. وأثنى الله على الفريقين في سورة الحشر: ﴿وَالَّذِينَ تَبَوَّءُوا الدَّارَ وَالْإِيمَانَ مِن قَبْلِهِمْ يُحِبُّونَ مَنْ هَاجَرَ إِلَيْهِمْ﴾.',
    'The Muhajirun are the companions who migrated from Makkah to Madinah, leaving behind their homes and wealth in support of Allah’s religion. The Ansar are the people of Madinah from the Aws and Khazraj tribes who sheltered and supported the Prophet ﷺ and the Muhajirun. The Prophet ﷺ paired them as brothers, and the Ansar shared their wealth and homes with the Muhajirun. Allah praised both groups in Surat al-Hashr: “And those who were settled in the home and in faith before them love those who emigrated to them.”',
    'Les Mouhajirouns sont les compagnons qui ont émigré de La Mecque à Médine en laissant derrière eux leurs maisons et leurs biens pour soutenir la religion d’Allah. Les Ansars sont les habitants de Médine, issus des tribus des Aws et des Khazraj, qui ont accueilli et soutenu le Prophète ﷺ et les Mouhajirouns. Le Prophète ﷺ les a associés en frères, et les Ansars ont partagé leurs biens et leurs maisons avec les Mouhajirouns. Allah a loué les deux groupes dans la sourate Al-Hachr : « Et ceux qui, avant eux, s’étaient installés dans la demeure et dans la foi aiment ceux qui ont émigré vers eux. »',
    ['القرآن الكريم، الحشر 9', 'The Noble Quran, Al-Hashr 9', 'Le Noble Coran, Al-Hachr 9'],
    x=['(?:ال)?انصار و(?:ال)?مهاجر', '(?:ال)?مهاجر.*و(?:ال)?انصار', 'من هم (?:ال)?انصار', 'من هم (?:ال)?مهاجر', 'ما معني (?:ال)?انصار', 'ما معني (?:ال)?مهاجر']))

A(e('umar_abdulaziz',
    ['من هو عمر بن عبد العزيز', 'لماذا سمي عمر بن عبد العزيز خامس الخلفاء الراشدين'],
    [],
    'عمر بن عبد العزيز (61–101هـ) هو الخليفة الأموي الثامن، يُلقّب بخامس الخلفاء الراشدين لعدله وزهده. حكم نحو سنتين ونصف، فردّ المظالم إلى أهلها، وبسط العدل حتى يُروى أنه لم يوجد في عهده من يأخذ الزكاة لكثرة الغنى، وأمر بتدوين الحديث النبوي رسميًا، وأوقف سبّ الصحابة على المنابر. توفي في دير سمعان قرب حلب شابًا في الأربعين تقريبًا.',
    'Umar ibn ‘Abd al-‘Aziz (61–101 AH) was the eighth Umayyad caliph, nicknamed the fifth of the Rightly Guided Caliphs for his justice and simplicity. He ruled about two and a half years, returned wrongs to their owners and spread justice so widely that it is narrated that no one could be found to take zakat in his time because of general wealth. He ordered the prophetic hadith to be officially recorded and stopped the cursing of companions from the pulpits. He died at Dayr Sim‘an near Aleppo, aged about forty.',
    'Omar ibn ‘Abd al-‘Aziz (61–101 de l’Hégire) fut le huitième calife omeyyade, surnommé le cinquième des califes bien guidés pour sa justice et sa simplicité. Il a gouverné environ deux ans et demi, a rendu les torts à leurs propriétaires et a répandu la justice au point qu’on rapporte qu’on ne trouvait plus personne pour recevoir la zakat à son époque, tant la richesse était générale. Il a ordonné la mise par écrit officielle du hadith prophétique et a fait cesser les insultes contre les compagnons du haut des chaires. Il est mort à Dayr Sim‘an, près d’Alep, âgé d’environ quarante ans.',
    'السيرة النبوية',
    x=['عمر بن عبد العزيز']))

A(e('gazawat_count',
    ['كم عدد غزوات النبي', 'ما هي أهم غزوات النبي', 'اذكر غزوات الرسول'],
    [],
    'خرج النبي ﷺ في سبع وعشرين غزوة على الأشهر، وقاتل بنفسه في نحو تسع منها، وبعث نحو ستين سرية (على اختلاف العدّ). ومن أشهر غزواته: بدر (2هـ) وأحد (3هـ) والخندق (5هـ) وصلح الحديبية (6هـ) وخيبر (7هـ) وفتح مكة (8هـ) وحنين (8هـ) وتبوك (9هـ). وكانت في أكثرها أمة قليلة العدد والعدة تواجه عدوًا أكثر منها.',
    'The Prophet ﷺ went out on twenty-seven expeditions according to the most famous count, and fought in person in about nine of them, and he sent out about sixty smaller expeditions (counts differ). His best-known campaigns include Badr (2 AH), Uhud (3 AH), the Trench (5 AH), the Treaty of al-Hudaybiyah (6 AH), Khaybar (7 AH), the Conquest of Makkah (8 AH), Hunayn (8 AH) and Tabuk (9 AH). In most of them, a community small in number and equipment faced a larger enemy.',
    'Le Prophète ﷺ est parti pour vingt-sept expéditions selon le décompte le plus connu, et il a combattu en personne dans environ neuf d’entre elles ; il a aussi envoyé une soixantaine de petites expéditions (les décomptes varient). Parmi ses campagnes les plus connues : Badr (an 2), Ouhoud (an 3), le Fossé (an 5), le traité d’al-Houdaybiya (an 6), Khaybar (an 7), la conquête de La Mecque (an 8), Hounayn (an 8) et Tabouk (an 9). Dans la plupart d’entre elles, une communauté peu nombreuse et peu équipée faisait face à un ennemi plus nombreux.',
    'السيرة النبوية',
    x=['(?:عدد|كم) غزوات', 'غزوات (?:ال)?(?:نبي|رسول)', 'اهم غزوات', 'كم غزوه', 'ما هي غزوات']))
