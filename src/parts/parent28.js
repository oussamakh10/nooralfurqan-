/* 28: تحسين مظهر ركن الوالدين — لوحة الرمز، رأس التقرير، أيام الأسبوع، تمييز اليوم */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var st=document.createElement('style');
  st.textContent=
   '#lesson [data-act="par-k"]{height:66px!important;font-size:1.55rem!important;font-weight:700;border-radius:20px!important;transition:transform .08s}'+
   '#lesson [data-act="par-k"]:active{transform:scale(.94)}'+
   '#lesson [data-act="par-k"]:focus-visible{outline:3px solid var(--gold);outline-offset:2px}'+
   '.px-hd{margin:2px 0 14px;text-align:center}.px-hd h2{margin:0 0 4px}.px-hd .rng{color:var(--mut);font-size:.95rem}'+
   '.px-sum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}'+
   '.px-sum div{background:var(--accent-soft,rgba(242,201,76,.14));border:1.5px solid var(--line);border-radius:16px;padding:10px 6px;text-align:center}'+
   '.px-sum b{display:block;font-size:1.5rem;color:var(--gold)}.px-sum span{font-size:.8rem;color:var(--mut)}'+
   '.px-cap{margin:14px 0 0;text-align:center;font-weight:700;font-size:.95rem}'+
   '#lesson .lmain>div[style*="align-items:flex-end"]>div:last-child>div:not(small){box-shadow:0 0 0 2px rgba(242,201,76,.55)}'+
   '#lesson .lmain>div[style*="align-items:flex-end"] small{font-size:.72rem}'+
   '#lesson .pxtra b{font-size:1.02rem}'+
   '#lesson .pxtra .setrow{padding:9px 0}';
  document.head.appendChild(st);
  var WD={ar:['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],fr:['dim','lun','mar','mer','jeu','ven','sam']};
  function lang(){var l=(document.documentElement.lang||'ar').slice(0,2);return WD[l]?l:'ar'}
  function days(){var a=[],d=new Date();for(var i=6;i>=0;i--){var x=new Date();x.setDate(d.getDate()-i);a.push(x)}return a}
  function enhance(){
    var l=document.getElementById('lesson');if(!l||l.hidden)return;
    var m=l.querySelector('.lmain');if(!m||m.dataset.px)return;
    var h2=m.querySelector('h2.center');if(!h2||!m.querySelector('[data-act="par-share"]'))return;
    m.dataset.px='1';
    var ds=days(),W=WD[lang()],f=function(d){return d.getDate()};
    var rng=ds[0].toLocaleDateString(lang()==='ar'?'ar-u-nu-latn':lang(),{day:'numeric',month:'short'})+' – '+ds[6].toLocaleDateString(lang()==='ar'?'ar-u-nu-latn':lang(),{day:'numeric',month:'short'});
    var hd=document.createElement('div');hd.className='px-hd';
    hd.innerHTML='<h2>'+h2.textContent+'</h2><div class="rng">'+rng+'</div>';
    h2.replaceWith(hd);
    /* عناوين المخططات وأسماء الأيام */
    var ch=[].slice.call(m.querySelectorAll(':scope>div[style*="align-items:flex-end"]'));
    if(ch[0]){var c=document.createElement('p');c.className='px-cap';c.textContent=tt(['النقاط اليومية','Daily points','Points par jour']);ch[0].before(c)}
    ch.forEach(function(box){[].slice.call(box.querySelectorAll('small.muted')).forEach(function(sm,i){if(ds[i])sm.textContent=W[ds[i].getDay()]})});
  }
  new MutationObserver(function(){try{enhance()}catch(e){}}).observe(document.getElementById('lesson')||document.body,{childList:true,subtree:true});
})();
