# -*- coding: utf-8 -*-
"""دفعة 1: الصلاة والصيام والزكاة والحج وعلوم القرآن (ردود الهدهد المنتقاة)."""
from .base import e

E = []
A = E.append

# ---------------- الصلاة ----------------
A(e('qada_salah',
    ['كيف أقضي الصلاة الفائتة', 'نسيت صلاة العصر ماذا أفعل', 'هل أقضي الصلوات التي تركتها'],
    [['قضاء', 'اقضي', 'اقضى', 'فائته', 'فوائت', 'فاتتني', 'فاتني', 'نسيت', 'نمت عن', 'تركت'], ['صلاه', 'صلوات', 'الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء']],
    'من نسي صلاة أو نام عنها صلّاها حين يذكرها، قال ﷺ: «من نسي صلاة فليصلِّ إذا ذكرها، لا كفارة لها إلا ذلك». ويُستحب أن يقضي الفوائت مرتبةً قدر الإمكان. أما من تركها عمدًا فعليه التوبة الصادقة، ويرى جمهور العلماء وجوب قضائها، ويرى بعضهم أن التوبة والإكثار من النوافل تكفيه.',
    'Whoever forgets a prayer or sleeps through it should pray it as soon as they remember. The Prophet ﷺ said: “Whoever forgets a prayer, let him pray it when he remembers it; there is no expiation for it except that.” It is best to make up missed prayers in order, as far as possible. As for someone who left a prayer on purpose, they must repent sincerely; most scholars say it must still be made up, while some say sincere repentance and extra voluntary prayers are enough.',
    'Celui qui oublie une prière ou s’endort au moment de la faire doit l’accomplir dès qu’il s’en souvient. Le Prophète ﷺ a dit : « Celui qui oublie une prière, qu’il la fasse dès qu’il s’en souvient ; il n’y a pas d’autre expiation que cela. » Il est préférable de rattraper les prières manquées dans l’ordre, autant que possible. Quant à celui qui a délaissé une prière volontairement, il doit se repentir sincèrement ; la plupart des savants estiment qu’il doit tout de même la rattraper, tandis que certains jugent suffisants le repentir sincère et les prières surérogatoires.',
    'M', fq=1))

A(e('salah_laugh',
    ['هل تبطل الصلاة بالضحك', 'ما الذي يبطل الصلاة', 'ما هي مبطلات الصلاة'],
    [['تبطل', 'يبطل', 'مبطلات', 'يفسد', 'تفسد', 'مفسدات'], ['صلاه', 'الصلاه']],
    'القهقهة (الضحك بصوت) تبطل الصلاة باتفاق العلماء، أما التبسّم فلا يبطلها. ومن مبطلات الصلاة أيضًا: الكلام عمدًا، والحركة الكثيرة المتوالية، وترك ركن أو شرط عمدًا، والأكل والشرب، وانتقاض الوضوء، وكشف العورة. ومن سها فله سجود السهو.',
    'Loud laughter breaks the prayer by the agreement of scholars, but a smile does not. Other things that invalidate the prayer: speaking on purpose, a lot of continuous movement, deliberately leaving out a pillar or condition, eating or drinking, losing ablution, and uncovering the awrah. If someone errs by mistake, they perform the prostration of forgetfulness.',
    'Le rire bruyant annule la prière, de l’avis unanime des savants, alors que le sourire ne l’annule pas. Autres choses qui invalident la prière : parler volontairement, les mouvements nombreux et continus, omettre volontairement un pilier ou une condition, manger ou boire, perdre l’état de pureté et découvrir l’awra. En cas d’erreur involontaire, on accomplit la prosternation de l’oubli.',
    'الفقه (قول العلماء)', fq=0))

A(e('qunut',
    ['ما هو القنوت', 'ما دعاء القنوت', 'ما هو قنوت الوتر'],
    [['قنوت', 'القنوت']],
    'القنوت دعاءٌ يُقال في الصلاة وقوفًا. وأشهر مواضعه الوتر، وقنوت النازلة حين تصيب المسلمين شدة. وهو سنة عند جمهور الفقهاء في الوتر، وللفقهاء تفاصيل في موضعه (قبل الركوع أو بعده) وفي قنوت الفجر. ومن دعاء القنوت المأثور:',
    'Qunut is a supplication made while standing in prayer. It is best known in the Witr prayer, and as the “qunut of calamity” when hardship strikes the Muslims. Most jurists consider it a Sunnah in Witr, and they differ on details such as whether it comes before or after bowing, and on qunut in the Fajr prayer. One of the reported supplications of qunut:',
    'Le qunut est une invocation faite debout pendant la prière. Il est surtout connu dans la prière du Witr, ainsi que sous la forme du « qunut de l’épreuve » lorsque les musulmans subissent une calamité. La plupart des juristes le considèrent comme une sunna dans le Witr, avec des divergences sur les détails (avant ou après l’inclinaison) et sur le qunut de la prière de l’aube. Voici l’une des invocations rapportées :',
    'ADTI', du=['اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ، وَإِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ، تَبَارَكْتَ رَبَّنَا وَتَعَالَيْتَ']))

A(e('raise_hands_dua',
    ['ما حكم رفع اليدين في الدعاء', 'هل أرفع يدي عند الدعاء'],
    [['رفع', 'ارفع', 'ارفع'], ['اليدين', 'يدي', 'الايدي', 'اليد'], ['دعاء', 'الدعاء', 'ادعو', 'ادعوا']],
    'يُستحب رفع اليدين في الدعاء، قال ﷺ: «إن ربكم تبارك وتعالى حيي كريم، يستحيي من عبده إذا رفع يديه إليه أن يردهما صفرًا خائبتين». وقد رفع النبي ﷺ يديه في مواضع كثيرة منها الاستسقاء ويوم عرفة. أما رفعهما بعد الصلاة المكتوبة فاختلف العلماء فيه، فمنهم من أجازه ومنهم من لم يره من الهدي.',
    'Raising the hands in supplication is recommended. The Prophet ﷺ said: “Your Lord, blessed and exalted, is modest and generous; He is shy to turn back empty and disappointed the hands of His servant when he raises them to Him.” The Prophet ﷺ raised his hands in many situations, such as the prayer for rain and on the day of Arafah. As for raising them right after the obligatory prayers, scholars differ: some allow it and some do not consider it part of his guidance.',
    'Lever les mains pendant l’invocation est recommandé. Le Prophète ﷺ a dit : « Votre Seigneur, béni et exalté soit-Il, est pudique et généreux ; Il a honte de renvoyer les mains vides et déçues de Son serviteur lorsqu’il les lève vers Lui. » Le Prophète ﷺ a levé les mains en de nombreuses occasions, comme lors de la prière pour la pluie et le jour d’Arafa. Quant à les lever juste après les prières obligatoires, les savants divergent : certains l’autorisent, d’autres n’y voient pas une partie de sa pratique.',
    'ADTI', fq=1))

