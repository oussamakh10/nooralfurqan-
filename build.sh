set -e
P=parts
{ cat $P/head.html; echo '<style>'; cat $P/head2.css; echo '</style>'
echo '<div class="bgpat" id="bg"></div>
<header class="top" id="top"></header>
<div class="wrap" id="page" dir="rtl" lang="ar"></div>
<div id="mini" hidden dir="rtl"></div>
<nav id="nav" aria-label="التنقل"></nav>
<div id="lesson" role="dialog" aria-modal="true" aria-label="درس" dir="rtl" lang="ar" hidden></div>
<div id="cele" hidden dir="rtl" lang="ar"></div>
<div id="toast" hidden role="status"></div>
<script>'
for f in meta lessons lessons2 new_A new_B new_C new_D new_E new_F new_G new_H adv_1 adv_2 adv_3 adv pro_1 pro_2 pro_3 prq data hoopoe app1 i18n snd app2 app3 app5 app6 guide extra safe fb pro school_t1 school_t2 school_t3 school app4 school2 bac_data bac ui2 ui3 qtypes ask ask2 install adv2 native polish polish2 polish3 splash store entry app9 follow shop ui5 duelp2p botduel minigames hearts features10 legal duas home2 read2 listen2 ach2 duelq games2 learn2 cert2 sch3 pray2 doc2 ask3 ask4 ask5 book adhan salah3 read3 book2 book3 read4 read5 credit ux1 sira docs_data dlg listen3 ask6 ask7 ask8 ask9 hifz2 wird5 voice6 map6 karaoke6 parent6 perf7 nudge8 guide9 welcome10 paths11 back11 loop12 qdark13 kids14 anbiya14 story15 notify15 manners15 offline15 recite15 grow16 design17 home18 ux19 result20 flow21 polish22 learn23 kidsafe26 parent27 parent28 senses28 lite29 kidhome30 design32 variety33 settings34 alive35 alive36 polish37 top38 system40 system41 home42 design43 engage44 exam45 shop46 ux47 shop48 shop49 cele50 ach51 lessonfx52 learnfx53 listenfx54 readfx55 playfx56 quizfx57 qbank58 homefx58 welcomefx59; do cat $P/$f.js; echo; done
echo '</script>'; } > hudhud.html
# syntax check of the concatenated script
python3 - <<'PY'
import re
s=open('hudhud.html',encoding='utf8').read()
i=s.rindex('<script>')+8;j=s.rindex('</script>')
open('chk_all.js','w',encoding='utf8').write(s[i:j])
PY
node --check chk_all.js
{ echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'; cat hudhud.html; echo '</body></html>'; } > site/index.html
wc -c hudhud.html
