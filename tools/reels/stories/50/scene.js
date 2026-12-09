// فيديو 50: «الطريق» — البقرة 286. أحجار مضيئة: ترى حجرًا واحدًا فقط، ثم ينكشف الطريق.
const INK='#F4EBD0',HZ=760,CX=540;
const SI={};(async()=>{SI.les0=await load('assets/sc_les0.png');window.ready2=true})();
const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const mixc=(a,b,k)=>{const p=s=>[1,3,5].map(j=>parseInt(s.slice(j,j+2),16));const A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'};
const STEP0=.3,SP=1.05,WK=.62; // بداية الخطوات، فاصل، مدة الحركة
function cz(t){const u=Math.max(0,(t-STEP0)/SP),n=Math.floor(u),f=ENG.cl((u-n)*SP/WK);return n+ENG.E.inout(f)}
const WAVE=14.8; // اشتعال كل الأحجار
function lit(i,t){const d=i-cz(t);if(t>=WAVE){const k=ENG.cl((t-WAVE-Math.max(0,d)*.085)/.35);return Math.max(k,d<=1.6?1:0)}
 return d<-.5?0:ENG.cl(1.9-d)*(d<=1.9?1:0)} // الحجر الأمامي فقط
const dawn=t=>ENG.cl((t-WAVE)/4.5);
function sky(t){const d=dawn(t);const gr=g.createLinearGradient(0,0,0,HZ);gr.addColorStop(0,mixc('#04090f','#264f5c',d));gr.addColorStop(1,mixc('#0a1824','#e9b266',d*d));g.fillStyle=gr;g.fillRect(0,0,1080,HZ+2);
 for(let i=0;i<80;i++){const x=hsh(i)*1080,y=hsh(i+9)*700,a=(.2+.5*Math.abs(Math.sin(t*1.1+i)))*(1-d);g.fillStyle=`rgba(255,246,220,${a})`;g.beginPath();g.arc(x,y,1+hsh(i+3)*2,0,7);g.fill()}
 if(d>0){const r=g.createRadialGradient(540,HZ,10,540,HZ,640);r.addColorStop(0,`rgba(255,214,140,${.75*d})`);r.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=r;g.fillRect(0,HZ-640,1080,640)}
 g.fillStyle=mixc('#050b11','#1a3340',d);g.beginPath();g.moveTo(0,HZ);for(let x=0;x<=1080;x+=40)g.lineTo(x,HZ-30-30*Math.sin(x*.011)-18*Math.sin(x*.027+1));g.lineTo(1080,HZ);g.fill()}
function ground(t){const d=dawn(t),gr=g.createLinearGradient(0,HZ,0,1920);gr.addColorStop(0,mixc('#0b1219','#2a2a22',d));gr.addColorStop(1,mixc('#06090d','#14120e',d));g.fillStyle=gr;g.fillRect(0,HZ,1080,1200);
 // الطريق
 const pg=g.createLinearGradient(0,HZ,0,1920);pg.addColorStop(0,mixc('#101c25','#4a4332',d));pg.addColorStop(1,mixc('#16242e','#2b2820',d));g.fillStyle=pg;g.beginPath();g.moveTo(CX-26,HZ);g.lineTo(CX+26,HZ);g.lineTo(CX+760,1920);g.lineTo(CX-760,1920);g.fill()}
const NST=40;
function stones(t){const c=cz(t),bob=Math.sin(Math.min(1,((t-STEP0)%SP)/WK)*Math.PI)*8*(t>STEP0?1:0);
 for(let i=NST;i>=0;i--){const dd=i-c+.65;if(dd<.55||dd>60)continue;const s=1/dd,x=CX+(i%2?1:-1)*60*s*(hsh(i)>.5?1:.6),y=HZ+bob*s*0+430*s,w=250*s,h=80*s,L=lit(i,t);
  g.save();g.translate(x,y);
  if(L>.02){g.save();g.globalCompositeOperation='lighter';const r=w*1.25+8,gl=g.createRadialGradient(0,0,2,0,-h*.2,r);gl.addColorStop(0,`rgba(255,196,96,${.42*L})`);gl.addColorStop(1,'rgba(255,196,96,0)');g.fillStyle=gl;g.fillRect(-r,-r,2*r,2*r);g.restore()}
  const fl=mixc('#1c2a33',t>=WAVE?'#ffd98a':'#ffd27a',L*(t>=WAVE?.9:1));g.fillStyle=fl;g.beginPath();g.ellipse(0,0,w/2,h/2,0,0,7);g.fill();
  g.strokeStyle=`rgba(255,240,200,${.05+.45*L})`;g.lineWidth=Math.max(1,3*s);g.beginPath();g.ellipse(0,-h*.06,w/2*.94,h/2*.9,0,3.3,6.1);g.stroke();g.restore()}}
function world(t){const h=ENG.handheld(t,1.2);g.save();g.translate(h[0],h[1]);sky(t);ground(t);stones(t);
 // ضباب أفق
 const fg=g.createLinearGradient(0,HZ-120,0,HZ+160);fg.addColorStop(0,'rgba(120,150,170,0)');fg.addColorStop(.5,`rgba(120,150,170,${.10+.12*dawn(t)})`);fg.addColorStop(1,'rgba(120,150,170,0)');g.fillStyle=fg;g.fillRect(0,HZ-120,1080,280);g.restore()}
function verse(t,a,b){if(t<a||t>=b)return;const ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=560;
 g.fillStyle='rgba(5,10,16,.78)';rr(g,50,y-175,980,350,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,50,y-175,980,350,40);g.clip();const w=ENG.cl((t-a-.2)/1.3);g.beginPath();g.rect(1030-980*ENG.sm(w),y-175,980*ENG.sm(w)+2,350);g.clip();
 g.fillStyle=INK;g.font='400 80px SCH';g.textAlign='center';g.fillText('لَا يُكَلِّفُ اللَّهُ نَفْسًا',540,y-30);g.fillText('إِلَّا وُسْعَهَا',540,y+70);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.textAlign='center';g.fillText('سورة البقرة · 286',540,y+140);g.restore()}
const PW=520,PH=PW*1688/780;
function phoneEnd(t){if(t<19.4||t>=24.4)return;const tin=t-19.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,520+PH*.5);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.les0,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.03*PW,.33*PH,.94*PW,.10*PH,24);g.stroke()}
 g.restore();g.restore()}
