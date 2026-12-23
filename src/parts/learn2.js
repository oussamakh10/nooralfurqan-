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
    const ttl=p.u?p.u.title:'',n=L.queue.length;
    const stats=[[n,g3(['أسئلة','Questions','Questions'])],[mins(n),g3(['دقائق','Minutes','Minutes'])],[S.kids?'∞':5,g3(['قلوب','Hearts','Cœurs'])]];
    let dots='';
    if(p.n<=12){for(let i=0;i<p.n;i++)dots+=i===p.i?'<i class="on">'+star8(18)+'</i>':'<i'+(i<p.i?' class="past"':'')+'></i>'}
    $('#lesson').innerHTML='<div class="ltop li3-top"><button class="xbtn" data-act="leave" aria-label="رجوع">'+IC.x+'</button></div>'+
      '<div class="lmain li3"><div class="li3-hero"><div class="li3-gate"><span class="li3-rays" aria-hidden="true"></span>'+
      '<svg viewBox="0 0 200 210" aria-hidden="true"><path class="d" pathLength="1" d="M14 208V104C14 56 62 40 100 4c38 36 86 52 86 100v104"/><path class="d in" pathLength="1" d="M28 208V108C28 68 70 52 100 24c30 28 72 44 72 84v100"/><path d="M2 208h196"/></svg>'+
      '<div class="li3-bird">'+(window.hoopoe?hoopoe('cheer',108):'')+'</div></div>'+
      '<p class="li3-kicker">الدرس '+N(p.i+1)+' من '+N(p.n)+' · '+esc(ttl)+'</p><h2>'+l.title+'</h2>'+
      (dots?'<div class="li3-dots" aria-hidden="true">'+dots+'</div>':'')+'</div>'+
      '<div class="li3-stats">'+stats.map(function(x){return '<div><b>'+(typeof x[0]==='number'?N(x[0]):x[0])+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>'+
      '<h3>ما ستتعلّمه</h3><ul class="li3-pts">'+pts.map(function(t){return '<li><i>'+star8(14)+'</i><span>'+esc(t)+'</span></li>'}).join('')+'</ul>'+
      '<p class="li3-how">'+g3(['أجب، ثم اقرأ الشرح. ما تخطئ فيه يعود إليك.','Answer, then read the explanation. Missed questions come back.','Répondez, puis lisez l’explication. Les erreurs reviennent.'])+'</p></div>'+
      '<div class="lfoot li3-foot"><div class="in"><button class="btn" data-lbegin="1">هيّا نبدأ ←</button></div></div>';
  }
  function star8(s){
    let pts='';for(let i=0;i<16;i++){const r=i%2?7.654:10,a=i*Math.PI/8;pts+=(12+r*Math.sin(a)).toFixed(2)+','+(12-r*Math.cos(a)).toFixed(2)+' '}
    return '<svg viewBox="0 0 24 24" width="'+s+'" height="'+s+'" aria-hidden="true"><polygon points="'+pts+'" fill="currentColor"/></svg>';
  }
  (function(){
    const st=document.createElement('style');
    st.textContent=
    '#lesson .li3-top{position:absolute;inset-block-start:env(safe-area-inset-top,0px);inset-inline:0;z-index:3;background:none;border:0}'+
    '#lesson .li3{padding:22px 22px 28px;text-align:center;color:#FAF1CC}'+
    '.li3-gate{position:relative;width:200px;height:210px;margin:0 auto 14px;display:grid;place-items:center}'+
    '.li3-gate>svg{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#F2C94C;stroke-width:2.5;stroke-linecap:round}'+
    '.li3-gate>svg .in{stroke-width:1;opacity:.55}'+
    '.li3-gate .d{stroke-dasharray:1;animation:li3draw .9s cubic-bezier(.4,0,.2,1) both}.li3-gate .d.in{animation-delay:.18s}'+
    '@keyframes li3draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}'+
    '.li3-rays{position:absolute;width:300px;height:300px;left:-50px;top:-30px;border-radius:50%;pointer-events:none;'+
      'background:repeating-conic-gradient(rgba(248,221,118,.17) 0 7deg,transparent 7deg 22.5deg);'+
      '-webkit-mask:radial-gradient(circle,#000 18%,transparent 68%);mask:radial-gradient(circle,#000 18%,transparent 68%);animation:li3rays 1.8s cubic-bezier(.2,.8,.2,1) both}'+
    '@keyframes li3rays{from{opacity:0;transform:scale(.4) rotate(-40deg)}}'+
    '.li3-bird{position:relative;width:108px;height:108px;margin-top:34px;filter:drop-shadow(0 0 22px rgba(242,201,76,.55))}'+
    '.li3-kicker{margin:0;font:700 .85rem/1.6 var(--text);color:#D3C591}'+
    '.li3-hero h2{margin:6px 0 0;font:800 2rem/1.45 var(--display);color:#FFF4D0;text-wrap:balance}'+
    '.li3-dots{display:flex;justify-content:center;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;min-height:18px}'+
    '.li3-dots i{width:8px;height:8px;border-radius:50%;background:#2F5A41}.li3-dots i.past{background:#B88A16}'+
    '.li3-dots i.on{width:18px;height:18px;background:none;color:#F2C94C;display:grid}'+
    '.li3-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:22px;border-block:1px solid rgba(242,201,76,.35)}'+
    '.li3-stats>div{padding:12px 4px}.li3-stats>div+div{border-inline-start:1px solid rgba(242,201,76,.22)}'+
    '.li3-stats b{display:block;font:900 1.6rem/1.2 var(--display);color:#F7DE7A}.li3-stats span{font:700 .82rem var(--text);color:#D3C591}'+
    '#lesson .li3 h3{margin:22px 0 4px;text-align:start;font:800 1.05rem var(--display);color:#F7DE7A}'+
    '.li3-pts{list-style:none;margin:0;padding:0;text-align:start}'+
    '.li3-pts li{display:flex;gap:12px;padding:12px 0;font:600 1rem/1.85 var(--text)}.li3-pts li+li{border-top:1px solid rgba(250,241,204,.1)}'+
    '.li3-pts i{flex:none;color:#F2C94C;margin-top:8px;line-height:0}'+
    '.li3-how{margin:16px 0 0;font:600 .85rem/1.8 var(--text);color:#B9C9A8}'+
    '#lesson .lfoot.li3-foot{background:#0A2A1D;border-top:1px solid rgba(242,201,76,.25)}'+
    '#lesson .li3-foot .btn{position:relative;overflow:hidden;min-height:58px;font-size:1.15rem}'+
    '.li3-foot .btn::after{content:"";position:absolute;top:0;bottom:0;left:0;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:translateX(-120%);animation:li3shine .9s ease-in-out 1.7s}'+
    '@keyframes li3shine{to{transform:translateX(450%)}}'+
    '@media (max-height:680px){.li3-gate{transform:scale(.82);margin:-18px auto -4px}}'+
    '@media (prefers-reduced-motion:reduce){.li3-gate .d,.li3-rays,.li3-foot .btn::after{animation:none}}';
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
