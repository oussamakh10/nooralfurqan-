/* ===== homecalm: رئيسية أهدأ. ترتيب وإخفاء بالـ CSS فقط (بلا نقل عناصر) حتى لا تقفز الصفحة =====
   الأعلى: تحية ← تابع ← هدف اليوم ← 4 اختصارات. ثم المهام والصلاة وآية اليوم والبحث. */
(function(){
  if(window.__nfCalm)return;window.__nfCalm=1;
  var P='html body #page',M=P+' .hm';
  var st=document.createElement('style');st.id='homecalm';
  st.textContent=
  P+':has(>.hm){display:flex;flex-direction:column;gap:14px}'+
  P+':has(>.hm)>*{margin:0!important;order:6}'+
  P+':has(>.hm)>.hm{order:1}'+
  P+':has(>.hm)>#mission{order:2}'+
  P+':has(>.hm)>.hm-sec:not(.hm-days):not(#gsearch):not(#mission){order:3}'+
  P+':has(>.hm)>.hm-days{order:4}'+
  P+':has(>.hm)>#gsearch{order:5}'+
  P+':has(>.hm)>.hm-about{order:7}'+
  P+':has(>.hm)>.fine{order:8}'+
  M+'{gap:12px!important}'+
  M+'>*{order:6!important}'+
  M+'>.hm-hero{order:0!important}'+
  M+'>.hm-go{order:1!important}'+
  M+'>#e44card{order:2!important}'+
  M+'>.hm-quick{order:3!important}'+
  M+'>#dqcard{order:4!important}'+
  M+'>#ptcard{order:5!important}'+
  /* عنوان «اكتشف» يُختصر إلى رابط «تخصيص» صغير */
  M+'>h2.d17-h.d17-h{display:flex!important;justify-content:center;font-size:0!important;margin:-4px 0 0!important;padding:0!important}'+
  M+'>h2.d17-h.d17-h::before,'+M+'>h2.d17-h.d17-h::after,'+M+'>h2.d17-h.d17-h>.o{display:none!important}'+
  M+'>h2.d17-h.d17-h .h18-edit{font-size:.78rem!important;background:transparent!important;border:0!important;box-shadow:none!important}'+
  /* المحراب: تحية وأيام الأسبوع فقط */
  M+' .hm-hero .hp-lv{display:none!important}'+
  /* المصحف والاستماع في الشريط السفلي، فلا نكررهما */
  M+' .hm-quick .hmt[data-go="read"],'+M+' .hm-quick .hmt[data-go="listen"]{display:none!important}'+
  M+' .hm-quick{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);grid-template-columns:none!important;gap:8px!important}'+
  M+' .hm-quick .hmt{min-height:0!important;padding:10px 2px!important}'+
  M+' .hm-quick .hmt small{display:none}'+
  M+' .hm-quick .hmt b{font-size:.78rem!important}';
  document.head.appendChild(st);
})();
