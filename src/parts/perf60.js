/* 60-perf: سلاسة دون تغيير الشكل — لا يُرسم ما هو خارج الشاشة */
(function(){
  var st=document.createElement('style');
  st.textContent=
    '#page section.unit:not(.now):not(:has(>.uh[aria-expanded="true"])){content-visibility:auto;contain-intrinsic-size:auto 100px;padding-bottom:8px;margin-bottom:-8px}';
  document.head.appendChild(st);
})();