A(e('safar_salah',
    ['كيف أصلي وأنا مسافر', 'ما حكم قصر الصلاة في السفر', 'كم المسافة التي يقصر فيها المسافر'],
    [['قصر', 'اقصر', 'يقصر', 'تقصر', 'اصلي', 'صلاه', 'الصلاه', 'جمع', 'الجمع', 'صلاتين', 'الصلاتين'], ['مسافر', 'السفر', 'سفر', 'سافرت', 'المسافر']],
    'المسافر يقصر الصلاة الرباعية (الظهر والعصر والعشاء) إلى ركعتين، ولا قصر في الفجر والمغرب. وسأل بعض الصحابة النبي ﷺ عن القصر فقال: «صدقة تصدق الله بها عليكم فاقبلوا صدقته». ويجوز للمسافر الجمع بين الظهر والعصر وبين المغرب والعشاء. والمسافة المعتبرة عند جمهور العلماء نحو 80 كيلومترًا، ويقصر ما دام مسافرًا حتى يعود أو ينوي الإقامة المعتبرة.',
    'A traveler shortens the four-unit prayers (Dhuhr, Asr and Isha) to two units; Fajr and Maghrib are not shortened. When some companions asked the Prophet ﷺ about it, he said: “It is a charity that Allah has given you, so accept His charity.” A traveler may also combine Dhuhr with Asr and Maghrib with Isha. Most scholars consider the distance for shortening to be about 80 kilometres, and the traveler keeps shortening until returning home or intending a settled stay.',
    'Le voyageur raccourcit les prières de quatre unités (Dhuhr, Asr et Isha) à deux unités ; Fajr et Maghrib ne sont pas raccourcies. Lorsque des compagnons l’ont interrogé à ce sujet, le Prophète ﷺ a dit : « C’est une aumône qu’Allah vous a accordée ; acceptez donc Son aumône. » Le voyageur peut aussi réunir Dhuhr avec Asr et Maghrib avec Isha. La plupart des savants retiennent une distance d’environ 80 kilomètres, et le voyageur continue à raccourcir jusqu’à son retour ou jusqu’à l’intention d’un séjour établi.',
    'MS', fq=1))

A(e('jumuah',
    ['ما هي صلاة الجمعة وشروطها', 'ما حكم صلاة الجمعة', 'كيف تؤدى صلاة الجمعة'],
    [['جمعه', 'الجمعه'], ['صلاه', 'حكم', 'شروط', 'شروطها', 'فرض', 'واجبه', 'تؤدي', 'تصلي', 'اصلي']],
    'صلاة الجمعة فرض عين على الرجل المسلم المقيم البالغ العاقل، وتُصلّى ركعتين بعد خطبتين بدل الظهر. قال تعالى: ﴿إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَى ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ﴾. ويُسنّ الاغتسال والتطيب ولبس أجمل الثياب والتبكير وقراءة سورة الكهف والإكثار من الصلاة على النبي ﷺ. وتسقط عن المرأة والمسافر والمريض والصبي، ومن حضرها منهم صحّت صلاته.',
    'The Friday prayer is an individual obligation on every Muslim man who is resident, adult and sane. It is prayed as two units after two sermons, in place of Dhuhr. Allah says: “When the call is made for prayer on Friday, hasten to the remembrance of Allah and leave off trade.” It is recommended to bathe, wear perfume and your best clothes, go early, recite Surat al-Kahf and send many blessings on the Prophet ﷺ. It is not obligatory for women, travelers, the sick and children, and if any of them attends, their prayer is valid.',
    'La prière du vendredi est une obligation individuelle pour tout musulman de sexe masculin, résident, majeur et sain d’esprit. Elle se fait en deux unités après deux sermons, à la place du Dhuhr. Allah dit : « Lorsqu’on appelle à la prière du vendredi, hâtez-vous vers le rappel d’Allah et laissez le commerce. » Il est recommandé de faire la grande ablution, de se parfumer, de porter ses plus beaux vêtements, de se rendre tôt à la mosquée, de réciter la sourate al-Kahf et d’invoquer abondamment les bénédictions sur le Prophète ﷺ. Elle n’est pas obligatoire pour les femmes, les voyageurs, les malades et les enfants ; si l’un d’eux y assiste, sa prière est valable.',
    ['القرآن الكريم، الجمعة 9', 'The Noble Quran, Al-Jumu’ah 9', 'Le Noble Coran, Al-Joumou’a 9']))

A(e('eid_prayer',
    ['كم ركعة صلاة العيد', 'كيف تصلى صلاة العيد', 'ما حكم صلاة العيد'],
    [['عيد', 'العيد', 'العيدين'], ['صلاه', 'ركعه', 'ركعات', 'اصلي', 'تصلي', 'تصلى']],
    'صلاة العيد ركعتان بلا أذان ولا إقامة، تُصلّى بعد ارتفاع الشمس، ثم يخطب الإمام بعدها. ويُكبَّر فيها تكبيرات زائدة: سبعٌ في الأولى وخمسٌ في الثانية عند أكثر الفقهاء، ومن صلّى خلف إمام تابعه. وحكمها: سنة مؤكدة عند المالكية والشافعية، وواجبة عند الحنفية، وفرض كفاية عند الحنابلة. ويُسنّ الغسل والتطيب ولبس الجديد، والأكل قبل الخروج في عيد الفطر، والتكبير، وتهنئة الناس.',
    'The Eid prayer is two units, without adhan or iqamah, prayed after the sun has risen, and the imam gives a sermon after it. Extra takbirs are said: seven in the first unit and five in the second according to most jurists, and whoever prays behind an imam follows him. Its ruling: a confirmed Sunnah for the Maliki and Shafi‘i schools, obligatory for the Hanafis, and a collective obligation for the Hanbalis. It is recommended to bathe, wear perfume and new clothes, eat before leaving on Eid al-Fitr, say the takbir and greet one another.',
    'La prière de l’Aïd comprend deux unités, sans appel à la prière ni iqama ; elle se fait après le lever du soleil, et l’imam prononce un sermon ensuite. On y ajoute des takbirs supplémentaires : sept dans la première unité et cinq dans la seconde selon la plupart des juristes, et celui qui prie derrière un imam le suit. Son statut : sunna confirmée chez les malikites et les chaféites, obligatoire chez les hanafites, obligation collective chez les hanbalites. Il est recommandé de faire la grande ablution, de se parfumer, de porter des vêtements neufs, de manger avant de sortir à l’Aïd al-Fitr, de dire le takbir et de se féliciter mutuellement.',
    'الفقه (قول العلماء)', fq=1))

A(e('janazah',
    ['كيف تصلى صلاة الجنازة', 'كيف أصلي على الميت', 'ما هي صفة صلاة الجنازة'],
    [['جنازه', 'الجنازه', 'الميت', 'ميت'], ['صلاه', 'اصلي', 'تصلي', 'تصلى', 'صفه']],
    'صلاة الجنازة فرض كفاية، تُصلّى قيامًا بلا ركوع ولا سجود، بأربع تكبيرات: بعد الأولى تُقرأ الفاتحة، وبعد الثانية الصلاة على النبي ﷺ (الصلاة الإبراهيمية)، وبعد الثالثة الدعاء للميت، وبعد الرابعة دعاء قصير ثم التسليم. ومن دعاء الميت ما رواه عوف بن مالك رضي الله عنه:',
    'The funeral prayer is a collective obligation. It is prayed standing, without bowing or prostration, with four takbirs: after the first, recite al-Fatihah; after the second, send blessings on the Prophet ﷺ (the Ibrahimic salawat); after the third, make supplication for the deceased; after the fourth, a short supplication and then the salam. One of the supplications for the deceased, narrated by ‘Awf ibn Malik:',
    'La prière funéraire est une obligation collective. Elle se fait debout, sans inclinaison ni prosternation, avec quatre takbirs : après le premier, on récite al-Fatiha ; après le deuxième, on invoque les bénédictions sur le Prophète ﷺ (les salawat d’Ibrahim) ; après le troisième, on invoque pour le défunt ; après le quatrième, une courte invocation puis le salut final. Parmi les invocations pour le défunt, celle rapportée par ‘Awf ibn Malik :',
    'MS', du=['اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ']))

