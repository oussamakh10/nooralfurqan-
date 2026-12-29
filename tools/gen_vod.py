#!/usr/bin/env python3
"""يولّد src/parts/vod.js من public/quran.json: نصوص «آية اليوم» مضمّنة حتى تظهر دون تحميل ملف المصحف.
لا تكتب نص الآيات بيدك؛ عدّل القائمة REFS ثم شغّل هذا الملف."""
import json,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REFS=[(2,255),(2,286),(94,5),(94,6),(13,28),(65,3),(2,152),(39,53),(3,139),(93,3),(2,186),(40,60),(55,13),(14,7),(2,153),(16,128),(11,115),(49,13)]
q=json.load(open(os.path.join(root,'public/quran.json'),encoding='utf8'))['v']
rows=[[q[s-1][a-1],s,a] for s,a in REFS]
open(os.path.join(root,'src/parts/vod.js'),'w',encoding='utf8').write(
  '/* مولَّد من public/quran.json بواسطة tools/gen_vod.py — لا تعدّله يدويًا */\nconst NF_VOD='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
print('vod.js:',len(rows),'verses')
