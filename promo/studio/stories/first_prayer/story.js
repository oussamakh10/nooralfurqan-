/* first_prayer — كم درسًا حتى تصل إلى الصلاة؟ عدّاد دروس يمرّ بسرعة ثم يتوقف عند الدرس 3. أسلوب: شريط بطاقات يتسارع + بطاقات كبيرة + هاتف حقيقي. بلا شخصيات. خلفية dawn */
CFG.dur=29.8;CFG.bg='dawn';CFG.mid=[18.2,21.2];CFG.appImgs=['ap_learn','ap_home','ap_streak'];
CFG.end.t0=24.4;CFG.end.phone='ap_home';CFG.end.pills=['أرسله لمن يريد أن يبدأ 🤍','احفظه لتجرب الترتيب 🔖'];
const TT=['أركان الإسلام','الوضوء والصلاة','الطهارة','الصلاة بالتفصيل','الصيام','الزكاة'];
function stream(t){
 const a=P(0,.3,t)*(1-P(3.9,4.3,t));if(a<=0)return;
 const idx=200*Math.pow(P(.1,3.9,t),1.6);
 g.save();g.globalAlpha=a;
 for(let k=-1;k<=1;k++){const n=Math.floor(idx)+k+1;if(n<1)continue;const y=620+(k-(idx%1))*-150;
  const al=1-Math.abs(k+0)*.25;g.globalAlpha=a*al;g.fillStyle='rgba(10,30,40,.85)';g.strokeStyle='rgba(255,246,227,.35)';g.lineWidth=3;rr(g,240,y-48,600,96,28);g.fill();g.stroke();
  g.fillStyle='rgba(255,246,227,.8)';g.font='800 44px TJ';g.textAlign='center';g.fillText('درس '+n,540,y+15)}
 g.globalAlpha=a;g.fillStyle=GOLD;g.font='800 120px TJ';g.textAlign='center';g.shadowColor=GOLD;g.shadowBlur=20;g.fillText(Math.floor(idx)+1,540,400);g.shadowBlur=0;g.restore()}
function cards(t){
 const a=P(4.2,4.6,t)*(1-P(10.4,10.9,t));if(a<=0)return;
 g.save();
 [0,1,2].forEach(i=>{const s=4.4+i*1.5,k=eb(P(s,s+.45,t));if(k<=0)return;const y=450+i*175,gold=i==2&&t>7.4;
  g.globalAlpha=a*Math.min(1,k);g.save();g.translate(540+(1-k)*400,y);
  const w=760,h=150;g.fillStyle=gold?'rgba(60,44,6,.95)':'rgba(10,30,40,.92)';g.strokeStyle=gold?GOLD:'rgba(255,246,227,.4)';g.lineWidth=gold?7:4;if(gold){g.shadowColor=GOLD;g.shadowBlur=30}
  rr(g,-w/2,-h/2,w,h,40);g.fill();g.stroke();g.shadowBlur=0;
  g.fillStyle=gold?GOLD:'rgba(255,246,227,.9)';g.font='800 40px TJ';g.textAlign='right';g.fillText('درس '+(i+1),w/2-40,-14);
  g.font='800 56px TJ';g.fillText(['أركان الإسلام','الوضوء','الصلاة'][i],w/2-40,60);
  if(gold){g.textAlign='left';g.font='800 60px TJ';g.fillText('🕌',-w/2+40,22)}
  g.restore()});
 g.restore()}
S.world=t=>{stream(t);cards(t);
 phone(t,{cx:540,cy:610,w:300,h:533,in:10.7,vis:[[10.5,0],[11.0,1],[17.8,1],[18.3,0]],screens:[[10.7,14.2,'ap_learn'],[14.2,17.9,'ap_home']],zoom:[[10.7,{z:1}],[12,{z:1.55,x:.5,y:.17},'eio'],[14,{z:1,x:.5,y:.5},'eio'],[15,{z:1.5,x:.5,y:.45},'eio'],[17.4,{z:1}]],taps:[[13.1,0,-118]],hl:[[12.4,14,-136,-148,272,58]]});};
S.front=t=>{burst(540,800,7.4,t,GOLD,16,220);burst(540,800,7.5,t,MINT,10,150);confetti(7.4,t,1.6,34)};
S.over=t=>{pill(t,11.4,17.8,'الأهم أولًا ثم الأوسع',540,1130,MINT,38);pill(t,13.2,17.8,'تُفتح كل وحدة بعد اجتياز التي قبلها',540,1210,GOLD,34);pill(t,21.7,24.3,'ابدأ من الدرس 1',540,1130,GOLD,40)};
TOP.push([0,4.1,[[['كم درسًا',GOLD],['تحتاج',WH]],[['حتى تصل',WH],['للصلاة؟',GOLD]]],985,72]);
TOP.push([4.3,10.4,[[['هنا',WH],['تبدأ',WH],['بالأهم',GOLD]],[['من',WH],['أول',WH],['دروسك',MINT]]],985,66]);
TOP.push([10.9,17.9,[[['ثم',WH],['تتوسع',MINT],['خطوة',WH],['خطوة',WH]],[['الطهارة',GOLD],['والصيام',GOLD],['والزكاة',GOLD]]],985,62]);
TOP.push([21.6,24.3,[[['وماذا',WH],['بعد',WH],['الصلاة؟',GOLD]],[['وحدة',WH],['جديدة',MINT],['تنتظرك',WH]]],985,62]);
CAP.push([.3,4,'كم درسًا يفصلك عن أهم عبادة؟'],[4.4,7.3,'أركان الإسلام ثم الوضوء',WH],[7.5,10.4,'الصلاة في الدرس الثالث',GOLD],[11,14,'الترتيب يبدأ بالأساس'],[14.2,17.9,'ثم الأحكام والسنن والمزيد',MINT],[21.7,24.3,'وماذا بعد الصلاة؟ جرّب بنفسك',GOLD]);
