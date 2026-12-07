#!/usr/bin/env python3
"""يعيد توليد الصفحات القانونية بقالب رسمي موحّد من بيانات D الموجودة فيها، ويحدّث docs_data.js وindex.html."""
import re, json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NAMES = ['privacy', 'terms', 'sources', 'support', 'delete-account']
TITLES = {
 'privacy': ['سياسة الخصوصية', 'Privacy Policy', 'Politique de confidentialité'],
 'terms': ['شروط الاستخدام', 'Terms of Use', 'Conditions d’utilisation'],
 'sources': ['المصادر والتراخيص', 'Sources & Licences', 'Sources et licences'],
 'support': ['الدعم والتواصل', 'Support & Contact', 'Assistance et contact'],
}
FONTS = """@font-face{font-family:Tajawal;font-weight:400;font-display:swap;src:url(fonts/tajawal-400.woff) format("woff")}
@font-face{font-family:Tajawal;font-weight:500;font-display:swap;src:url(fonts/tajawal-500.woff) format("woff")}
@font-face{font-family:Tajawal;font-weight:700;font-display:swap;src:url(fonts/tajawal-700.woff) format("woff")}
@font-face{font-family:Tajawal;font-weight:800;font-display:swap;src:url(fonts/tajawal-800.woff) format("woff")}"""
STAR = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23e2b94e' stroke-opacity='.17' stroke-width='1.1'%3E%3Crect x='16' y='16' width='40' height='40'/%3E%3Crect x='16' y='16' width='40' height='40' transform='rotate(45 36 36)'/%3E%3Ccircle cx='36' cy='36' r='6'/%3E%3C/g%3E%3C/svg%3E\")"
CSS = FONTS + """
:root{--bg:#f4ecd4;--card:#fffdf6;--fg:#1b2a23;--mut:#586a5f;--g:#0f3b3a;--g2:#0b7a52;--gold:#b8892a;--gold2:#e2b94e;--line:#e6d9b0;--soft:#f9f1d8;--sh:0 1px 2px rgba(60,45,10,.06),0 8px 24px rgba(60,45,10,.07)}
@media(prefers-color-scheme:dark){:root{--bg:#08171a;--card:#10252a;--fg:#f1e8cc;--mut:#b4b9a2;--g:#0a2a28;--g2:#46c796;--gold:#e2b94e;--gold2:#f0cf75;--line:#27434a;--soft:#143036;--sh:0 1px 2px rgba(0,0,0,.3),0 10px 28px rgba(0,0,0,.28)}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
body{margin:0;background:var(--bg);color:var(--fg);font:400 1.05rem/2 Tajawal,"Segoe UI","Noto Naskh Arabic",Tahoma,system-ui,sans-serif;font-feature-settings:"liga" 1}
.skip{position:absolute;inset-inline-start:8px;top:-60px;background:var(--gold2);color:#1c1503;padding:8px 14px;border-radius:10px;z-index:30;text-decoration:none;font-weight:700}
.skip:focus{top:8px}
#pg{position:fixed;top:0;inset-inline:0;height:3px;z-index:20;background:transparent}
#pg i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--gold),var(--gold2));border-radius:0 3px 3px 0}
.top{position:relative;overflow:hidden;background:radial-gradient(120% 90% at 85% 0%,#17615a 0%,#0f3b3a 45%,#082524 100%);color:#f6e9c0;padding:18px 16px 0}
.top::before{content:"";position:absolute;inset:0;background-image:__STAR__;background-size:72px 72px;opacity:.9;-webkit-mask-image:linear-gradient(180deg,#000 10%,transparent 95%);mask-image:linear-gradient(180deg,#000 10%,transparent 95%);pointer-events:none}
.top .in{position:relative;max-width:800px;margin:0 auto}
.bar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.back{color:#f6e9c0;text-decoration:none;font-size:.95rem;padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(246,233,192,.25);min-height:44px;display:inline-flex;align-items:center}
.back:hover{background:rgba(255,255,255,.14)}
.back[hidden],.kp[hidden],.toc[hidden]{display:none}
.lang{display:inline-flex;padding:3px;gap:2px;border:1px solid rgba(246,233,192,.3);border-radius:999px;background:rgba(0,0,0,.18)}
.lang button{border:0;background:transparent;color:#f6e9c0;padding:0 14px;min-height:38px;border-radius:999px;font:inherit;font-size:.9rem;cursor:pointer}
.lang button[aria-pressed=true]{background:linear-gradient(180deg,var(--gold2),#c9962d);color:#1c1503;font-weight:800}
.id{display:flex;align-items:center;gap:16px;margin-top:22px}
.id img{width:72px;height:72px;border-radius:20px;border:2px solid var(--gold2);background:#0a2a28;box-shadow:0 0 0 5px rgba(226,185,78,.16),0 10px 24px rgba(0,0,0,.35)}
.id small{display:block;color:var(--gold2);font-size:.95rem;font-weight:500;letter-spacing:.02em}
h1{margin:2px 0 0;font-size:clamp(1.6rem,6vw,2.2rem);line-height:1.3;font-weight:800;text-wrap:balance}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}
.chips span{font-size:.84rem;line-height:1.4;padding:4px 12px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(246,233,192,.22);color:#efe2b4}
.orn{display:flex;align-items:center;gap:12px;margin:20px 0 0;color:var(--gold2)}
.orn::before,.orn::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(226,185,78,.7))}
.orn::after{transform:scaleX(-1)}
.orn i{width:9px;height:9px;background:var(--gold2);transform:rotate(45deg);box-shadow:0 0 0 3px rgba(226,185,78,.22)}
.navw{position:sticky;top:0;z-index:10;background:color-mix(in srgb,var(--bg) 88%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.tabs{max-width:800px;margin:0 auto;display:flex;gap:6px;overflow-x:auto;padding:8px 16px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tabs a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;color:var(--fg);text-decoration:none;font-size:.95rem;font-weight:500;border:1px solid transparent}
.tabs a:hover{background:var(--soft)}
.tabs a[aria-current=page]{background:var(--g);color:#f6e9c0;border-color:var(--g);font-weight:700;box-shadow:inset 0 -3px 0 var(--gold2)}
main{max-width:800px;margin:0 auto;padding:20px 16px 36px}
.kp{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:0 0 18px}
@media(min-width:620px){.kp{grid-template-columns:repeat(4,1fr)}}
.kp div{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:14px 10px;background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:var(--sh);font-size:.92rem;line-height:1.6;font-weight:500}
.kp svg{width:30px;height:30px;color:var(--g2)}
.toc{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px 18px 14px;margin-bottom:20px;box-shadow:var(--sh)}
.toc b{display:block;margin-bottom:8px;color:var(--gold);font-size:1.02rem}
.toc ol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:4px 18px;counter-reset:t}
@media(max-width:560px){.toc ol{grid-template-columns:1fr}}
.toc li{counter-increment:t}
.toc a{display:flex;align-items:center;gap:10px;min-height:44px;color:var(--fg);text-decoration:none;font-size:.96rem;line-height:1.5;border-radius:12px;padding:2px 8px}
.toc a::before{content:counter(t);flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--soft);border:1px solid var(--line);color:var(--gold);font-size:.8rem;font-weight:800}
.toc a:hover{background:var(--soft)}
section{position:relative;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:8px 22px 20px;margin:0 0 16px;box-shadow:var(--sh);scroll-margin-top:72px}
section::before{content:"";position:absolute;inset-block:18px;inset-inline-start:0;width:4px;border-radius:0 4px 4px 0;background:linear-gradient(180deg,var(--gold2),var(--gold))}
[dir=rtl] section::before{border-radius:4px 0 0 4px}
h2{display:flex;align-items:center;gap:12px;margin:14px 0 6px;font-size:1.2rem;line-height:1.5;color:var(--g2);font-weight:800;text-wrap:balance}
.no{flex:none;display:inline-grid;place-items:center;width:34px;height:34px;background:linear-gradient(145deg,var(--gold2),var(--gold));color:#1c1503;font-size:.9rem;font-weight:800;clip-path:polygon(50% 0,63% 14%,82% 12%,86% 31%,100% 41%,92% 59%,100% 72%,82% 78%,76% 96%,59% 90%,50% 100%,41% 90%,24% 96%,18% 78%,0 72%,8% 59%,0 41%,14% 31%,18% 12%,37% 14%)}
section p{margin:4px 0 0;text-align:start;white-space:pre-line;max-width:70ch;hyphens:auto}
a{color:var(--g2);text-underline-offset:3px}
a:focus-visible,button:focus-visible{outline:3px solid var(--gold2);outline-offset:2px}
footer{max-width:800px;margin:0 auto;padding:0 16px 96px;color:var(--mut);font-size:.9rem;text-align:center;line-height:1.9}
footer .orn{margin:0 0 16px;color:var(--gold)}
footer .links{display:flex;gap:2px 8px;justify-content:center;flex-wrap:wrap;margin-bottom:10px}
footer .links a{display:inline-flex;align-items:center;min-height:44px;padding:0 12px;border-radius:999px}
footer .links a:hover{background:var(--soft)}
.em{direction:ltr;unicode-bidi:isolate;display:inline-block}
.fab{position:fixed;inset-block-end:18px;inset-inline-end:16px;display:flex;gap:10px;z-index:15}
.fab button{width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:var(--card);color:var(--g2);box-shadow:var(--sh);cursor:pointer;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .2s}
.fab button.on{opacity:1;pointer-events:auto}
.fab svg{width:22px;height:22px}
@media print{#pg,.navw,.fab,.back,.lang,.skip,.kp,.toc,.orn{display:none}body{background:#fff;color:#000;font-size:11.5pt;line-height:1.8}.top{background:none;color:#000;border-bottom:2px solid #000;padding-bottom:10px}.top::before{display:none}.chips span{border-color:#999;color:#333;background:none}.id small{color:#333}section{border:0;box-shadow:none;padding:0;break-inside:avoid}section::before{display:none}.no{clip-path:none;border-radius:50%;background:#ddd}}""".replace('__STAR__', STAR)

