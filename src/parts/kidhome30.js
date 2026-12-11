/* 30: واجهة الأطفال المبسّطة — رئيسية مرتّبة، تنقّل أقل، بلا ما لا يلزم الطفل */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var st=document.createElement('style');
  st.textContent=
   'body.kids #nav [data-go="read"],body.kids #nav [data-go="listen"],body.kids .sharebtn,body.kids [data-go="school"],body.kids [data-go="play"],body.kids [data-go="pray"]{display:none!important}'+
   'body.kids .kx-hide{display:none!important}'+
   'body.kids .hm-quick{grid-template-columns:repeat(2,1fr)!important;gap:12px!important}'+
   'body.kids .hm-quick .hmt{min-height:122px!important;border-radius:24px!important;justify-content:center}'+
   'body.kids .hm-quick .hmt b{font-size:1.08rem!important}'+
   'body.kids .hm-quick .hmt.kx-x{display:none!important}'+
   'body.kids .hm-quick .hmt i{font-style:normal;font-size:2rem;display:grid;place-items:center;width:56px;height:56px;border-radius:18px;background:color-mix(in srgb,var(--gold) 24%,transparent)}';
  document.head.appendChild(st);
  var KEEP=['gm-card','kq-card'];
  function tile(attr,ic,t,s){var b=document.createElement('button');b.className='hmt kx-t';b.setAttribute(attr[0],attr[1]);b.innerHTML='<i aria-hidden="true">'+ic+'</i><b>'+t+'</b>'+(s?'<small>'+s+'</small>':'');return b}
  function tidy(){
    if(!document.body.classList.contains('kids'))return;
    var hm=document.querySelector('.hm');if(!hm)return;
    [].forEach.call(hm.children,function(c){
      var keep=c.classList.contains('hm-hero')||c.classList.contains('hm-go')||c.classList.contains('hm-quick');
      if(keep)c.classList.remove('kx-hide');else c.classList.add('kx-hide');
    });
    [].forEach.call(hm.parentElement.children,function(c){if(c!==hm)c.classList.add('kx-hide')});
    var q=hm.querySelector('.hm-quick');if(!q)return;
    [].forEach.call(q.querySelectorAll('.hmt:not(.kx-t)'),function(t){
      var d=t.getAttribute('data-d17')||'',act=t.getAttribute('data-act')||'';
      var ok=(d==='kq-card')||act==='dhikr-open'||act==='review-go';
      t.classList.toggle('kx-x',!ok);
    });
    if(!q.querySelector('.kx-t')){
      q.insertBefore(tile(['data-sn','open'],'👂',tt(['اسمع وانظر','Listen & look','Écoute et regarde']),tt(['أسئلة بالصوت والصور','Sound & pictures','Sons et images'])),q.firstChild);
      q.insertBefore(tile(['data-gm','open'],'🎮',tt(['ألعاب','Games','Jeux']),tt(['رتّب القصة وتحدَّ عائلتك','Order the story, family challenge','Histoire et défi en famille'])),q.firstChild);
      q.appendChild(tile(['data-mn','open'],'🤝',tt(['ركن الآداب','Manners corner','Coin des manières']),''));
    }
  }
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{tidy()}catch(e){}})}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
})();
