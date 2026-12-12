/* ===== variety33: تنويع أسئلة الدروس (بطاقة قلب، كتابة، توصيل) وإزالة الأداتين من صفحة التعلّم ===== */
(function(){
  if(window.__nfV33)return;window.__nfV33=1;
  function words(s){return String(s).trim().split(/\s+/).length}
  function plain(q){return !q.t&&q.c&&typeof q.c==='string'}
  /* بطاقة قلب: اقلب ثم قيّم نفسك */
  QT.card={
    hint:'فكّر في الجواب، ثم اقلب البطاقة.',
    body:function(q,checked){
      var s=q.st||(q.st={flip:false,got:null});
      if(!s.flip&&!checked)return '<button class="cdq" data-cf="flip"><span>اضغط لإظهار الجواب</span></button>';
      return '<div class="cdq open"><b>'+q.c+'</b></div>'+(checked?'':'<div class="cdr"><button class="cdb yes'+(s.got===true?' on':'')+'" data-cf="1">عرفتها</button><button class="cdb no'+(s.got===false?' on':'')+'" data-cf="0">لم أعرفها</button></div>');
    },
    ready:function(q){return !!q.st&&q.st.got!==null},
    check:function(q){return q.st.got===true},
    ans:function(q){return q.c}
  };
  document.addEventListener('click',function(e){
    if(!L||L.state!=='ask')return;var b=e.target.closest&&e.target.closest('[data-cf]');if(!b)return;
    var q=L.queue[0];if(!q||q.t!=='card')return;var s=q.st||(q.st={flip:false,got:null}),v=b.getAttribute('data-cf');
    SND.tap();if(v==='flip')s.flip=true;else s.got=(v==='1');renderLesson();
  },true);
  /* بناء تشكيلة الأسئلة */
  window.nfVariety=function(qs){
    var out=qs.slice(),used={};
    var mc=[];out.forEach(function(q,i){if(plain(q))mc.push(i)});
    if(mc.length<4)return out;
    /* كتابة: جواب قصير */
    var ti=mc.filter(function(i){var q=out[i];return words(q.c)<=2&&q.c.length<=16&&!/\d/.test(q.c)&&String(q.q).length<=90&&String(q.q).indexOf('___')<0})[0];
    if(ti!=null){var q=out[ti];used[ti]=1;out[ti]=Object.assign({},q,{t:'type',q:q.q+' (اكتب الإجابة)',alt:[],w:[]})}
    /* بطاقة قلب: سؤال له شرح */
    var ci=mc.filter(function(i){return !used[i]&&out[i].n&&i>0})[0];
    if(ci==null)ci=mc.filter(function(i){return !used[i]&&i>0})[0];
    if(ci!=null){used[ci]=1;out[ci]=Object.assign({},out[ci],{t:'card',w:[]})}
    /* توصيل: أربع أزواج قصيرة */
    var pairs=[],seen={};
    mc.forEach(function(i){var q=qs[i];if(pairs.length<4&&String(q.q).length<=58&&q.c.length<=26&&!seen[q.c]&&String(q.q).indexOf('___')<0){seen[q.c]=1;pairs.push([String(q.q).replace(/[؟?]$/,''),q.c])}});
    if(pairs.length===4)out.splice(Math.max(2,Math.round(out.length*.6)),0,{t:'match',q:'صِل كل سؤال بجوابه',pairs:pairs,n:'',f:null});
    return out;
  };
  var _sl=startLesson;
  startLesson=function(id){
    var r=_sl.apply(this,arguments);
    try{
      if(L&&L.lesson&&L.lesson.id===id&&!L.review&&!L.placement&&ALL.indexOf(L.lesson)>=0&&!L._v33){
        L._v33=1;L.queue=nfVariety(L.queue).map(function(q){return q.st||q.opts?q:mkQ(q)});L.total=L.queue.length;renderLesson();
      }
    }catch(e){}
    return r;
  };
  /* أزل «تمارين متنوعة» و«بطاقات» من أعلى صفحة التعلّم */
  var s=document.createElement('style');
  s.textContent='.ln-tool[data-act=mixed],.ln-tool[data-act=cards]{display:none!important}.ln-tools{grid-template-columns:repeat(2,minmax(0,1fr))!important}'+
   '.mtg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:8px 0;width:100%}.mtc{display:grid;gap:10px;align-content:start}'+
   '.mt{position:relative;min-height:56px;padding:10px 12px;border-radius:16px;border:2px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);color:inherit;font:700 .95rem/1.5 var(--text);text-align:center;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}'+
   '.mt.sel{border-color:var(--gold,#E8B923);background:color-mix(in srgb,var(--gold,#E8B923) 22%,transparent)}.mt .mn{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#fff;color:#222;font:900 .78rem var(--display)}'+
   '.mt.pc0{border-color:#8FD3C4}.mt.pc1{border-color:#F4C95D}.mt.pc2{border-color:#FFB48A}.mt.pc3{border-color:#B7A8E8}.mt.right{background:rgba(46,157,91,.3);border-color:#2E9D5B}.mt.wrong{background:rgba(229,72,77,.25);border-color:#E5484D}'+
   '.tyin{width:100%;min-height:54px;padding:10px 14px;border-radius:16px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:inherit;font:700 1.1rem var(--text);text-align:center}.blank{display:inline-block;min-width:3.5em;border-bottom:3px solid var(--gold,#E8B923);text-align:center}'+
   '.cdq{display:grid;place-items:center;min-height:150px;margin:10px 0;padding:18px;border-radius:22px;border:2px dashed color-mix(in srgb,var(--gold,#E8B923) 70%,transparent);background:color-mix(in srgb,var(--gold,#E8B923) 12%,transparent);color:inherit;font:700 1.05rem var(--text);text-align:center;width:100%;cursor:pointer}'+
   '.cdq.open{border-style:solid;cursor:default;animation:cdf .35s ease-out}.cdq.open b{font:800 1.5rem/1.6 var(--display)}@keyframes cdf{from{transform:rotateX(80deg);opacity:0}to{transform:none;opacity:1}}'+
   '.cdr{display:grid;grid-template-columns:1fr 1fr;gap:10px}.cdb{min-height:52px;border-radius:16px;border:2px solid transparent;font:800 1rem var(--text);color:#fff;cursor:pointer}.cdb.yes{background:#2E9D5B}.cdb.no{background:#C0663F}.cdb.on{outline:3px solid #fff}'+
   '@media (prefers-reduced-motion:reduce){.cdq.open{animation:none}}';
  document.head.appendChild(s);
})();
