/* 29: تبسيط — مدخل ألعاب واحد، والمتجر مخفي في وضع الأطفال فقط */
(function(){
  var st=document.createElement('style');
  st.textContent='.sn-card,.mn-card{display:none!important}'+
   'body:not(.kids) .kq-card,body:not(.kids) [data-d17="kq-card"],body:not(.kids) .gm-ov [data-sn],body:not(.kids) .gm-ov [data-mn]{display:none!important}'+
   'body.kids [data-go="shop"],body.kids .shopchip,body.kids .shopit{display:none!important}';
  document.head.appendChild(st);
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-go="shop"]');
    if(b&&document.body.classList.contains('kids')){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation()}
  },true);
  addEventListener('hashchange',function(){try{if(S.kids&&/shop/.test(location.hash))location.hash='#home'}catch(e){}});
  /* بلا Firebase (الحالة الآن): أخفِ ربط الحساب لأنه غير مفعّل */
  var nofb=false;
  try{fetch('firebase-config.json',{cache:'no-store'}).then(function(r){nofb=!r.ok;hide()}).catch(function(){nofb=true;hide()})}catch(e){nofb=true}
  function hide(){
    if(!document.body.classList.contains('kids'))[].forEach.call(document.querySelectorAll('[data-set="kids"]'),function(b){var r=b.closest('.setrow')||b;r.style.display='none'});
    if(!nofb||(window.claude&&claude.use))return;
    [].forEach.call(document.querySelectorAll('[data-act="acct-link"]'),function(b){var r=b.closest('.setrow')||b;if(r.style.display!=='none'){r.style.display='none';var p=r.nextElementSibling;if(p&&p.tagName==='P')p.style.display='none'}var q=r.previousElementSibling;if(q&&q.tagName==='P'&&/الربط|حسابك|account/i.test(q.textContent))q.style.display='none'});
    [].forEach.call(document.querySelectorAll('.arow'),function(r){var sp=r.querySelector('span');if(sp&&/^(الحساب|Account|Compte)$/.test(sp.textContent.trim()))r.style.display='none'});
  }
  var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;try{hide()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