const TOP=[
 [.05,2.2,[[['الطريق',GOLD],['طويل…',WH]],[['ولا',WH],['تراه',WH],['كله',WH]]],330,86],
 [2.6,6.3,[[['ترى',WH],['حجرًا',GOLD],['واحدًا',GOLD],['فقط',WH]]],330,76],
 [6.7,10.4,[[['فجاءت',WH],['الآية',GOLD],['تُطمئنه',WH]]],330,76],
 [10.6,14.3,[[['لا',WH],['يطلب',WH],['منك',WH],['الطريق',WH],['كله',WH]],[['بل',WH],['ما',WH],['في',WH],['وسعك',GOLD]]],300,64],
 [14.9,19.2,[[['ومع',WH],['كل',WH],['خطوة',GOLD],['يظهر',WH]],[['ما',WH],['بعدها',GOLD]]],300,68],
 [19.7,24.3,[[['خطوتك',WH],['اليوم:',WH]],[['درسٌ',GOLD],['واحد',GOLD],['— 3',WH],['دقائق',WH]]],250,68]];
const CAP=[];
function render(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#04090f';g.fillRect(0,0,1080,1920);
 if(t<24.4){world(t);const tg=g.createLinearGradient(0,0,0,560);tg.addColorStop(0,'rgba(4,9,15,.55)');tg.addColorStop(1,'rgba(4,9,15,0)');g.fillStyle=tg;g.fillRect(0,0,1080,560);verse(t,10.6,14.3+.2);phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6);
 endc(t)}
