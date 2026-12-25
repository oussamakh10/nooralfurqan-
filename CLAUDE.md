# نور الفرقان — تعليمات للمتابعة

موقع إسلامي تعليمي على طريقة دولينجو، RTL عربي، ملف HTML واحد مبني من `src/parts/`.
- البناء: `./build.sh` ينتج `public/index.html` من `src/parts/`. لا تعدّل index.html مباشرة (CI يرفض أي اختلاف: `python3 tools/check_sync.py`).
- ملفات البيانات: `public/quran.json` و`muy.json` (الميسر) و`jal.json` (الجلالين) و`en.json` (Pickthall).
- المنشئ: «خلوفي أسامة». الأرقام لاتينية (0-9) والنص عربي.
- ترتيب دمج الملفات مهم وهو في `src/parts/order.txt`.
- الهدهد: `src/parts/hoopoe.js` يحوي الشكل الجديد (hoopoeNew) والقديم (hoopoeOld)؛ المستخدم يبدّل من الإعدادات (`S.hpv`).
  الشكل القديم محفوظ أيضًا في `archive/hoopoe_old_owl.js`.
- المحتوى: 45 وحدة، 218 درسًا، نحو 1813 سؤالًا (`lessons*.js`, `new_*.js` (A-H)). صيغة السؤال: `{q,c,w:[3],n}` أو `{t:'ord',q,items,n}`.
- المنصة السابقة (claude.ai Artifact) كانت توفر `claude.use("db"|"user"|"room"|"sample"|"downloads")`؛ في الاستضافة الحقيقية
  يجب استبدالها بـ Firebase (Auth بجوجل، Firestore للتقدم/المتصدرين، FCM للتنبيهات) — الكود يتعامل معها بحيث تكون `null` عند الغياب.
- قبل الإطلاق العام: مراجعة شرعية للمحتوى، وخصوصية الأطفال (13)، وحقوق مصادر الصوت.
- اختبار: `python3 -m http.server 8765 -d public` ثم `tools/smoke4.py` (Playwright).

- المهارات (skills) المثبّتة في `.claude/skills/`: webapp-testing، accessibility-review، frontend-design، frontend-a11y، skill-creator، canvas-design، theme-factory، doc-coauthoring، brand-guidelines (هوية Anthropic: لا تُطبَّق على التطبيق). استعملها عند الاختبار والتدقيق والتصميم.
- مهارات Sentry المنسوخة من github.com/getsentry/skills: find-bugs، security-review، code-review، code-simplifier، secret-serialization، gha-security-review (أمثلتها Django/Python؛ طبّق مبادئها على JS/HTML هنا). استعملها قبل الإطلاق للمراجعة الأمنية.
- مهارات Capacitor/المتجر من github.com/cap-go/capgo-skills: capacitor-app-store (النشر في بلاي)، capacitor-ci-cd، capacitor-best-practices، capacitor-performance، capacitor-accessibility، capacitor-splash-screen، debugging-capacitor، capacitor-app-upgrade-v8-to-v9؛ ومن davila7/claude-code-templates: i18n-localization. استعملها عند النشر والبناء والتعريب.