A(e('kusuf',
    ['ما حكم صلاة الكسوف', 'كيف تصلى صلاة الخسوف', 'ماذا نفعل عند كسوف الشمس'],
    [['كسوف', 'الكسوف', 'خسوف', 'الخسوف', 'كسفت', 'خسفت']],
    'صلاة الكسوف والخسوف سنة مؤكدة عند حدوثه، وصفتها المشهورة ركعتان، في كل ركعة قيامان وركوعان وسجودان، تُطال فيها القراءة والركوع والسجود، ثم يخطب الإمام ويعظ الناس. قال ﷺ: «إن الشمس والقمر آيتان من آيات الله لا يخسفان لموت أحد ولا لحياته، فإذا رأيتم ذلك فادعوا الله وكبّروا وصلّوا وتصدّقوا».',
    'The prayer for a solar or lunar eclipse is a confirmed Sunnah when it happens. Its well-known form is two units, each with two standings, two bowings and two prostrations, with long recitation, bowing and prostration, followed by a sermon from the imam. The Prophet ﷺ said: “The sun and the moon are two signs of Allah; they do not eclipse because of anyone’s death or life. So when you see that, call upon Allah, say takbir, pray and give charity.”',
    'La prière de l’éclipse (solaire ou lunaire) est une sunna confirmée lorsqu’elle se produit. Sa forme connue : deux unités, chacune avec deux stations debout, deux inclinaisons et deux prosternations, avec une longue récitation, une longue inclinaison et une longue prosternation, suivies d’un sermon de l’imam. Le Prophète ﷺ a dit : « Le soleil et la lune sont deux signes d’Allah ; ils ne s’éclipsent pas pour la mort ou la vie de quelqu’un. Quand vous voyez cela, invoquez Allah, dites le takbir, priez et faites l’aumône. »',
    'M'))

A(e('women_jamaa',
    ['ما حكم صلاة المرأة في المسجد', 'هل يجوز للمرأة صلاة الجماعة', 'هل تصلي المرأة في المسجد'],
    [['مراه', 'المراه', 'النساء', 'نساء', 'المرأه', 'للمراه'], ['مسجد', 'المسجد', 'جماعه', 'الجماعه', 'المساجد']],
    'يجوز للمرأة حضور الجماعة في المسجد مع الستر وترك الزينة والطيب، ولا يُمنعن من ذلك؛ قال ﷺ: «لا تمنعوا إماء الله مساجد الله». وصلاتها في بيتها أفضل لها، لقوله ﷺ: «وبيوتهن خير لهن». أما الرجال فصلاة الجماعة في المسجد واجبة عليهم عند كثير من العلماء وسنة مؤكدة عند آخرين.',
    'A woman may attend congregational prayer in the mosque, covered and without adornment or perfume, and she should not be prevented from doing so. The Prophet ﷺ said: “Do not prevent the female servants of Allah from the mosques of Allah.” Praying at home is better for her, as he said: “and their homes are better for them.” For men, praying in congregation at the mosque is obligatory according to many scholars and a confirmed Sunnah according to others.',
    'La femme peut assister à la prière en groupe à la mosquée, couverte et sans parure ni parfum, et on ne doit pas l’en empêcher. Le Prophète ﷺ a dit : « N’empêchez pas les servantes d’Allah d’aller aux mosquées d’Allah. » Prier chez elle est cependant meilleur pour elle, comme il l’a dit : « et leurs maisons sont meilleures pour elles ». Pour les hommes, la prière en groupe à la mosquée est obligatoire selon de nombreux savants et sunna confirmée selon d’autres.',
    'M', fq=1))

A(e('forbidden_times',
    ['ما هي أوقات النهي عن الصلاة', 'متى يكره الصلاة', 'هل يجوز الصلاة بعد العصر'],
    [['اوقات النهي', 'وقت النهي', 'النهي', 'نهي', 'يكره', 'تكره'], ['صلاه', 'الصلاه', 'التنفل', 'النافله', 'الصلوات']],
    'تُكره النافلة المطلقة في ثلاثة أوقات: بعد صلاة الفجر حتى ترتفع الشمس قدر رمح، وعند قيام الشمس في كبد السماء حتى تزول، وبعد صلاة العصر حتى تغرب الشمس. ويُستثنى منها عند كثير من العلماء ما له سبب كتحية المسجد وقضاء الفوائت وصلاة الجنازة. أما الفرائض فتُصلّى في وقتها دائمًا.',
    'Voluntary prayers without a particular reason are disliked at three times: after the Fajr prayer until the sun has risen about a spear’s length, when the sun is at its height until it passes the zenith, and after the Asr prayer until sunset. Many scholars make exceptions for prayers with a cause, such as the greeting of the mosque, making up missed prayers and the funeral prayer. The obligatory prayers are always prayed in their time.',
    'Les prières surérogatoires sans motif particulier sont déconseillées à trois moments : après la prière de l’aube jusqu’à ce que le soleil s’élève d’environ une lance, lorsque le soleil est à son zénith jusqu’à ce qu’il décline, et après la prière de l’après-midi jusqu’au coucher du soleil. Beaucoup de savants font des exceptions pour les prières ayant une cause, comme la salutation de la mosquée, le rattrapage des prières manquées et la prière funéraire. Les prières obligatoires, elles, se font toujours à leur heure.',
    'MS', fq=1, x=['صل.*بعد العصر', 'صلاه.*بعد الفجر.*شمس', 'التنفل بعد (?:العصر|الفجر)']))

A(e('adhan_iqama',
    ['ما الفرق بين الأذان والإقامة', 'ما هي ألفاظ الأذان', 'كيف أجيب المؤذن'],
    [['اذان', 'الاذان', 'المؤذن', 'اقامه', 'الاقامه']],
    'الأذان إعلام بدخول وقت الصلاة، والإقامة إعلام بالقيام لأدائها. ألفاظ الأذان: الله أكبر، أشهد أن لا إله إلا الله، أشهد أن محمدًا رسول الله، حيَّ على الصلاة، حيَّ على الفلاح، الله أكبر، لا إله إلا الله، ويُزاد في أذان الفجر «الصلاة خير من النوم». والإقامة أخف منه وتزيد «قد قامت الصلاة». ويقول السامع مثل ما يقول المؤذن، إلا عند «حيّ على» فيقول: «لا حول ولا قوة إلا بالله»، ثم يصلي على النبي ﷺ ويقول بعد الأذان:',
    'The adhan announces that the time of prayer has come, and the iqamah announces that the prayer is about to begin. The adhan: Allahu akbar, I bear witness that there is no god but Allah, I bear witness that Muhammad is the Messenger of Allah, come to prayer, come to success, Allahu akbar, there is no god but Allah. In the Fajr adhan, “prayer is better than sleep” is added. The iqamah is shorter and adds “the prayer has begun”. The listener repeats what the muezzin says, except at “come to prayer / come to success”, where one says “There is no power and no strength except with Allah”; then one sends blessings on the Prophet ﷺ and says after the adhan:',
    'L’appel à la prière (adhan) annonce que l’heure de la prière est venue, et l’iqama annonce qu’elle va commencer. L’adhan : Allahou akbar, j’atteste qu’il n’y a pas de divinité en dehors d’Allah, j’atteste que Muhammad est le Messager d’Allah, venez à la prière, venez à la réussite, Allahou akbar, il n’y a pas de divinité en dehors d’Allah. Dans l’adhan de l’aube, on ajoute « la prière est meilleure que le sommeil ». L’iqama est plus brève et ajoute « la prière a commencé ». L’auditeur répète ce que dit le muezzin, sauf à « venez à la prière / venez à la réussite » où il dit : « Il n’y a de puissance ni de force qu’en Allah » ; puis il invoque les bénédictions sur le Prophète ﷺ et dit après l’adhan :',
    'M', du=['اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ']))

