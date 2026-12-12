/* ===== الدروس: منهج مدرسي — القائمة، المقدّمة، الأسئلة، بطاقة النتيجة ===== */
(function(){
  const strip=function(s){return String(s==null?'':s).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()};
  const LET=['أ','ب','ج','د','هـ','و'],LETL=['A','B','C','D','E','F'];
  const mins=function(n){return Math.max(1,Math.round(n*0.5))};
  function lessonPos(l){const u=DATA[l.unit];const i=u?u.lessons.findIndex(function(x){return x.id===l.id}):-1;return {u:u,ui:l.unit,i:i,n:u?u.lessons.length:0}}

  /* ---------- قائمة الدروس ---------- */
  const _pl=pageLearn;
  pageLearn=function(){
    _pl();
    if(typeof LTAB!=='undefined'&&LTAB!=='path')return;
    const pg=document.getElementById('page');if(!pg||pg.querySelector('.ln-hero'))return;
    try{
      const dn=doneN(),tot=ALL.length,cur=ALL.find(function(l){return !S.done[l.id]});
      const pct=Math.round(dn/tot*100);
      const tools=pg.querySelectorAll('.lgrid button');
      const tl=document.createElement('div');tl.className='ln-tools';
      tools.forEach(function(b){if(b.dataset.lesson)return;b.className='ln-tool';tl.appendChild(b)});
      const hero=document.createElement('section');hero.className='ln-hero';
      hero.innerHTML='<div class="ln-ring" style="--p:'+pct+'"><b>'+N(pct)+'%</b></div>'+
        '<div class="ln-ht"><h2>المنهج الدراسي</h2><p>أتممت '+N(dn)+' من '+N(tot)+' درسًا في '+N(DATA.length)+' وحدة</p></div>'+
        (cur?'<button class="ln-go" data-lesson="'+cur.id+'"><span><small>الدرس التالي</small><b>'+cur.title+'</b></span><i class="ln-pi" aria-hidden="true"></i></button>':'<p class="ln-done">ما شاء الله! أتممت كل الدروس.</p>');
      const seg=pg.querySelector('.lvseg');
      ['.say','.pbar','.lgrid'].forEach(function(s){pg.querySelectorAll(s).forEach(function(x){x.remove()})});
      const ref=pg.querySelector('.lvseg');
      (ref||pg.querySelector('section.unit')||pg.firstChild).insertAdjacentElement('beforebegin',hero);
      hero.insertAdjacentElement('afterend',tl);
      /* الوحدات */
      pg.querySelectorAll('section.unit').forEach(function(sec){
        const hb=sec.querySelector('.uh');if(!hb)return;
        const ui=+hb.getAttribute('data-unit'),u=DATA[ui];if(!u)return;
        const dd=unitDone(u),lk=unitLocked(ui);
        const ut=hb.querySelector('.ut');
        if(ut&&!ut.querySelector('.ln-pb'))ut.insertAdjacentHTML('beforeend','<span class="ln-pb"><i style="width:'+Math.round(dd/u.lessons.length*100)+'%"></i></span>');
        const un=hb.querySelector('.un');if(un)un.innerHTML='<small>الوحدة</small>'+N(ui+1);
        const path=sec.querySelector('.path');
        if(path){
          let h='<ol class="ln-ls">';
          u.lessons.forEach(function(l,li){
            const done=!!S.done[l.id],lock=!done&&li>0&&!S.done[u.lessons[li-1].id],isCur=!done&&!lock;
            const c=done?'done':isCur?'cur':'lock',nq=(l.qs||[]).length;
            h+='<li><button class="ln-row '+c+'" '+(lock?'disabled aria-label="'+l.title+' (مغلق)"':'data-lesson="'+l.id+'"')+'><span class="ln-no">'+(done?IC.check:N(li+1))+'</span><span class="ln-tt"><b>'+l.title+'</b><small>'+N(nq)+' سؤالًا · نحو '+N(mins(nq))+' د</small></span><span class="ln-st">'+(done?'مكتمل':isCur?'ابدأ':IC.lock)+'</span></button></li>';
          });
          path.outerHTML=h+'</ol>'+(dd===u.lessons.length?'<button class="ln-cert" data-cert="'+ui+'">🎓 شهادة الوحدة</button>':'');
        }
      });
    }catch(e){}
  };

  /* ---------- مقدّمة الدرس ---------- */
  const _rl=renderLesson;
  renderLesson=function(){
    if(L&&L.lesson&&!L._intro&&!L.review&&!L.placement&&!L.hifzTest&&L.solved===0&&ALL.indexOf(L.lesson)>=0){return renderIntro()}
    _rl();enhanceQ();
  };
  function renderIntro(){
    const l=L.lesson,p=lessonPos(l),qs=l.qs||[];
    const pts=[],seen={};
    qs.forEach(function(q){const t=strip(q.n);if(t&&!seen[t]&&pts.length<4){seen[t]=1;pts.push(t.length>130?t.slice(0,127)+'…':t)}});
    if(!pts.length)qs.slice(0,3).forEach(function(q){pts.push(strip(q.q))});
    const types={};qs.forEach(function(q){types[q.t||'mc']=1});
    if(l.id===(window.NF_INTRO2||'a1')){
      const ttl=p.u?p.u.title:'',st=[['<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',N(qs.length)+' أسئلة'],['<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2.5h6"/></svg>',N(mins(qs.length))+' دقائق'],['<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" fill="currentColor"/></svg>',N(S.kids?99:5)+' قلوب']],tint=['#2A7F73','#BF9334','#B5603A'];
      $('#lesson').innerHTML='<div class="ltop li2-top"><button class="xbtn" data-act="leave" aria-label="رجوع">'+IC.x+'</button></div>'+
        '<div class="lmain li-main li2"><div class="li2-sky"><svg viewBox="0 0 390 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#FFF3C4"><circle cx="40" cy="30" r="1.6" class="tw"/><circle cx="120" cy="60" r="1.2" class="tw"/><circle cx="210" cy="24" r="1.8" class="tw"/><circle cx="300" cy="70" r="1.3" class="tw"/><circle cx="352" cy="36" r="1.6" class="tw"/><circle cx="170" cy="90" r="1" class="tw"/></g><path d="M300 28a22 22 0 1 0 14 38a18 18 0 1 1-14-38z" fill="#FFE9A8"/><path d="M0 150V118h36V104q14-20 28 0v14h26V88h5V66l3-8 3 8v22h5v30h44V108q22-30 44 0v10h34V96h5V70l3-9 3 9v26h5v22h48v-24q14-16 28 0v24h56v-16h30v16z" fill="#0E3A3A"/></svg>'+
        '<div class="li2-bird">'+(window.hoopoe?hoopoe('cheer',92):'')+'</div><small>الدرس '+N(p.i+1)+' من '+N(p.n)+' · '+esc(ttl)+'</small><h2>'+l.title+'</h2></div>'+
        '<div class="li2-sheet"><div class="li2-chips">'+st.map(function(x,i){return '<span style="--c:'+tint[i]+'"><i>'+x[0]+'</i>'+x[1]+'</span>'}).join('')+'</div>'+
        '<h3>ما ستتعلّمه</h3><ul class="li2-pts">'+pts.map(function(t,i){return '<li style="--c:'+tint[i%3]+'"><b>'+N(i+1)+'</b>'+esc(t)+'</li>'}).join('')+'</ul>'+
        '<h3>كيف يسير الدرس</h3><ol class="li2-how"><li><i><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg></i>أجب عن الأسئلة</li><li><i><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z"/></svg></i>اقرأ الشرح بعد كل إجابة</li><li><i><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3l3 3-3 3"/><path d="M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3"/><path d="M20 13v2a3 3 0 0 1-3 3H4"/></svg></i>الخاطئة تعود لك</li></ol></div></div>'+
        '<div class="lfoot li2-foot"><div class="in"><button class="btn" data-lbegin="1">هيّا نبدأ ←</button></div></div>';
      return;
    }
    $('#lesson').innerHTML='<div class="ltop"><button class="xbtn" data-act="leave" aria-label="رجوع">'+IC.x+'</button><div class="lt-t">'+(p.u?p.u.title:'')+'</div></div>'+
      '<div class="lmain li-main"><div class="li-hero"><div class="li-no"><small>الدرس</small>'+N(p.i+1)+'</div><h2>'+l.title+'</h2><p class="muted">من '+N(p.n)+' دروس في «'+(p.u?p.u.title:'')+'»</p></div>'+
      '<div class="li-stats"><div><b>'+N(qs.length)+'</b><span>سؤال</span></div><div><b>'+N(mins(qs.length))+'</b><span>دقائق</span></div><div><b>'+N(S.kids?99:5)+'</b><span>قلوب</span></div></div>'+
      '<h3 class="li-h">ما ستتعلّمه</h3><ul class="li-pts">'+pts.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul>'+
      '<h3 class="li-h">كيف يسير الدرس</h3><ol class="li-how"><li>تجيب عن الأسئلة واحدًا واحدًا.</li><li>بعد كل إجابة يظهر شرح مختصر.</li><li>الأسئلة الخاطئة تعود إليك في آخر الدرس.</li></ol></div>'+
      '<div class="lfoot"><div class="in"><button class="btn" data-lbegin="1">ابدأ الدرس</button></div></div>';
  }
  document.addEventListener('click',function(e){
    const b=e.target.closest('[data-lbegin]');if(!b||!L)return;
    L._intro=1;renderLesson();
  });

  /* ---------- شاشة السؤال ---------- */
  function enhanceQ(){
    try{
      const root=document.getElementById('lesson');if(!root||!L||L.review||L.placement)return;
      const q=root.querySelector('.qtext');
      if(q&&!root.querySelector('.lq-meta')&&L.lesson){
        const m=document.createElement('div');m.className='lq-meta';
        m.innerHTML='<span>'+L.lesson.title+'</span><span>سؤال '+N(Math.min(L.solved+1,L.total))+' من '+N(L.total)+'</span>';
        q.insertAdjacentElement('beforebegin',m);
      }
      root.querySelectorAll('.opt .k').forEach(function(k,i){k.textContent=((typeof LANG!=='undefined'&&LANG!=='ar')?LETL:LET)[i]||k.textContent});
    }catch(e){}
  }

  /* ---------- بطاقة النتيجة ---------- */
  const _fl=finishLesson;
  finishLesson=function(){
    _fl();
    try{
      if(!L||L.review||L.hifzTest||!L.lesson)return;
      const acc=Math.max(0,Math.round((L.total/(L.total+L.wrongs))*100));
      const g=acc>=90?['ممتاز',3]:acc>=75?['جيد جدًا',2]:acc>=60?['جيد',1]:['مقبول',1];
      const nx=ALL.find(function(l){return !S.done[l.id]});window.__lacc=window.__lacc||{};window.__lacc[L.lesson.id]=acc;
      let st='';for(let i=1;i<=3;i++)st+='<span class="lr-s'+(i<=g[1]?' on':'')+'" style="animation-delay:'+(.15*i)+'s">★</span>';
      $('#lesson').innerHTML='<div class="lmain lr-main"><div class="mas">'+hoopoe(acc>=90?'love':acc>=60?'cheer':'think',120)+'</div><p class="lr-k">تقرير الدرس</p><h2>'+L.lesson.title+'</h2>'+
        '<div class="lr-stars" aria-hidden="true">'+st+'</div><div class="lr-grade">التقدير: <b>'+g[0]+'</b></div>'+
        '<div class="lr-grid"><div><b>'+N(acc)+'%</b><span>دقة الإجابات</span></div><div><b>'+N(L.total)+'</b><span>سؤال</span></div><div><b>'+N(L.wrongs)+'</b><span>أخطاء</span></div><div><b>'+N(L.best)+'</b><span>أطول تتابع</span></div></div>'+
        '<p class="lr-pts">+'+N(L.gain)+' نقطة</p></div>'+
        '<div class="lfoot"><div class="in" style="display:grid;gap:8px">'+(nx?'<button class="btn" data-lesson="'+nx.id+'">الدرس التالي: '+nx.title+'</button>':'')+'<button class="btn ghost" data-lcert="'+L.lesson.id+'">🎓 شهادة الدرس</button><button class="btn ghost" data-act="leave">العودة إلى الدروس</button>'+'</div></div>';
    }catch(e){}
  };
})();
