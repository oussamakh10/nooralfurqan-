#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يبني ردود الهدهد المنتقاة: src/parts/ask8.js + ترجمات i18n + ملف الاختبارات.
الاستعمال: python3 tools/mkcur.py        (يكتب الملفات)
           python3 tools/mkcur.py --check (تحقق فقط)"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from cur import base, c1, c2, c3a, c3b, c3c, c3d, c4a, c4b, c5, tweak

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODS = [c1, c2, c3a, c3b, c3c, c3d, c4a, c4b, c5]
NUM = re.compile(r'\d+(?:[.,]\d+)?')


def collect():
    out, seen = [], set()
    for m in MODS:
        for x in m.E:
            if x['id'] in seen:
                raise SystemExit('معرّف مكرر: ' + x['id'])
            seen.add(x['id'])
            out.append(x)
    tweak.apply(out)
    return out


def nums(s):
    return NUM.findall(s)


def validate(E):
    for x in E:
        for k in ('ar', 'en', 'fr'):
            if not x[k].strip():
                raise SystemExit('نص فارغ %s في %s' % (k, x['id']))
        if not (len(nums(x['ar'])) == len(nums(x['en'])) == len(nums(x['fr']))):
            raise SystemExit('اختلاف في الأرقام: ' + x['id'] + ' %s %s %s' % (nums(x['ar']), nums(x['en']), nums(x['fr'])))
        s = x['s']
        if not (len(nums(s[0])) == len(nums(s[1])) == len(nums(s[2]))):
            raise SystemExit('اختلاف أرقام في المصدر: ' + x['id'])
        if not x['groups'] and not x['x']:
            raise SystemExit('لا مجموعات ولا x: ' + x['id'])
        if len(x['tests']) < 2:
            raise SystemExit('اختبارات قليلة: ' + x['id'])
        for r in x['x']:
            re.compile(r)


def nrm(w):
    return base.norm(w).lower()


def js_entry(x):
    o = {
        'id': x['id'],
        'g': [[nrm(w) for w in g] for g in x['groups']],
        'n': [nrm(w) for w in x['n']],
        'x': [nrm(r) for r in x['x']],
        'p': x['pri'],
        'a': x['ar'],
        's': x['s'][0],
    }
    if x['du']:
        o['d'] = x['du']
    if x['fq']:
        o['f'] = 1
    if x['ad']:
        o['k'] = 1
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))


JS_HEAD = r"""/* ===== هدهد: ردود منتقاة دقيقة (%d رد) — مولَّد بـ tools/mkcur.py، لا تعدّله يدويًا ===== */
(function(){
  const FQ_T=%s,KIDS_T=%s;
  const PRE=['و','ف','ب','ل','ك','ال','وال','فال','بال','لل','كال','ولل','وب','ول','فب','فل','وك'];
  const CUR=[
"""