A(e('sick_prayer',
    ['كيف أصلي وأنا مريض لا أستطيع القيام', 'كيف يصلي المريض', 'صلاة المريض'],
    [['مريض', 'المريض', 'مرض', 'مريضه', 'تعبان', 'عاجز', 'اعجز'], ['صلاه', 'اصلي', 'يصلي', 'تصلي', 'الصلاه', 'القيام', 'اقف']],
    'المريض يصلي قائمًا، فإن عجز فقاعدًا، فإن عجز فعلى جنبه، لقوله ﷺ لعمران بن حصين: «صلِّ قائمًا، فإن لم تستطع فقاعدًا، فإن لم تستطع فعلى جنب». ويومئ بالركوع والسجود إن عجز عنهما، ويجعل السجود أخفض من الركوع. ولا تسقط الصلاة ما دام عقله حاضرًا، وله أن يجمع بين الصلاتين إن شق عليه التفريق.',
    'A sick person prays standing; if unable, sitting; and if unable, lying on the side. The Prophet ﷺ said to ‘Imran ibn Husayn: “Pray standing; if you cannot, then sitting; if you cannot, then on your side.” If they cannot bow or prostrate, they indicate them with a nod, making the prostration lower than the bowing. The prayer is not dropped as long as the mind is present, and the sick person may combine two prayers if separating them is hard.',
    'Le malade prie debout ; s’il ne le peut pas, assis ; et s’il ne le peut pas, couché sur le côté. Le Prophète ﷺ a dit à ‘Imran ibn Husayn : « Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté. » S’il ne peut pas s’incliner ni se prosterner, il les indique d’un signe de la tête, en rendant la prosternation plus basse que l’inclinaison. La prière ne tombe pas tant que l’esprit est présent, et le malade peut réunir deux prières s’il lui est pénible de les séparer.',
    'BU', fq=1))

A(e('istisqa',
    ['كيف تصلى صلاة الاستسقاء', 'ما دعاء الاستسقاء', 'ماذا نفعل عند قلة المطر'],
    [['استسقاء', 'الاستسقاء', 'استسقي', 'قحط', 'الجفاف', 'قلة المطر', 'قله المطر', 'انحباس']],
    'الاستسقاء طلب السقيا من الله عند القحط، وهو سنة؛ يخرج الناس متواضعين تائبين، ويصلّون ركعتين ويخطب الإمام ويكثر من الاستغفار والدعاء ويرفع الناس أيديهم. وفي الحديث الصحيح أن النبي ﷺ استسقى فقال:',
    'Istisqa is asking Allah for rain in times of drought, and it is a Sunnah. People go out humble and repentant, pray two units, the imam gives a sermon and makes much istighfar and supplication, and the people raise their hands. In the authentic hadith, when the Prophet ﷺ prayed for rain, he said:',
    'L’istisqa consiste à demander la pluie à Allah en période de sécheresse ; c’est une sunna. Les gens sortent humbles et repentants, accomplissent deux unités de prière, l’imam prononce un sermon en multipliant les demandes de pardon et les invocations, et l’assemblée lève les mains. Dans le hadith authentique, lorsque le Prophète ﷺ a demandé la pluie, il a dit :',
    'M', du=['اللَّهُمَّ أَغِثْنَا، اللَّهُمَّ أَغِثْنَا، اللَّهُمَّ أَغِثْنَا']))

A(e('salawat_prophet',
    ['ما فضل الصلاة على النبي', 'ما هي صيغة الصلاة الإبراهيمية', 'كيف أصلي على النبي'],
    [],
    'الصلاة على النبي ﷺ عبادة عظيمة أمر الله بها: ﴿إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾. وقال ﷺ: «من صلّى عليّ صلاةً صلّى الله عليه بها عشرًا». وأشهر صيغها الصلاة الإبراهيمية التي تُقال في التشهد:',
    'Sending blessings on the Prophet ﷺ is a great act of worship that Allah commanded: “Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, send blessings upon him and greet him with peace.” The Prophet ﷺ said: “Whoever sends one blessing upon me, Allah sends ten blessings upon him for it.” The best-known form is the Ibrahimic salawat said in the tashahhud:',
    'Invoquer les bénédictions sur le Prophète ﷺ est une grande adoration qu’Allah a ordonnée : « Certes, Allah et Ses anges prient sur le Prophète. Ô vous qui croyez, priez sur lui et adressez-lui le salut. » Le Prophète ﷺ a dit : « Quiconque prie une fois sur moi, Allah prie dix fois sur lui. » La formule la plus connue est celle d’Ibrahim, que l’on dit dans le tachahhoud :',
    ['القرآن الكريم، الأحزاب 56 • رواه مسلم', 'The Noble Quran, Al-Ahzab 56 • Narrated by Muslim', 'Le Noble Coran, Al-Ahzab 56 • Rapporté par Muslim'],
    x=['الصلاه علي (?:النبي|رسول|محمد)', 'اصلي علي (?:النبي|رسول)', 'الصلاه الابراهيميه', 'صيغه الصلاه علي', 'صيغ الصلاه علي', 'فضل الصلاه علي', 'فضل الصلوات علي', 'الصلوات علي النبي'],
    du=['اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ. اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ']))

# ---------------- الصيام والزكاة والحج ----------------
A(e('safar_fasting',
    ['ما حكم الفطر للمسافر', 'هل يجوز للمريض أن يفطر في رمضان', 'هل يجوز الإفطار في السفر'],
    [['فطر', 'الفطر', 'افطر', 'يفطر', 'الافطار', 'الإفطار', 'افطار', 'اصوم', 'الصيام', 'الصوم', 'صيام', 'يصوم'], ['مسافر', 'المسافر', 'السفر', 'سفر', 'مريض', 'المريض', 'المرض', 'مرض']],
    'رخّص الله للمريض الذي يشق عليه الصوم وللمسافر الفطر في رمضان ثم يقضيان عدة ما أفطرا من أيام أخر، قال تعالى: ﴿فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ﴾. فإن لم يشق الصوم على المسافر فالصوم أفضل عند جمهور العلماء، وإن شق عليه فالفطر أولى. ومن كان مرضه لا يُرجى برؤه فإنه يُطعم عن كل يوم مسكينًا.',
    'Allah allowed the sick, if fasting is hard for them, and the traveler to break the fast in Ramadan and make up the same number of days later. Allah says: “So whoever of you is ill or on a journey, then an equal number of other days.” If fasting is not hard for the traveler, fasting is better according to most scholars; if it is hard, breaking the fast is preferable. Someone whose illness is not expected to be cured feeds a poor person for each day instead.',
    'Allah a accordé au malade, si le jeûne lui est pénible, et au voyageur la permission de rompre le jeûne en Ramadan puis de rattraper le même nombre de jours. Allah dit : « Quiconque d’entre vous est malade ou en voyage, qu’il jeûne alors un nombre égal d’autres jours. » Si le jeûne n’est pas pénible pour le voyageur, jeûner est préférable selon la plupart des savants ; s’il l’est, rompre le jeûne est préférable. Celui dont la maladie n’est pas censée guérir nourrit un pauvre pour chaque jour.',
    ['القرآن الكريم، البقرة 184', 'The Noble Quran, Al-Baqarah 184', 'Le Noble Coran, Al-Baqara 184'], fq=1))

A(e('shawwal_six',
    ['ما فضل صيام الست من شوال', 'كيف أصوم الستة من شوال', 'هل يجوز صيام الست من شوال قبل القضاء'],
    [['شوال', 'ست شوال', 'الست'], ['صيام', 'صوم', 'اصوم', 'صام', 'فضل']],
    'قال ﷺ: «من صام رمضان ثم أتبعه ستًّا من شوال كان كصيام الدهر». ويجوز صيامها متتابعة أو متفرقة في شوال، والأفضل المبادرة بها بعد العيد. ومن عليه قضاء من رمضان فالأولى أن يبدأ بالقضاء ثم يصوم الست إن بقي في شوال وقت.',
    'The Prophet ﷺ said: “Whoever fasts Ramadan and then follows it with six days of Shawwal, it is as if they fasted for a lifetime.” The six days may be fasted consecutively or separately within Shawwal, and it is best to hurry to do them after Eid. If someone still owes days from Ramadan, it is better to start with making them up and then fast the six if there is time left in Shawwal.',
    'Le Prophète ﷺ a dit : « Quiconque jeûne le Ramadan puis le fait suivre de six jours de Chawwal, c’est comme s’il avait jeûné toute sa vie. » On peut jeûner ces six jours de suite ou séparément durant Chawwal, et il est préférable de s’y mettre rapidement après l’Aïd. Celui qui doit encore rattraper des jours de Ramadan fera mieux de commencer par ceux-ci, puis de jeûner les six jours s’il reste du temps en Chawwal.',
    'MS'))

