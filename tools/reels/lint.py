#!/usr/bin/env python3
"""فاحص القصة: يقرأ story.json ويتحقق من قواعد الانتشار والعمق. الاستعمال: lint.py story.json"""
import json,sys,re
s=json.load(open(sys.argv[1],encoding='utf-8'));B=s['beats'];D=s.get('duration',29.8);bad=[];warn=[]
def W(m):warn.append(m)
def X(m):bad.append(m)
if D>29.8:X(f'المدة {D} > 29.8')
roles=[b['role'] for b in B]
for r in['hook','tension','turn','reframe','action','cta']:
    if r not in roles:X(f'ينقص دور: {r}')
if roles and roles[0]!='hook':X('أول مقطع يجب أن يكون hook')
h=B[0]
if h['t1']>2.6:X(f"الخطّاف ينتهي عند {h['t1']} (الحد 2.6)")
if not h.get('motion0'):X('لا حركة في الإطار الأول (motion0)')
if len(re.findall(r'\S+',h.get('text','')))>8:W('نص الخطّاف أكثر من 8 كلمات')
for b in B:
    for ln in b.get('text','').split('\n'):
        n=len(re.findall(r'\S+',ln))
        if n>9:W(f"سطر طويل ({n} كلمات) في {b['role']}: {ln[:30]}")
    if b['t1']-b['t0']<1.2 and b['role']!='hook':W(f"مقطع قصير جدًا {b['role']} ({b['t1']-b['t0']:.1f}s)")
    if b.get('y') and not(240<=b['y']<=1500):W(f"نص خارج المنطقة الآمنة y={b['y']}")
    if b.get('y') and not(860<=b['y']<=1060):W(f"العنوان خارج مركز العين (المطلوب y≈985): y={b['y']}")
for i in range(len(B)-1):
    if abs(B[i]['t1']-B[i+1]['t0'])>.35:W(f"فجوة/تراكب بين {B[i]['role']} و{B[i+1]['role']}")
turn=[b for b in B if b['role']=='turn']
if turn:
    p=turn[0]['t0']/D
    if not .25<=p<=.62:W(f'نقطة التحوّل عند {p:.0%} (المفضّل 25–62%)')
if not s.get('loop_open')or not .55<=s['loop_open']/D<=.75:W('افتح حلقة فضول جديدة عند 60–70% (loop_open)')
if not s.get('loop_close'):W('أغلق الحلقة قبل الختام (loop_close)')
cues=sum(len(b.get('cues',[])) for b in B)
if not 3<=cues<=14:W(f'عدد الإشارات الصوتية {cues} (المفضّل 3–14)')
if s.get('final_hold',0)<1.0:W('اترك ختامًا ثابتًا ≥1 ثانية (final_hold)')
for q in s.get('quran',[]):
    if not q.get('verify'):X('آية بلا verify:true (يجب التحقق من المصحف)')
    if not q.get('ref'):X('آية بلا مرجع')
acc=[b for b in B if b.get('accent')];
for b in acc:
    if len(b['accent'])>2:W('أكثر من كلمتين مبرزتين في '+b['role'])
if not s.get('depth'):W('لا يوجد حقل depth (الرغبة/العائق/التحوّل/إعادة التأطير/الفعل)')
else:
    for k in['want','obstacle','turn','reframe','act']:
        if not s['depth'].get(k):W(f'depth ينقصه: {k}')
print('FAIL' if bad else 'PASS');[print('  ✗',m) for m in bad];[print('  !',m) for m in warn]
sys.exit(1 if bad else 0)
