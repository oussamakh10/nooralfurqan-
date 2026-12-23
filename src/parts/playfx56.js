/* ===== playfx56: تنظيم صفحة «الألعاب»: التحدي اليومي والهدهد أعلى، ثم شبكة الألعاب، ثم الصناديق، ثم الاختبار المخصّص =====
   ينقل الأزرار نفسها (لا يحذف أي لعبة). الحركة محدودة وعلى transform/opacity فقط. */
(function(){
  if(window.__nfFx56)return;window.__nfFx56=1;
  var page=document.getElementById('page');if(!page)return;
  var mq=null;try{mq=matchMedia('(prefers-reduced-motion:reduce)')}catch(e){}
  var docEl=document.documentElement;
  function off(){return !page.animate||docEl.classList.contains('rm')||!!(mq&&mq.matches)}
  var CLIP=(function(){var o=[];for(var i=0;i<16;i++){var r=i%2?38.3:50,a=i*Math.PI/8;o.push((50+r*Math.sin(a)).toFixed(1)+'% '+(50-r*Math.cos(a)).toFixed(1)+'%')}return 'polygon('+o.join(',')+')'})();
  var GI={match:'<circle cx="6" cy="7" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 7h3a3 3 0 0 1 3 3v4"/>',
    blank:'<path d="M3 17h18M3 8h4M17 8h4"/><rect x="9" y="5" width="6" height="6" rx="1.5"/>',
    where:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    order:'<path d="M4 6h10M4 12h16M4 18h12"/><path d="m17 4 3 2-3 2"/>',
    tafsir:'<path d="M12 6c-2-1.5-5-2-8-1v13c3-1 6-.5 8 1 2-1.5 5-2 8-1V5c-3-1-6-.5-8 1zM12 6v13"/>',
    tf:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    who:'<path d="M8 8.5a4 4 0 1 1 6 3.4c-1.3.8-2 1.5-2 3.1"/><path d="M12 20h.01"/>',
    race:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'};
  var GC={match:'#3FC1AC',blank:'#6FB4E0',where:'#B493E0',order:'#F09A62',tafsir:'#6FD08E',tf:'#EE86B4',who:'#F2C94C',race:'#F27D68'};

  var H='html.lp56',P=H+' #page',G=P+' .gh';
  var CSS=
  H+' body{background:transparent!important}'+
  H+'{color-scheme:dark;background:radial-gradient(120% 50% at 50% 0,rgba(242,201,76,.13),transparent 70%),repeating-linear-gradient(45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),repeating-linear-gradient(-45deg,transparent 0 26px,rgba(242,201,76,.04) 26px 27px),#081F16!important}'+
  H+' body::before,'+H+' body::after{opacity:0!important}'+
  P+','+P+' *,'+H+' #nav,'+H+' #nav *,'+H+' #mini,'+H+' #mini *{--bg:#081F16;--surface:#123526;--fg:#FAF1CC;--muted:#C8C19A;--mut:#C8C19A;--line:#2F5A41;--accent:#F2C94C;--accent-t:#F2C94C;--accent-soft:#1F4D37;--on-accent:#1C1503;--gold:#F2C94C}'+
  P+'{color:#FAF1CC}'+
  H+' #nav{background:#0A2A1D!important;border-color:rgba(242,201,76,.3)!important}'+
  H+' #nav button{color:#B9C9A8!important;background:transparent!important}'+
  H+' #nav button[aria-current],'+H+' #nav button.on,'+H+' #nav button[aria-pressed="true"]{color:#F7DE7A!important;background:#1C4A34!important}'+
  H+' #mini .mini{background:#123526!important;border:1.5px solid rgba(242,201,76,.5)!important;color:#FAF1CC!important}'+
  /* الرأس */
  G+' .ghh{display:flex;align-items:center;gap:12px;margin:0 0 14px!important}'+
  G+' .ghh .mas{flex:none}'+
  G+' .ghh>div:not(.mas){flex:1;min-width:0}'+
  G+' .ghh h2{color:#F7DE7A;margin:0;text-shadow:0 0 22px rgba(242,201,76,.4)}'+
  G+' .ghh p{color:#C8C19A;margin:0}'+
  G+' .ghh .jtot{flex:none;float:none;padding:6px 12px;border-radius:99px;background:rgba(242,201,76,.12);border:1.5px solid rgba(242,201,76,.45);color:#F7DE7A!important;font:900 .95rem var(--display)}'+
  G+' .orn{display:none!important}'+
  /* البطاقتان العلويتان */
  G+' .g56-top{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 6px}'+
  G+' .g56-top .g56-card{position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;text-align:center;min-height:196px;width:100%;margin:0!important;padding:14px 8px 12px!important;border-radius:80px 80px 22px 22px!important;overflow:hidden;box-shadow:0 5px 0 #05170F!important}'+
  G+' .g56-top .jdaily{background:linear-gradient(180deg,#FFF1BC,#EBC555)!important;border:2px solid #FFF6D0!important;color:#2A2008!important}'+
  G+' .g56-top .gbig{background:linear-gradient(180deg,#23705A,#0F3B2C)!important;border:2px solid rgba(242,201,76,.6)!important;color:#FFF4D0!important}'+
  G+' .g56-top .gbig::before,'+G+' .g56-top .gbig::after{display:none!important}'+
  G+' .g56-top .g56-card:active{transform:translateY(3px)}'+
  '.g56-ic{display:grid;place-items:center;flex:none;width:64px;height:64px;clip-path:'+CLIP+'}'+
  '.g56-ic svg{width:30px;height:30px}'+
  G+' .g56-top .jdaily .g56-ic{background:#14594A;color:#FFE9A0}'+
  G+' .g56-top .gbig .g56-ic{clip-path:none;background:none;width:64px;height:64px}'+
  G+' .g56-top small.g56-k{display:block;font:800 .72rem var(--text);opacity:.85;margin-top:2px}'+
  G+' .g56-top b{display:block;font:900 1.02rem/1.5 var(--display)!important;color:inherit!important;margin:0}'+
  G+' .g56-top small.g56-s{display:block!important;font:700 .72rem/1.5 var(--text);color:inherit!important;opacity:.85;margin:0}'+
  G+' .g56-go{display:inline-block;margin-top:auto!important;min-height:34px;padding:6px 22px;border-radius:99px;font:900 .88rem var(--display);line-height:1.5;border:0}'+
  G+' .g56-top .jdaily .g56-go{background:#14594A!important;color:#FFF3C4!important;box-shadow:0 3px 0 #0A2F23!important;width:auto}'+
  G+' .g56-top .jdaily .g56-go::after{content:"";position:absolute;inset:0}'+
  G+' .g56-top .gbig .g56-go{background:#F2C94C;color:#1C1503;box-shadow:0 3px 0 #9B7410}'+
  /* العناوين */
  G+' h3.g56-h{margin:18px 0 10px!important;font:900 1.1rem var(--display);color:#F7DE7A;padding:0!important;padding-inline-start:14px!important;border:0!important;display:flex;align-items:center;gap:10px}'+
  G+' h3.g56-h::after{content:"";flex:1;height:1.5px;background:linear-gradient(90deg,transparent,rgba(242,201,76,.45))}'+
  'html.lp56[dir="rtl"] #page .gh h3.g56-h::after{background:linear-gradient(270deg,rgba(242,201,76,.45),transparent)}'+
  /* شبكة الألعاب */
  G+' .g56-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
  G+' .g56-grid .jn{--c:#F2C94C;position:relative;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;margin:0!important;padding:14px 8px 10px!important;text-align:center;border-radius:20px!important;border:1.5px solid color-mix(in srgb,var(--c) 55%,transparent)!important;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 22%,#0F3022),#0F3022 75%)!important;box-shadow:0 4px 0 #05170F!important}'+
  G+' .g56-grid .jn:active{transform:translateY(3px);box-shadow:none!important}'+
  G+' .g56-grid .jn .jc{animation:none!important;width:54px;height:54px;border:0!important;border-radius:0!important;background:var(--c)!important;color:#08170F!important;box-shadow:none!important;clip-path:'+CLIP+'}'+
  G+' .g56-grid .jn .jc svg{width:27px;height:27px}'+
  G+' .g56-grid .jn .jt{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;width:100%;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;transform:none!important}'+
  G+' .g56-grid .jt b{font:900 .95rem/1.5 var(--display);color:#FFF4D0}'+
  G+' .g56-grid .jt small{color:#BFC9AE;opacity:1;font:600 .72rem/1.5 var(--text)}'+
  G+' .g56-grid .jt em{margin-top:auto;padding-top:4px;font-size:1.05rem}'+
  G+' .g56-grid .jt em i{color:rgba(255,255,255,.32)}'+G+' .g56-grid .jt em i.on{color:#F2C94C}'+
  G+' .g56-grid .jn.cur{border:2px solid #F2C94C!important}'+
  G+' .g56-grid .jn.s3 .jc{background:#F2C94C!important}'+
  G+' .g56-grid .jbad{top:8px;inset-inline-end:8px;background:#F2C94C;color:#1C1503}'+
  /* الصناديق */
  G+' .g56-chests{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}'+
  G+' .g56-chests .jch{display:flex;flex-direction:column;align-items:center;gap:4px;margin:0!important;padding:10px 6px;border-radius:18px;text-align:center;background:linear-gradient(180deg,#184530,#0F3022);border:1.5px solid rgba(242,201,76,.25);color:#8E9A80}'+
  G+' .g56-chests .jch .jcs{width:auto;background:none!important;padding:0}'+
  G+' .g56-chests .jch .jcs svg{width:40px;height:34px}'+
  G+' .g56-chests .jch small{font:700 .7rem var(--text);color:#C8C19A}'+
  G+' .g56-chests .jch strong{font:900 .86rem var(--display);color:#F7DE7A}'+
  G+' .g56-chests .jch i{display:block;width:100%;height:7px;border-radius:99px;background:rgba(0,0,0,.35);overflow:hidden}'+
  G+' .g56-chests .jch i u{display:block;height:100%;background:linear-gradient(90deg,#F8DD76,#D5A52A)}'+
  G+' .g56-chests .jch.rdy{color:#F2C94C;border-color:#F2C94C}'+
  G+' .g56-chests .jch.rdy .jcs svg{animation:jshake 1.2s ease-in-out 3!important}'+
  G+' .g56-chests .jch.got{color:#F2C94C}'+
  /* الاختبار المخصّص */
  G+' .gcu{display:flex!important;align-items:center;gap:12px;width:100%;margin:18px 0 0!important;min-height:70px;padding:12px 14px!important;text-align:start;border-radius:20px!important;border:1.5px solid rgba(242,201,76,.45)!important;background:linear-gradient(135deg,#1C4A34,#0F3022)!important;color:#FFF4D0!important;box-shadow:0 4px 0 #05170F!important}'+
  G+' .gcu .g56-ic{width:46px;height:46px;background:linear-gradient(160deg,#F8DD76,#C9961F);color:#1C1503}'+
  G+' .gcu .g56-ic svg{width:24px;height:24px}'+
  G+' .gcu .g56-t{flex:1;min-width:0}'+G+' .gcu b{display:block;font:900 1rem var(--display)}'+G+' .gcu small{display:block;font:600 .76rem/1.6 var(--text);color:#C8C19A}'+
  G+' .gcu em{font-style:normal;color:#F7DE7A}'+
  P+' section.sec.gf .gf-go{background:linear-gradient(180deg,#F8DD76,#E2B531)!important;color:#1C1503!important;box-shadow:0 5px 0 #8A660E!important;border:0!important}';
  var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);

  var POP='cubic-bezier(.2,1.4,.4,1)',EASE='cubic-bezier(.2,.8,.2,1)';
  function anim(el,frames,o){if(!el)return;o.fill=o.fill||'backwards';o.easing=o.easing||EASE;try{el.animate(frames,o)}catch(e){}}
  function el(tag,cls,html){var x=document.createElement(tag);if(cls)x.className=cls;if(html!=null)x.innerHTML=html;return x}
  function svg(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
  function T3(a){return esc(g3(a))}

  function build(sec){
    var head=sec.querySelector('.ghh'),daily=sec.querySelector('.jdaily'),duel=sec.querySelector('.gbig'),jr=sec.querySelector('.jr'),
        h3=sec.querySelector('h3.gh3'),cu=sec.querySelector('.gcu');
    if(!head||!jr)return;
    var tot=h3&&h3.querySelector('.jtot');if(tot)head.appendChild(tot);
    var sub=head.querySelector('p');if(sub)sub.textContent=g3(['العب واجمع النجوم','Play, learn, collect stars','Jouez, apprenez, gagnez des étoiles']);

    /* الأعلى: لعبة اليوم + تحدي الهدهد */
    var top=el('div','g56-top');
    if(daily){
      var btn=daily.querySelector('button,[data-mg]'),name=(daily.querySelector('b')||{}).textContent||'',k=btn?((btn.getAttribute('data-mg')||'').split(':')[1]||'match'):'match',done=daily.classList.contains('done');
      daily.classList.add('g56-card');daily.innerHTML='<span class="g56-ic">'+svg(GI[k]||GI.match)+'</span><small class="g56-k">'+T3(['لعبة اليوم','Game of the day','Jeu du jour'])+'</small><b>'+esc(name)+'</b><small class="g56-s">'+
        (done?T3(['أنجزتها اليوم ✓','Done today ✓','Terminé ✓']):T3(['نقاط ×2 عند أول فوز','×2 on first win','×2 à la 1re victoire']))+'</small>';
      if(btn){btn.className='g56-go';btn.textContent=done?g3(['العب ثانية','Play again','Rejouer']):g3(['ابدأ','Start','Jouer']);daily.appendChild(btn)}
      top.appendChild(daily);
    }
    if(duel){
      var bird=duel.querySelector('.gbi');
      duel.classList.add('g56-card');
      duel.innerHTML='<span class="g56-ic">'+(bird?bird.innerHTML:'')+'</span><small class="g56-k">'+T3(['مبارزة','Duel','Duel'])+'</small><b>'+T3(['تحدَّ الهدهد','Beat the hoopoe','Défiez la huppe'])+'</b><small class="g56-s">'+T3(['سهل · متوسط · صعب','Easy · Medium · Hard','Facile · Moyen · Difficile'])+'</small><span class="g56-go">'+T3(['تحدَّ','Duel','Défier'])+'</span>';
      var sv=duel.querySelector('.g56-ic svg');if(sv){sv.style.width='64px';sv.style.height='64px'}
      top.appendChild(duel);
    }
    head.after(top);

    /* شبكة الألعاب + الصناديق */
    var grid=el('div','g56-grid'),chests=el('div','g56-chests'),n=0,from=1;
    [].slice.call(jr.children).forEach(function(c){
      if(c.classList.contains('jn')){
        n++;var k=(c.getAttribute('data-mg')||'').split(':')[1]||'match',jc=c.querySelector('.jc');
        c.style.setProperty('--c',GC[k]||'#F2C94C');if(jc){jc.innerHTML=svg(GI[k]||GI.match);jc.setAttribute('aria-hidden','true')}
        grid.appendChild(c);
      }else if(c.classList.contains('jch')){
        var t=c.textContent,m=t.match(/(\d+)\s*\/\s*(\d+)/),r=t.match(/\+\s*(\d+)/),ico=c.querySelector('.jcs'),got=c.classList.contains('got');
        var range=g3(['الألعاب ','Games ','Jeux '])+N(from)+'-'+N(n);from=n+1;
        c.innerHTML='';if(ico)c.appendChild(ico);
        c.insertAdjacentHTML('beforeend','<small>'+esc(range)+'</small><strong>'+(got?T3(['مفتوح ✓','Opened ✓','Ouvert ✓']):m?'★ '+m[1]+'/'+m[2]:'')+'</strong><i><u style="width:'+(got?100:m?Math.min(100,m[1]/m[2]*100):0)+'%"></u></i>'+(r?'<small>+'+r[1]+' '+T3(['نقطة','pts','pts'])+'</small>':''));
        chests.appendChild(c);
      }
    });
    var h1=el('h3','g56-h',T3(['رحلة الألعاب','Games journey','Parcours des jeux'])),h2=el('h3','g56-h',T3(['صناديق المكافآت','Reward chests','Coffres']));
    top.after(h1,grid,h2,chests);
    if(h3)h3.remove();jr.remove();

    /* الاختبار المخصّص */
    if(cu){
      var open=cu.getAttribute('aria-expanded')==='true';
      cu.innerHTML='<span class="g56-ic">'+svg('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>')+'</span><span class="g56-t"><b>'+T3(['اختبار مخصّص','Custom quiz','Quiz personnalisé'])+'</b><small>'+T3(['اختر الميدان والمستوى والعدد','Pick topic, level and count','Choisissez thème, niveau et nombre'])+'</small></span><em aria-hidden="true">'+(open?'▴':'▾')+'</em>';
      chests.after(cu);
    }
  }

  function entrance(sec){
    anim(sec.querySelector('.ghh'),[{opacity:0,transform:'translateY(-12px)'},{opacity:1,transform:'none'}],{duration:300});
    [].forEach.call(sec.querySelectorAll('.g56-card'),function(c,i){anim(c,[{opacity:0,transform:'translateY(34px) scale(.9)'},{opacity:1,transform:'none'}],{duration:440,delay:60+i*90,easing:POP})});
    [].forEach.call(sec.querySelectorAll('.g56-grid .jn'),function(c,i){
      anim(c,[{opacity:0,transform:'scale(.7)'},{opacity:1,transform:'none'}],{duration:360,delay:260+i*55,easing:POP});
      anim(c.querySelector('.jc'),[{transform:'rotate(-135deg) scale(.3)'},{transform:'none'}],{duration:520,delay:340+i*55,easing:POP});
    });
  }
  function scan(){
    var sec=page.querySelector('section.gh'),was=docEl.classList.contains('lp56');
    if(!sec){if(was)docEl.classList.remove('lp56');return}
    docEl.classList.add('lp56');
    if(!sec.__l56&&sec.querySelector('.jr')){
      sec.__l56=1;build(sec);
      if(!was&&!off())entrance(sec);
    }
  }
  new MutationObserver(function(){try{scan()}catch(e){try{console.warn('playfx56',e)}catch(x){}}}).observe(page,{childList:true,subtree:true});
  /* فتح الاختبار المخصّص: مرّر إليه */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#page .gcu');if(!b)return;
    setTimeout(function(){var f=page.querySelector('section.sec.gf');if(f&&GS.cust){var c=page.querySelector('.gcu');if(c)c.scrollIntoView({block:'start',behavior:off()?'auto':'smooth'})}},60);
  },true);
  scan();
})();