JS_TAIL = r"""
  ];
  CUR.forEach(function(c,i){c.i=i;c.xr=(c.x||[]).map(function(s){return new RegExp(s)});c.gs=c.g.map(function(a){const ph=[];const st=new Set();a.forEach(function(w){if(/[ .]/.test(w))ph.push(new RegExp('(?:'+w+')(?: |$)'));else st.add(w)});st.ph=ph;return st});c.ns=new Set(c.n.filter(function(w){return w.indexOf(' ')<0}));c.nm=c.n.filter(function(w){return w.indexOf(' ')>=0})});
  CUR.sort(function(a,b){return a.p-b.p||a.i-b.i});
  function curNorm(s){return aNorm(String(s||'')).toLowerCase().replace(/[^ء-يa-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
  function curToks(nq){const set=new Set();nq.split(' ').forEach(function(t){if(!t)return;set.add(t);PRE.forEach(function(p){if(t.length>p.length+1&&t.indexOf(p)===0)set.add(t.slice(p.length))})});return set}
  function curOne(nq){
    if(!nq||nq.split(' ').length>16)return null;
    const T=curToks(nq);
    for(let i=0;i<CUR.length;i++){
      const c=CUR[i];let bad=false;
      c.ns.forEach(function(w){if(T.has(w))bad=true});
      if(bad)continue;
      for(let j=0;j<c.nm.length;j++){if(nq.indexOf(c.nm[j])>=0){bad=true;break}}
      if(bad)continue;
      let ok=c.gs.length>0;
      for(let j=0;j<c.gs.length&&ok;j++){let hit=false;c.gs[j].forEach(function(w){if(T.has(w))hit=true});if(!hit)hit=c.gs[j].ph.some(function(r){return r.test(nq)});if(!hit)ok=false}
      if(!ok)ok=c.xr.some(function(r){return r.test(nq)});
      if(ok)return c;
    }
    return null;
  }
  function curFind(q){const qa=askAlias(q);return curOne(curNorm(q))||(qa!==q?curOne(curNorm(qa)):null)}
  window.__curId=function(q){const c=curFind(q);return c?c.id:null};
  window.__curCount=CUR.length;
  function curSend(q,c){
    const inp=$('#asq');if(inp)inp.value='';
    try{if(q.length<120){S.ah=[q].concat((S.ah||[]).filter(function(x){return x!==q})).slice(0,6);save()}}catch(e){}
    AS.push({r:'u',t:q,fu:false});
    S.askLike=S.askLike||{};S.askBad=S.askBad||{};
    if(S.kids&&c.k){AS.push({r:'a',t:KIDS_T,h:'<p>'+esc(KIDS_T)+'</p>'});renderAssistant();return}
    let h='<div class="ak-part"><p>'+esc(c.a)+'</p>';
    (c.d||[]).forEach(function(d){h+='<div class="ak-ayah">'+esc(d)+'</div>'});
    h+='<div class="muted">'+esc(c.s)+'</div></div>';
    if(c.f)h+='<p class="muted">'+esc(FQ_T)+'</p>';
    AS.push({r:'a',t:c.a+(c.d?' '+c.d.join(' '):''),h:h,k:askKey(q),p:[],cur:c.id});
    renderAssistant();
    try{SND.coin()}catch(e){}
    try{setTimeout(askReveal,30)}catch(e){}
  }
  const _send0=askSend;
  askSend=function(txt,retry){
    try{
      const inp=$('#asq'),q=(typeof txt==='string'?txt:(inp&&inp.value)||'').trim();
      if(q&&!retry&&!askGuard(q)){
        const c=curFind(q);
        if(c){curSend(q,c);return}
      }
    }catch(e){}
    return _send0.apply(this,arguments);
  };
})();
"""


def build_js(E):
    order = E  # الترتيب النهائي يحدده pri داخل JS
    body = ',\n'.join('    ' + js_entry(x) for x in order)
    head = JS_HEAD % (len(E), json.dumps(base.FQ_AR, ensure_ascii=False), json.dumps(base.KIDS_AR, ensure_ascii=False))
    return head + body + JS_TAIL


def tr_pairs(E):
    pairs = {}

    def add(ar, en, fr, strict):
        k = NUM.sub('§', ar)
        ve, vf = NUM.sub('§', en), NUM.sub('§', fr)
        if k in pairs and pairs[k] != [ve, vf]:
            raise SystemExit('تعارض ترجمة: ' + ar[:50])
        pairs[k] = [ve, vf]

    for x in E:
        add(x['ar'], x['en'], x['fr'], True)
        add(x['s'][0], x['s'][1], x['s'][2], False)
    add(base.FQ_AR, base.FQ_EN, base.FQ_FR, False)
    add(base.KIDS_AR, base.KIDS_EN, base.KIDS_FR, False)
    return pairs


def merge_i18n(pairs, write=True):
    for i, l in enumerate(['en', 'fr']):
        p = os.path.join(ROOT, 'public', 'i18n_%s.json' % l)
        d = json.load(open(p, encoding='utf-8'))
        added = changed = 0
        for k, v in pairs.items():
            if k not in d:
                d[k] = v[i]
                added += 1
            elif d[k] != v[i]:
                if k.startswith('رواه') or len(k) < 60 or k.startswith('القرآن') or k.startswith('هذا'):
                    # تسمية قصيرة موجودة أصلًا: نُبقي الموجود
                    print('  [%s] أُبقي الموجود: %r => %r (جديد: %r)' % (l, k[:40], d[k][:40], v[i][:40]))
                else:
                    d[k] = v[i]
                    changed += 1
        if write:
            open(p, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, separators=(', ', ': ')))
        print(l, 'أُضيف', added, 'عُدّل', changed, 'المجموع', len(d))


def main():
    E = collect()
    validate(E)
    print('ردود:', len(E))
    if '--check' in sys.argv:
        return
    open(os.path.join(ROOT, 'src/parts/ask8.js'), 'w', encoding='utf-8').write(build_js(E))
    json.dump({x['id']: x['tests'] for x in E}, open(os.path.join(ROOT, 'tools/cur_tests.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    merge_i18n(tr_pairs(E))
    print('تم: src/parts/ask8.js + tools/cur_tests.json + i18n')


if __name__ == '__main__':
    main()
