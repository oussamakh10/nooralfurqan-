#!/usr/bin/env python3
"""لقطات صفحة الصلاة (داخل «المزيد») والبطاقة المصغّرة في أوقات مختلفة من اليوم وبثلاث لغات. الاستعمال: python3 tools/salah_shot.py [lang] [theme]"""
import sys
from playwright.sync_api import sync_playwright
lang = sys.argv[1] if len(sys.argv) > 1 else 'ar'
theme = sys.argv[2] if len(sys.argv) > 2 else 'light'
TIMES = ['2026-12-05T04:50:00', '2026-12-05T07:30:00', '2026-12-05T12:40:00', '2026-12-05T15:30:00', '2026-12-05T17:20:00', '2026-12-05T21:30:00']
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox'])
    out = []
    errs = []
    for i, t in enumerate(TIMES):
        ctx = b.new_context(viewport={'width': 390, 'height': 900}, timezone_id='Africa/Algiers', device_scale_factor=1)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.clock.install(time=t)
        pg.goto('http://localhost:8765/index.html')
        pg.evaluate("([l,th])=>{S.prof={name:'Sami',age:20,done:true,goal:'learn'};S.welcomed=1;S.guided=1;S.consent={v:1};S.lang=l;S.tour18=1;S.city='الجزائر';S.theme=th;save()}", [lang, theme])
        pg.reload(); pg.clock.run_for(900)
        pg.evaluate("t=>{document.documentElement.dataset.theme=t}", theme)
        m = pg.query_selector('#ptmini')
        if m:
            m.scroll_into_view_if_needed(); m.screenshot(path='/tmp/slm_%s_%s_%d.png' % (lang, theme, i))
        pg.evaluate("go('pray')"); pg.clock.run_for(900)
        el = pg.query_selector('#ptbox')
        if not el:
            print('no ptbox'); break
        el.scroll_into_view_if_needed()
        pg.clock.run_for(300)
        path = '/tmp/sl_%s_%s_%d.png' % (lang, theme, i)
        el.screenshot(path=path)
        out.append(path)
        ctx.close()
    print(out, errs[:3])
    b.close()