A(e('laylat_qadr',
    ['ما هي ليلة القدر وعلاماتها', 'متى ليلة القدر', 'ما دعاء ليلة القدر'],
    [['ليله القدر']],
    'ليلة القدر خير من ألف شهر، قال تعالى: ﴿لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾. وهي في العشر الأواخر من رمضان، وأرجاها الليالي الوتر، وكثير من العلماء على أنها في السابع والعشرين. ومن علاماتها: ليلة هادئة معتدلة لا حارة ولا باردة، وتطلع شمس صبيحتها بيضاء لا شعاع لها. وقد علّم النبي ﷺ عائشة رضي الله عنها أن تقول فيها:',
    'The Night of Decree is better than a thousand months. Allah says: “The Night of Decree is better than a thousand months.” It falls in the last ten nights of Ramadan, most likely on the odd-numbered nights, and many scholars think it is the twenty-seventh. Some of its signs: a calm, mild night, neither hot nor cold, and the sun rises the next morning white, without rays. The Prophet ﷺ taught ‘A’ishah, may Allah be pleased with her, to say in it:',
    'La Nuit du Destin vaut mieux que mille mois. Allah dit : « La Nuit du Destin est meilleure que mille mois. » Elle se situe dans les dix dernières nuits du Ramadan, le plus probablement dans les nuits impaires, et de nombreux savants pensent qu’il s’agit de la vingt-septième. Parmi ses signes : une nuit calme et douce, ni chaude ni froide, et le soleil se lève le lendemain blanc, sans rayons. Le Prophète ﷺ a enseigné à ‘A’icha, qu’Allah l’agrée, de dire en cette nuit :',
    ['القرآن الكريم، القدر 3 • سنن الترمذي', 'The Noble Quran, Al-Qadr 3 • Sunan at-Tirmidhi', 'Le Noble Coran, Al-Qadr 3 • Sunan d’at-Tirmidhi'],
    du=['اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي']))

A(e('zakat_recipients',
    ['من هم مستحقو الزكاة', 'لمن تعطى الزكاة', 'ما هي مصارف الزكاة'],
    [['مستحقو', 'مستحق', 'مصارف', 'مصرف', 'تعطي', 'تدفع', 'تصرف', 'يستحق', 'تعطى', 'اعطي', 'ادفع', 'اصرف', 'لمن'], ['زكاه', 'الزكاه', 'الزكاة']],
    'مصارف الزكاة ثمانية ذكرها الله في آية الصدقات: الفقراء، والمساكين، والعاملون عليها (الجباة)، والمؤلفة قلوبهم، وفي الرقاب (تحرير العبيد وفك الأسرى)، والغارمون (أصحاب الديون)، وفي سبيل الله، وابن السبيل (المسافر المنقطع). ولا تُدفع الزكاة لغني، ولا لمن تلزمك نفقته كالوالدين والأولاد والزوجة، ولا لآل النبي ﷺ.',
    'The recipients of zakat are eight, mentioned by Allah in the verse of charities: the poor, the needy, those who collect it, those whose hearts are to be reconciled, freeing slaves and captives, those in debt, in the cause of Allah, and the stranded traveler. Zakat is not given to the wealthy, to those you must support such as parents, children and wife, nor to the family of the Prophet ﷺ.',
    'Les bénéficiaires de la zakat sont au nombre de huit, cités par Allah dans le verset des aumônes : les pauvres, les nécessiteux, ceux qui sont chargés de la collecter, ceux dont les cœurs sont à rallier, l’affranchissement des esclaves et des captifs, les endettés, la cause d’Allah et le voyageur en difficulté. La zakat ne se donne ni à un riche, ni à ceux dont vous avez la charge comme les parents, les enfants et l’épouse, ni à la famille du Prophète ﷺ.',
    ['القرآن الكريم، التوبة 60', 'The Noble Quran, At-Tawbah 60', 'Le Noble Coran, At-Tawba 60']))

A(e('khatm_ramadan',
    ['كيف أختم القرآن في رمضان', 'ما دعاء ختم القرآن', 'كم أقرأ كل يوم لأختم القرآن'],
    [['ختم', 'اختم', 'ختمه', 'ختمة', 'الختمه', 'ختام'], ['قران', 'القران', 'القرآن', 'قرآن', 'رمضان']],
    'لختم القرآن في رمضان: المصحف نحو 604 صفحات، فإن قرأت جزءًا واحدًا كل يوم (نحو 20 صفحة) ختمته في ثلاثين يومًا، أي نحو أربع صفحات بعد كل صلاة من الصلوات الخمس. والأهم الفهم والتدبر والخشوع لا مجرد السرعة. ولم يثبت دعاء مخصوص لختم القرآن، لكن يُستحب أن تدعو بخير الدنيا والآخرة، وأن تبدأ ختمة جديدة بعد ختمك.',
    'To finish the Quran in Ramadan: the mushaf has about 604 pages, so if you read one juz’ each day (about 20 pages) you finish in thirty days, which is about four pages after each of the five prayers. What matters most is understanding, reflection and humility, not just speed. No specific supplication for completing the Quran is authentically reported, but it is recommended to ask Allah for the good of this world and the next, and to start a new reading after you finish.',
    'Pour terminer le Coran en Ramadan : le mushaf compte environ 604 pages ; si vous lisez un juz’ par jour (environ 20 pages), vous le terminez en trente jours, soit environ quatre pages après chacune des cinq prières. L’essentiel est la compréhension, la réflexion et le recueillement, pas seulement la rapidité. Aucune invocation précise pour la fin du Coran n’est rapportée de façon authentique, mais il est recommandé de demander à Allah le bien de ce monde et de l’au-delà et de commencer une nouvelle lecture après avoir terminé.',
    'نور الفرقان'))

A(e('umrah_steps',
    ['كيف تؤدى العمرة خطوة بخطوة', 'ما هي مناسك العمرة', 'كيف أعتمر'],
    [['عمره', 'العمره', 'اعتمر', 'اعتمار'], ['كيف', 'خطوات', 'خطوه', 'مناسك', 'اداء', 'تؤدي', 'اؤدي', 'طريقه', 'صفه']],
    'تبدأ العمرة بالإحرام من الميقات: الاغتسال، ثم لبس ثياب الإحرام (للرجل إزار ورداء أبيضان)، ونية العمرة والتلبية: «لبيك اللهم عمرة». ثم تدخل المسجد الحرام فتطوف بالكعبة سبعة أشواط ابتداءً من الحجر الأسود، وتصلي ركعتين خلف مقام إبراهيم إن تيسر، وتشرب من ماء زمزم. ثم تسعى بين الصفا والمروة سبعة أشواط، وأخيرًا تحلق شعرك أو تقصّره (والمرأة تقصّ قدر أنملة)، وبذلك تنتهي العمرة.',
    'Umrah begins with ihram at the miqat: bathe, put on the ihram clothes (for men, two white sheets), make the intention for Umrah and say the talbiyah: “Labbayka Allahumma ‘umrah.” Then enter the Sacred Mosque and circle the Kaaba seven times, starting from the Black Stone; pray two units behind the Station of Ibrahim if possible, and drink Zamzam water. Then walk seven laps between Safa and Marwah, and finally shave your head or trim your hair (a woman trims about a fingertip’s length). That completes the Umrah.',
    'La Omra commence par l’ihram au miqat : faire la grande ablution, revêtir les vêtements d’ihram (pour l’homme, deux pièces d’étoffe blanche), formuler l’intention de la Omra et dire la talbiya : « Labbayka Allahoumma ‘omra. » Puis on entre dans la Mosquée sacrée et on fait sept tours autour de la Kaaba en partant de la Pierre noire ; on prie deux unités derrière le Maqam d’Ibrahim si possible, et on boit l’eau de Zamzam. Ensuite, on effectue sept parcours entre Safa et Marwa, et enfin on se rase la tête ou on raccourcit les cheveux (la femme en coupe environ un bout de doigt). La Omra est alors achevée.',
    'الفقه (قول الجمهور)', fq=1))

