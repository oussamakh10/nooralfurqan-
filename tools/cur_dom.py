#!/usr/bin/env python3
"""يسأل الهدهد سؤالًا لكل رد منتقى بالعربية والإنجليزية والفرنسية، ويتحقق من النص المعروض في الواجهة:
الجواب مطابق للترجمة، لا بقايا عربية خارج سطور الدعاء، سطر المصدر موجود، سطر «ليس فتوى» حيث يلزم.
الاستعمال: python3 tools/cur_dom.py   (الخادم: python3 -m http.server 8765 -d public)"""
import os, re, sys
from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mkcur
from cur import base

E = mkcur.collect()
AR = re.compile(r'[؀-ۿ]')
NUM = re.compile(r'\d+(?:[.,]\d+)?')

READ = """
()=>{
  const cards=[...document.querySelectorAll('#aslog .card:not([data-u])')];
  const c=cards[cards.length-1];if(!c)return null;
  const part=c.querySelector('.ak-part');
  const ans=part&&part.querySelector('p');
  const duEls=part?[...part.querySelectorAll('.ak-ayah')]:[];
  const src=part&&part.querySelector('.muted');
  const fq=[...c.querySelectorAll(':scope > p.muted')].map(x=>x.innerText.trim());
  const clone=c.cloneNode(true);clone.querySelectorAll('.ak-ayah,button').forEach(x=>x.remove());
  return {ans:ans?ans.innerText.trim():'',du:duEls.length,src:src?src.innerText.trim():'',fq:fq,rest:clone.innerText};
}
"""


def run(lang, pg, errs):
    bad = 0
    for x in E:
        q = x['tests'][0]
        pg.evaluate("q=>{AS.length=0;S.askLike={};S.askBad={};S.kids=false;askSend(q)}", q)
        pg.wait_for_timeout(260)
        r = pg.evaluate(READ)
        probs = []
        if not r:
            probs.append('لا بطاقة')
        else:
            exp = {'ar': x['ar'], 'en': x['en'], 'fr': x['fr']}[lang]
            if r['ans'].replace('\n', ' ').strip() != exp.strip():
                probs.append('الجواب لا يطابق: %r' % r['ans'][:90])
            if len(x['du']) != r['du']:
                probs.append('سطور الدعاء %d != %d' % (r['du'], len(x['du'])))
            if not r['src']:
                probs.append('بلا مصدر')
            if x['fq'] and not r['fq']:
                probs.append('بلا سطر فتوى')
            if lang != 'ar':
                m = AR.findall(r['rest'])
                if m:
                    probs.append('بقايا عربية: ' + ''.join(m[:30]))
        if probs:
            bad += 1
            print('  [%s] %-24s %s' % (lang, x['id'], ' | '.join(probs)))
    print('%s: %d ردًّا، مشاكل: %d' % (lang, len(E), bad))
    return bad


def main():
    tot = 0
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium', args=['--no-sandbox'])
        for lang in ('ar', 'en', 'fr'):
            pg = b.new_page(viewport={'width': 390, 'height': 800})
            errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            pg.goto('http://localhost:8765/index.html')
            pg.evaluate("l=>{S.prof={name:'Sami',age:20,done:true,goal:'learn'};S.welcomed=1;S.guided=1;S.consent={v:1};S.lang=l;S.tour18=1;save()}", lang)
            pg.reload(); pg.wait_for_timeout(900)
            pg.evaluate("window.NF_AI_URL='';AS=[];renderAssistant()")
            if lang != 'ar':
                pg.evaluate("l=>setLang(l)", lang)
                pg.evaluate("window.NF_AI_URL='';AS=[];renderAssistant()")
            tot += run(lang, pg, errs)
            if errs:
                print('  أخطاء js:', errs[:3])
            pg.close()
        # وضع الأطفال والإبهام
        pg = b.new_page(viewport={'width': 390, 'height': 800})
        pg.goto('http://localhost:8765/index.html')
        pg.evaluate("()=>{S.prof={name:'Sami',age:20,done:true,goal:'learn'};S.welcomed=1;S.guided=1;S.consent={v:1};S.lang='ar';S.tour18=1;save()}")
        pg.reload(); pg.wait_for_timeout(900)
        pg.evaluate("window.NF_AI_URL='';AS=[];renderAssistant()")
        pg.evaluate("()=>{AS.length=0;S.kids=true;askSend('ما حكم العادة السرية')}"); pg.wait_for_timeout(300)
        t = pg.evaluate("AS[AS.length-1].t")
        print('وضع الأطفال (ad):', 'ok' if t == base.KIDS_AR else 'خطأ: ' + t[:60])
        pg.evaluate("()=>{AS.length=0;S.kids=true;askSend('ما حكم الحجاب')}"); pg.wait_for_timeout(300)
        t = pg.evaluate("AS[AS.length-1].t")
        print('وضع الأطفال (حجاب يُجاب):', 'ok' if t.startswith('الحجاب فرض') else 'خطأ: ' + t[:60])
        pg.evaluate("()=>{S.kids=false;AS.length=0;S.askBad={};askSend('ما حكم التدخين')}"); pg.wait_for_timeout(300)
        pg.evaluate("()=>askFb(AS.length-1,false)"); pg.wait_for_timeout(1500)
        last = pg.evaluate("({cur:AS[AS.length-1].cur||null,n:AS.length,t:(AS[AS.length-1].t||'').slice(0,50)})")
        print('إبهام «لا» لا يكرر الرد المنتقى:', 'ok' if not last['cur'] else 'خطأ', last)
        pg.evaluate("()=>{AS.length=0;askSend('مرحبا')}"); pg.wait_for_timeout(400)
        print('تحية لا تُخطف:', pg.evaluate("(AS[AS.length-1].cur||'لا')"))
        b.close()
    print('مجموع المشاكل:', tot)


if __name__ == '__main__':
    main()