CSS += """
/* formal */
:root{--bg:#f2f3f0;--card:#fff;--fg:#1d2522;--mut:#55625c;--g:#1F4A3C;--g2:#1F4A3C;--gold:#7a6a3a;--gold2:#c9b078;--line:#d3d8d4;--soft:#eef1ee;--sh:none}
@media(prefers-color-scheme:dark){:root{--bg:#0e1715;--card:#141f1c;--fg:#e8ece9;--mut:#a3b0a9;--g:#9fd0bb;--g2:#8fcfb4;--gold:#c9b078;--gold2:#c9b078;--line:#2a3a35;--soft:#192823;--sh:none}}
body{line-height:1.95;font-size:1.02rem}
.top{background:#1F4A3C;padding:16px 16px 0;border-bottom:3px solid var(--gold2)}
.top::before,.orn,footer .orn{display:none}
.back,.lang{border-radius:8px;background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.25)}
.lang button{border-radius:6px}
.lang button[aria-pressed=true]{background:#fff;color:#1F4A3C}
.id{margin-top:18px;gap:14px}
.id img{width:56px;height:56px;border-radius:12px;border:1px solid rgba(255,255,255,.35);box-shadow:none}
.id small{color:#d9e6df;font-size:.92rem}
h1{font-size:clamp(1.45rem,5.2vw,1.9rem);font-weight:800}
.chips{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:0;margin:18px 0 0;border-top:1px solid rgba(255,255,255,.25)}
.chips span{border:0;border-radius:0;background:none;padding:10px 18px 12px 0;color:#d9e6df;font-size:.82rem}
[dir=rtl] .chips span{padding:10px 0 12px 18px}
@media(max-width:560px){.chips{display:flex;flex-wrap:wrap;gap:0 18px}.chips span,[dir=rtl] .chips span{padding:8px 0 4px}}
.navw{background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none}
.tabs a{border-radius:0;min-height:46px;border:0;border-bottom:3px solid transparent;font-weight:500}
.tabs a:hover{background:none;color:var(--g)}
.tabs a[aria-current=page]{background:none;color:var(--g);border-color:var(--g);box-shadow:none;font-weight:800}
main{max-width:760px;padding-top:24px}
.kp{display:block;border:1px solid var(--line);border-inline-start:4px solid var(--g);background:var(--card);padding:6px 18px;margin-bottom:22px}
.kp div{display:flex;flex-direction:row;align-items:center;gap:12px;text-align:start;padding:8px 0;background:none;border:0;border-radius:0;box-shadow:none;font-size:.95rem}
.kp div+div{border-top:1px solid var(--line)}
.kp svg{width:22px;height:22px;flex:none;color:var(--g)}
.toc{border-radius:0;border:1px solid var(--line);box-shadow:none;padding:14px 18px 10px}
.toc b{color:var(--fg);font-size:1rem;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:6px}
.toc a{border-radius:0;min-height:40px;font-size:.94rem}
.toc a::before{background:none;border:0;color:var(--g);width:auto;height:auto;font-size:.92rem;font-weight:800;content:counter(t) ".";direction:ltr;unicode-bidi:isolate}
.toc a:hover{background:var(--soft)}
section{border:0;border-top:1px solid var(--line);border-radius:0;background:none;box-shadow:none;padding:14px 0 10px;margin:0}
section::before{display:none}
h2{margin:0 0 4px;font-size:1.1rem;color:var(--g);font-weight:800;gap:8px}
.no{width:auto;height:auto;background:none;clip-path:none;color:var(--g);font-size:1.1rem;display:inline;direction:ltr;unicode-bidi:isolate}
.no::after{content:"."}
section p{max-width:none;text-align:justify;text-justify:inter-word;font-size:1rem}
footer{border-top:3px solid var(--gold2);padding-top:18px;margin-top:20px;max-width:760px}
footer .links a{border-radius:6px}
.fab button{border-radius:8px}
@media print{.top{background:none;border-bottom:2px solid #000}section{border-top:1px solid #999}}
"""

