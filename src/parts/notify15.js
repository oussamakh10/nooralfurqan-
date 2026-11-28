/* 17: التنبيهات — عرض أوضح (أيقونة ولون، مدة بحسب الطول، إغلاق بلمسة) وتذكير يومي متنوّع */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  var st=document.createElement('style');
  st.textContent=
   '#toast{z-index:3000;display:flex;align-items:center;gap:10px;width:max-content;max-width:min(92vw,440px);padding:10px 12px 10px 14px;border-radius:16px;font:700 .95rem/1.6 var(--text);text-align:start;box-shadow:0 10px 28px -10px rgba(0,0,0,.6);border:1.5px solid color-mix(in srgb,var(--bg) 30%,transparent);cursor:pointer;bottom:calc(86px + env(safe-area-inset-bottom,0px))}'+
   '#toast.in{animation:ntin .28s cubic-bezier(.2,1.2,.4,1) both}@keyframes ntin{from{opacity:0;transform:translate(-50%,14px) scale(.96)}to{opacity:1;transform:translate(-50%,0)}}'+
   '#toast .nt-i{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:800 .9rem var(--display);color:#fff;background:#4A6FA5}'+
   '#toast.nt-ok .nt-i{background:#2E9B63}#toast.nt-err .nt-i{background:#C0503D}#toast.nt-warn .nt-i{background:#C58A1B}'+
   '#toast .nt-m{flex:1;min-width:0;overflow-wrap:anywhere}'+
   '#toast .nt-a{flex:none;min-height:36px;padding:4px 12px;border-radius:12px;border:0;background:color-mix(in srgb,var(--bg) 22%,transparent);color:var(--bg);font:800 .85rem var(--text);cursor:pointer}'+
   '@media (prefers-reduced-motion:reduce){#toast.in{animation:none}}';
  document.head.appendChild(st);
  var tm=0,lastMsg='',lastAt=0;
  function guess(t){
    if(/تعذّر|تعذر|غير صحيح|خطأ|فشل|لا يمكن|يلزم|غير مدعوم|Wrong|Error|incorrect/i.test(t))return 'err';
    if(/بقي|انتبه|تنبيه|دقائق/.test(t))return 'warn';
    if(/تم|أحسنت|نُسخ|حُفظ|ممتاز|مبروك|✓|مفعّل|Done|saved|copied/i.test(t))return 'ok';
    return 'info';
  }
  var IC={ok:'✓',err:'!',warn:'!',info:'i'};
  window.toast=toast=function(m,o){
    var t=document.getElementById('toast');if(!t)return;
    o=o||{};var txt=String(m==null?'':m).replace(/\s+/g,' ').trim();if(!txt)return;
    var now=Date.now();if(txt===lastMsg&&now-lastAt<900)return;lastMsg=txt;lastAt=now;
    var ty=o.type||guess(txt);
    t.className='nt-'+ty;t.setAttribute('role',ty==='err'?'alert':'status');t.setAttribute('aria-live',ty==='err'?'assertive':'polite');
    t.innerHTML='<i class="nt-i" aria-hidden="true">'+IC[ty]+'</i><span class="nt-m">'+esc(txt)+'</span>'+(o.action?'<button class="nt-a" type="button">'+esc(o.action.label)+'</button>':'');
    var a=t.querySelector('.nt-a');if(a)a.addEventListener('click',function(e){e.stopPropagation();try{o.action.fn()}catch(_){}t.hidden=true});
    t.hidden=false;void t.offsetWidth;t.classList.add('in');
    clearTimeout(tm);tm=setTimeout(function(){t.hidden=true},o.ms||Math.min(7000,Math.max(3000,2200+txt.length*55)));
  };
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#toast');if(t&&!e.target.closest('.nt-a')){t.hidden=true;clearTimeout(tm)}});
})();
