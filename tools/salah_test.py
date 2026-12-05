#!/usr/bin/env python3
"""اختبار تفاعل قسم المواقيت الجديد: الجرس، الإعدادات، القبلة، المدينة، بثلاث لغات. الاستعمال: python3 tools/salah_test.py"""
from playwright.sync_api import sync_playwright
bad = 0
def chk(name, ok, extra=''):
    global bad
    print(('ok   ' if ok else 'FAIL ') + name, extra if not ok else '')
    if not ok: bad += 1
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox'])
    for lang in ('ar', 'en', 'fr'):
        ctx = b.new_context(viewport={'width': 390, 'height': 900}, timezone_id='Africa/Algiers')
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        pg.goto('http://localhost:8765/index.html')
        pg.evaluate("l=>{S.prof={name:'Sami',age:20,done:true,goal:'learn'};S.welcomed=1;S.guided=1;S.consent={v:1};S.lang=l;S.tour18=1;S.city='الجزائر';save()}", lang)
        pg.reload(); pg.wait_for_timeout(900)
        pg.evaluate("go('pray')"); pg.wait_for_timeout(500)
        pg.evaluate("document.querySelector('#ptbox').scrollIntoView()")
        chk(lang + ' rows=6', pg.evaluate("document.querySelectorAll('.sl-row').length") == 6)
        chk(lang + ' bells=5', pg.evaluate("document.querySelectorAll('.sl-bell').length") == 5)
        # جرس
        pg.click('.sl-bell[data-k=asr]'); pg.wait_for_timeout(200)
        chk(lang + ' bell off', pg.evaluate("S.adh&&S.adh.p.asr===0") and pg.evaluate("document.querySelector('.sl-bell[data-k=asr]').getAttribute('aria-pressed')") == 'false')
        pg.click('.sl-bell[data-k=asr]'); pg.wait_for_timeout(200)
        chk(lang + ' bell on', pg.evaluate("S.adh.p.asr===1"))
        # الإعدادات
        pg.click('[data-sl=set]'); pg.wait_for_timeout(200)
        chk(lang + ' settings sheet', pg.evaluate("!!document.querySelector('#prsheet .adh-sw')"))
        pg.click('#prsheet [data-adh=tog]'); pg.wait_for_timeout(200)
        chk(lang + ' master off -> note', pg.evaluate("S.adh.on===0&&!!document.querySelector('.sl-off')"))
        pg.click('#prsheet [data-adh=tog]'); pg.wait_for_timeout(200)
        chk(lang + ' master on', pg.evaluate("S.adh.on===1&&!document.querySelector('.sl-off')"))
        pg.select_option('#slmeth', 'egypt'); pg.wait_for_timeout(200)
        chk(lang + ' method', pg.evaluate("S.method==='egypt'"))
        before = pg.evaluate("document.querySelector('.sl-row:nth-child(1) .sl-rt').textContent")
        pg.click('#prsheet [data-sl=asr]'); pg.wait_for_timeout(200)
        chk(lang + ' asr toggle', pg.evaluate("S.asrh===1"))
        pg.click('#prsheet [data-sl=asr]'); pg.wait_for_timeout(100)
        pg.screenshot(path='/tmp/slt_set_%s.png' % lang)
        pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
        chk(lang + ' esc closes', pg.evaluate("!document.querySelector('#prsheet')"))
        # القبلة
        pg.click('[data-sl=qibla]'); pg.wait_for_timeout(200)
        chk(lang + ' qibla sheet', pg.evaluate("!!document.querySelector('#prsheet .pr-dial i[data-qb]')&&!!document.querySelector('#prst')"))
        pg.screenshot(path='/tmp/slt_qibla_%s.png' % lang)
        pg.click('#prsheet [data-pcity=close]'); pg.wait_for_timeout(100)
        # المدينة
        pg.click('[data-pcity=open]'); pg.wait_for_timeout(200)
        chk(lang + ' city sheet', pg.evaluate("!!document.querySelector('#prsheet #prq')"))
        pg.click('#prsheet .pr-opt:nth-child(3)'); pg.wait_for_timeout(250)
        chk(lang + ' city changed', pg.evaluate("S.city!=='الجزائر'&&!document.querySelector('#prsheet')"))
        chk(lang + ' no js errors', not errs, str(errs[:2]))
        ctx.close()
    b.close()
print('الإخفاقات:', bad)