KP = {
 'privacy': [
  ['لا تتبّع ولا إعلانات مخصّصة', 'No tracking, no personalised ads', 'Ni pistage ni publicité ciblée', 'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.500-7-10V6z M9 12l2 2 4-4'],
  ['تقدّمك يبقى على جهازك', 'Your progress stays on your device', 'Votre progression reste sur votre appareil', 'M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M10 18h4'],
  ['يعمل بلا حساب', 'Works without an account', 'Fonctionne sans compte', 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21c0-4 4-6 8-6s8 2 8 6 M4 4l16 16'],
  ['وضع آمن للأطفال', 'Safe mode for children', 'Mode sûr pour les enfants', 'M12 2l2.600 6 6.400.500-4.900 4.200 1.500 6.300L12 15.600 6.400 19l1.500-6.300L3 8.500 9.400 8z'],
 ]}
UPD = {'privacy': '2026-12-05'}
DEFAULT_UPD = '2026-11-01'

TPL = r"""<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>نور الفرقان</title><meta name="theme-color" content="#0f3b3a"><meta name="color-scheme" content="light dark"><link rel="icon" href="favicon-32.png"><link rel="preload" href="fonts/tajawal-400.woff" as="font" type="font/woff" crossorigin><style>__CSS__</style></head><body>
<a class="skip" href="#b" id="sk"></a><div id="pg" aria-hidden="true"><i></i></div>
<header class="top"><div class="in"><div class="bar"><a class="back" href="./" id="bk"></a><div class="lang" role="group" aria-label="Language"><button data-l="0">العربية</button><button data-l="1">English</button><button data-l="2">Français</button></div></div>
<div class="id"><img src="icon-192.png" alt="" onerror="this.style.display='none'"><div><small id="app"></small><h1 id="h"></h1></div></div><div class="chips" id="dr"></div><div class="orn" aria-hidden="true"><i></i></div></div></header>
<div class="navw"><nav class="tabs" id="tabs" aria-label="Documents">__TABS__</nav></div>
<main id="main"><div class="kp" id="kp" hidden></div><div class="toc" id="toc" hidden></div><div id="b"></div></main>
<footer><div class="orn" aria-hidden="true"><i></i></div><div class="links" id="fl"></div><div id="ft"></div></footer>
<div class="fab"><button id="up" aria-label="Top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button><button id="pr" aria-label="Print"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 9V3h10v6M7 17H5a1 1 0 0 1-1-1v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5a1 1 0 0 1-1 1h-2M7 14h10v7H7z"/></svg></button></div>
<script>
var L=(function(){var n=(navigator.language||'ar').slice(0,2);return n==='fr'?2:n==='en'?1:0})();
var D=__D__;
var KEY=__KEY__,TT=__TT__,KP=__KP__;
var X={app:['نور الفرقان','Nur al-Furqan','Nur al-Furqan'],back:['→ العودة إلى التطبيق','← Back to the app','← Retour à l’application'],toc:['المحتويات','Contents','Sommaire'],
skip:['انتقل إلى المحتوى','Skip to content','Aller au contenu'],up:['إلى الأعلى','Back to top','Haut de page'],pr:['طباعة','Print','Imprimer'],
upd:['آخر تحديث: __UPD__','Last updated: __UPD__','Dernière mise à jour : __UPD__'],ver:['الإصدار 1.0','Version 1.0','Version 1.0'],
pub:['الناشر: خلوفي أسامة — الجزائر','Publisher: Khelloufi Oussama — Algeria','Éditeur : Khelloufi Oussama — Algérie'],
note:['هذه الوثيقة معلومات عامة للمستخدمين ولا تُعدّ استشارة قانونية. نرحّب بملاحظاتكم عبر صفحة الدعم والتواصل.','This document provides general information for users and is not legal advice. We welcome your feedback through the Support page.','Ce document fournit des informations générales aux utilisateurs et ne constitue pas un conseil juridique. Vos remarques sont les bienvenues via la page Assistance.'],
rights:['© 2026 نور الفرقان — جميع الحقوق محفوظة','© 2026 Nur al-Furqan — All rights reserved','© 2026 Nur al-Furqan — Tous droits réservés']};
function lk(t){return String(t).replace(/([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g,'<a class="em" href="mailto:$1">$1</a>')}
function r(){
 document.documentElement.lang=['ar','en','fr'][L];document.documentElement.dir=L?'ltr':'rtl';
 var T=D.t[L];document.title=T+' — Nur al-Furqan';
 document.getElementById('h').textContent=T;document.getElementById('app').textContent=X.app[L];
 document.getElementById('bk').textContent=X.back[L];document.getElementById('sk').textContent=X.skip[L];
 document.getElementById('up').setAttribute('aria-label',X.up[L]);document.getElementById('pr').setAttribute('aria-label',X.pr[L]);
 document.getElementById('dr').innerHTML='<span>'+X.upd[L]+'</span><span>'+X.ver[L]+'</span><span>'+X.pub[L]+'</span>';
 document.getElementById('b').innerHTML=D.s.map(function(s,i){return '<section id="s'+(i+1)+'"><h2><span class="no">'+(i+1)+'</span><span>'+s[0][L]+'</span></h2><p>'+lk(s[1][L])+'</p></section>'}).join('');
 var kp=document.getElementById('kp');
 if(KP&&KP.length){kp.hidden=false;kp.innerHTML=KP.map(function(k){return '<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+k[3]+'"/></svg><span>'+k[L]+'</span></div>'}).join('')}else kp.hidden=true;
 var tc=document.getElementById('toc');
 if(D.s.length>=4){tc.hidden=false;tc.innerHTML='<b>'+X.toc[L]+'</b><ol>'+D.s.map(function(s,i){return '<li><a href="#s'+(i+1)+'">'+s[0][L]+'</a></li>'}).join('')+'</ol>'}else tc.hidden=true;
 document.querySelectorAll('#tabs a').forEach(function(a){var k=a.dataset.k;a.textContent=TT[k][L];if(k===KEY)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.getElementById('fl').innerHTML=Object.keys(TT).map(function(k){return '<a href="'+k+'.html">'+TT[k][L]+'</a>'}).join('');
 document.getElementById('ft').innerHTML=X.pub[L]+'<br>'+X.note[L]+'<br>'+X.rights[L];
 document.querySelectorAll('.lang button').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.l===L))});
}
try{if(window.self!==window.top)document.getElementById('bk').hidden=true}catch(e){}
document.querySelectorAll('.lang button').forEach(function(b){b.onclick=function(){L=+b.dataset.l;r()}});r();
(function(){var bar=document.querySelector('#pg i'),up=document.getElementById('up'),pr=document.getElementById('pr');
 function s(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight,p=m>0?h.scrollTop/m:0;bar.style.width=(p*100)+'%';var on=h.scrollTop>400;up.classList.toggle('on',on);pr.classList.toggle('on',on)}
 addEventListener('scroll',s,{passive:true});s();
 up.onclick=function(){scrollTo({top:0})};pr.onclick=function(){try{print()}catch(e){}}})();
</script></body></html>
"""

def page(name, D, dr_note):
    S = lambda o: json.dumps(o, ensure_ascii=False)
    tabs = ''.join(f'<a href="{k}.html" data-k="{k}"></a>' for k in TITLES)
    return (TPL.replace('__CSS__', CSS).replace('__TABS__', tabs).replace('__D__', S(D))
            .replace('__KEY__', S(name)).replace('__TT__', S(TITLES)).replace('__KP__', S(KP.get(name, [])))
            .replace('__UPD__', UPD.get(name, DEFAULT_UPD)))

def extract(name):
    t = open(os.path.join(root, 'public', name + '.html'), encoding='utf-8').read()
    sc = t[t.index('<script>') + 8:t.index('</script>')]
    i = sc.index('var D=') + 6
    D, _ = json.JSONDecoder().raw_decode(sc[i:])
    return D

out = {}
for n in NAMES:
    D = extract(n)
    html = page(n, D, None)
    out[n + '.html'] = html
    for d in ('public', 'pwa'):
        p = os.path.join(root, d, n + '.html')
        if os.path.isdir(os.path.dirname(p)):
            open(p, 'w', encoding='utf-8').write(html)
# NF_DOCS
dd = os.path.join(root, 'src/parts/docs_data.js')
s = open(dd, encoding='utf-8').read()
i = s.index('window.NF_DOCS=') + 15
_, e = json.JSONDecoder().raw_decode(s[i:])
newjs = 'window.NF_DOCS=' + json.dumps(out, ensure_ascii=False).replace('</', '<\\/')
s2 = s[:i - 15] + newjs + s[i + e:]
open(dd, 'w', encoding='utf-8').write(s2)
ix = os.path.join(root, 'public/index.html')
h = open(ix, encoding='utf-8').read()
a = h.index('window.NF_DOCS=') + 15
_, e2 = json.JSONDecoder().raw_decode(h[a:])
h = h[:a - 15] + newjs + h[a + e2:]
open(ix, 'w', encoding='utf-8').write(h)
print('ok', {k: len(v) for k, v in out.items()})
