/* ===== القارئ الصامت (تفاعل) + صفحة القراءة كفهرس ===== */
(function(){
  document.addEventListener('click',function(e){
    const root=document.querySelector('.bk3');if(!root)return;
    const pk=document.getElementById('bkpick'),st=document.getElementById('bkset');let closed=false;
    if(pk&&!pk.hidden&&!e.target.closest('#bkpick,[data-bk=pick],[data-bk=pickto]')){pk.hidden=true;closed=true}
    if(st&&!st.hidden&&!e.target.closest('#bkset,[data-bk=set]')){st.hidden=true;closed=true}
    if(closed)return;
    const pt=e.target.closest('[data-bk=pickto]');
    if(pt){if(pk){pk.hidden=false;if(st)st.hidden=true;if(window.bkTab)window.bkTab(pt.dataset.to)}return}
    const fc=e.target.closest('[data-bk=focus]');
    if(fc){root.classList.add('focus');if(st)st.hidden=true;return}
    const set=e.target.closest('[data-bk=set]');
    if(set){if(st)st.hidden=!st.hidden;if(pk)pk.hidden=true;return}
    const th=e.target.closest('[data-th]');
    if(th){S.bkth=th.dataset.th;save();root.className=root.className.replace(/th-\w+/,'th-'+S.bkth);
      root.querySelectorAll('[data-th]').forEach(function(b){b.setAttribute('aria-pressed',String(b===th))});return}
    if(e.target.closest('.bk3-scroll')&&!e.target.closest('button,input,select,a')){
      const x=e.clientX/window.innerWidth;
      const go=function(a){const b=root.querySelector('[data-bk='+a+']');if(b)b.click()};
      const va=e.target.closest('.bk3-a');
      if(x<.22)go('next');else if(x>.78)go('prev');
      else if(va)va.classList.toggle('hl');
      else root.classList.toggle('focus');
    }
  });
  document.addEventListener('click',function(e){const t=e.target.closest&&e.target.closest('[data-r5=list]');if(!t||e.target.closest('button'))return;const l=document.getElementById('rlist');if(l)l.scrollIntoView({behavior:'smooth',block:'start'})});
  const _pr=pageRead;
  pageRead=function(){
    _pr();
    if(RV.s||RV.bk)return;
    const sec=document.querySelector('#page section.rd2');
    if(!sec||sec.classList.contains('r5-done'))return;
    const hero=sec.querySelector('.r3-hero'),seg=sec.querySelector('.r3-seg');if(!hero)return;
    try{
      sec.classList.add('r5-done');
      const cont=hero.querySelector('.rd-cont'),kb=hero.querySelector('.r3-khat');
      const tgt=wirdTarget(),r=Math.min(readToday(),tgt),pc=Math.round(r/tgt*100);
      const head=document.createElement('div');head.className='r5-head';
      head.innerHTML='<b>'+esc(g3(['القرآن الكريم','The Noble Quran','Le Saint Coran']))+'</b><p>'+N(114)+' '+esc(g3(['سورة','surahs','sourates']))+' · '+N(30)+' '+esc(g3(['جزءًا','juz','juz']))+' · '+N(6236)+' '+esc(g3(['آية','verses','versets']))+'</p>';
      const tiles=document.createElement('div');tiles.className='r5-tiles';
      tiles.innerHTML='<button class="r5-tile" data-bk="open"><small>'+esc(g3(['النوع الأول','Mode 1','Mode 1']))+'</small><b>'+esc(g3(['القراءة الصامتة','Silent reading','Lecture silencieuse']))+'</b><span>'+esc(g3(['بصفحات المصحف · صفحة ','By mushaf pages · page ','Par pages · page ']))+N((S.bkp||0)+1)+esc(g3([' · حسناتك تُحسب بصمت',' · hasanat counted silently',' · hasanat comptées en silence']))+'</span></button>'+
        '<div class="r5-tile r5-w on" data-r5="list"><small>'+esc(g3(['النوع الثاني','Mode 2','Mode 2']))+'</small><b>'+esc(g3(['القراءة بعداد الحسنات','Reading with hasanat counter','Lecture avec compteur']))+'</b><span>'+esc(g3(['وردك اليوم ','Today’s portion ','Portion du jour ']))+N(r)+' / '+N(tgt)+'</span><i class="r5-pb"><u style="width:'+pc+'%"></u></i></div>';
      if(kb){kb.classList.remove('r3-khat');kb.classList.add('r5-khat');tiles.querySelector('.r5-w').appendChild(kb)}
      hero.remove();if(seg)seg.remove();
      sec.insertBefore(tiles,sec.firstChild);
      if(cont)sec.insertBefore(cont,tiles);
      sec.insertBefore(head,sec.firstChild);
    }catch(e){try{console.warn('read5',e)}catch(x){}}
  };
})();
/* ===== الأحاديث ضمن القراءة ===== */
(function(){
  const CATS=[['all','الكل'],['iman','الإيمان والإخلاص'],['ibada','العبادات والأذكار'],['ilm','العلم والقرآن'],['khuluq','الأخلاق والآداب'],['ukhuwa','الأخوّة والرحمة'],['usra','الأسرة والجوار'],['dunya','الدنيا والرزق والصبر']];
  const RX=[['ilm',/اقرءوا|الماهر بالقران|حرفا من كتاب|بلغوا عني|يلتمس فيه علما|فريضه علي كل مسلم|سيل عن علم|علما|القران|يفقهه|دال علي الخير|دل علي خير|علم ينتفع/],['ibada',/الجمعه الي الجمعه|نهر جار|توضا|الصيام جنه|في سبيل الله|حج لله|العمره|وبحمده|يذكر ربه|ذكر الله|مسجدا|مساجدها|الصلوات|صليت|صام|رمضان|الطهور|ساجد|الدعاء|الذكر|كلمتان|السواك|ركعتا|البردين|ليله القدر|لا اله الا الله|المكتوبات/],['iman',/رضي بالله|يعلم انه لا اله|لا ينظر الي صوركم|المومن القوي|التائب|خطاء|الدنيا سجن|بني الاسلام|نيات|ظن عبدي|احدث في امرنا|الدين النصيحه|الايمان بضع|قل لي في الاسلام|لا ينظر الي اجسامكم|يتبع المسلم/],['usra',/لاهله|الوالد|امك|قاطع|فليصل رحمه|بالجار/],['khuluq',/الصرعه|صالح الاخلاق|خلق الاسلام|يتقنه|لا يعنيه|يسروا|يشاد|حصائد|المستشار|حياء|تستح|تغضب|الغضب|الطيبه|حسن الخلق|احسنهم خلقا|احسنكم اخلاقا|حسن اسلام|لسانه|غشنا|الظن|نمام|المنافق|الرفق|تواضع|كبر|اتق الله|لا تحقرن|تبسمك|يريبك|سمحا|لا يشكر|البر حسن/],['ukhuwa',/لا يرحم|يرحمهم|تحاسدوا|ستر مسلما|كافئوه|يومن احدكم|للمومن|توادهم|رحم|الراحمون|اخاك|اخيك|المرء مع من احب|تحابوا|مراه المومن|حق المسلم|صدقه|معروف|صغيرنا|نفس عن مومن|الظلم|مظلوم|اتقوا النار|اليتيم|الارمله|ليس منا/]];
  window.HRV=window.HRV||0;window.HCAT2=window.HCAT2||'all';
  function catOf(t){const n=aNorm(t);for(let i=0;i<RX.length;i++)if(RX[i][1].test(n))return RX[i][0];return 'dunya'}
  function css(){if(document.getElementById('hh-css'))return;const s=document.createElement('style');s.id='hh-css';s.textContent=
   '.hh-top{display:flex;align-items:center;gap:10px;margin:16px 0 4px}.hh-top h2{margin:0;font-size:1.3rem}'+
   '.hh-note{color:var(--mut);font-size:.88rem;line-height:1.8;margin:0 0 12px}'+
   '.hh-chips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.hh-chips::-webkit-scrollbar{display:none}'+
   '.hh-chips button{flex:none;border:1px solid var(--line);background:var(--surface);color:inherit;border-radius:99px;min-height:40px;padding:0 14px;font:inherit;font-size:.9rem}'+
   '.hh-chips button[aria-pressed=true]{background:#2F6B58;border-color:#2F6B58;color:#fff;font-weight:700}.hh-chips small{opacity:.7;margin-inline-start:4px}'+
   '.hh-list{display:grid;gap:10px}.hh{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px}'+
   '.hh-t{font:400 1.22rem/2.15 var(--quran,inherit);margin:0 0 8px}'+
   '.hh-f{display:flex;align-items:center;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding-top:8px;font-size:.8rem;color:var(--mut)}'+
   '.hh-n{background:rgba(201,162,74,.16);color:#C9A24A;border-radius:99px;padding:1px 10px;font-weight:700}'+
   '.r5-had{grid-column:1/-1;min-height:0!important}';
   document.head.appendChild(s)}
  function page(){
    css();
    const cnt={all:HAD.length};HAD.forEach(function(x){const c=catOf(x.t);cnt[c]=(cnt[c]||0)+1});
    let k=0;
    const list=HAD.map(function(x){const c=catOf(x.t);if(window.HCAT2!=='all'&&c!==window.HCAT2)return '';k++;
      return '<article class="hh"><p class="hh-t">'+esc(x.t)+'</p><div class="hh-f"><span>'+esc(x.r)+'</span><span class="hh-n">'+N(k)+'</span></div></article>'}).join('');
    $('#page').innerHTML='<section class="sec">'+
     '<div class="hh-top"><button class="iconbtn" data-hadback="1" aria-label="'+esc(g3(['رجوع','Back','Retour']))+'">'+(typeof IC!=='undefined'&&IC.back?IC.back:'‹')+'</button><h2>'+esc(g3(['الأحاديث النبوية','Prophetic hadiths','Hadiths prophétiques']))+'</h2></div>'+
     '<p class="hh-note">'+esc(g3(['أحاديث صحيحة مختارة، مع عزو كل حديث إلى مصدره. ارجع إلى أهل العلم لفهمها وتطبيقها.','Selected authentic hadiths, each with its source. Refer to scholars to understand and apply them.','Hadiths authentiques choisis, chacun avec sa source. Référez-vous aux savants pour les comprendre et les appliquer.']))+'</p>'+
     '<div class="hh-chips" role="group">'+CATS.filter(function(c){return cnt[c[0]]}).map(function(c){return '<button data-hcat2="'+c[0]+'" aria-pressed="'+(window.HCAT2===c[0])+'">'+esc(c[1])+'<small>'+N(cnt[c[0]])+'</small></button>'}).join('')+'</div>'+
     '<div class="hh-list">'+list+'</div></section>';
  }
  const _pr=pageRead;
  pageRead=function(){
    if(window.HRV&&!RV.s&&!RV.bk){try{page();return}catch(e){try{console.warn('hadith',e)}catch(x){}window.HRV=0}}
    _pr();
    if(RV.s||RV.bk||window.HRV)return;
    try{
      css();const tiles=document.querySelector('#page .r5-tiles');
      if(tiles&&!tiles.querySelector('.r5-had')){
        const b=document.createElement('button');b.className='r5-tile r5-had';b.setAttribute('data-hadopen','1');
        b.innerHTML='<small>'+esc(g3(['أحاديث','Hadiths','Hadiths']))+'</small><b>'+esc(g3(['الأحاديث النبوية','Prophetic hadiths','Hadiths prophétiques']))+'</b><span>'+N(HAD.length)+' '+esc(g3(['حديثًا صحيحًا · مصنّفة بحسب الموضوع','authentic hadiths · by topic','hadiths authentiques · par thème']))+'</span>';
        tiles.appendChild(b);
      }
    }catch(e){try{console.warn('hadith-tile',e)}catch(x){}}
  };
  document.addEventListener('click',function(e){
    const o=e.target.closest&&e.target.closest('[data-hadopen]');
    if(o){window.HRV=1;window.HCAT2='all';pageRead();window.scrollTo(0,0);return}
    const b=e.target.closest&&e.target.closest('[data-hadback]');
    if(b){window.HRV=0;pageRead();window.scrollTo(0,0);return}
    const c=e.target.closest&&e.target.closest('[data-hcat2]');
    if(c){window.HCAT2=c.getAttribute('data-hcat2');page()}
  });
  const _go=go;go=function(){window.HRV=0;return _go.apply(this,arguments)};
})();

