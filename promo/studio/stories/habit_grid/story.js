/* habit_grid — أكثر مشكلة: أبدأ بحماس ثم أنقطع بعد أسبوع (الوقت يبدو طويلًا). الحل: دروس قصيرة (3 دقائق) + سلسلة أيام. أسلوب جديد: تقويم 35 يومًا يمتلئ ثم يفرغ ثم يمتلئ سلسلة (بلا شخصيات) + هاتف حقيقي. خلفية desert */
CFG.dur=29.8;CFG.bg='desert';CFG.mid=[18.2,21.2];CFG.appImgs=['home','les1'];
CFG.end.t0=24.4;CFG.end.phone='les1';CFG.end.pills=['أرسله لمن يبدأ ثم ينقطع 🤍','احفظه لتجرب درس 3 دقائق 🔖'];
const CS=88,CG=12,X0=(1080-(7*CS+6*CG))/2,Y0=380;
const cx=d=>X0+(6-d%7)*(CS+CG),cy=d=>Y0+Math.floor(d/7)*(CS+CG);
function cell(d,fill,al,col,sc){g.save();g.globalAlpha=al;g.translate(cx(d)+CS/2,cy(d)+CS/2);g.scale(sc,sc);
 if(fill){g.fillStyle=col;g.shadowColor=col;g.shadowBlur=16;rr(g,-CS/2,-CS/2,CS,CS,22);g.fill();g.shadowBlur=0;g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-20,2);g.lineTo(-6,16);g.lineTo(22,-14);g.stroke()}
 else{g.strokeStyle='rgba(255,246,227,.35)';g.lineWidth=4;g.setLineDash([10,9]);rr(g,-CS/2,-CS/2,CS,CS,22);g.stroke()}
 g.restore()}
S.world=t=>{
 const A=P(0,.3,t)*(1-P(10.1,10.6,t));
 if(A>0){
  for(let d=0;d<35;d++){
   // 0-6 تمتلئ بحماس
   if(d<7){const ts=.7+d*.42,k=eb(P(ts,ts+.3,t)),loss=P(5.2+d*.15,5.7+d*.15,t);
    cell(d,0,A,'',1);if(k>0)cell(d,1,A*(1-loss*.82),GOLD,.6+.4*Math.min(1,k))}
   else{cell(d,0,A*P(4.2+(d-7)*.04,4.5+(d-7)*.04,t)+A*(t<4.2?P(.3,1,t)*.5:0),'',1)}}
  if(t>=5.4&&t<10.4){const a=Math.min(1,P(5.4,5.9,t))*(1-P(9.9,10.4,t));g.save();g.globalAlpha=a*A;g.fillStyle='rgba(255,122,122,.95)';g.font='800 54px TJ';g.textAlign='center';g.direction='rtl';g.fillText('انقطع الحماس بعد أسبوع',540,320);g.restore()}
  if(t>=7.4&&t<10.4){const a=Math.min(1,P(7.4,7.9,t))*(1-P(9.9,10.4,t));g.save();g.globalAlpha=a*A;g.fillStyle='#fff6e3';g.font='800 44px TJ';g.textAlign='center';g.direction='rtl';g.fillText('«ليس عندي وقت لدرس طويل»',540,900);g.restore()}
 }
 phone(t,{cx:540,cy:600,w:260,h:520,in:10.7,vis:[[10.5,0],[11.1,1],[17.8,1],[18.4,0]],screens:[[10.7,14.4,'home'],[14.4,17.9,'les1']],taps:[[13.4,0,235],[16.7,0,235]],hl:[[14.6,17.6,-120,190,240,60]]});
 // العودة: سلسلة 35 يومًا ممتلئة
 const C=P(21.4,21.8,t)*(1-P(24.2,24.4,t));
 if(C>0){for(let d=0;d<35;d++){const ts=21.7+d*.045;const k=eb(P(ts,ts+.25,t));cell(d,0,C,'',1);if(k>0)cell(d,1,C,d<7?GOLD:MINT,.6+.4*Math.min(1,k))}
  g.save();g.globalAlpha=C*P(21.8,22.4,t);g.fillStyle=GOLD;g.font='800 64px TJ';g.textAlign='center';g.direction='rtl';g.fillText('سلسلة '+Math.min(35,Math.max(1,Math.floor((t-21.7)/.045)+1))+' يومًا',540,330);
  g.fillStyle='rgba(255,246,227,.55)';g.font='700 28px TJ';g.fillText('رسم توضيحي',540,915);g.restore()}
};
S.front=t=>{burst(540,620,23.5,t,GOLD,16,260);confetti(23.5,t,1.6,34)};
S.over=t=>{pill(t,11.6,14.4,'ابدأ من الصفحة الرئيسية',540,1130,MINT,36);pill(t,14.7,17.8,'درس يكتمل في 3 دقائق',540,1130,GOLD,38);pill(t,22.4,24.3,'خطوة صغيرة كل يوم',540,1130,GOLD,40)};
TOP.push([0,4.3,[[['كم مرة',GOLD],['بدأت',WH]],[['بحماس',WH],['ثم',WH],['انقطعت؟',GOLD]]],985,70]);
TOP.push([4.4,10.4,[[['بعد',WH],['أسبوع',GOLD],['يخفت',WH]],[['لأن',WH],['الوقت',GOLD],['يبدو',WH],['طويلًا',GOLD]]],985,64]);
TOP.push([10.9,17.9,[[['درس',WH],['قصير',GOLD],['كل',WH],['يوم',MINT]],[['يُبقي',WH],['العادة',MINT],['حيّة',GOLD]]],985,64]);
TOP.push([21.6,24.3,[[['خطوة',GOLD],['صغيرة',WH],['كل',WH],['يوم',MINT]],[['تصنع',WH],['سلسلة',GOLD],['طويلة',WH]]],985,62]);
CAP.push([.3,4.3,'بدأت بحماس.. وكان كل شيء جميلًا'],[4.5,7.3,'ثم تأتي الأيام الفارغة',WH],[7.5,10.4,'فتظن أن الوقت لا يكفي',MINT],[11,14.4,'ابدأ بدرس قصير في اليوم',MINT],[14.5,17.9,'3 دقائق تكفي لتبقى مستمرًا',GOLD],[21.7,24.3,'يومًا بعد يوم تكبر السلسلة',GOLD]);
