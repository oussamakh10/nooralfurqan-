/* shy_question — شخص يدعوه صديقه للصلاة جماعة وهو لا يعرف كيف يصلي جيدًا ويستحي أن يسأل: يكتب ويمسح ثم يتهرب. الحل: اسأل الهدهد + دروس قصيرة؛ ثم يرد بثقة. أسلوب جديد: محادثة رسائل تُكتب وتُمسح حيًّا (بلا شخصيات) + هاتف حقيقي. خلفية room */
CFG.dur=29.8;CFG.bg='room';CFG.mid=[18.2,21.2];CFG.appImgs=['t1','q3','home'];
CFG.end.t0=24.4;CFG.end.phone='home';CFG.end.pills=['أرسله لمن يستحي أن يسأل 🤍','احفظه لوقت تحتاجه 🔖'];
const BX=140,BW=800;
function bub(t,t0,who,txt,y,tint){const k=eb(P(t0,t0+.35,t));if(k<=0)return;const al=Math.min(1,k);g.save();g.globalAlpha=al*(tint||1);g.font='800 44px TJ';g.direction='rtl';const w=Math.min(BW-120,g.measureText(txt).width+80),h=104;const x=who=='f'?BX+BW-w:BX; // الصديق يمين (RTL)، أنت يسار
 g.translate(x+w/2,y+(1-k)*40);g.scale(.85+.15*Math.min(1,k),.85+.15*Math.min(1,k));
 g.fillStyle=who=='f'?'#fffdf6':'#bfe9c9';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=14;rr(g,-w/2,-h/2,w,h,36);g.fill();g.shadowBlur=0;g.fillStyle='#233';g.textAlign='center';g.fillText(txt,0,15);g.restore()}
function dots(t,a,b,who,y){if(t<a||t>=b)return;const x=who=='f'?BX+BW-130:BX+130;g.save();g.fillStyle='#fffdf6';rr(g,x-80,y-45,160,90,34);g.fill();g.fillStyle='#8a8f98';for(let i=0;i<3;i++){const h=Math.sin(t*9-i*.9)*8;g.beginPath();g.arc(x-34+i*34,y+h,10,0,7);g.fill()}g.restore()}
function field(t,a,b,txt,y,len){if(t<a||t>=b)return;const al=Math.min(1,P(a,a+.2,t))*(1-P(b-.15,b,t));g.save();g.globalAlpha=al;g.fillStyle='rgba(255,253,246,.96)';rr(g,BX-20,y-52,BW+40,104,52);g.fill();g.direction='rtl';g.font='800 42px TJ';g.textAlign='right';g.fillStyle='#233';const sh=txt.slice(0,Math.max(0,Math.round(len)));g.fillText(sh,BX+BW-30,y+14);
 const wd=g.measureText(sh).width;if(Math.sin(t*10)>0){g.fillStyle='#14805a';g.fillRect(BX+BW-30-wd-10,y-26,4,52)}g.restore()}
const D1='أنا لا أعرف كيف أصلي جيدًا…',D2='تمام، بعد قليل';
function typed(t,a,b,full,len0=0){return len0+full.length*P(a,b,t)}
S.world=t=>{
 const ch=1-P(10,10.6,t);
 if(ch>0){g.save();g.globalAlpha=ch;
  bub(t,.6,'f','نصلّي المغرب جماعة؟ تعال',340);bub(t,1.9,'f','ننتظرك',460);
  dots(t,3,3.6,'me',590);
  // الكتابة ثم المسح ثم إعادة الكتابة
  let L=0,on=false;
  if(t>=3.6&&t<5.4){L=full(D1,3.6,5.2,t);on=1}else if(t>=5.4&&t<6.7){L=D1.length*(1-P(5.5,6.5,t));on=1}else if(t>=6.8&&t<8.1){L=full(D2,6.8,7.8,t);on=1}
  function full(s,a,b,t){return s.length*P(a,b,t)}
  if(on)field(t,3.5,8.1,t<6.7?D1:D2,810,L);
  if(t>=6.7&&t<6.85)field(t,6.7,6.85,D1,810,0);
  bub(t,8.1,'me',D2,590);
  dots(t,8.7,9.5,'f',720);
  bub(t,9.5,'f','طيب لا تتأخر',720);
  g.restore()}
 phone(t,{cx:540,cy:600,w:260,h:520,in:10.7,vis:[[10.5,0],[11.1,1],[17.8,1],[18.4,0]],screens:[[10.7,14.6,'t1'],[14.6,17.9,'q3']],taps:[[11.9,0,230],[15.8,0,170]],hl:[[11.5,14.4,-120,100,240,120]]});
 // العودة إلى المحادثة
 const c2=P(21.4,21.8,t)*(1-P(24.2,24.4,t));
 if(c2>0){g.save();g.globalAlpha=c2;bub(t,21.6,'f','جاهز للصلاة؟',420);bub(t,22.9,'me','نعم، تعلّمتُ اليوم',560);g.restore()}
};
S.front=t=>{burst(540,560,22.9,t,GOLD,14,180);burst(540,560,23,t,MINT,10,130);confetti(23,t,1.5,30)};
S.over=t=>{pill(t,11.6,14.5,'اسأل متى شئت بلا حرج',540,1130,MINT,38);pill(t,14.8,17.8,'دروس قصيرة وأسئلة تثبّت المعلومة',540,1130,GOLD,34);pill(t,22.1,24.3,'خطوة صغيرة اليوم',540,1130,GOLD,40)};
TOP.push([0,3,[[['صديقك',GOLD],['يدعوك',WH]],[['للصلاة',GOLD],['جماعة',WH]]],985,70]);
TOP.push([3.1,10,[[['لا',WH],['تعرف',WH],['كيف',WH],['تبدأ',GOLD]],[['وتستحي',GOLD],['أن',WH],['تسأل',GOLD]]],985,64]);
TOP.push([10.9,17.9,[[['اسأل',GOLD],['بلا',WH],['حرج',MINT]],[['ثم',WH],['تعلّم',MINT],['خطوة',WH],['خطوة',WH]]],985,64]);
TOP.push([21.6,24.3,[[['وفي',WH],['المرة',WH],['القادمة',WH]],[['تقول',WH],['بثقة',GOLD],['نعم',MINT]]],985,64]);
CAP.push([.3,3,'صديقك يدعوك إلى الصلاة جماعة'],[3.2,6.6,'لا تعرف كيف تبدأ.. وتستحي أن تسأل'],[6.8,10,'فتكتب ثم تمسح ثم تتهرّب',MINT],[11,14.5,'اسأل الهدهد متى شئت بلا حرج',MINT],[14.7,17.9,'ثم تعلّم بدروس قصيرة',GOLD],[21.7,24.3,'وفي الجماعة القادمة ستقول: نعم',GOLD]);
