// فيديو 49: «البذرة» — طه 114. مقطع تربة: لا شيء يظهر… ثم ينبت.
const INK='#F4EBD0',SY=1000,SX=540;
const SI={};(async()=>{SI.learn=await load('assets/sc_learn.png');window.ready2=true})();
const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const DROPS=[];for(let i=0;i<9;i++)DROPS.push(2.5+i*.46);
const mixc=(a,b,k)=>{const p=s=>[1,3,5].map(j=>parseInt(s.slice(j,j+2),16));const A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
const dawn=t=>ENG.cl((t-14.4)/5);
function sky(t){const d=dawn(t);const gr=g.createLinearGradient(0,-600,0,SY);gr.addColorStop(0,mixc('#050c14','#2d5a66',d));gr.addColorStop(1,mixc('#0d1e2a','#f0b765',d*d));g.fillStyle=gr;g.fillRect(-600,-800,2280,SY+800);
 for(let i=0;i<60;i++){const x=hsh(i)*1500-210,y=hsh(i+9)*900-200,a=(.2+.5*Math.abs(Math.sin(t*1.1+i)))*(1-d);g.fillStyle=`rgba(255,246,220,${a})`;g.beginPath();g.arc(x,y,1+hsh(i+3)*2,0,7);g.fill()}
 if(d>0){const r=g.createRadialGradient(540,SY-20,10,540,SY-20,700);r.addColorStop(0,`rgba(255,214,140,${.6*d})`);r.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=r;g.fillRect(-200,SY-720,1480,740)}}
function wet(t){ // عمق الترطيب 0..1 يصل البذرة تدريجيًا
 return ENG.cl((t-2.5)/4.6)}
function soil(t){const gr=g.createLinearGradient(0,SY,0,1900);gr.addColorStop(0,'#3a2a1d');gr.addColorStop(.35,'#2a1d14');gr.addColorStop(1,'#120c08');g.fillStyle=gr;g.fillRect(-600,SY,2280,1200);
 // حبيبات
 for(let i=0;i<170;i++){const x=hsh(i)*1700-310,y=SY+30+hsh(i+7)*850;g.fillStyle=`rgba(${70+hsh(i+2)*40|0},${50+hsh(i+4)*25|0},${34},${.25+.3*hsh(i+5)})`;g.beginPath();g.ellipse(x,y,2+hsh(i+6)*5,1.5+hsh(i+8)*3,0,0,7);g.fill()}
 // ترطيب أسفل موضع القطرات
 const w=wet(t);if(w>0){const wg=g.createRadialGradient(SX,SY,10,SX,SY+110*w,60+260*w);wg.addColorStop(0,`rgba(12,8,5,${.55*w})`);wg.addColorStop(1,'rgba(12,8,5,0)');g.fillStyle=wg;g.fillRect(SX-420,SY,840,700)}
 // خط السطح
 g.fillStyle='#4a3626';g.fillRect(-600,SY-6,2280,10)}
function drops(t){DROPS.forEach((a,i)=>{const k=(t-a)/.55;if(k<0||k>1.5)return;if(k<=1){const y=lerp(260,SY-8,k*k);g.fillStyle='rgba(176,214,226,.9)';g.beginPath();g.ellipse(SX+Math.sin(i*2.1)*18,y,7,12,0,0,7);g.fill()}
  else{const q=(k-1)/.5;g.strokeStyle=`rgba(176,214,226,${.6*(1-q)})`;g.lineWidth=3;g.beginPath();g.ellipse(SX+Math.sin(i*2.1)*18,SY-3,10+60*q,3+8*q,0,0,7);g.stroke()}})}
function seed(t){const y=SY+135,sc=1+.05*Math.sin(t*2)*(t>6.4?1:0),cr=ENG.cl((t-12.5)/1.6);g.save();g.translate(SX,y);g.scale(sc,sc);g.rotate(-.35);
 const gr=g.createLinearGradient(-30,-20,30,22);gr.addColorStop(0,'#b88a4e');gr.addColorStop(1,'#5a3b1e');g.fillStyle=gr;g.beginPath();g.ellipse(0,0,40,25,0,0,7);g.fill();
 g.strokeStyle='rgba(255,230,170,.25)';g.lineWidth=3;g.beginPath();g.ellipse(-4,-6,26,10,0,3.4,5.6);g.stroke();
 if(cr>0){g.strokeStyle=`rgba(20,12,6,${cr})`;g.lineWidth=4;g.beginPath();g.moveTo(-34,8);g.lineTo(0,-2);g.lineTo(34,6);g.stroke()}g.restore()}
function roots(t){const k=ENG.E.out(ENG.cl((t-6.6)/7.6));if(k<=0)return;g.save();g.strokeStyle='#d9c9a0';g.lineCap='round';g.lineJoin='round';
 const pt=(f)=>{const y=SY+160+f*360*k,x=SX+Math.sin(f*5.2)*26*f+f*18;return[x,y]};
 // الجذر الرئيس: منحنى متعرّج
 g.lineWidth=9;g.beginPath();for(let q=0;q<=24;q++){const[x,y]=pt(q/24);q?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
 // جذور جانبية متفاوتة
 const L=[[.14,1,.95,170,6],[.24,-1,1.1,210,6],[.36,1,1.0,150,5],[.46,-1,.85,190,5],[.58,1,1.15,120,4],[.68,-1,.95,130,4],[.8,1,.9,90,3]];
 L.forEach(([f,sd,ang,len,w],n)=>{if(k<f*.9)return;const g0=ENG.cl((k-f*.9)/.5),[x0,y0]=pt(f);g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);
  const x1=x0+sd*Math.sin(ang)*len*g0,y1=y0+Math.cos(ang)*len*g0*.7+30*g0;g.quadraticCurveTo(x0+sd*len*.5*g0,y0+8*g0,x1,y1);g.stroke();
  if(g0>.6){const e=(g0-.6)/.4;for(let m=0;m<3;m++){const u=.45+m*.22,bx=x0+(x1-x0)*u,by=y0+(y1-y0)*u;g.lineWidth=w*.5;g.beginPath();g.moveTo(bx,by);g.lineTo(bx+sd*(14+hsh(n*4+m)*26)*e,by+(18+hsh(n+m)*28)*e);g.stroke()}}});
 g.restore()}
function plant(t){const h=ENG.E.out(ENG.cl((t-14.4)/4.6))*330;if(h<=0)return;const sw=Math.sin(t*1.6)*.03;g.save();g.translate(SX,SY);g.rotate(sw);
 g.strokeStyle='#6fa36b';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(10,-h*.5,0,-h);g.stroke();
 const lk=ENG.E.back(ENG.cl((t-16.4)/1.6));if(lk>0){[[ -1,.55],[1,.8],[-1,1.0]].forEach(([s,p],i)=>{g.save();g.translate(0,-h*p);g.rotate(s*(.9-.15*lk));g.scale(lk,lk);const lg=g.createLinearGradient(0,0,s*110,-30);lg.addColorStop(0,'#5d9a63');lg.addColorStop(1,'#9fd08a');g.fillStyle=lg;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(s*40,-50,s*120,-40,s*150,0);g.bezierCurveTo(s*110,30,s*40,26,0,0);g.fill();g.restore()})}
 g.restore()}
function dayCount(t){if(t<2.5||t>6.5)return;const n=Math.min(9,1+Math.floor((t-2.5)/.46));g.save();g.fillStyle=GOLD;g.font='800 54px TJ';g.textAlign='center';g.globalAlpha=.9;g.fillText('اليوم '+n,540,820);g.fillStyle='rgba(244,235,208,.55)';g.font='600 34px TJ';g.fillText('لا شيء يظهر…',540,872);g.restore()}
function world(t){const c=ENG.cam([[0,1.2,540,1120],[6.4,1.08,540,1160,'sine'],[14.4,1.0,540,1120,'inout'],[19.4,.95,540,1000,'inout']],t),h=ENG.handheld(t,.8);
 g.save();g.translate(540,960);g.scale(c.s,c.s);g.translate(-(c.x+h[0]/c.s),-(c.y+h[1]/c.s));sky(t);soil(t);roots(t);seed(t);drops(t);plant(t);g.restore()}
function verse(t,a,b){if(t<a||t>=b)return;const ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=620;
 g.fillStyle='rgba(6,12,18,.74)';rr(g,60,y-170,960,340,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,60,y-170,960,340,40);g.clip();const w=ENG.cl((t-a-.2)/1.2);g.beginPath();g.rect(1020-960*ENG.sm(w),y-170,960*ENG.sm(w)+2,340);g.clip();
 g.fillStyle=INK;g.font='400 96px SCH';g.textAlign='center';g.fillText('وَقُل رَّبِّ زِدْنِي عِلْمًا',540,y+20);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.textAlign='center';g.fillText('سورة طه · 114',540,y+125);g.restore()}
const PW=520,PH=PW*1688/780;
function phoneEnd(t){if(t<19.4||t>=24.4)return;const tin=t-19.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,520+PH*.5);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.learn,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.03*PW,.385*PH,.94*PW,.2*PH,24);g.stroke()}
 g.restore();g.restore()}