A(e('mushaf_wudu',
    ['هل يجوز مس المصحف بدون وضوء', 'ما حكم مس القرآن بغير طهارة', 'هل أقرأ القرآن بدون وضوء'],
    [['مس', 'يمس', 'لمس', 'المس', 'امس', 'اقرا', 'اقرأ', 'قراءه', 'اقراء'], ['مصحف', 'المصحف', 'قران', 'القران'], ['وضوء', 'الوضوء', 'طهاره', 'متوضئ', 'متوضيء', 'متوضا', 'متوضي']],
    'جمهور الفقهاء (الأئمة الأربعة) على أنه لا يجوز مسّ المصحف إلا على طهارة، لقوله تعالى: ﴿لَّا يَمَسُّهُ إِلَّا الْمُطَهَّرُونَ﴾ ولحديث عمرو بن حزم «ألّا يمسّ القرآن إلا طاهر». ويرى بعض العلماء جواز مسّه بلا وضوء. أما قراءة القرآن عن ظهر قلب بلا وضوء فجائزة، والأحوط أن تتوضأ احترامًا لكتاب الله.',
    'Most jurists (the four schools) hold that the mushaf may only be touched in a state of purity, because of Allah’s words: “None touch it except the purified,” and the hadith of ‘Amr ibn Hazm: “Only a pure person may touch the Quran.” Some scholars allow touching it without ablution. Reciting the Quran from memory without ablution is permitted, and it is safer to make ablution out of respect for the Book of Allah.',
    'La plupart des juristes (les quatre écoles) considèrent qu’on ne doit toucher le mushaf qu’en état de pureté, en raison de la parole d’Allah : « Nul ne le touche, hormis les purifiés », et du hadith de ‘Amr ibn Hazm : « Seule une personne pure doit toucher le Coran. » Certains savants autorisent à le toucher sans ablution. Réciter le Coran par cœur sans ablution est permis, et il est plus prudent de faire l’ablution par respect pour le Livre d’Allah.',
    ['القرآن الكريم، الواقعة 79', 'The Noble Quran, Al-Waqi‘ah 79', 'Le Noble Coran, Al-Waqi‘a 79'], fq=1))

A(e('hayd_quran',
    ['ما حكم قراءة الحائض للقرآن', 'هل تقرأ الحائض القرآن', 'هل يجوز للحائض مس المصحف'],
    [['حائض', 'الحائض', 'الحيض', 'حيض', 'نفساء', 'الدوره', 'الدورة', 'الدوره الشهريه'], ['قران', 'القران', 'القرآن', 'مصحف', 'المصحف', 'قراءه', 'تقرا', 'اقرا']],
    'اختلف العلماء في قراءة الحائض للقرآن: فجمهور الفقهاء يمنعونها منها، وذهب المالكية وجماعة من العلماء (منهم ابن تيمية) إلى جواز قراءتها للحاجة كالمراجعة والتعلّم وخشية النسيان، لأن حيضها قد يطول. وأما الأذكار والأدعية وسماع القرآن فجائزة باتفاق، ولها أن تقرأ القرآن من الجوال أو حفظًا للحاجة عند من أجاز. ومسّ المصحف مباشرة مسألة أخرى فيها خلاف أيضًا.',
    'Scholars differ on whether a woman in her period may recite the Quran. Most jurists prevent her, while the Malikis and a group of scholars (among them Ibn Taymiyyah) allow it when needed, such as for review, learning and fear of forgetting, since her period may be long. Remembrance, supplications and listening to the Quran are permitted by agreement. Touching the mushaf directly is a separate question on which they also differ.',
    'Les savants divergent sur la récitation du Coran par une femme pendant ses règles. La plupart des juristes le lui interdisent, tandis que les malikites et un groupe de savants (dont Ibn Taymiyya) l’autorisent en cas de besoin, comme la révision, l’apprentissage et la crainte d’oublier, car ses règles peuvent être longues. Les invocations, le dhikr et l’écoute du Coran sont permis de l’avis unanime. Toucher directement le mushaf est une autre question, sur laquelle ils divergent aussi.',
    'الفقه (خلاف العلماء)', fq=1))

# ---------------- علوم القرآن ----------------
A(e('last_verse',
    ['ما هي آخر آية نزلت', 'ما آخر ما نزل من القرآن', 'ما هي آخر سورة نزلت'],
    [['اخر', 'آخر', 'اخير'], ['نزل', 'نزلت', 'انزل', 'انزلت', 'تنزيلا'], ['ايه', 'آية', 'سوره', 'القران', 'قران', 'ما']],
    'اختلف العلماء في آخر آية نزلت من القرآن. ومن أشهر الأقوال: قوله تعالى ﴿وَاتَّقُوا يَوْمًا تُرْجَعُونَ فِيهِ إِلَى اللَّهِ ثُمَّ تُوَفَّىٰ كُلُّ نَفْسٍ مَّا كَسَبَتْ وَهُمْ لَا يُظْلَمُونَ﴾ (البقرة 281) وقيل إنها نزلت قبل وفاة النبي ﷺ بتسع ليالٍ. وقال البراء بن عازب: آخر آية نزلت (في الأحكام) آية الكلالة في آخر سورة النساء. وآخر سورة نزلت كاملة سورة النصر.',
    'Scholars differ about the last verse of the Quran to be revealed. One of the best-known views is the verse: “And fear a Day when you will be returned to Allah; then every soul will be paid in full for what it earned, and they will not be wronged” (Al-Baqarah 281), said to have been revealed nine nights before the Prophet’s ﷺ death. Al-Bara’ ibn ‘Azib said that the last verse revealed (on rulings) was the verse of kalalah at the end of Surat an-Nisa’. The last complete surah revealed was Surat an-Nasr.',
    'Les savants divergent sur le dernier verset révélé du Coran. L’un des avis les plus connus : « Et craignez le jour où vous serez ramenés à Allah ; puis chaque âme sera pleinement rétribuée pour ce qu’elle aura acquis, et ils ne seront point lésés » (Al-Baqara 281), dont on dit qu’il a été révélé neuf nuits avant la mort du Prophète ﷺ. Al-Bara’ ibn ‘Azib a dit que le dernier verset révélé (en matière de règles) est le verset de la kalala, à la fin de la sourate An-Nisa’. La dernière sourate révélée en entier est la sourate An-Nasr.',
    'علوم القرآن'))

A(e('tajweed',
    ['ما هو علم التجويد', 'ما معنى التجويد', 'لماذا نتعلم التجويد'],
    [['تجويد', 'التجويد'], ['ما هو', 'ما هي', 'ما معني', 'معني', 'تعريف', 'اهميه', 'لماذا', 'ما المقصود', 'المقصود']],
    'التجويد علم يُعنى بإخراج كل حرف من مخرجه وإعطائه صفته وأحكامه عند التلاوة، لتُقرأ كلمات القرآن كما نزلت. قال تعالى: ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾. ومن أبوابه: أحكام النون الساكنة والتنوين، وأحكام الميم الساكنة، والمدود، والوقف والابتداء، ومخارج الحروف وصفاتها. والعمل بأحكامه الأساسية لتجنب الخطأ الجلي في القراءة مطلوب، وتعلّمه من معلم متقن أفضل وأسلم.',
    'Tajweed is the science of pronouncing each letter from its proper point of articulation, giving it its qualities and rules when reciting, so that the words of the Quran are recited as they were revealed. Allah says: “And recite the Quran with measured recitation.” Its chapters include the rules of noon sakinah and tanween, the rules of meem sakinah, the elongations, stopping and starting, and the points and qualities of the letters. Applying the basic rules to avoid clear mistakes in recitation is required, and learning it from a skilled teacher is better and safer.',
    'Le tajwid est la science qui consiste à prononcer chaque lettre depuis son point d’articulation, en lui donnant ses qualités et ses règles lors de la récitation, afin que les mots du Coran soient récités comme ils ont été révélés. Allah dit : « Et récite le Coran avec une lecture posée. » Ses chapitres comprennent les règles du noun sâkin et du tanwîn, celles du mîm sâkin, les prolongations, les pauses et les reprises, ainsi que les points d’articulation et les qualités des lettres. Appliquer les règles de base pour éviter les erreurs flagrantes est nécessaire, et l’apprendre auprès d’un enseignant compétent est préférable et plus sûr.',
    ['القرآن الكريم، المزمل 4', 'The Noble Quran, Al-Muzzammil 4', 'Le Noble Coran, Al-Muzzammil 4']))

