#!/usr/bin/env python3
"""يتحقق أن كل سؤال اختبار يوجَّه إلى ردّه المنتقى، وأن الأسئلة الأخرى لا تُخطف.
الاستعمال: python3 tools/cur_test.py [ملف أسئلة إضافي ...]   (الخادم: python3 -m http.server 8765 -d public)"""
import json, os, sys
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
tests = json.load(open(os.path.join(ROOT, 'tools/cur_tests.json'), encoding='utf-8'))
extra = []
for p in sys.argv[1:]:
    extra += [l.strip() for l in open(p, encoding='utf-8') if l.strip() and not l.startswith('#')]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox'])
    pg = b.new_page(viewport={'width': 390, 'height': 800})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    pg.goto('http://localhost:8765/index.html')
    pg.evaluate("""()=>{S.prof={name:'Sami',age:20,done:true,goal:'learn'};S.welcomed=1;S.guided=1;S.consent={v:1};S.lang='ar';S.tour18=1;save()}""")
    pg.reload(); pg.wait_for_timeout(800)
    n = pg.evaluate('window.__curCount')
    print('عدد الردود في التطبيق:', n)
    bad = 0; total = 0
    for id_, qs in tests.items():
        for q in qs:
            total += 1
            got = pg.evaluate('q=>window.__curId(q)', q)
            if got != id_:
                bad += 1
                print('خطأ توجيه: %-28s "%s" => %s' % (id_, q, got))
    print('اختبارات التوجيه: %d، أخطاء: %d' % (total, bad))
    if extra:
        hits = 0
        for q in extra:
            got = pg.evaluate('q=>window.__curId(q)', q)
            if got:
                hits += 1
                print('  يلتقط: %-26s %s' % (got, q))
        print('أسئلة إضافية: %d، يلتقطها المنتقى: %d' % (len(extra), hits))
    print('أخطاء js:', errs[:3])
    b.close()