const TOP=[
 [.05,2.2,[[['ماذا',WH],['يحدث',WH],['تحت',WH],['التراب؟',GOLD]]],330,84],
 [2.6,6.3,[[['تسقي',WH],['كل',WH],['يوم…',GOLD]],[['ولا',WH],['ترى',WH],['شيئًا',WH]]],330,72],
 [6.7,10.4,[[['لكنّ',WH],['الجذور',GOLD],['تمتدّ',WH],['في',WH],['الخفاء',WH]]],300,70],
 [10.6,14.3,[[['فكانت',WH],['دعوةً',WH],['تُقال:',WH]],[['ربِّ',GOLD],['زدني',GOLD],['علمًا',GOLD]]],300,68],
 [14.7,19.2,[[['ثم',WH],['يخرج',WH],['النبت',GOLD],['فجأةً',WH]],[['في',WH],['الظاهر',WH],['فقط',GOLD]]],300,68],
 [19.7,24.3,[[['كل',WH],['يوم',GOLD],['درسٌ',WH],['واحد',GOLD]],[['وتنبت',WH],['معرفتك',WH]]],250,70]];
const CAP=[];
function render(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#050c14';g.fillRect(0,0,1080,1920);
 if(t<24.4){world(t);const tg=g.createLinearGradient(0,0,0,520);tg.addColorStop(0,'rgba(5,12,20,.6)');tg.addColorStop(1,'rgba(5,12,20,0)');g.fillStyle=tg;g.fillRect(0,0,1080,520);dayCount(t);verse(t,10.6,14.3);phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6);
 endc(t)}
