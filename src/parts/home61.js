/* ===== home61: صقل بصري للرئيسية (CSS فقط) ===== */
(function(){
  var P='html body #page',M=P+' .hm',H='html body #top';
  var st=document.createElement('style');st.id='home61';
  st.textContent=
  /* الشريط العلوي: الاسم كاملًا بلا قصّ */
  '@media(max-width:460px){'+H+' .brand small{display:none!important}}'+
  H+' .brand{min-width:max-content!important}'+H+' .brand b{font-size:1.15rem!important;white-space:nowrap;overflow:visible!important;text-overflow:clip!important;max-width:none!important}'+
  H+' .brand>span{overflow:visible!important;max-width:none!important}'+
  /* مسافات متساوية بين الأقسام */
  P+':has(>.hm){gap:18px!important}'+M+'{gap:12px!important}'+
  /* بطاقة التحية: تحية أكبر وأيام أوضح */
  M+' .hm-hi{gap:8px!important;padding-bottom:4px}'+
  M+' .hm-sal{font-size:1.28rem!important;line-height:1.5}'+
  M+' .h58-week{gap:8px!important}'+
  M+' .h58-week>span{width:26px!important;font-size:.78rem!important}'+
  M+' .h58-week>span i{width:24px!important;height:24px!important}'+
  M+' .h58-week>span.now i{width:28px!important;height:28px!important;margin:-2px 0!important}'+
  M+' .h58-week>span:not(.now) i:not([class]){opacity:.9}'+
  /* هدف اليوم: النسبة مقروءة */
  M+' #e44card .e44r b{color:inherit!important;font-size:.9rem!important}'+
  M+' #e44card .e44r .tr{stroke:rgba(127,127,127,.28)!important}'+
  /* الاختصارات: خلفية واحدة هادئة واللون للأيقونة فقط */
  M+' .hm-quick .hmt{background:rgba(127,160,140,.10)!important;border:1px solid rgba(242,201,76,.16)!important;box-shadow:none!important;border-radius:16px!important}'+
  /* «تخصيص» هادئ في الطرف */
  M+'>h2.d17-h.d17-h{justify-content:flex-end!important;order:9!important;margin:-6px 0 -8px!important}'+
  M+'>h2.d17-h.d17-h .h18-edit{opacity:.65;min-height:36px}'+
  /* عناوين الأقسام بحجم واحد */
  P+' .hm-sec>h2{font-size:1.1rem!important;margin-bottom:8px!important}'+
  /* بطاقة الآية: النص في الوسط والزرّان في صف واحد */
  P+' .hm-snap>.card.day{display:flex!important;flex-wrap:wrap;justify-content:center;align-content:center!important;align-items:center;gap:10px 8px!important;padding:14px 8px!important}'+
  P+' .hm-snap>.card.day>.pill{flex:0 0 auto;margin:0 30%}'+
  P+' #vod{display:contents}'+
  P+' #vod>p,'+P+' #vod>small,'+P+' .hm-snap>.card.day>p,'+P+' .hm-snap>.card.day>small{flex:0 0 100%;margin:0;text-align:center}'+
  P+' #vod>p .no{width:28px!important;height:28px!important;font-size:.72rem!important;vertical-align:middle}'+
  P+' #vod>div{margin:0!important}'+
  P+' .hm-snap>.card.day .btn,'+P+' .hm-snap>.card.day>.tag{margin:0!important;min-height:44px}';
  document.head.appendChild(st);
})();
