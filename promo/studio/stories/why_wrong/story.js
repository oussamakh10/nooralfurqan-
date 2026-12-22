/* why_wrong — «أخطأت؟ هل تعرف لماذا؟» مشاهد سريعة بجملة واحدة لكل مشهد + تعليق صوتي. الشخصية: الهدهد. التطبيق: شاشات حقيقية (سؤال، اختيار، خطأ مع الشرح) بتقريب على كل ميزة */
CFG.dur=29.8;CFG.bg='night';CFG.mid=[17.7,20.7];CFG.appImgs=['ap_q','ap_sel','ap_wrong','ap_home'];
CFG.end.t0=24.4;CFG.end.phone='ap_home';CFG.end.pills=['احفظه لوقت مراجعتك 🔖','أرسله لمن يتعلّم معك 🤍'];
CFG.shakes=[[0,.55,26],[7.35,.35,12]];
CFG.cam=[[0,{z:1.14}],[1.5,{z:1}],[29.8,{z:1}]];
const PW=430,PH=764,S_=PW/1080,rx=x=>x*S_-PW/2,ry=y=>y*S_-PH/2;
function big(t,a,b,txt,y,sz,col){if(t<a||t>=b)return;const k=eb(cl((t-a)/.35)),al=Math.min(1,k*2)*(1-cl((t-(b-.2))/.2));g.save();g.globalAlpha=al;g.translate(540,y);const s=2-Math.min(1.08,k);g.scale(s,s);g.font=`800 ${sz}px TJ`;g.textAlign='center';g.shadowColor=col;g.shadowBlur=30;g.fillStyle=col;g.fillText(txt,0,0);g.restore()}
function cross(t,a,b,cx,cy,r){if(t<a||t>=b)return;const k=eb(cl((t-a)/.3)),al=1-cl((t-(b-.2))/.2);g.save();g.globalAlpha=al;g.translate(cx,cy);g.scale(k,k);g.shadowColor=RED;g.shadowBlur=40;g.fillStyle=RED;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='#fff';g.lineWidth=r*.2;g.lineCap='round';g.beginPath();g.moveTo(-r*.4,-r*.4);g.lineTo(r*.4,r*.4);g.moveTo(r*.4,-r*.4);g.lineTo(-r*.4,r*.4);g.stroke();g.restore()}
function zc(t,a,b,img,sx,sy,sw,sh,cy,dw){if(t<a||t>=b||!IM[img])return;const k=eb(cl((t-a)/.45)),al=Math.min(1,k*2)*(1-cl((t-(b-.25))/.25)),dh=dw*sh/sw;g.save();g.globalAlpha=al;g.translate(540,cy+(1-Math.min(1,k))*60);const sc=.6+.4*k;g.scale(sc,sc);g.rotate(Math.sin(t*1.4)*.006);g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=50;g.shadowOffsetY=18;g.fillStyle='#0d2a1f';rr(g,-dw/2,-dh/2,dw,dh,34);g.fill();g.shadowColor='transparent';g.save();rr(g,-dw/2,-dh/2,dw,dh,34);g.clip();g.drawImage(IM[img],sx,sy,sw,sh,-dw/2,-dh/2,dw,dh);g.restore();g.strokeStyle=GOLD;g.lineWidth=6;g.shadowColor=GOLD;g.shadowBlur=22;rr(g,-dw/2,-dh/2,dw,dh,34);g.stroke();g.restore()}
S.world=t=>{
 // 1: الصدمة
 if(t<1.6){g.save();g.globalAlpha=.35*(1-cl((t-1.1)/.5));g.fillStyle=RED;g.fillRect(0,0,1080,1920);g.restore()}
 cross(t,0,1.6,540,470,130);
 if(t<1.6)hoopoe(IM.hsad,540,900+Math.sin(t*9)*8,.9,Math.sin(t*14)*.04*(1-cl(t)),1);
 // 2: لماذا؟
 if(t>=1.6&&t<4.3){for(let i=0;i<9;i++){const x=110+rnd(i)*860,y=380+rnd(i+20)*720,d=1.7+i*.12,k=eb(cl((t-d)/.4));if(k<=0)continue;g.save();g.globalAlpha=.55*(1-cl((t-4)/.3));g.translate(x,y+Math.sin(t*2+i)*14);g.rotate(Math.sin(t+i)*.2);g.scale(k,k);g.font=`800 ${70+rnd(i+4)*80|0}px TJ`;g.fillStyle=i%2?GOLD:CYAN;g.textAlign='center';g.fillText('؟',0,0);g.restore()}
  const k=eb(cl((t-1.6)/.5));hoopoe(IM.hwow,540,720+Math.sin(t*3)*12,1.05*Math.min(1.06,k),Math.sin(t*2)*.05,1)}
 // 3-6: التطبيق الحقيقي
 phone(t,{cx:540,cy:760,w:PW,h:PH,in:4.3,vis:[[4.25,0],[4.55,1],[17.4,1],[17.9,0]],
  screens:[[4.3,7.1,'ap_q'],[7.1,8.8,'ap_sel'],[8.8,17.9,'ap_wrong']],
  taps:[[7.0,rx(700),ry(1222)],[8.55,rx(720),ry(1798)]]
});
 // 7: الخلاصة
 if(t>=20.8&&t<24.4){const k=eb(cl((t-20.8)/.5));hoopoe(IM.hcheer,540,640+Math.sin(t*4)*14,1*Math.min(1.06,k),Math.sin(t*3)*.06,1)}
};
S.front=t=>{zc(t,4.9,6.9,'ap_q',20,340,1040,100,900,980);zc(t,9.6,11.4,'ap_wrong',420,1140,640,130,900,900);zc(t,11.7,14.3,'ap_wrong',44,1280,992,366,900,990);zc(t,14.6,17.3,'ap_wrong',225,1030,610,104,900,930);burst(540,470,.05,t,RED,16,300);burst(540,800,21.9,t,GOLD,18,330);confetti(21.9,t,2.2,60)};
S.over=t=>{
 big(t,.1,1.6,'خطأ!',1180,190,RED);
 big(t,1.7,4.3,'لماذا؟',1180,170,GOLD);
 big(t,20.9,21.9,'خطأ',1020,150,RED);big(t,21.9,24.3,'صار علمًا',1020,150,MINT)};
CAP.push([.15,2.7,'هل أخطأت في السؤال؟'],[2.75,4.9,'لكن هل تعرف لماذا؟'],[4.95,6.9,'كم عدد أركان الإسلام؟',GOLD],[7,9.6,'اخترت العدد: ثلاثة',RED],[9.7,12,'يظهر لك الجواب الصحيح',MINT],[12.05,14.7,'ومعه الشرح لتفهم السبب',GOLD],[14.8,17.6,'ويعود السؤال غدًا للمراجعة',CYAN],[20.9,24.3,'وهكذا يتحول الخطأ إلى علم',GOLD]);