A(e('quran_collection',
    ['كيف جمع القرآن', 'من جمع القرآن الكريم', 'كيف كتب القرآن'],
    [['جمع', 'جمعه', 'جمعوا', 'جمعت', 'تدوين', 'كتب', 'كتبوا', 'كتابه', 'كتابة'], ['قران', 'القران', 'مصحف', 'المصحف']],
    'كُتب القرآن كله في عهد النبي ﷺ على الرقاع وعسب النخل واللخاف (الحجارة الرقيقة)، وحُفظ في صدور الصحابة. ثم جُمع في صحف في عهد أبي بكر الصديق رضي الله عنه بعد معركة اليمامة بإشارة عمر بن الخطاب، وتولى ذلك زيد بن ثابت رضي الله عنه. ثم نسخ عثمان بن عفان رضي الله عنه عدة مصاحف من تلك الصحف ووزّعها على الأمصار لتوحيد القراءة.',
    'The whole Quran was written down in the time of the Prophet ﷺ on pieces of parchment, palm stalks and thin stones, and it was memorized in the hearts of the companions. It was then gathered into sheets in the time of Abu Bakr as-Siddiq, may Allah be pleased with him, after the Battle of Yamamah, on the advice of ‘Umar ibn al-Khattab, and Zayd ibn Thabit carried it out. Later ‘Uthman ibn ‘Affan, may Allah be pleased with him, had several copies made from those sheets and sent them to the main cities to unify the reading.',
    'Le Coran fut entièrement mis par écrit du vivant du Prophète ﷺ sur des morceaux de parchemin, des nervures de palmier et de fines pierres, et il était mémorisé dans le cœur des compagnons. Il fut ensuite rassemblé en feuillets à l’époque d’Abou Bakr as-Siddîq, qu’Allah l’agrée, après la bataille de Yamama, sur le conseil de ‘Omar ibn al-Khattab, et Zayd ibn Thabit en fut chargé. Plus tard, ‘Outhman ibn ‘Affan, qu’Allah l’agrée, fit copier plusieurs exemplaires à partir de ces feuillets et les envoya dans les grandes villes afin d’unifier la lecture.',
    'رواه البخاري'))

A(e('qiraat',
    ['ما هي القراءات العشر', 'ما الفرق بين قراءة ورش وحفص', 'ما هي القراءات السبع'],
    [['قراءات', 'القراءات', 'قراءه', 'قراءة', 'رواية', 'روايه', 'ورش', 'حفص', 'قالون'], ['عشر', 'سبع', 'القراءات', 'قراءات', 'ورش', 'حفص', 'رواية', 'روايه', 'فرق', 'الفرق']],
    'القراءات وجوه ثابتة بالنقل الصحيح في أداء القرآن، تتفق في المعنى العام وتختلف أحيانًا في النطق. والمشهور منها عشر قراءات متواترة: السبع (نافع، وابن كثير، وأبو عمرو، وابن عامر، وعاصم، وحمزة، والكسائي) وثلاثة أخرى (أبو جعفر، ويعقوب، وخلف). ولكل قارئ راويان، ومن أشهر الروايات: حفص عن عاصم المنتشرة في أكثر بلاد المسلمين، وورش عن نافع وقالون عن نافع في كثير من بلاد المغرب العربي وغرب إفريقيا. وكلها قرآن ثابت يُتعبد بتلاوته.',
    'The qira’at are the authentically transmitted ways of reciting the Quran; they agree in overall meaning and sometimes differ in pronunciation. Ten are well known and mutawatir: the seven (Nafi‘, Ibn Kathir, Abu ‘Amr, Ibn ‘Amir, ‘Asim, Hamzah and al-Kisa’i) and three more (Abu Ja‘far, Ya‘qub and Khalaf). Each reciter has two main transmitters. Among the best-known transmissions: Hafs from ‘Asim, widespread in most Muslim lands, and Warsh from Nafi‘ and Qalun from Nafi‘ in much of the Maghreb and West Africa. All of them are established Quran, recited as an act of worship.',
    'Les qira’at sont des manières de réciter le Coran transmises de façon authentique ; elles s’accordent sur le sens général et diffèrent parfois dans la prononciation. Dix sont bien connues et mutawatir : les sept (Nafi‘, Ibn Kathir, Abou ‘Amr, Ibn ‘Amir, ‘Asim, Hamza et al-Kisa’i) et trois autres (Abou Ja‘far, Ya‘qoub et Khalaf). Chaque lecteur a deux transmetteurs principaux. Parmi les transmissions les plus connues : Hafs d’après ‘Asim, répandue dans la plupart des pays musulmans, et Warsh d’après Nafi‘ ainsi que Qalloun d’après Nafi‘ dans une grande partie du Maghreb et de l’Afrique de l’Ouest. Toutes sont du Coran authentique, récité comme acte d’adoration.',
    'علوم القرآن'))

A(e('seven_ahruf',
    ['ما هي الأحرف السبعة', 'ما معنى نزل القرآن على سبعة أحرف'],
    [['احرف', 'الاحرف', 'حرف'], ['سبعه', 'سبعة', 'السبعه', 'السبعة', '7']],
    'الأحرف السبعة التي نزل بها القرآن وجوهٌ من التيسير في النطق والأداء أذن بها النبي ﷺ رحمةً بالأمة، قال: «إن هذا القرآن أُنزل على سبعة أحرف، فاقرؤوا ما تيسّر منه». وليست هي القراءات السبع المشهورة التي جمعها ابن مجاهد. وجمع عثمان رضي الله عنه الناس على حرف واحد في المصاحف (رسم المصحف) مع بقاء ما احتمله الرسم من وجوه القراءة.',
    'The seven “ahruf” in which the Quran was revealed are ways of making recitation and pronunciation easier, which the Prophet ﷺ allowed as a mercy to the nation. He said: “This Quran was revealed in seven ahruf, so recite what is easy for you of it.” They are not the same as the seven famous qira’at gathered by Ibn Mujahid. ‘Uthman, may Allah be pleased with him, united the people on one script in the copies of the mushaf, while keeping the variants that the script can carry.',
    'Les sept « ahruf » selon lesquels le Coran a été révélé sont des facilités de prononciation et de récitation que le Prophète ﷺ a permises par miséricorde envers la communauté. Il a dit : « Ce Coran a été révélé selon sept ahruf ; récitez-en donc ce qui vous est facile. » Ils ne sont pas identiques aux sept qira’at célèbres rassemblées par Ibn Moujahid. ‘Outhman, qu’Allah l’agrée, a rassemblé les gens sur une seule graphie dans les exemplaires du mushaf, tout en conservant les variantes que cette graphie peut porter.',
    'M'))

