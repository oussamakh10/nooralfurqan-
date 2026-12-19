/* forget_curve — كم يبقى من الدرس؟ منحنى النسيان يهبط، ثم مراجعات قصيرة ترفعه؛ الحل: اختبار الوحدة. أسلوب: رسم بياني يُرسم حيًّا + هاتف حقيقي. بلا شخصيات. خلفية grid جديدة */
CFG.dur=29.8;CFG.bg='grid';CFG.mid=[18.2,21.2];CFG.appImgs=['exam_node','exam_intro','exam_q','exam_pass'];
CFG.end.t0=24.4;CFG.end.phone='exam_pass';CFG.end.pills=['أرسله لمن يدرس ثم ينسى 🤍','احفظه لتجرب اختبار الوحدة 🔖'];
const GX=130,GW=820,GT=250,GB=740,GH=GB-GT,RED2='#ff7a7a';
const gx=d=>GX+d/7*GW,gy=m=>GB-m*GH;
const mem=(d,s)=>.18+.82*Math.exp(-d/s);
// منحنى النسيان: لا مراجعة
function fcurve(t){const u=P(1,8,t);return Math.max(0,u)*7}
// مع مراجعة: مراجعات في اليوم 1 و3 و5.5 ترفع الذاكرة ويبطؤ نسيانها
const REV=[[1,1.6],[3,3.4],[5.5,8]];
function gm(d){let m=mem(d,1.6);for(let i=0;i<REV.length;i++){if(d>=REV[i][0]){const s=REV[i][1]+ (i<2?REV[i+1][1]-REV[i][1]:0)*0;m=.18+.82*Math.exp(-(d-REV[i][0])/(i<2?REV[i+1][1]:REV[i][1]*1.4));if(i>0)m=Math.max(m,.5)}}return m}
function trace(col,fn,dEnd,w=9){g.save();g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.shadowColor=col;g.shadowBlur=18;g.beginPath();let st=1;for(let d=0;d<=dEnd+1e-6;d+=.03){const x=gx(d),y=gy(fn(d));if(st){g.moveTo(x,y);st=0}else g.lineTo(x,y)}g.stroke();g.restore()}
const GA=t=>1-cl((t-14.2)/.5)*1+0;
S.world=t=>{
 const al=Math.min(1,P(0,.5,t))*(1-P(14.1,14.7,t));
 if(al>0){g.save();g.globalAlpha=al;
  g.strokeStyle='rgba(255,246,227,.55)';g.lineWidth=4;g.beginPath();g.moveTo(GX,GT-20);g.lineTo(GX,GB);g.lineTo(GX+GW+20,GB);g.stroke();
  g.font='800 34px TJ';g.fillStyle='rgba(255,246,227,.75)';g.textAlign='center';[0,1,3,7].forEach(d=>{g.fillText(d===0?'اليوم':d+'',gx(d),GB+48)});g.fillText('الأيام',GX+GW/2,GB+100);
  g.textAlign='right';g.fillText('الذاكرة',GX-14,GT);g.textAlign='right';g.fillStyle='rgba(255,246,227,.45)';g.font='700 28px TJ';g.fillText('رسم توضيحي',GX+GW,GB+100);
  // منحنى النسيان الأحمر
  const d1=fcurve(t);if(d1>0){trace(RED2,d=>mem(d,1.6),d1);const x=gx(d1),y=gy(mem(d1,1.6));g.fillStyle=RED2;g.shadowColor=RED2;g.shadowBlur=24;g.beginPath();g.arc(x,y,14,0,7);g.fill();g.shadowBlur=0}
  if(t>=8.2&&t<14.3){g.globalAlpha=al*Math.min(1,P(8.2,8.7,t));g.fillStyle=RED2;g.font='800 40px TJ';g.textAlign='left';g.fillText('بلا مراجعة',gx(7)-250,gy(mem(7,1.6))-34)}
  // مع المراجعة الخضراء
  const d2=P(10.2,13.6,t)*7;if(d2>0){g.globalAlpha=al;trace(MINT,gm,d2,10);const x=gx(d2),y=gy(gm(d2));g.fillStyle=MINT;g.shadowColor=MINT;g.shadowBlur=26;g.beginPath();g.arc(x,y,15,0,7);g.fill();g.shadowBlur=0;
   REV.forEach((r,i)=>{if(d2>=r[0]){const k=eb(cl((d2-r[0])/.4));g.globalAlpha=al*k;g.fillStyle='rgba(8,30,26,.92)';g.strokeStyle=MINT;g.lineWidth=4;const px=gx(r[0]),py=gy(.18+.82*Math.exp(-0))-58;rr(g,px-46,py-26,92,52,26);g.fill();g.stroke();g.fillStyle=MINT;g.font='800 30px TJ';g.textAlign='center';g.fillText('مراجعة',px,py+10)}});
   g.globalAlpha=al*Math.min(1,P(13.2,13.7,t));g.fillStyle=MINT;g.font='800 40px TJ';g.textAlign='right';g.fillText('مع مراجعة',gx(7)+10,gy(gm(7))+74)}
  g.restore()}
 // الهاتف: المشهد الأول (اختبار الوحدة)
 phone(t,{cx:540,cy:640,w:260,h:520,in:14.4,vis:[[14.2,0],[14.8,1],[17.8,1],[18.4,0],[21.4,0],[22,1],[24.2,1],[24.4,0]],screens:[[14.4,15.9,'exam_node'],[15.9,17.2,'exam_intro'],[17.2,18.4,'exam_q'],[21.4,24.5,'exam_pass']],taps:[[15.5,0,150],[16.9,0,230]],hl:[[16.1,17.1,-110,-85,220,128]]})};
S.front=t=>{
 // دفقات عند كل مراجعة
 REV.forEach((r,i)=>{const tt=10.2+r[0]/7*3.4;burst(gx(r[0]),gy(.9),tt,t,MINT,10,110)});
 burst(540,520,22.3,t,GOLD,16,200);confetti(22.4,t,1.8,40)};
S.over=t=>{pill(t,14.9,17.8,'10 أسئلة مختارة من الوحدة',540,1130,GOLD,38);pill(t,22.2,24.3,'بلا تلميحات ولا بطاقات',540,1130,MINT,38)};
TOP.push([0,4.1,[[['كم بقي',GOLD],['في ذاكرتك',WH]],[['من آخر درس؟',GOLD]]],985,72]);
TOP.push([4.2,9.9,[[['بعد',WH],['أيام',GOLD],['يخفت',WH]],[['أغلب',WH],['ما',WH],['لم',WH],['تراجعه',GOLD]]],985,66]);
TOP.push([10,14,[[['لكن',WH],['مراجعة',MINT],['قصيرة',WH]],[['تعيد',WH],['رفعه',MINT],['كل',WH],['مرة',WH]]],985,66]);
TOP.push([14.4,18,[[['اختبار',GOLD],['الوحدة',WH]],[['يجمع',WH],['أهم',GOLD],['ما',WH],['مرّ',WH]]],985,66]);
TOP.push([21.6,24.3,[[['اجتزت',GOLD],['60%؟',GOLD]],[['تُفتح',WH],['الوحدة',WH],['التالية',MINT]]],985,66]);
CAP.push([.3,4,'آخر درس تعلّمته.. كم بقي منه؟'],[4.3,9.9,'من دون مراجعة ننسى معظمه سريعًا'],[10.1,14,'مراجعة قصيرة في وقتها ترفعه من جديد',MINT],[14.5,18,'اختبار يجمع لك أهم ما في الوحدة'],[21.7,24.3,'اختبر نفسك قبل أن تنسى',GOLD]);
