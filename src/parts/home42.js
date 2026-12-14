/* الصفحة الرئيسية للمستخدم الجديد: إخفاء مهام اليوم والأسبوع حتى أول درس. + إعداد عنوان الهدهد الذكي */
(function(){
  var css='#page.nu .dqcard,#page.nu #dqcard,#page.nu .hm-days{display:none!important}';
  var s=document.createElement('style');s.id='h42css';s.textContent=css;document.head.appendChild(s);
  var _rp=renderPage;
  renderPage=function(){var r=_rp.apply(this,arguments);try{var pg=document.getElementById('page');if(pg)pg.classList.toggle('nu',doneN()===0)}catch(e){}return r};
  /* الهدهد الذكي: عنوان الخادم المنشور. فارغ = معطّل في التطبيق (يبقى البحث المحلي). مثال: window.NF_AI_BASE='https://اسم-موقعك.netlify.app' */
  try{
    if(window.NF_AI_URL===undefined){
      var base=window.NF_AI_BASE||'';
      var cap=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&location.port!=='8765';
      if(base)window.NF_AI_URL=base.replace(/\/$/,'')+'/.netlify/functions/hoopoe';
      else if(cap)window.NF_AI_URL='';
    }
  }catch(e){}
})();