A(e('basmala_meaning',
    ['ما معنى البسملة', 'ما فضل بسم الله الرحمن الرحيم', 'لماذا نبدأ بالبسملة'],
    [['بسمله', 'البسمله', 'بسم الله الرحمن', 'بسم الله'], ['معني', 'فضل', 'لماذا', 'تفسير', 'اهميه']],
    'البسملة هي قول «بسم الله الرحمن الرحيم»، ومعناها: أبدأ عملي وقراءتي مستعينًا باسم الله. و«الرحمن» ذو الرحمة الواسعة التي تشمل جميع الخلق، و«الرحيم» ذو الرحمة الخاصة بالمؤمنين. وتُكتب في أول السور إلا التوبة، وهي آية في سورة النمل. ويُسنّ قولها عند بدء الأعمال كالأكل والوضوء والسفر والدراسة، ففيها طلب البركة والإعانة.',
    'The basmalah is saying “In the name of Allah, the Most Gracious, the Most Merciful,” and its meaning is: I begin my work and recitation seeking Allah’s help through His name. “Ar-Rahman” is the One whose wide mercy covers all creation, and “Ar-Rahim” is the One whose special mercy is for the believers. It is written at the beginning of the surahs except at-Tawbah, and it is also a verse in Surat an-Naml. It is recommended to say it at the start of actions such as eating, ablution, travel and study, seeking blessing and help.',
    'La basmala consiste à dire « Au nom d’Allah, le Tout Miséricordieux, le Très Miséricordieux », et son sens est : je commence mon action et ma lecture en demandant l’aide d’Allah par Son nom. « Ar-Rahman » est Celui dont la vaste miséricorde englobe toutes les créatures, et « Ar-Rahim » Celui dont la miséricorde particulière est destinée aux croyants. Elle est écrite au début des sourates, sauf At-Tawba, et c’est aussi un verset de la sourate An-Naml. Il est recommandé de la dire au début des actes comme manger, faire les ablutions, voyager et étudier, pour demander la bénédiction et l’aide d’Allah.',
    'علوم القرآن'))

A(e('tawba_no_basmala',
    ['لماذا لا تبدأ سورة التوبة بالبسملة', 'لماذا سورة التوبة بدون بسملة'],
    [['توبه', 'التوبه', 'براءه', 'براءة', 'التوبة'], ['بسمله', 'البسمله', 'بسم الله', 'بدون', 'بلا', 'لماذا', 'لما', 'ليش']],
    'لم تبدأ سورة التوبة بالبسملة لأن قصتها تشبه قصة سورة الأنفال، وقُبض النبي ﷺ ولم يبيّن أنها منفصلة عنها، فجمع عثمان رضي الله عنه بينهما ولم يكتب بينهما سطر البسملة، كما أخبر حين سُئل. وقال بعض العلماء: لأن البسملة أمان ورحمة وسورة التوبة نزلت بالبراءة من العهود ونقض المشركين لها. ومن بدأ القراءة من أولها فلا يبسمل، ومن بدأ من وسطها فله ذلك.',
    'Surat at-Tawbah does not begin with the basmalah because its subject resembles that of Surat al-Anfal, and the Prophet ﷺ passed away without making clear that it was a separate surah, so ‘Uthman, may Allah be pleased with him, placed them together and did not write the basmalah line between them, as he explained when asked. Some scholars also say: because the basmalah is safety and mercy, while Surat at-Tawbah was revealed with a declaration of release from treaties that the polytheists had broken. Whoever starts reciting from its beginning does not say the basmalah; whoever starts from the middle may say it.',
    'La sourate At-Tawba ne commence pas par la basmala parce que son sujet ressemble à celui de la sourate Al-Anfal, et que le Prophète ﷺ est décédé sans préciser qu’il s’agissait d’une sourate distincte ; ‘Outhman, qu’Allah l’agrée, les a donc placées ensemble sans écrire la ligne de la basmala entre elles, comme il l’a expliqué lorsqu’on l’a interrogé. Certains savants disent aussi : parce que la basmala est sécurité et miséricorde, alors que la sourate At-Tawba a été révélée avec une déclaration de désengagement des traités rompus par les polythéistes. Celui qui commence la récitation au début de la sourate ne dit pas la basmala ; celui qui commence au milieu peut la dire.',
    ['سنن الترمذي • تفسير ابن كثير', 'Sunan at-Tirmidhi • Tafsir Ibn Kathir', 'Sunan d’at-Tirmidhi • Tafsir d’Ibn Kathir'], pri=2))

A(e('muqattaat',
    ['ما معنى الحروف المقطعة في أوائل السور', 'ما معنى الم', 'لماذا تبدأ بعض السور بحروف'],
    [['مقطعه', 'المقطعه', 'مقطعات', 'فواتح السور', 'معني الم', 'سور.*تبدا.*حروف', 'تبدا.*سور.*حروف']],
    'الحروف المقطعة هي حروف تفتتح بها تسع وعشرون سورة مثل «الم» و«حم» و«ص». ولا يعلم حقيقة معناها على وجه القطع إلا الله، ومن أرجح ما قيل فيها أنها تنبيه إلى أن القرآن مؤلَّف من هذه الحروف التي يتكلم بها العرب، ومع ذلك عجزوا عن الإتيان بمثله. وتُقرأ بأسماء الحروف: «ألف لام ميم».',
    'The disconnected letters are letters that open twenty-nine surahs, such as “Alif Lam Mim,” “Ha Mim” and “Sad.” Their true meaning is known with certainty only to Allah. One of the strongest views is that they point out that the Quran is made of the same letters the Arabs speak with, yet they were unable to bring anything like it. They are recited by the names of the letters: “alif lam mim.”',
    'Les lettres détachées sont des lettres par lesquelles débutent vingt-neuf sourates, comme « Alif Lâm Mîm », « Hâ Mîm » et « Sâd ». Leur véritable sens n’est connu avec certitude que d’Allah. L’un des avis les plus solides est qu’elles rappellent que le Coran est composé des mêmes lettres que celles avec lesquelles parlent les Arabes, et pourtant ils ont été incapables d’en produire un semblable. On les récite par le nom des lettres : « alif lâm mîm ».',
    'تفسير ابن كثير'))

A(e('quran_miracle',
    ['ما هو إعجاز القرآن', 'ما هي معجزة القرآن الكريم', 'ما الدليل على أن القرآن من عند الله'],
    [['اعجاز', 'الاعجاز', 'معجزه', 'معجزة', 'معجزات', 'دليل', 'اثبات'], ['قران', 'القران', 'القرآن', 'القرآن الكريم']],
    'إعجاز القرآن أنه تحدّى العرب وهم أهل الفصاحة أن يأتوا بمثله فعجزوا، قال تعالى: ﴿فَأْتُوا بِسُورَةٍ مِّن مِّثْلِهِ﴾. ومن وجوه إعجازه: بلاغة نظمه، وشمول تشريعه، وإخباره بالغيب، وخلوّه من الاختلاف والتناقض، وحفظه إلى اليوم، قال تعالى: ﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾. وهو دليل صدق النبي ﷺ الباقي إلى قيام الساعة.',
    'The miracle of the Quran is that it challenged the Arabs, who were masters of eloquence, to bring something like it, and they were unable. Allah says: “Then produce a surah like it.” Aspects of its inimitability include the eloquence of its composition, the breadth of its legislation, its reports of the unseen, its freedom from contradiction, and its preservation to this day. Allah says: “Indeed, We have sent down the Reminder, and indeed, We will be its guardian.” It is a proof of the Prophet’s ﷺ truthfulness that remains until the Hour.',
    'Le miracle du Coran est qu’il a défié les Arabes, maîtres de l’éloquence, d’en produire un semblable, et ils en furent incapables. Allah dit : « Produisez donc une sourate semblable. » Parmi les aspects de son inimitabilité : l’éloquence de sa composition, l’ampleur de sa législation, ses informations sur l’invisible, l’absence de contradiction et sa préservation jusqu’à ce jour. Allah dit : « C’est Nous qui avons fait descendre le Rappel, et c’est Nous qui en sommes gardiens. » C’est une preuve de la sincérité du Prophète ﷺ qui demeure jusqu’à l’Heure.',
    ['القرآن الكريم، البقرة 23 • الحجر 9', 'The Noble Quran, Al-Baqarah 23 • Al-Hijr 9', 'Le Noble Coran, Al-Baqara 23 • Al-Hijr 9']))
