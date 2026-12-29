/* 30: وضع الأطفال — تنقّل أقل (رئيسية الأطفال في home.js) */
(function(){
  var st=document.createElement('style');
  st.textContent=
   'body.kids #nav [data-go="read"],body.kids #nav [data-go="listen"],body.kids .sharebtn,body.kids [data-go="school"],body.kids [data-go="play"],body.kids [data-go="pray"]{display:none!important}';
  document.head.appendChild(st);
})();
