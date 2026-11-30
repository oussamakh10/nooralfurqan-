/* 21: نمو الهدهد، ملصقات التلاوة والآداب والألعاب، تذكير أذكار بعد الصلاة */
(function(){
  function tt(a){try{return g3(a)}catch(e){return a[0]}}
  function E(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* ───── 1) مستويات الهدهد ───── */
  var LV=[[0,['هدهد صغير','Little hoopoe','Petite huppe'],'#9AA5A8'],[200,['هدهد متعلّم','Learning hoopoe','Huppe apprentie'],'#4FA3A5'],[600,['هدهد نشيط','Active hoopoe','Huppe active'],'#2E9B63'],[1500,['هدهد حكيم','Wise hoopoe','Huppe sage'],'#B8892B'],[3500,['هدهد النور','Hoopoe of light','Huppe de lumière'],'#C0503D']];
  function lvl(){var x=(S&&S.xp)||0,i=0;LV.forEach(function(l,k){if(x>=l[0])i=k});return i}
  window.__nfHpLevel=lvl;
  var _h=hoopoe;
  hoopoe=function(mood,size){
    var svg=_h.apply(this,arguments),i=lvl();
    if(i<1||!(size>=60)||svg.indexOf('</svg>')<0)return svg;
    var c=LV[i][2],g='<g class="hplv" aria-hidden="true">';
    /* وشاح */
    g+='<path d="M44 69 Q60 80 76 69 L74.500 76 Q60 87 45.500 76Z" fill="'+c+'" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M70 78 L74 92 L66 89Z" fill="'+c+'" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
    /* نجوم المستوى */
    for(var k=0;k<i;k++){var x=60+(k-(i-1)/2)*15,y=-3;g+='<path transform="translate('+x+' '+y+')" d="M0 -5.500 L1.600 -1.700 L5.600 -1.500 L2.500 1 L3.500 5 L0 2.800 L-3.500 5 L-2.500 1 L-5.600 -1.500 L-1.600 -1.700Z" fill="#FFD966" stroke="#B8892B" stroke-width=".8"/>'}
    g+='</g>';
    var j=svg.lastIndexOf('</svg>');return svg.slice(0,j)+g+svg.slice(j);
  };
  var st=document.createElement('style');
  st.textContent='.hp-lv{display:flex;flex-direction:column;align-items:center;gap:4px;margin:4px auto 0;max-width:220px;font:800 .85rem var(--display)}.hp-lv i{display:block;width:100%;height:7px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden}.hp-lv i b{display:block;height:100%;background:var(--gold,#E8B923)}.hp-lv small{font:600 .72rem var(--text);opacity:.75}'+
   '.stk-sec{grid-column:1/-1;width:100%;margin-top:8px;font:800 .9rem var(--display);padding:6px 4px 0;border-top:2px dashed var(--line)}'+
   '.bdg{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;text-align:center;font:800 .78rem/1.2 var(--display);color:#fff;border:3px solid var(--gold);box-shadow:0 4px 10px -4px rgba(0,0,0,.5)}.bdg.lk{filter:grayscale(1) brightness(.55);opacity:.55;border-color:var(--line)}';
  document.head.appendChild(st);
  function lvBar(){
    var m=document.querySelector('.hm-hero .mas,.hm-hero [class*=mas]'),h=document.querySelector('.hm-hero');
    if(!h)return;var i=lvl(),x=(S.xp||0),nx=LV[i+1],cur=LV[i][0];
    var pct=nx?Math.round((x-cur)/(nx[0]-cur)*100):100;
    var html='<div class="hp-lv" id="hp-lv"><span>'+E(tt(LV[i][1]))+'</span><i><b style="width:'+pct+'%"></b></i><small>'+(nx?E(tt(['المستوى التالي عند ','Next level at ','Niveau suivant à '])+nx[0]+' '+tt(['نقطة','pts','pts'])):E(tt(['أعلى مستوى!','Top level!','Niveau maximal !'])))+'</small></div>';
    var old=document.getElementById('hp-lv');
    if(old){if(old.outerHTML===html)return;old.outerHTML=html;return}
    var t=h.querySelector('.hm-hi p')||h.querySelector('h1');if(t)t.insertAdjacentHTML('afterend',html);else h.insertAdjacentHTML('beforeend',html);
  }
  /* ───── 2) ملصقات إضافية في الألبوم ───── */
  var SURN={1:'الفاتحة',103:'العصر',104:'الهمزة',105:'الفيل',106:'قريش',107:'الماعون',108:'الكوثر',109:'الكافرون',110:'النصر',111:'المسد',112:'الإخلاص',113:'الفلق',114:'الناس'},COL=['#1F8A70','#2F7FB5','#7C5CBF','#C0503D','#B8892B','#2A9AA0'];
  function bdg(txt,on,ci){return '<div class="stk-i"><div class="bdg'+(on?'':' lk')+'" style="background:'+COL[ci%COL.length]+'">'+E(txt)+'</div></div>'}
  function extras(){
    var al=document.querySelector('.stk-al'),g=al&&al.querySelector('.stk-g');if(!g||!g.childElementCount||g.querySelector('.stk-sec'))return;
    var h='<div class="stk-sec">'+E(tt(['ملصقات التلاوة','Recitation badges','Badges de récitation']))+'</div>';
    Object.keys(SURN).forEach(function(s,i){h+=bdg(SURN[s],!!(S.kq&&S.kq[s]),i)});
    var n=Object.keys((S.mn&&S.mn.seen)||{}).length;
    h+='<div class="stk-sec">'+E(tt(['ملصقات الآداب','Manners badges','Badges de bonnes manières']))+'</div>';
    [5,10,15,20].forEach(function(m,i){h+=bdg(m+' '+tt(['مواقف','situations','situations']),n>=m,i+2)});
    var gd=Object.keys(S.gmd||{}).length,fc=(S.fc&&S.fc.total)||0;
    h+='<div class="stk-sec">'+E(tt(['ملصقات الألعاب','Game badges','Badges de jeux']))+'</div>';
    [[1,gd],[5,gd],[10,gd]].forEach(function(m,i){h+=bdg(m[0]+' '+tt(['أيام لعب','play days','jours de jeu']),m[1]>=m[0],i)});
    [[1,fc],[5,fc]].forEach(function(m,i){h+=bdg(m[0]+' '+tt(['تحدي عائلة','family games','défis famille']),m[1]>=m[0],i+3)});
    g.insertAdjacentHTML('beforeend',h);
  }
  /* ───── 3) صف أذكار بعد الصلاة في الإعدادات ───── */
  function apr(){
    var c=document.getElementById('cele');if(!c||c.hidden||c.querySelector('[data-apr]'))return;
    var k=c.querySelector('[data-set="kids"]');if(!k)return;var row=k.closest('.setrow');if(!row)return;
    var d=document.createElement('div');d.className='setrow';d.innerHTML='<span>'+E(tt(['تنبيه بعد كل أذان: هل صلّيت؟ وأذكارك (بعد 15 دقيقة)','Post-prayer dhikr reminder (15 min after)','Rappel de dhikr après la prière (15 min)']))+'</span><button class="tag" data-apr="1" aria-pressed="'+(!!S.apr)+'">'+E(S.apr?tt(['مُفعّل','On','Activé']):tt(['مُغلق','Off','Désactivé']))+'</button>';
    row.parentNode.insertBefore(d,row.nextSibling);
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-apr]');if(!b)return;
    e.preventDefault();S.apr=!S.apr;save();b.setAttribute('aria-pressed',String(!!S.apr));b.textContent=S.apr?tt(['مُفعّل','On','Activé']):tt(['مُغلق','Off','Désactivé']);
    try{window.__nfAdhanSchedule&&window.__nfAdhanSchedule()}catch(_){}
    try{toast(S.apr?tt(['سيصلك تذكير لطيف بعد كل صلاة (يتطلب تفعيل مواقيت الأذان)','You will get a gentle reminder after each prayer (requires prayer-time alerts on)','Vous recevrez un rappel doux après chaque prière (alertes de prière requises)']):tt(['أُوقف التذكير','Reminder off','Rappel désactivé']))}catch(_){}
  });
  var r=0;new MutationObserver(function(){if(r)return;r=requestAnimationFrame(function(){r=0;try{lvBar();extras();apr()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
