#!/usr/bin/env python3
"""يسأل الهدهد (محليًا بلا ذكاء اصطناعي) قائمة أسئلة ويطبع هل أجاب وبماذا.
الاستعمال: python3 tools/ask_probe.py أسئلة.txt [--json out.json] [--lang ar|en|fr]
سطر لكل سؤال. الخادم: python3 -m http.server 8765 -d public"""
import json, sys
from playwright.sync_api import sync_playwright

args = sys.argv[1:]
src = args[0]
out = args[args.index('--json') + 1] if '--json' in args else None
lang = args[args.index('--lang') + 1] if '--lang' in args else 'ar'
qs = [l.strip() for l in open(src, encoding='utf8') if l.strip() and not l.startswith('#')]

JS = """
async (q)=>{
  AS.length=0;S.askLike={};S.askBad={};
  const n0=AS.length;
  askSend(q);
  for(let i=0;i<120;i++){
    await new Promise(r=>setTimeout(r,100));
    const last=AS[AS.length-1];
    if(AS.length>n0+1&&last&&last.r==='a')break;
  }
  const last=AS[AS.length-1]||{};
  const d=document.createElement('div');d.innerHTML=last.h||'';
  return {t:last.t||'',txt:(d.textContent||'').trim(),n:AS.length-n0};
}
"""
res = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 390, 'height': 800})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
    pg.goto('http://localhost:8765/index.html')
    pg.evaluate("""l=>{S.prof={name:'Sami',age:20,done:true,goal:'learn'};S.welcomed=1;S.guided=1;S.consent={v:1};S.lang=l;S.tour18=1;save()}""", lang)
    pg.reload(); pg.wait_for_timeout(800)
    pg.evaluate("window.NF_AI_URL='';AS=[];renderAssistant()")
    if lang != 'ar':
        pg.evaluate("l=>setLang(l)", lang)
        pg.evaluate("window.NF_AI_URL='';AS=[];renderAssistant()")
    for q in qs:
        r = pg.evaluate(JS, q)
        miss = r['t'].startswith('لم أجد جوابًا')
        res.append({'q': q, 'miss': miss, 'a': r['txt'], 't': r['t']})
        print(('MISS ' if miss else 'ok   ') + q + '  =>  ' + (r['txt'][:130].replace('\n', ' ')))
    b.close()
print('\nإجمالي', len(res), 'بلا جواب', sum(1 for r in res if r['miss']), 'أخطاء js', errs[:3])
if out:
    json.dump(res, open(out, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
