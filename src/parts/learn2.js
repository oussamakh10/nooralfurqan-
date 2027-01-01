/* ===== الدروس: منهج مدرسي — القائمة، المقدّمة، الأسئلة، بطاقة النتيجة ===== */
(function(){
  const strip=function(s){return String(s==null?'':s).replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()};
  const LET=['أ','ب','ج','د','هـ','و'],LETL=['A','B','C','D','E','F'];
  const mins=function(n){return Math.max(1,Math.round(n*0.5))};
  function lessonPos(l){const u=DATA[l.unit];const i=u?u.lessons.findIndex(function(x){return x.id===l.id}):-1;return {u:u,ui:l.unit,i:i,n:u?u.lessons.length:0}}

  /* ---------- الزر الرئيسي: الدرس التالي، أو اختبار الوحدة إن كانت التالية مقفلة ---------- */
  function nextBtn(cur){
    const g=nfGate(cur);
    let attr='data-lesson="'+cur.id+'"',top='الدرس التالي',title=cur.title;
    if(g&&g.ready){attr='data-exam="'+g.p+'"';top=nfT(['لتفتح: ','To unlock: ','Pour débloquer : '])+T(DATA[cur.unit].title);title=nfT(['اختبار الوحدة','Unit exam','Examen de l’unité'])}
    return '<button class="ln-go" '+attr+'><span><small>'+top+'</small><b>'+title+'</b></span><i class="ln-pi" aria-hidden="true"></i></button>';
  }

  /* ---------- قائمة الدروس ---------- */
  const _pl=pageLearn;
  pageLearn=function(){
    _pl();
    if(typeof LTAB!=='undefined'&&LTAB!=='path')return;
    const pg=document.getElementById('page');if(!pg||pg.querySelector('.ln-hero'))return;
    try{
      const dn=doneN(),tot=ALL.length,cur=nfNext();
      const pct=Math.round(dn/tot*100);
      const tools=pg.querySelectorAll('.lgrid button');
      const tl=document.createElement('div');tl.className='ln-tools';
      tools.forEach(function(b){if(b.dataset.lesson)return;b.className='ln-tool';tl.appendChild(b)});
      const hero=document.createElement('section');hero.className='ln-hero';
      hero.innerHTML=(dn?'<div class="ln-ring" style="--p:'+pct+'"><b>'+N(pct)+'%</b></div>':'')+
        '<div class="ln-ht"><h2>المنهج الدراسي</h2><p>'+(dn?'أتممت '+N(dn)+' من '+N(tot)+' درسًا':N(tot)+' درسًا')+' في '+N(DATA.length)+' وحدة</p></div>'+
        (cur?nextBtn(cur):'<p class="ln-done">ما شاء الله! أتممت كل الدروس.</p>');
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
    const ttl=p.u?p.u.title:'',n=L.queue.length;
    let seg='';
    if(p.n<=12){for(let i=0;i<p.n;i++)seg+='<i class="'+(i<p.i?'past':i===p.i?'on':'')+'"></i>'}
    else seg='<i class="past" style="flex:'+(p.i+1)+'"></i><i style="flex:'+(p.n-p.i-1)+'"></i>';
    const meta=[[n,g3(['أسئلة','questions','questions'])],[mins(n),g3(['دقائق','minutes','minutes'])],[S.kids?'∞':5,g3(['قلوب','hearts','cœurs'])]];
    $('#lesson').innerHTML='<div class="ltop li4-top"><button class="xbtn" data-act="leave" aria-label="رجوع">'+IC.x+'</button>'+
      '<div class="li4-seg" aria-hidden="true">'+seg+'</div></div>'+
      '<div class="lmain li3"><div class="li4-wrap"><div class="li4-bird" aria-hidden="true">'+(window.hoopoe?hoopoe('cheer',82):'')+'</div>'+
      '<div class="li4-board"><span class="li4-hole" aria-hidden="true"></span><div class="li4-page">'+
      '<p class="li4-unit">الدرس '+N(p.i+1)+' من '+N(p.n)+' · '+esc(ttl)+'</p><h2>'+l.title+'</h2>'+
      '<div class="li4-rule" aria-hidden="true">'+star8(16)+'</div>'+
      '<h3>ما ستتعلّمه</h3><ul class="li4-pts">'+pts.map(function(t){return '<li><i>'+star8(11)+'</i><span>'+esc(t)+'</span></li>'}).join('')+'</ul>'+
      '<p class="li4-how">'+g3(['أجب، ثم اقرأ الشرح. ما تخطئ فيه يعود إليك.','Answer, then read the explanation. Missed questions come back.','Répondez, puis lisez l’explication. Les erreurs reviennent.'])+'</p>'+
      '<div class="li4-meta">'+meta.map(function(x){return '<span><b>'+(typeof x[0]==='number'?N(x[0]):x[0])+'</b> '+x[1]+'</span>'}).join('')+'</div></div></div></div></div>'+
      '<div class="lfoot li3-foot"><div class="in"><button class="btn" data-lbegin="1">هيّا نبدأ ←</button></div></div>';
  }
  function star8(s){
    let pts='';for(let i=0;i<16;i++){const r=i%2?7.654:10,a=i*Math.PI/8;pts+=(12+r*Math.sin(a)).toFixed(2)+','+(12-r*Math.cos(a)).toFixed(2)+' '}
    return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true"><polygon points="'+pts+'" fill="currentColor"/></svg>';
  }
  (function(){
    const st=document.createElement('style');
    st.textContent=
    '#lesson .li4-top{display:flex;align-items:center;gap:12px;padding:calc(10px + env(safe-area-inset-top,0px)) 16px 4px;background:none;border:0}'+
    '.li4-seg{flex:1;display:flex;gap:5px}.li4-seg i{flex:1;height:7px;border-radius:9px;background:rgba(250,241,204,.16);transform-origin:right}'+
    '.li4-seg i.past{background:#B88A16}.li4-seg i.on{background:linear-gradient(90deg,#E2B531,#F8DD76)}'+
    '#lesson .li3{display:flex;flex-direction:column;justify-content:safe center;gap:14px;padding:8px 18px 14px;text-align:center}'+
    '.li4-wrap{position:relative;width:100%;max-width:440px;margin:0 auto;padding-top:46px}'+
    '.li4-bird{position:absolute;z-index:2;top:2px;inset-inline-end:2px;width:82px;height:82px}'+
    /* اللوح: خشب دافئ بمقبض وثقب، وصفحة رقّ للكتابة */
    '.li4-board{position:relative;padding:11px;border-radius:30px 30px 20px 20px;transform-origin:50% -30px;'+
      'background:repeating-linear-gradient(91deg,rgba(60,32,8,.16) 0 2px,transparent 2px 13px),linear-gradient(165deg,#C08A4C,#8E5A2A 55%,#6E421C);'+
      'box-shadow:0 14px 28px rgba(0,0,0,.42),inset 0 2px 0 rgba(255,232,190,.45),inset 0 -3px 0 rgba(0,0,0,.28)}'+
    '.li4-board::before{content:"";position:absolute;left:50%;top:-30px;width:96px;height:32px;margin-left:-48px;border-radius:48px 48px 0 0;'+
      'background:linear-gradient(180deg,#C99456,#B07C42);box-shadow:inset 0 2px 0 rgba(255,232,190,.5)}'+
    '.li4-hole{position:absolute;left:50%;top:-19px;width:15px;height:15px;margin-left:-7.5px;border-radius:50%;background:#10291D;box-shadow:inset 0 2px 3px rgba(0,0,0,.6),0 1px 0 rgba(255,232,190,.55)}'+
    '.li4-page{border-radius:21px 21px 12px 12px;padding:16px 16px 12px;background:radial-gradient(120% 90% at 50% 0,#FFF8E1,#F4E5BC);box-shadow:inset 0 0 0 1px rgba(120,80,20,.35),inset 0 0 0 5px #F8EDCB,inset 0 0 0 6px rgba(176,124,30,.5),inset 0 2px 8px rgba(90,55,15,.25)}'+
    '#lesson .li4-page .li4-unit{margin:0;padding-inline:34px;text-wrap:balance;font:700 .82rem/1.6 var(--text);color:#86601F}'+
    '#lesson .li4-page h2{margin:4px 0 0;font:800 1.9rem/1.5 var(--display);color:#2E1D0A;text-wrap:balance}'+
    '.li4-rule{display:flex;align-items:center;gap:10px;margin:4px 0 6px;color:#B8860B;line-height:0}'+
    '.li4-rule::before,.li4-rule::after{content:"";flex:1;height:1.5px;background:linear-gradient(90deg,transparent,#B8860B,transparent)}'+
    '#lesson .li4-page h3{margin:0;font:800 .95rem/1.8 var(--display);color:#1F5B43;text-align:start}'+
    '.li4-pts{list-style:none;margin:0;padding:0;text-align:start}'+
    '.li4-pts li{display:flex;gap:9px;padding:5px 0}.li4-pts li+li{border-top:1.5px dashed rgba(134,96,31,.71)}'+
    '#lesson .li4-pts li i{flex:none;color:#B8860B;line-height:0;margin-top:8px}'+
    '#lesson .li4-pts li span{font:600 .92rem/1.65 var(--text);color:#3A2810}'+
    '#lesson .li4-page .li4-how{margin:6px 0 0;font:600 .78rem/1.7 var(--text);color:#86601F}'+
    '.li4-meta{display:grid;grid-template-columns:repeat(3,1fr);margin-top:8px;padding-top:8px;border-top:1.5px solid rgba(184,134,11,.85)}'+
    '.li4-meta span+span{border-inline-start:1.5px solid rgba(184,134,11,.64)}'+
    '#lesson .li4-meta span{font:700 .8rem/1.6 var(--text);color:#6E4D16}'+
    '#lesson .li4-meta b{font:900 1.05rem var(--display);color:#2E1D0A}'+
    '#lesson .lfoot.li3-foot{background:transparent;border:0;padding-top:4px}'+
    '#lesson .li3-foot .btn{position:relative;overflow:hidden;min-height:58px;font-size:1.15rem}'+
    '.li3-foot .btn::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:translateX(-120%);animation:li3shine .9s ease-in-out 1.7s}'+
    '@keyframes li3shine{to{transform:translateX(450%)}}'+
    '@media (max-height:760px){#lesson .li4-page .li4-how{display:none}}'+
    '@media (max-height:680px){#lesson .li3{padding-block:2px 4px}.li4-wrap{padding-top:32px}.li4-bird{top:-8px;width:72px;height:72px}#lesson .li4-page h2{font-size:1.55rem}.li4-page{padding:10px 14px 8px}.li4-rule{margin:0 0 2px}.li4-pts li{padding:3px 0}#lesson .li4-pts li span{font-size:.88rem;line-height:1.6}}'+
    '@media (prefers-reduced-motion:reduce){.li3-foot .btn::after{animation:none}}';
    document.head.appendChild(st);
  })();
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
      const nx=nfNext();window.__lacc=window.__lacc||{};window.__lacc[L.lesson.id]=acc;
      let st='';for(let i=1;i<=3;i++)st+='<span class="lr-s'+(i<=g[1]?' on':'')+'" style="animation-delay:'+(.15*i)+'s">★</span>';
      $('#lesson').innerHTML='<div class="lmain lr-main"><div class="mas">'+hoopoe(acc>=90?'love':acc>=60?'cheer':'think',120)+'</div><p class="lr-k">تقرير الدرس</p><h2>'+L.lesson.title+'</h2>'+
        '<div class="lr-stars" aria-hidden="true">'+st+'</div><div class="lr-grade">التقدير: <b>'+g[0]+'</b></div>'+
        '<div class="lr-grid"><div><b>'+N(acc)+'%</b><span>دقة الإجابات</span></div><div><b>'+N(L.total)+'</b><span>سؤال</span></div><div><b>'+N(L.wrongs)+'</b><span>أخطاء</span></div><div><b>'+N(L.best)+'</b><span>أطول تتابع</span></div></div>'+
        '<p class="lr-pts">+'+N(L.gain)+' نقطة</p></div>'+
        '<div class="lfoot"><div class="in" style="display:grid;gap:8px">'+(nx?'<button class="btn" data-lesson="'+nx.id+'">الدرس التالي: '+nx.title+'</button>':'')+'<button class="btn ghost" data-lcert="'+L.lesson.id+'">🎓 شهادة الدرس</button><button class="btn ghost" data-act="leave">العودة إلى الدروس</button>'+'</div></div>';
    }catch(e){}
  };
})();
