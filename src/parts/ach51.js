/* ===== ach51: صفحة الإنجازات بتصميم جديد: مستوى، إحصاءات، رسم أسبوعي، أقرب الأوسمة، تحديات وأوسمة ===== */
(function(){
  if(window.__nfA51)return;window.__nfA51=1;
  var _pa=pageAch,TAB='ov',CHART='xp',BF='all';
  function G(a){try{return g3(a)}catch(e){return a[0]}}
  var AR=['ح','ن','ث','ر','خ','ج','س'];
  var TITLES=[['طالب جديد','New learner','Nouvel élève'],['متعلّم','Learner','Apprenant'],['مجتهد','Diligent','Appliqué'],['متقن','Skilled','Habile'],['متميّز','Distinguished','Distingué'],['نجم العلم','Star of knowledge','Étoile du savoir'],['عالم صغير','Little scholar','Petit savant']];
  function lifeXp(){var t=0;try{for(var k in S.xpd)t+=S.xpd[k]||0}catch(e){}return Math.max(t,S.xp||0)}
  function lvl(){var x=lifeXp(),L=1+Math.floor(Math.sqrt(x/40)),a=40*(L-1)*(L-1),b=40*L*L;return {L:L,x:x,a:a,b:b,p:Math.min(100,Math.round((x-a)/(b-a)*100))}}
  function pct(v,n){return Math.max(0,Math.min(100,Math.round(v/n*100)))}
  function hifzN(){var n=0;try{for(var k in S.hifz)n+=S.hifz[k].length}catch(e){}return n}
  /* أوسمة إضافية */
  if(typeof BADGES!=='undefined'&&!window.__nfA51B){window.__nfA51B=1;BADGES.push(
   {t:'أسبوعان متتاليان',d:'14 يومًا متتاليًا من التعلّم',ok:function(){return S.max>=14}},
   {t:'شهر من النور',d:'30 يومًا متتاليًا من التعلّم',ok:function(){return S.max>=30}},
   {t:'خمسون درسًا',d:'أتمم 50 درسًا',ok:function(){return doneN()>=50}},
   {t:'نصف الطريق',d:'أتمم 92 درسًا',ok:function(){return doneN()>=92}},
   {t:'المتقن',d:'أتمم كل الدروس',ok:function(){return doneN()>=ALL.length}},
   {t:'ألف نقطة',d:'اجمع 1000 نقطة',ok:function(){return S.xp>=1000}},
   {t:'قارئ متقدم',d:'افتح 30 سورة',ok:function(){return openedN()>=30}},
   {t:'مستمع متمكن',d:'استمع 50 مرة',ok:function(){return S.listen>=50}},
   {t:'متعلّم متقدم',d:'أجب 200 سؤالًا',ok:function(){return S.q>=200}},
   {t:'دقيق',d:'دقة 90% بعد 50 سؤالًا',ok:function(){return S.q>=50&&S.qc/S.q>=0.9}},
   {t:'خمسة آلاف حسنة',d:'اجمع 5000 حسنة',ok:function(){return S.has.t>=5000}},
   {t:'بطل الأصدقاء',d:'فُز على أصدقائك 10 مرات',ok:function(){return S.wins>=10}},
   {t:'محارب المراجعة',d:'أتمم 20 جلسة مراجعة',ok:function(){return (S.rev||0)>=20}},
   {t:'حافظ متقدم',d:'احفظ 50 آية',ok:function(){let n=0;for(const k in S.hifz)n+=S.hifz[k].length;return n>=50}}
  )}
  var PROG={'الخطوة الأولى':function(){return pct(doneN(),1)},'ثلاثة أيام':function(){return pct(Math.max(S.max||0,streak()),3)},'أسبوع كامل':function(){return pct(Math.max(S.max||0,streak()),7)},'مئة نقطة':function(){return pct(lifeXp(),100)},'قارئ':function(){return pct(openedN(),5)},'مستمع':function(){return pct(S.listen||0,5)},'متعلّم':function(){return pct(S.q||0,50)},'بطل التحدي':function(){return pct(S.wins||0,3)},'ألف حسنة':function(){return pct(S.has.t||0,1000)},'حافظ صغير':function(){return pct(hifzN(),10)},'مراجع':function(){return pct(S.rev||0,5)},'أسبوعان متتاليان':function(){return pct(Math.max(S.max||0,streak()),14)},'شهر من النور':function(){return pct(Math.max(S.max||0,streak()),30)},'خمسون درسًا':function(){return pct(doneN(),50)},'نصف الطريق':function(){return pct(doneN(),92)},'المتقن':function(){return pct(doneN(),ALL.length||183)},'ألف نقطة':function(){return pct(S.xp||0,1000)},'قارئ متقدم':function(){return pct(openedN(),30)},'مستمع متمكن':function(){return pct(S.listen||0,50)},'متعلّم متقدم':function(){return pct(S.q||0,200)},'دقيق':function(){return S.q>=50?pct(S.qc/S.q*100,90):pct(S.q||0,50)},'خمسة آلاف حسنة':function(){return pct(S.has.t||0,5000)},'بطل الأصدقاء':function(){return pct(S.wins||0,10)},'محارب المراجعة':function(){return pct(S.rev||0,20)},'حافظ متقدم':function(){return pct(hifzN(),50)},'سريع':function(){return pct(S.bestB||0,100)}};
  function bprog(b){var on=false;try{on=b.ok()}catch(e){}if(on)return 100;var f=PROG[b.t];return f?f():null}
  var SVG={
    pen:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    cake:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM4 15c2 1.500 4-1.500 6 0s4-1.500 6 0 3 .5 4 0M12 4v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.500-6-11a6 6 0 0 1 12 0c0 5.500-6 11-6 11z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="2.200" fill="currentColor"/></svg>',
    user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    flame:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-2.500 1.200-4 2.500-5.200.3 1.400 1 2.200 1.800 2.600C10 8 10.500 4.500 12 2z" fill="#FF9A3C" stroke="#FFD37A" stroke-width="1"/></svg>',
    gem:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12l4 6-10 12L2 9z" fill="#F2C94C" stroke="#B3841A" stroke-width="1.200" stroke-linejoin="round"/><path d="M2 9h20M9 3l-2 6 5 12 5-12-2-6" fill="none" stroke="#B3841A" stroke-width="1" stroke-linejoin="round"/></svg>',
    book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.500Q8 4 12 6.500 16 4 21 5.500V19Q16 17.500 12 20 8 17.500 3 19Z" fill="#3FBF8A" stroke="#17775A" stroke-width="1.400" stroke-linejoin="round"/><path d="M12 6.500V20" stroke="#17775A" stroke-width="1.400"/></svg>',
    target:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#fff" stroke="#E4572E" stroke-width="2.200"/><circle cx="12" cy="12" r="5" fill="#fff" stroke="#E4572E" stroke-width="2.200"/><circle cx="12" cy="12" r="1.800" fill="#E4572E"/></svg>',
    star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z" fill="#FFE08A" stroke="#B3841A" stroke-width="1.300" stroke-linejoin="round"/></svg>',
    lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.500" width="14" height="10" rx="3" fill="#9AA79E"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" fill="none" stroke="#9AA79E" stroke-width="2"/></svg>',
    check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    share:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    snow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M3.500 7l17 10M20.500 7l-17 10" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" fill="none"/></svg>'
  };
  function medal(on){return '<span class="a51m'+(on?'':' off')+'">'+(on?SVG.star:SVG.lock)+'</span>'}
  function ring(p,done){return '<span class="a51r'+(done?' ok':'')+'" style="--p:'+p+'">'+(done?SVG.check:'<em>'+N(p)+'</em>')+'</span>'}
  /* ---------- نظرة عامة ---------- */
  function hero(){
    var v=lvl(),st=streak(),wk='';
    for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);wk+='<span class="'+(S.days[ymd(d)]?'on':'')+(i===0?' now':'')+'"><i>'+SVG.flame+'</i><b>'+AR[d.getDay()]+'</b></span>'}
    var tt=TITLES[Math.min(v.L-1,TITLES.length-1)];
    return '<div class="a51h"><div class="a51top"><div class="a51av">'+hoopoe(st>0?'cheer':'happy',66)+'<b class="a51lv" aria-label="'+G(['المستوى','Level','Niveau'])+'">'+N(v.L)+'</b></div>'+
      '<div class="a51who"><h2>'+G(['المستوى','Level','Niveau'])+' '+N(v.L)+'</h2><span>'+G(tt)+'</span></div>'+
      '<div class="a51fl"><i>'+SVG.flame+'</i><b>'+N(st)+'</b><small>'+(st===1?G(['يوم','day','jour']):G(['أيام','days','jours']))+'</small></div></div>'+
      '<div class="a51xp" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+v.p+'"><i style="width:'+v.p+'%"></i></div>'+
      '<small class="a51xs">'+G(['باقٍ ','Left: ','Reste : '])+N(Math.max(0,v.b-v.x))+G([' نقطة للمستوى التالي',' points to the next level',' points avant le niveau suivant'])+'</small>'+
      '<div class="a51wk" role="img" aria-label="'+G(['نشاط آخر سبعة أيام','Last 7 days','7 derniers jours'])+'">'+wk+'</div></div>';
  }
  function stats(){
    var dn=doneN(),tot=ALL.length||1,acc=S.q?Math.round(S.qc/S.q*100):0;
    function t(ic,v,l,cls){return '<div class="a51s '+(cls||'')+'"><i>'+ic+'</i><b>'+v+'</b><span>'+l+'</span></div>'}
    return '<div class="a51g">'+
      t(SVG.gem,N(S.xp),G(['نقطة','Points','Points']))+
      t(SVG.flame,N(Math.max(S.max||0,streak())),G(['أطول سلسلة','Best streak','Meilleure série']))+
      t(SVG.book,N(dn)+'<small>/'+N(tot)+'</small>',G(['درسًا مكتملًا','Lessons done','Leçons terminées']),'wide')+
      t(SVG.target,N(acc)+'%',G(['دقة الإجابات','Accuracy','Précision']))+'</div>';
  }
  function week(){
    var vals=[],mx=1,tot=0,map=CHART==='xp'?S.xpd:S.has.d;
    for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var v=(map&&map[ymd(d)])||0;vals.push([v,AR[d.getDay()],i===0]);mx=Math.max(mx,v);tot+=v}
    var bars=vals.map(function(x){return '<div class="'+(x[2]?'now':'')+'"><em>'+(x[0]?N(x[0]):'')+'</em><i style="height:'+Math.max(4,Math.round(x[0]/mx*92))+'px"></i><span>'+x[1]+'</span></div>'}).join('');
    return '<div class="a51c"><div class="a51ch"><b>'+G(['هذا الأسبوع','This week','Cette semaine'])+'</b><div class="a51sw" role="group"><button data-a51c="xp" aria-pressed="'+(CHART==='xp')+'">'+G(['النقاط','Points','Points'])+'</button><button data-a51c="has" aria-pressed="'+(CHART==='has')+'">'+G(['الحسنات','Good deeds','Bonnes actions'])+'</button></div></div>'+
      '<div class="a51bars">'+bars+'</div><small class="a51tot">'+G(['المجموع: ','Total: ','Total : '])+'<b>'+N(tot)+'</b></small></div>';
  }
  function nextBadges(){
    var arr=[];BADGES.forEach(function(b){var p=bprog(b);if(p!==null&&p<100)arr.push([p,b])});
    arr.sort(function(a,b){return b[0]-a[0]});arr=arr.slice(0,3);
    if(!arr.length)return '';
    return '<div class="a51c"><div class="a51ch"><b>'+G(['أقرب أوسمتك','Your next badges','Vos prochains badges'])+'</b><button class="a51lk" data-a51="bd">'+G(['كل الأوسمة','All badges','Tous les badges'])+'</button></div>'+
      arr.map(function(x){var b=x[1];return '<div class="a51nb">'+medal(false)+'<div><b>'+b.t+'</b><small>'+b.d+'</small><div class="a51pb"><i style="width:'+x[0]+'%"></i></div></div><em>'+N(x[0])+'%</em></div>'}).join('')+'</div>';
  }
  function hasCard(){
    return '<div class="a51c a51has"><div class="a51ch"><b>'+G(['حسناتي','My good deeds','Mes bonnes actions'])+'</b></div><div class="a51hb"><span>'+N(S.has.t)+'</span><small>'+G(['من قراءتك للقرآن','from your Quran reading','de votre lecture du Coran'])+'</small></div>'+
      '<div class="a51hs"><div><b>'+N(hasSum(1))+'</b><span>'+G(['اليوم','Today','Aujourd’hui'])+'</span></div><div><b>'+N(hasSum(7))+'</b><span>'+G(['7 أيام','7 days','7 jours'])+'</span></div><div><b>'+N(hasSum(30))+'</b><span>'+G(['30 يومًا','30 days','30 jours'])+'</span></div></div>'+
      '<p class="a51nt">'+G(['تقدير للتحفيز لا حساب فعلي: عشر حسنات لكل حرف، والله وحده يعلم الجزاء.','An estimate for motivation, not an actual count: ten rewards per letter. Only God knows the reward.','Une estimation pour motiver, pas un compte réel : dix récompenses par lettre. Dieu seul connaît la récompense.'])+'</p></div>';
  }
  function actions(){
    return '<div class="a51ac"><button class="btn gold" data-act="share">'+SVG.share+'<span>'+G(['شارك إنجازي','Share my progress','Partager mes progrès'])+'</span></button>'+
      '<button class="btn ghost" data-act="buyfreeze">'+SVG.snow+'<span>'+G(['تجميد السلسلة','Streak freeze','Gel de série'])+'</span><small>'+G(['لديك ','Owned: ','Vous : '])+N(S.freeze||0)+' · 50</small></button></div>';
  }
  function weak(){return '<div class="a51c"><div class="a51ch"><b>'+G(['نقاط الضعف','Weak spots','Points faibles'])+'</b></div>'+weakHtml()+'</div>'}
  function pOv(){return hero()+stats()+week()+nextBadges()+hasCard()+weak()+actions()}
  /* ---------- التحديات ---------- */
  function chRow(title,cur,n,reward,claimHtml,doneTxt){
    var p=pct(cur,n),done=cur>=n;
    return '<div class="a51q">'+ring(p,done)+'<div class="a51qb"><b>'+title+'</b><div class="a51pb"><i style="width:'+p+'%"></i></div><small>'+N(Math.min(cur,n))+' '+G(['من','of','sur'])+' '+N(n)+'</small></div><div class="a51qa">'+(reward?'<span class="a51pl">+'+N(reward)+'</span>':'')+(claimHtml||'')+'</div></div>';
  }
  function pCh(){
    var ds=dayState(),wx=weekSum(S.xpd),wkd=S.wkc[weekKey()],h='';
    h+='<h3 class="a51t">'+G(['تحدي الأسبوع','Weekly challenge','Défi de la semaine'])+'</h3>'+
      chRow(G(['اجمع ','Earn ','Gagnez '])+N(WK_TARGET)+G([' نقطة هذا الأسبوع',' points this week',' points cette semaine']),wx,WK_TARGET,50,
        wkd?'<span class="a51dn">'+G(['تم الاستلام','Claimed','Récupéré'])+'</span>':'<button class="btn sm gold" data-act="wkclaim" '+(wx>=WK_TARGET?'':'disabled')+'>'+G(['استلم','Claim','Récupérer'])+'</button>');
    h+='<h3 class="a51t">'+G(['تحديات اليوم','Today’s challenges','Défis du jour'])+'</h3>'+todays().map(function(c){
      var cur=Math.min(ds.p[c.k]||0,c.n),got=!!ds.c[c.k];
      return chRow(c.t,cur,c.n,c.r,got?'<span class="a51dn">'+G(['تم الاستلام','Claimed','Récupéré'])+'</span>':'<button class="btn sm gold" data-claim="'+c.k+'" '+(cur>=c.n?'':'disabled')+'>'+G(['استلم','Claim','Récupérer'])+'</button>');
    }).join('')+'<small class="a51nt">'+G(['تتجدد التحديات كل يوم.','Challenges renew every day.','Les défis se renouvellent chaque jour.'])+'</small>';
    h+='<h3 class="a51t">'+G(['تحديات طويلة','Long-term challenges','Défis à long terme'])+'</h3>'+LT.map(function(c){
      var cur=Math.min(c.cur(),c.n);return chRow(c.t,cur,c.n,0,cur>=c.n?'<span class="a51dn">'+G(['مكتمل','Done','Terminé'])+'</span>':'');
    }).join('');
    h+='<h3 class="a51t">'+G(['لوحة الأسبوع (الأصدقاء)','Weekly board (friends)','Classement (amis)'])+'</h3><div class="a51c"><div id="board"></div></div>'+
       '<h3 class="a51t">'+G(['دائرتي (ختمة مشتركة)','My circle (shared khatma)','Mon cercle (khatma partagée)'])+'</h3><div class="a51c"><div id="circ"></div></div>';
    return h;
  }
  /* ---------- الأوسمة ---------- */
  function pBd(){
    var all=BADGES.map(function(b,i){var on=false;try{on=b.ok()}catch(e){}return {i:i,b:b,on:on,p:on?100:bprog(b)}});
    var got=all.filter(function(x){return x.on}).length,tot=all.length,p=pct(got,tot);
    var list=all.filter(function(x){return BF==='all'||(BF==='on'?x.on:!x.on)});
    var h='<div class="a51bh"><span class="a51r big" style="--p:'+p+'"><em>'+N(p)+'%</em></span><div><b>'+N(got)+' '+G(['من','of','sur'])+' '+N(tot)+'</b><span>'+G(['وسامًا مكتسبًا','badges earned','badges obtenus'])+'</span></div></div>'+
      '<div class="a51fc" role="group">'+[['all',G(['الكل','All','Tous'])],['on',G(['المكتسبة','Earned','Obtenus'])],['off',G(['القادمة','To earn','À obtenir'])]].map(function(f){return '<button data-a51f="'+f[0]+'" aria-pressed="'+(BF===f[0])+'">'+f[1]+'</button>'}).join('')+'</div>';
    h+='<div class="a51bg">'+list.map(function(x){
      return '<button type="button" class="a51b'+(x.on?' on':'')+'" data-a51b="'+x.i+'">'+medal(x.on)+'<b>'+x.b.t+'</b><small class="a51d">'+x.b.d+'</small>'+
        (x.on?'<small class="a51ok">'+G(['مكتسب','Earned','Obtenu'])+'</small>':(x.p!==null?'<div class="a51pb"><i style="width:'+x.p+'%"></i></div><small>'+N(x.p)+'%</small>':'<small>'+G(['قريبًا','Soon','Bientôt'])+'</small>'))+'</button>';
    }).join('')+'</div>';
    return h;
  }
  function pAc(){
    var p=S.prof||{},L={b:G(['مبتدئ','Beginner','Débutant']),m:G(['متوسط','Intermediate','Intermédiaire']),a:G(['متقدم','Advanced','Avancé'])},
        GO={learn:G(['تعلّم الأساسيات','Learn the basics','Apprendre les bases']),khatma:G(['ختم القرآن','Finish the Quran','Finir le Coran']),hifz:G(['حفظ القرآن','Memorise the Quran','Mémoriser le Coran']),review:G(['مراجعة ما أعرفه','Review what I know','Réviser ce que je sais']),all:G(['كل ذلك','All of it','Tout'])},
        AGE={kid:G(['أقل من 12','Under 12','Moins de 12']),teen:G(['12 إلى 17','12 to 17','12 à 17']),adult:G(['18 إلى 39','18 to 39','18 à 39']),senior:G(['40 فأكثر','40 and over','40 et plus'])};
    var linked=!!(S.acct&&S.acct.linked),acc=linked?((typeof ACCT!=='undefined'&&ACCT&&ACCT.email)?ACCT.email:G(['مرتبط','Linked','Lié'])):G(['غير مرتبط','Not linked','Non lié']);
    var name=(p.name||'').trim(),age=p.age?(typeof p.age==='number'?N(p.age):(AGE[p.age]||'—')):'—';
    function t(k,v,ic){return '<div class="a51at"><i>'+ic+'</i><span>'+k+'</span><b>'+(v==='—'?'<em>'+G(['لم يُضَف','Not set','Non renseigné'])+'</em>':v)+'</b></div>'}
    return '<div class="a51acc"><div class="a51ah"><div class="a51aav" aria-hidden="true">'+esc((name||'?').charAt(0))+'</div><div class="a51an"><b>'+(name?esc(name):G(['بدون اسم','No name','Sans nom']))+'</b><span>'+esc(L[p.lvl]||G(['لم يُحدَّد المستوى','Level not set','Niveau non défini']))+'</span></div>'+
      '<button class="a51ed" data-act="prof-edit" aria-label="'+G(['تعديل المعلومات','Edit details','Modifier'])+'">'+SVG.pen+'</button></div>'+
      '<div class="a51ag">'+t(G(['العمر','Age','Âge']),age,SVG.cake)+t(G(['الهدف','Goal','Objectif']),esc(GO[p.goal]||'—'),SVG.target)+t(G(['المدينة','City','Ville']),esc(p.city||'—'),SVG.pin)+t(G(['الحساب','Account','Compte']),esc(acc),SVG.user)+'</div>'+
      '<div class="a51nt2">'+(linked?SVG.check:SVG.lock)+'<span>'+G(linked?['حسابك مرتبط، وتقدمك محفوظ عند تغيير الجهاز.','Your account is linked, so progress follows you across devices.','Votre compte est lié : votre progression suit vos appareils.']:['بياناتك تبقى على جهازك حتى تربط حسابًا.','Your data stays on this device until you link an account.','Vos données restent sur cet appareil jusqu’à la liaison d’un compte.'])+'</span></div></div>';
  }
  function render(){
    if(!doneN()){return _pa()}
    var pg=document.getElementById('page');if(!pg)return;
    var tabs=[['ov',G(['نظرة عامة','Overview','Aperçu'])],['ch',G(['التحديات','Challenges','Défis'])],['bd',G(['الأوسمة','Badges','Badges'])],['ac',G(['حسابي','Account','Compte'])]];
    var body=TAB==='ch'?pCh():TAB==='bd'?pBd():TAB==='ac'?pAc():pOv();
    pg.innerHTML='<div class="a51"><div class="a51t4" role="group" aria-label="'+G(['أقسام الإنجازات','Achievement sections','Sections des réussites'])+'">'+tabs.map(function(t){return '<button data-a51="'+t[0]+'" aria-pressed="'+(TAB===t[0])+'">'+t[1]+'</button>'}).join('')+'</div><div class="a51p">'+body+'</div></div>';
    if(TAB==='ch'){try{fillBoard()}catch(e){}}
  }
  pageAch=function(){render()};
  document.addEventListener('click',function(e){
    var t=e.target&&e.target.closest;if(!t||!document.querySelector('.a51'))return;
    var b=e.target.closest('[data-a51]');
    if(b){TAB=b.getAttribute('data-a51');render();window.scrollTo({top:0});return}
    b=e.target.closest('[data-a51c]');if(b){CHART=b.getAttribute('data-a51c');render();return}
    b=e.target.closest('[data-a51f]');if(b){BF=b.getAttribute('data-a51f');render();return}
    b=e.target.closest('[data-a51b]');
    if(b){var x=BADGES[+b.getAttribute('data-a51b')],on=false;try{on=x.ok()}catch(er){}var p=bprog(x);toast(x.t+' — '+x.d+(on?' ✓':(p!==null?' ('+N(p)+'%)':'')))}
  });
  var st=document.createElement('style');
  st.textContent=
   '.a51{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding:6px 0 24px}.a51 .a51p{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.a51 *{min-width:0}'+
   '.a51t4{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px;border-radius:18px;background:var(--surface);border:1.5px solid var(--line)}'+
   '.a51t4 button{border:0;background:none;padding:10px 2px;border-radius:14px;font:700 .86rem var(--display);color:inherit;opacity:.7;cursor:pointer}'+
   '.a51t4 button[aria-pressed=true]{background:var(--accent);color:#fff;opacity:1;box-shadow:0 2px 0 rgba(0,0,0,.18)}'+
   '.a51h{position:relative;overflow:hidden;border-radius:26px;padding:16px 16px 14px;color:#F4EFD6;background:radial-gradient(120% 90% at 85% 0,#1F8A6B 0,transparent 60%),linear-gradient(160deg,#134E41,#0C2F2A);box-shadow:0 10px 26px rgba(8,40,34,.35),inset 0 0 0 1.5px rgba(226,185,78,.55)}'+
   '.a51top{display:flex;align-items:center;gap:12px}.a51av{position:relative;flex:none;width:68px;height:68px;display:grid;place-items:center}.a51av svg{width:68px;height:68px}'+
   '.a51lv{position:absolute;bottom:-4px;inset-inline-end:-6px;min-width:28px;height:28px;padding:0 6px;border-radius:99px;display:grid;place-items:center;background:linear-gradient(180deg,#FFE08A,#E2B531);color:#3B2A07;font:900 .95rem var(--display);box-shadow:0 2px 0 #9B7410,0 0 0 2px #0C2F2A}'+
   '.a51who{flex:1;min-width:0}.a51who h2{margin:0;font:800 1.35rem var(--display);color:#FFE9A8}.a51who span{opacity:.85;font-size:.95rem}'+
   '.a51fl{display:grid;justify-items:center;line-height:1;padding:8px 12px;border-radius:18px;background:rgba(255,255,255,.1)}.a51fl i{display:block;width:26px;height:26px}.a51fl svg{width:100%;height:100%}.a51fl b{font:900 1.5rem var(--display);color:#FFE9A8}.a51fl small{font-size:.72rem;opacity:.85}'+
   '.a51xp{height:12px;margin-top:14px;border-radius:99px;background:rgba(255,255,255,.14);overflow:hidden}.a51xp i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#3FBF8A,#9BE3C5)}'+
   '.a51xs{display:block;margin-top:6px;opacity:.8;font-size:.82rem}'+
   '.a51wk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:12px;padding-top:12px;border-top:1.5px dashed rgba(255,255,255,.5)}'+
   '.a51wk span{display:grid;justify-items:center;gap:3px}.a51wk i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1)}.a51wk i svg{width:16px;height:16px;opacity:.25;filter:grayscale(1)}.a51wk .on i{background:#E8812B}.a51wk .on i svg{opacity:1;filter:none}.a51wk .now i{box-shadow:0 0 0 2px #FFE08A}.a51wk b{font-size:.78rem;opacity:.85}'+
   '.a51g{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
   '.a51s{display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:10px;padding:12px 14px;border-radius:20px;background:var(--surface);border:1.5px solid var(--line)}'+
   '.a51s i{grid-row:span 2;width:34px;height:34px;display:block}.a51s i svg{width:100%;height:100%}.a51s b{font:800 1.35rem/1.1 var(--display)}.a51s b small{font-size:.8rem;opacity:.6;font-weight:700}.a51s span{font-size:.82rem;opacity:.75}'+
   '.a51c{display:grid;gap:10px;padding:14px;border-radius:22px;background:var(--surface);border:1.5px solid var(--line)}.a51ch{display:flex;align-items:center;justify-content:space-between;gap:8px}.a51ch>b{font:800 1.05rem var(--display)}'+
   '.a51sw{display:flex;gap:2px;padding:3px;border-radius:99px;background:rgba(0,0,0,.06)}.a51sw button{border:0;background:none;padding:5px 12px;border-radius:99px;font:700 .8rem var(--display);color:inherit;opacity:.7;cursor:pointer}.a51sw button[aria-pressed=true]{background:var(--accent);color:#fff;opacity:1}'+
   '.a51bars{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;align-items:end;height:136px}.a51bars div{display:grid;justify-items:center;align-content:end;gap:3px;height:100%}.a51bars i{display:block;width:100%;max-width:30px;border-radius:9px 9px 4px 4px;background:color-mix(in srgb,var(--accent) 45%,transparent)}.a51bars .now i{background:var(--accent)}.a51bars em{font:700 .72rem var(--display);font-style:normal;opacity:.75;min-height:1em}.a51bars span{font-size:.78rem;opacity:.7}'+
   '.a51tot{opacity:.8}.a51tot b{font-family:var(--display)}'+
   '.a51lk{border:0;background:none;color:var(--accent);font:700 .85rem var(--display);cursor:pointer;padding:4px}'+
   '.a51m{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF1A8,#E2B531 60%,#B3841A);box-shadow:0 3px 0 #8A6212,inset 0 0 0 2px rgba(255,255,255,.4)}.a51m svg{width:24px;height:24px}.a51m.off{background:radial-gradient(circle at 35% 30%,#E7E7DF,#C9CCC4);box-shadow:0 3px 0 #A5A99F}'+
   '.a51nb{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px}.a51nb b{display:block;font-size:.98rem}.a51nb small{display:block;opacity:.7;font-size:.82rem;margin-bottom:5px}.a51nb em{font:800 .9rem var(--display);font-style:normal;color:var(--accent)}'+
   '.a51pb{height:8px;border-radius:99px;background:rgba(0,0,0,.09);overflow:hidden}.a51pb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#E2B531,#F2C94C)}'+
   '.a51hb{display:grid;justify-items:center;padding:6px 0}.a51hb span{font:900 2.4rem/1.1 var(--display);color:var(--accent)}.a51hb small{opacity:.7}'+
   '.a51hs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.a51hs div{display:grid;justify-items:center;padding:10px 4px;border-radius:16px;background:rgba(0,0,0,.05)}.a51hs b{font:800 1.15rem var(--display)}.a51hs span{font-size:.78rem;opacity:.7}'+
   '.a51nt{margin:0;font-size:.8rem;line-height:1.7;opacity:.7}'+
   '.a51ac{display:grid;grid-template-columns:1fr 1fr;gap:10px}.a51ac .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;white-space:nowrap}.a51ac svg{width:20px;height:20px;flex:none}.a51ac small{opacity:.7;font-size:.75rem;display:block;margin-top:2px}.a51ac .btn.ghost{flex-wrap:wrap;line-height:1.3;padding-block:8px}.a51ac .btn.ghost span{flex:none}.a51ac .btn.ghost small{flex-basis:100%;text-align:center;margin:0}'+
   '.a51t{margin:6px 2px 0;font:800 1.05rem var(--display)}'+
   '.a51q{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;padding:12px 14px;border-radius:20px;background:var(--surface);border:1.5px solid var(--line)}'+
   '.a51qb{min-width:0;display:grid;gap:6px}.a51qb b{font-size:.98rem;line-height:1.5}.a51qb small{opacity:.7}.a51qa{display:grid;justify-items:end;gap:6px}'+
   '.a51pl{padding:3px 10px;border-radius:99px;background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent);font:800 .8rem var(--display)}.a51dn{font-size:.8rem;font-weight:700;opacity:.65}'+
   '.a51q .btn[disabled],.a51 .btn[disabled]{opacity:.45;filter:grayscale(.5);box-shadow:none}'+
   '.a51r{flex:none;position:relative;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:conic-gradient(var(--accent) calc(var(--p)*1%),rgba(0,0,0,.1) 0)}.a51r:before{content:"";position:absolute;inset:5px;border-radius:50%;background:var(--surface)}.a51r em{position:relative;font:800 .72rem var(--display);font-style:normal}'+
   '.a51r.ok{background:var(--accent)}.a51r.ok:before{display:none}.a51r.ok svg{position:relative;width:24px;height:24px}'+
   '.a51r.big{width:68px;height:68px}.a51r.big em{font-size:.95rem}.a51r.big:before{inset:7px}'+
   '.a51bh{display:flex;align-items:center;gap:14px;padding:14px;border-radius:22px;background:var(--surface);border:1.5px solid var(--line)}.a51bh b{display:block;font:800 1.2rem var(--display)}.a51bh span:not(.a51r){opacity:.7;font-size:.9rem}'+
   '.a51fc{display:flex;gap:6px}.a51fc button{flex:1;padding:9px 6px;border-radius:14px;border:1.5px solid var(--line);background:var(--surface);font:700 .85rem var(--display);color:inherit;cursor:pointer}.a51fc button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}'+
   '.a51bg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'+
   '.a51b{display:grid;justify-items:center;align-content:start;gap:6px;padding:14px 6px 10px;border-radius:20px;background:var(--surface);border:1.5px solid var(--line);color:inherit;text-align:center;cursor:pointer;font:inherit;min-height:138px}'+
   '.a51b.on{border-color:#E2B94E;background:linear-gradient(180deg,color-mix(in srgb,#F2C94C 16%,var(--surface)),var(--surface))}'+
   '.a51b b{font:800 .86rem/1.4 var(--display)}.a51b small{font-size:.76rem;opacity:.7}.a51b .a51pb{width:80%}.a51ok{color:#B3841A;opacity:1!important;font-weight:800}'+
   '.a51b:not(.on) .a51m{filter:saturate(.6)}.a51b:active{transform:scale(.96)}'+
   '.a51d{display:block;font-size:.72rem;opacity:.7;line-height:1.4}.a51b b{margin-top:2px}'+
   '.a51acc{display:grid;gap:12px;padding:16px;border-radius:24px;background:var(--surface);border:1.5px solid var(--line)}'+
   '.a51ah{display:flex;align-items:center;gap:12px}.a51aav{flex:none;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font:900 1.6rem var(--display);color:#3B2A07;background:radial-gradient(circle at 35% 30%,#FFF1A8,#E2B531 70%);box-shadow:0 3px 0 #8A6212,0 0 0 3px var(--surface),0 0 0 4.5px #E2B531}'+
   '.a51an{flex:1;display:grid;gap:2px}.a51an b{font:800 1.2rem var(--display);overflow-wrap:anywhere}.a51an span{font-size:.86rem;opacity:.7}'+
   '.a51ed{flex:none;width:42px;height:42px;border-radius:14px;border:1.5px solid var(--line);background:none;color:inherit;display:grid;place-items:center;cursor:pointer}.a51ed svg{width:20px;height:20px}'+
   '.a51ag{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
   '.a51at{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-items:center;padding:12px;border-radius:18px;background:rgba(0,0,0,.04);min-width:0}.a51at i{grid-row:span 2;width:30px;height:30px;display:grid;place-items:center;border-radius:10px;background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)}.a51at i svg{width:18px;height:18px}.a51at span{font-size:.76rem;opacity:.7}.a51at b{font:800 .92rem var(--display);overflow-wrap:anywhere;min-width:0}.a51at em{font-style:normal;opacity:.55;font-weight:600}'+
   '.a51nt2{display:flex;align-items:center;gap:8px;font-size:.82rem;opacity:.8;line-height:1.6}.a51nt2 svg{flex:none;width:18px;height:18px;color:var(--accent)}'+
   '.a51ac2 .sec{margin-top:0!important}'+
   '@media (prefers-reduced-motion:no-preference){.a51 .a51p>*{animation:a51in .4s ease-out both}.a51 .a51p>*:nth-child(2){animation-delay:.06s}.a51 .a51p>*:nth-child(3){animation-delay:.12s}.a51 .a51p>*:nth-child(4){animation-delay:.18s}@keyframes a51in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'+
   '.a51xp i{animation:a51w .9s .2s ease-out both}@keyframes a51w{from{width:0!important}}.a51pb i{animation:a51w .8s .2s ease-out both}'+
   '.a51bars i{transform-origin:bottom;animation:a51g .6s ease-out both}@keyframes a51g{from{transform:scaleY(.05)}}}';
  document.head.appendChild(st);
})();
