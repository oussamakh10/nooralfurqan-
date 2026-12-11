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
   '.px-card{background:var(--surface,rgba(255,255,255,.06));border:1.5px solid var(--line);border-radius:20px;padding:14px 12px 8px;margin:12px 0}'+
   '.px-card .px-cap{margin:0 0 4px;text-align:start;font-size:1rem}.px-card>div[style*="align-items:flex-end"]{margin:6px 0 4px!important}'+
   '.px-lead{margin:0 0 6px;padding:12px 14px;border-radius:18px;text-align:center;line-height:1.9;font-weight:700;background:linear-gradient(135deg,rgba(242,201,76,.22),rgba(46,155,99,.18));border:1.5px solid rgba(242,201,76,.35)}'+
   '#lesson .lmain .stat{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 8px 12px;border-radius:18px;border:1.5px solid var(--line)}'+
   '#lesson .lmain .stat .px-ic{font-size:1.35rem;line-height:1;margin-bottom:2px}'+
   '#lesson .lmain .stat b{font-size:1.7rem}#lesson .lmain .stat span:not(.px-ic){font-size:.85rem;opacity:.85}'+
   '#lesson .lmain .card{border-radius:20px}'+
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
    /* مخططات داخل بطاقات بعناوين وأسماء أيام */
    var ch=[].slice.call(m.querySelectorAll(':scope>div[style*="align-items:flex-end"]'));
    var caps=[tt(['النقاط اليومية','Daily points','Points par jour']),tt(['الدقائق اليومية','Daily minutes','Minutes par jour'])];
    var old2=m.querySelector(':scope>p.muted.center');if(old2)old2.remove();
    ch.forEach(function(box,k){
      [].slice.call(box.querySelectorAll('small.muted')).forEach(function(sm,i){if(ds[i])sm.textContent=W[ds[i].getDay()]});
      var card=document.createElement('div');card.className='px-card';
      var c=document.createElement('p');c.className='px-cap';c.textContent=(k?'⏱️ ':'⭐ ')+caps[k];
      box.before(card);card.appendChild(c);card.appendChild(box);
    });
    /* بطاقات الإحصاءات: أيقونات + جملة ملخّص */
    var IC=['📅','⭐','✅','🎯','⏱️','🔥'],sts=[].slice.call(m.querySelectorAll('.stat'));
    sts.forEach(function(el,i){if(IC[i]&&!el.querySelector('.px-ic')){var ic=document.createElement('span');ic.className='px-ic';ic.setAttribute('aria-hidden','true');ic.textContent=IC[i];el.insertBefore(ic,el.firstChild)}});
    if(sts.length>=6){
      var v=function(i){var b=sts[i].querySelector('b');return b?b.textContent:'0'};
      var lead=document.createElement('p');lead.className='px-lead';
      lead.textContent=tt(['هذا الأسبوع: '+v(1)+' نقطة في '+v(4)+' دقيقة، وأيام النشاط '+v(0)+'.','This week: '+v(1)+' points in '+v(4)+' min, active days '+v(0)+'.','Cette semaine : '+v(1)+' points en '+v(4)+' min, jours actifs '+v(0)+'.']);
      hd.after(lead);
    }
  }
  new MutationObserver(function(){try{enhance()}catch(e){}}).observe(document.getElementById('lesson')||document.body,{childList:true,subtree:true});
})();
