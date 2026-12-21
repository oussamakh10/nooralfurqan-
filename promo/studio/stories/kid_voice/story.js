/* kid_voice — أب/أم يعرف الأساسيات لكن طفلته ترسل رسائل صوتية بأسئلة بسيطة وهو يريد أن يشرح ببساطة لطفل. الحل: اسأل الهدهد + دروس قصيرة يشرح منها. ثم رسالة صوتية شكر. أسلوب جديد: رسائل صوتية بموجات صوت تُشغَّل (بلا شخصيات) + هاتف حقيقي. خلفية night */
CFG.dur=29.8;CFG.bg='night';CFG.mid=[18.2,21.2];CFG.appImgs=['t1','q3','home'];
CFG.end.t0=24.4;CFG.end.phone='home';CFG.end.pills=['أرسله لأب أو أم يسأله أطفاله 🤍','احفظه لوقت تحتاجه 🔖'];
const VX=150,VW=780;
function vnote(t,t0,p0,p1,txt,y,sec,mint){const k=eb(P(t0,t0+.35,t));if(k<=0)return;
 const pr=P(p0,p1,t),playing=t>=p0&&t<p1;
 g.save();g.globalAlpha=Math.min(1,k);g.translate(0,(1-k)*40);
 g.fillStyle='#fffdf6';g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=14;rr(g,VX,y-50,VW,100,50);g.fill();g.shadowBlur=0;
 // زر التشغيل (يمين)
 g.fillStyle=mint||'#14805a';g.beginPath();g.arc(VX+VW-52,y,34,0,7);g.fill();g.fillStyle='#fff';g.beginPath();
 if(playing){g.fillRect(VX+VW-62,y-14,8,28);g.fillRect(VX+VW-46,y-14,8,28)}else{g.moveTo(VX+VW-64,y-16);g.lineTo(VX+VW-64,y+16);g.lineTo(VX+VW-38,y);g.fill()}
 // الموجة
 const N=34,x0=VX+VW-110,step=(VW-250)/N;
 for(let i=0;i<N;i++){const base=.25+.75*Math.abs(Math.sin(i*1.7+t0*3)*Math.cos(i*.6));const amp=base*(playing&&(1-i/N)<pr+.06?1+.35*Math.sin(t*14+i):1);const h=Math.max(8,amp*54);
  g.fillStyle=(1-i/N)<=pr?(mint||'#14805a'):'#c5c8cf';rr(g,x0-i*step-4,y-h/2,8,h,4);g.fill()}
 g.fillStyle='#6b7280';g.font='800 30px TJ';g.textAlign='left';g.fillText('0:'+(sec<10?'0':'')+sec,VX+34,y+11);
 // النص المكتوب تحت الرسالة
 if(txt){const L=txt.length*P(p0,p1-.2,t);g.direction='rtl';g.textAlign='right';g.font='800 40px TJ';g.fillStyle='#fff6e3';g.fillText(txt.slice(0,Math.round(L)),VX+VW-10,y+92)}
 g.restore()}
S.world=t=>{
 const ch=1-P(10.1,10.6,t);
 if(ch>0){g.save();g.globalAlpha=ch;
  vnote(t,.5,.9,3.2,'بابا، كم أركان الإسلام؟',340,4);
  vnote(t,3.4,3.7,5.7,'ولماذا نصوم في رمضان؟',520,3);
  vnote(t,5.9,6.2,8.1,'وكيف أُصلّي مثلك؟',700,3);
  g.restore()}
 phone(t,{cx:540,cy:600,w:260,h:520,in:10.7,vis:[[10.5,0],[11.1,1],[17.8,1],[18.4,0]],screens:[[10.7,14.6,'t1'],[14.6,17.9,'q3']],taps:[[11.9,0,230],[15.8,0,170]],hl:[[11.5,14.4,-120,100,240,120]]});
 const c2=P(21.4,21.8,t)*(1-P(24.2,24.4,t));
 if(c2>0){g.save();g.globalAlpha=c2;vnote(t,21.6,22.2,24,'شكرًا يا بابا، الآن أعرف!',500,3,'#e0a21b');g.restore()}
};
S.front=t=>{burst(540,500,23.4,t,GOLD,14,180);burst(540,500,23.5,t,MINT,10,130);
 if(t>22.6&&t<24.3){const u=(t-22.6)/1.7;g.save();g.globalAlpha=1-u;g.fillStyle='#ff7a9a';heartPath(540+Math.sin(u*6)*40,700-u*160,34);g.fill();g.restore()}};
S.over=t=>{pill(t,11.6,14.5,'اسأل متى شئت بلا حرج',540,1130,MINT,38);pill(t,14.8,17.8,'شرح مبسّط يناسب الصغار',540,1130,GOLD,36);pill(t,22.4,24.3,'جواب بسيط بثقة',540,1130,GOLD,40);
 if(t>=8.4&&t<10.4){g.save();g.globalAlpha=Math.min(1,P(8.4,8.8,t))*(1-P(10,10.4,t));g.fillStyle='rgba(255,122,122,.95)';g.font='800 46px TJ';g.textAlign='center';g.direction='rtl';g.fillText('3 أسئلة في دقيقة واحدة',540,885);g.restore()}};
TOP.push([0,3.3,[[['طفلك',GOLD],['يسألك',WH]],[['وتريد',WH],['جوابًا',GOLD],['بسيطًا',WH]]],985,70]);
TOP.push([3.4,10.4,[[['تعرف',WH],['الجواب',GOLD]],[['لكن',WH],['كيف',GOLD],['تشرحه',WH],['لطفل؟',GOLD]]],985,66]);
TOP.push([10.9,17.9,[[['اسأل',GOLD],['الهدهد',MINT]],[['ثم',WH],['اشرح',MINT],['بخطوات',WH],['صغيرة',GOLD]]],985,64]);
TOP.push([21.6,24.3,[[['وفي',WH],['المرة',WH],['القادمة',WH]],[['تجيبه',MINT],['بثقة',GOLD]]],985,64]);
CAP.push([.3,3.3,'رسالة صوتية من طفلك بسؤال بسيط'],[3.5,8.2,'وبعدها أسئلة أخرى متتالية',WH],[8.4,10.4,'تعرف الجواب.. لكن كيف تشرحه لطفل؟',MINT],[11,14.5,'اسأل الهدهد واقرأ الجواب أولًا',MINT],[14.7,17.9,'ثم اشرحه بخطوات صغيرة',GOLD],[21.7,24.3,'وفي المرة القادمة تجيبه بثقة',GOLD]);
