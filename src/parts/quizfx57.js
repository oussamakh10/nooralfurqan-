/* ===== quizfx57: «صمّم اختبارك»: شاشة مستقلة لإعداد الاختبار المخصّص =====
   تنقل أزرار النموذج الأصلي نفسها (بنفس بياناتها) إلى شاشة كاملة مرتّبة؛ المنطق في app9 كما هو. */
(function(){
  if(window.__nfFx57)return;window.__nfFx57=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  var docEl=document.documentElement;
  function off(){return !page.animate||docEl.classList.contains('rm')||!!(mq&&mq.matches)}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
  var FI={quran:'<path d="M12 6c-2-1.5-5-2-8-1v13c3-1 6-.5 8 1 2-1.5 5-2 8-1V5c-3-1-6-.5-8 1zM12 6v13"/>',
    sunnah:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8M6 4a2 2 0 0 0-2 2v2h4V6a2 2 0 0 0-2-2zM8 8v12a2 2 0 0 1-4 0M11 9h5M11 13h5"/>',
    seerah:'<path d="M5 21c0-4 14-4 14-9S9 9 9 5"/><circle cx="9" cy="4" r="1.6"/><circle cx="5" cy="21" r="1.2"/>',
    sahaba:'<path d="M12 3l2.4 5 5.4.7-4 3.800 1 5.400-4.800-2.700-4.800 2.700 1-5.400-4-3.800 5.400-.7z"/><path d="M6 21h12"/>',
    fiqh:'<path d="M12 4v16M7 20h10M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z"/>',
    aqeeda:'<path d="M12 3c4 3 7 5 7 9H5c0-4 3-6 7-9zM6 12v9h12v-9M10 21v-4a2 2 0 0 1 4 0v4"/>',
    anbiya:'<path d="M12 2v3M8 8l4-3 4 3M8 8h8l1 9H7zM9 17l-1 4h8l-1-4M12 11v3"/>',
    gharib:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500M9 11h4"/>',
    order:'<path d="M10 6h10M10 12h10M10 18h10M4 6h1M4 12h1M4 18h1"/>',
    ayat:'<path d="M4 7h16M4 12h5M15 12h5M4 17h16"/><rect x="10" y="10" width="4" height="4" rx="1"/>'};
  var TI={0:'<path d="M7 9c3 0 7 6 10 6a3 3 0 0 0 0-6c-3 0-7 6-10 6a3 3 0 0 1 0-6z"/>',
    15:'<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>',
    30:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'};
  var MI={solo:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',friends:'<path d="M4 8h11l-3-3M20 16H9l3 3"/>',blitz:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'};

  var Q='#q57';
  var CSS=
  Q+'{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;direction:inherit;color:#FAF1CC;color-scheme:dark;padding-top:env(safe-area-inset-top,0px);background:radial-gradient(110% 40% at 50% 0,rgba(242,201,76,.18),transparent 70%),repeating-linear-gradient(45deg,transparent 0 22px,rgba(242,201,76,.045) 22px 23px),repeating-linear-gradient(-45deg,transparent 0 22px,rgba(242,201,76,.045) 22px 23px),#081F16}'+
  Q+','+Q+' *{box-sizing:border-box;--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--muted:#E3DEB9;--line:#4F9370;--accent:#F2C94C;--on-accent:#1C1503;--accent-soft:#1F4D37}'+
  Q+' .q57-top{display:flex;align-items:center;gap:10px;padding:8px 12px 4px}'+
  Q+' .q57-x{flex:none;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(242,201,76,.85);background:rgba(242,201,76,.1);color:#F7DE7A;font:900 1.05rem var(--display)}'+
  Q+' h2{flex:1;margin:0;text-align:center;font:900 1.3rem/1.6 var(--display);color:#F7DE7A;text-shadow:0 0 22px rgba(242,201,76,.4);border:0;padding:0}'+
  Q+' h2::before,'+Q+' h2::after{display:none}'+
  Q+' .q57-sp{width:42px;flex:none}'+
  Q+' .q57-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 14px 10px}'+
  Q+' .q57-l{display:flex;align-items:center;gap:10px;margin:7px 0 5px;font:900 .86rem var(--display);color:#F7DE7A}'+
  Q+' .q57-l::after{content:"";flex:1;height:1px;background:rgba(242,201,76,.25)}'+
  Q+' button{font-family:var(--text);cursor:pointer;margin:0}'+
  /* الوضع */
  Q+' .q57-modes{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:99px;background:#0F3022;border:1.5px solid rgba(242,201,76,.64)}'+
  Q+' .q57-m{display:flex;align-items:center;justify-content:center;gap:5px;min-height:38px;padding:4px;border:0;border-radius:99px;background:none;color:#E3DEB9;font:800 .78rem var(--display)}'+
  Q+' .q57-m svg{width:15px;height:15px;flex:none}'+
  Q+' .q57-m[aria-pressed="true"]{background:linear-gradient(180deg,#F8DD76,#E2B531);color:#1C1503}'+
  /* الميادين */
  Q+' .q57-fields{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}'+
  Q+' .q57-f{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;min-height:74px;padding:5px 1px 3px;border-radius:16px;border:1.5px solid rgba(242,201,76,.44);background:#0F3022;color:#BDCDB5;font:700 .66rem/1.35 var(--text);text-align:center}'+
  Q+' .q57-f i{display:grid;place-items:center;flex:none;width:36px;height:36px;background:#1C4432;color:#BDCDB5;clip-path:'+CLIP+'}'+
  Q+' .q57-f i svg{width:20px;height:20px}'+
  Q+' .q57-f[aria-pressed="true"]{border-color:#F2C94C;background:linear-gradient(180deg,#27543B,#123526);color:#FFF4D0;box-shadow:0 3px 0 #05170F}'+
  Q+' .q57-f[aria-pressed="true"] i{background:linear-gradient(160deg,#F8DD76,#C9961F);color:#1C1503}'+
  /* المستوى */
  Q+' .q57-lv{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'+
  Q+' .q57-v{min-height:48px;padding:4px;border-radius:16px;border:1.5px solid rgba(242,201,76,.44);background:#0F3022;color:#BDCDB5;font:900 .92rem/1.4 var(--display)}'+
  Q+' .q57-v s{display:block;text-decoration:none;font-size:.8rem;letter-spacing:2px;color:rgba(255,255,255,.22)}'+
  Q+' .q57-v[aria-pressed="true"]{border-color:#F2C94C;background:linear-gradient(180deg,#27543B,#123526);color:#FFF4D0;box-shadow:0 3px 0 #05170F}'+
  Q+' .q57-v[aria-pressed="true"] s{color:#F2C94C}'+
  /* العدد والوقت: بطاقات */
  Q+' .q57-cnt{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}'+
  Q+' .q57-c,'+Q+' .q57-t{border-radius:16px;border:1.5px solid rgba(242,201,76,.44);background:#0F3022;color:#BDCDB5}'+
  Q+' .q57-c{display:grid;place-items:center;min-height:54px;padding:4px}'+
  Q+' .q57-c b{display:grid;place-items:center;width:44px;height:44px;background:#1C4432;font:900 1.05rem var(--display);clip-path:'+CLIP+'}'+
  Q+' .q57-t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:52px;padding:3px 2px;font:800 .76rem/1.4 var(--display)}'+
  Q+' .q57-t svg{width:24px;height:24px}'+
  Q+' .q57-c[aria-pressed="true"],'+Q+' .q57-t[aria-pressed="true"]{border-color:#F2C94C;background:linear-gradient(180deg,#27543B,#123526);color:#FFF4D0;box-shadow:0 3px 0 #05170F}'+
  Q+' .q57-c[aria-pressed="true"] b{background:linear-gradient(160deg,#F8DD76,#C9961F);color:#1C1503}'+
  Q+' .q57-t[aria-pressed="true"] svg{color:#F2C94C}'+
  /* 60 ثانية واللاعبون */
  Q+' .q57-bz{margin-top:10px;padding:10px 14px;border-radius:16px;background:linear-gradient(135deg,#4A2A1C,#123526);border:1.5px solid rgba(242,125,104,.6);font:700 .8rem/1.7 var(--text);text-align:center;color:#FFE9D8}'+
  Q+' .q57-pl{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
  Q+' .q57-pl input{width:100%;min-width:0;min-height:40px;margin:0;padding:6px 12px;border-radius:99px;border:1.5px solid rgba(242,201,76,.71);background:#0C2A1D;color:#FAF1CC;font:700 .85rem var(--text)}'+
  Q+' .q57-add{min-height:36px;border-radius:99px;border:1.5px dashed rgba(242,201,76,.9);background:none;color:#F7DE7A;font:800 .8rem var(--display)}'+
  /* الأسفل */
  Q+' .q57-foot{padding:8px 14px calc(12px + env(safe-area-inset-bottom,0px));background:#0A2A1D;border-top:1.5px solid rgba(242,201,76,.71);border-radius:22px 22px 0 0}'+
  Q+' .q57-sum{margin:0 0 7px;text-align:center;font:700 .78rem/1.5 var(--text);color:#E3DEB9}'+
  Q+' .q57-sum b{font:900 1rem var(--display);color:#F7DE7A}'+
  Q+' .q57-go{width:100%;min-height:52px;border:0;border-radius:99px;background:linear-gradient(180deg,#F8DD76,#E2B531);color:#1C1503;box-shadow:0 5px 0 #8A660E;font:900 1.1rem var(--display)}'+
  Q+' .q57-go:active{transform:translateY(4px);box-shadow:none}'+
  Q+' .q57-go:disabled{filter:grayscale(1);opacity:.5}'+
  Q+' button:focus-visible,'+Q+' input:focus-visible{outline:3px solid #FFF4D0;outline-offset:2px}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

  var POP='cubic-bezier(.2,1.4,.4,1)',EASE='cubic-bezier(.2,.8,.2,1)';
  function anim(el,frames,o){if(!el)return;o.fill=o.fill||'backwards';o.easing=o.easing||EASE;try{el.animate(frames,o)}catch(e){}}
  function el(tag,cls,html){var x=document.createElement(tag);if(cls)x.className=cls;if(html!=null)x.innerHTML=html;return x}
  function svg(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
  function T3(a){return esc(g3(a))}
  var last=null;
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#q57 button');if(!b)return;
    var a=[].filter.call(b.attributes,function(x){return /^data-/.test(x.name)})[0];
    last=a?'['+a.name+'="'+a.value+'"]':null;
  },true);

  function close(fromPop){
    var s=document.getElementById('q57');if(!s)return;
    s.remove();
    if(typeof GS!=='undefined'&&GS.cust){GS.cust=false;try{if(page.querySelector('section.gh'))pagePlay()}catch(e){}}
    if(!fromPop){try{if(history.state&&history.state.q57)history.back()}catch(e){}}
  }
  window.addEventListener('popstate',function(){
    if(history.state&&history.state.q57)return;
    var l=document.getElementById('lesson');
    if(document.getElementById('q57')&&(!l||l.hidden))close(true);
  });
  document.addEventListener('keydown',function(e){
    var l=document.getElementById('lesson');
    if(e.key==='Escape'&&document.getElementById('q57')&&(!l||l.hidden))close();
  });

  function build(form){
    var sheet=document.getElementById('q57'),fresh=!sheet,top=0;
    if(!fresh){var ob=sheet.querySelector('.q57-body');top=ob?ob.scrollTop:0}
    else{
      sheet=el('div');sheet.id='q57';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');
      sheet.setAttribute('aria-label',g3(['صمّم اختبارك','Build your quiz','Créez votre quiz']));
    }
    sheet.textContent='';
    var head=el('div','q57-top'),x=el('button','q57-x','✕');x.type='button';x.setAttribute('aria-label',g3(['إغلاق','Close','Fermer']));x.onclick=function(){close()};
    head.appendChild(x);head.appendChild(el('h2',null,T3(['صمّم اختبارك','Build your quiz','Créez votre quiz'])));head.appendChild(el('span','q57-sp'));
    var body=el('div','q57-body'),foot=el('div','q57-foot');
    function lbl(t){body.appendChild(el('div','q57-l',T3(t)))}
    function take(sel){return [].slice.call(form.querySelectorAll(sel))}

    var modes=el('div','q57-modes');modes.setAttribute('role','group');
    take('[data-gmode]').forEach(function(b){
      var k=b.getAttribute('data-gmode'),t=b.textContent.trim();b.className='q57-m';b.innerHTML=svg(MI[k]||MI.solo)+'<span>'+esc(t)+'</span>';modes.appendChild(b);
    });
    body.appendChild(modes);

    var bz=form.querySelector('.gf-bzl p');if(bz)body.appendChild(el('div','q57-bz',T3(['أجب عن أكبر عدد من الأسئلة في 60 ثانية. كل إجابة صحيحة +10 نقاط.','Answer as many questions as you can in 60 seconds. +10 per correct answer.','Répondez à un maximum de questions en 60 secondes. +10 par bonne réponse.'])));
    var pls=take('input[data-pl]');
    if(pls.length){
      lbl(['اللاعبون','Players','Joueurs']);
      var pg=el('div','q57-pl');pls.forEach(function(i){pg.appendChild(i)});
      take('[data-act="addp"],[data-act="remp"]').forEach(function(b){var t=b.textContent.trim();b.className='q57-add';b.textContent=t;pg.appendChild(b)});
      body.appendChild(pg);
    }

    lbl(['الميدان','Topics','Thèmes']);
    var fs=el('div','q57-fields');
    take('[data-gf]').forEach(function(b){
      var k=b.getAttribute('data-gf'),e=b.querySelector('.gf-e');if(e)e.remove();
      var t=b.textContent.trim();b.className='q57-f';b.innerHTML='<i>'+svg(FI[k]||FI.order)+'</i><span>'+esc(t)+'</span>';fs.appendChild(b);
    });
    body.appendChild(fs);

    lbl(['المستوى','Level','Niveau']);
    var lv=el('div','q57-lv');
    take('[data-gl]').forEach(function(b){
      var k=b.getAttribute('data-gl'),t=b.textContent.trim(),n=k==='h'?3:k==='m'?2:1;b.className='q57-v';
      b.innerHTML=esc(t)+'<s aria-hidden="true">'+'★★★'.slice(0,n)+'</s>';lv.appendChild(b);
    });
    body.appendChild(lv);

    var cs=take('[data-gc]');
    if(cs.length){
      lbl(['عدد الأسئلة','Questions','Questions']);
      var cg=el('div','q57-cnt');cg.setAttribute('role','group');
      cs.forEach(function(b){var t=b.textContent.trim();b.className='q57-c';b.innerHTML='<b>'+esc(t)+'</b>';cg.appendChild(b)});
      body.appendChild(cg);
    }
    var ts=take('[data-gt]');
    if(ts.length){
      lbl(['الوقت لكل سؤال','Time per question','Temps par question']);
      var tg=el('div','q57-cnt');tg.setAttribute('role','group');
      ts.forEach(function(b){var t=b.textContent.trim(),k=b.getAttribute('data-gt');b.className='q57-t';b.innerHTML=svg(TI[k]||TI[30])+'<span>'+esc(t)+'</span>';tg.appendChild(b)});
      body.appendChild(tg);
    }

    var n=form.querySelector('.gf-sum b'),go=form.querySelector('[data-act="gstart"]');
    if(n)foot.appendChild(el('p','q57-sum','<b>'+esc(n.textContent)+'</b> '+T3([(function(m){return m>=3&&m<=10?'أسئلة جاهزة':m>10?'سؤالا جاهزا':'سؤال جاهز'})((parseInt(n.textContent,10)||0)%100),'questions ready','questions prêtes'])+(S.best?' · '+T3(['أفضل نتيجة','Best','Record'])+' <b>'+N(S.best)+'</b>':'')));
    if(go){go.className='q57-go';go.textContent=g3(['ابدأ اللعب','Start','Commencer']);foot.appendChild(go)}

    sheet.appendChild(head);sheet.appendChild(body);sheet.appendChild(foot);
    form.remove();
    if(fresh){
      document.body.appendChild(sheet);
      try{history.pushState({q57:1},'')}catch(e){}
      if(!off()){
        anim(sheet,[{opacity:0,transform:'translateY(60px)'},{opacity:1,transform:'none'}],{duration:320});
        [].forEach.call(fs.children,function(c,i){
          anim(c,[{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],{duration:340,delay:140+i*35,easing:POP});
        });
        anim(foot,[{transform:'translateY(100%)'},{transform:'none'}],{duration:380,delay:120});
      }
      try{x.focus({preventScroll:true})}catch(e){}
    }else{
      body.scrollTop=top;
      var t=last&&sheet.querySelector(last);
      if(t){
        try{t.focus({preventScroll:true})}catch(e){}
        if(!off())anim(t.querySelector('i')||t,[{transform:'scale(.8)'},{transform:'none'}],{duration:260,easing:POP});
      }
    }
  }
  function scan(){
    var form=page.querySelector('section.sec.gf');
    if(form&&typeof GS!=='undefined'&&GS.cust){build(form);return}
    var s=document.getElementById('q57');
    if(s&&!(page.querySelector('section.gh')&&GS.cust)){
      s.remove();try{if(history.state&&history.state.q57)history.back()}catch(e){}
    }
  }
  new MutationObserver(function(){try{scan()}catch(e){try{console.warn('quizfx57',e)}catch(x){}}}).observe(page,{childList:true,subtree:true});
  scan();
})();
