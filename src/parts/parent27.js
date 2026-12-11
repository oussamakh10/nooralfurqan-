/* 27: ركن الوالدين+ — ما تعلّمه الطفل هذا الأسبوع، شرح الخصوصية، مسح بيانات الجهاز */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  /* سجل تواريخ إكمال الدروس (محلي فقط) */
  var last=-1;
  function stamp(){
    try{
      var n=doneN();if(n===last)return;last=n;
      S.dd=S.dd||{};var y=ymd(new Date()),ch=false;
      ALL.forEach(function(l){if(S.done[l.id]&&!S.dd[l.id]){S.dd[l.id]=y;ch=true}});
      if(ch)try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
    }catch(e){}
  }
  var _sv=save;save=function(){stamp();return _sv.apply(this,arguments)};
  /* الدروس المكتملة منذ 7 أيام */
  function weekLessons(){
    var lim=new Date();lim.setDate(lim.getDate()-6);var from=ymd(lim),out=[];
    ALL.forEach(function(l){var d=(S.dd||{})[l.id];if(d&&d>=from)out.push({t:l.title||l.t||l.id,d:d})});
    out.sort(function(a,b){return a.d<b.d?1:-1});return out;
  }
  function esc2(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function build(){
    var w=weekLessons(),h='<div class="card pxtra" style="margin:12px 0"><b>'+esc2(tt(['ما تعلّمه طفلك هذا الأسبوع','What your child learned this week','Ce que votre enfant a appris cette semaine']))+'</b>';
    if(w.length){h+=w.slice(0,8).map(function(x){return '<div class="setrow"><span>'+esc2(x.t)+'</span><span class="muted">'+esc2(x.d.slice(5))+'</span></div>'}).join('');
      if(w.length>8)h+='<p class="muted" style="margin:6px 0 0">+'+(w.length-8)+'</p>'}
    else h+='<p class="muted" style="margin:6px 0 0">'+esc2(tt(['لا دروس مكتملة بعد هذا الأسبوع.','No completed lessons yet this week.','Aucune leçon terminée cette semaine.']))+'</p>';
    h+='</div>';return h;
  }
  function buildPriv(){
    var h='<div class="card pxtra" style="margin:12px 0"><b>'+esc2(tt(['الخصوصية','Privacy','Confidentialité']))+'</b><p class="muted" style="margin:6px 0 0">'+esc2(tt(
      ['لا تُرسل أي بيانات عن طفلك إلى خادم: التقدّم والاسم المستعار محفوظان على هذا الجهاز فقط. لا إعلانات ولا حسابات ولا دردشة ولا موقع جغرافي. الصوت يُحمَّل من مواقع القرّاء دون إرسال معلومات عن الطفل.',
       'No data about your child is sent to any server: progress and nickname stay on this device only. No ads, accounts, chat or location. Audio streams from reciter sites without sending anything about the child.',
       'Aucune donnée sur votre enfant n’est envoyée à un serveur : la progression et le pseudo restent sur cet appareil. Pas de publicité, de compte, de chat ni de localisation. L’audio est diffusé sans rien transmettre sur l’enfant.']))+'</p>'+
      '<button class="btn ghost dng" data-act="par-wipe" style="margin-top:10px">'+esc2(tt(['مسح بيانات هذا الجهاز','Erase this device’s data','Effacer les données de l’appareil']))+'</button></div>';
    return h;
  }
  function inject(){
    var l=document.getElementById('lesson');if(!l||l.hidden||l.querySelector('.pxtra'))return;
    var sh=l.querySelector('[data-act="par-share"]');if(!sh)return;
    var grid=l.querySelector('div[style*="grid-template-columns"]');
    if(grid)grid.insertAdjacentHTML('afterend',build());else sh.insertAdjacentHTML('beforebegin',build());
    sh.insertAdjacentHTML('beforebegin',buildPriv());
  }
  new MutationObserver(function(){try{inject()}catch(e){}}).observe(document.getElementById('lesson')||document.body,{childList:true,subtree:true});
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-act="par-wipe"]');if(!b)return;
    e.stopImmediatePropagation();e.preventDefault();
    var t=document.createElement('button');t.dataset.act='reset';t.hidden=true;document.body.appendChild(t);
    try{if(window.__nfPass)window.__nfPass(function(){t.click()});else t.click()}catch(x){}t.remove();
  },true);
})();
