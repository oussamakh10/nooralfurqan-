// فيديو 53: «الميزان» (الزمر 9) — كفّة تثقلها حجارة التأجيل، وكفّة العلم تمتلئ حبّةً حبّة فترجح. العناوين في y=985.
const INK='#F4EBD0',PX=540,PY=470,BL=300,RL=235;
const SI={};const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
(async()=>{await document.fonts.load('400 82px SCH');await document.fonts.load('800 60px TJ');
 SI.read=await load('assets/sc_read.png');window.ready2=true})();
function theta(t){let a=0.012*Math.sin(t*1.7);
 a+=-.17*sm(cl((t-2.7)/2.8));
 a+=.40*sm(cl((t-17.6)/3.4));
 if(t>21)a+=.035*Math.sin((t-21)*7)*Math.exp(-(t-21)*2.2);
 if(t>5.5&&t<17.6)a+=.006*Math.sin(t*2.4);
 return a}
function ends(th){return{L:[PX-BL*Math.cos(th),PY-BL*Math.sin(th)],R:[PX+BL*Math.cos(th),PY+BL*Math.sin(th)]}}
function pan(cx,cy,hang,al,glow){g.save();g.globalAlpha=al;g.strokeStyle='rgba(242,193,74,.7)';g.lineWidth=4;
 g.beginPath();g.moveTo(hang[0],hang[1]);g.lineTo(cx-105,cy);g.moveTo(hang[0],hang[1]);g.lineTo(cx+105,cy);g.stroke();
 g.shadowColor=GOLD;g.shadowBlur=14+glow*34;g.fillStyle='#e8b23c';g.beginPath();g.moveTo(cx-120,cy);g.lineTo(cx+120,cy);g.bezierCurveTo(cx+100,cy+58,cx-100,cy+58,cx-120,cy);g.fill();g.restore()}
const STN=[[-62,4,36],[-8,10,42],[52,2,34],[-34,-34,30],[22,-40,36],[-70,-34,24],[64,-34,26]];
function scene(t,al){if(al<=0)return;g.save();g.globalAlpha=al;
 const th=theta(t),e=ends(th);const gl=ENG.cl((t-12)/1.2)*(t<17.6?1:.5)+ENG.cl((t-17.6)/3.4)*.6;
 // عمود وقاعدة
 g.strokeStyle='rgba(242,193,74,.55)';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(PX,PY);g.lineTo(PX,820);g.stroke();
 g.beginPath();g.moveTo(PX-130,834);g.lineTo(PX+130,834);g.stroke();
 // عارضة
 g.save();g.shadowColor=GOLD;g.shadowBlur=14+gl*30;g.strokeStyle=GOLD;g.lineWidth=14;g.beginPath();g.moveTo(e.L[0],e.L[1]);g.lineTo(e.R[0],e.R[1]);g.stroke();
 g.fillStyle=GOLD;g.beginPath();g.arc(PX,PY,20,0,7);g.fill();g.restore();
 const lc=[e.L[0],e.L[1]+RL],rc=[e.R[0],e.R[1]+RL];
 pan(lc[0],lc[1],e.L,1,0);pan(rc[0],rc[1],e.R,1,gl);
 // حجارة التأجيل (يسار)
 for(let i=0;i<STN.length;i++){const t0=2.9+i*.38,k=t-t0;if(k<0)continue;const [sx,sy,r]=STN[i];const f=Math.min(1,k/.45),fy=ENG.lerp(-330,0,f*f)+(f>=1?Math.abs(Math.sin(Math.min(k-.45,.4)*8))*-10*Math.exp(-(k-.45)*6):0);
  g.fillStyle=`rgb(${74+i*4},${86+i*3},${102+i*2})`;g.beginPath();g.ellipse(lc[0]+sx,lc[1]+sy-r*.55+fy,r,r*.78,0,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=3;g.stroke()}
 // حبّات العلم (يمين)
 const NG=42;for(let i=0;i<NG;i++){const t0=17.7+i*(3.1/NG),fl=.7,k=t-t0;if(k<0)continue;
  const ox=(hsh(i+3)*2-1)*78,oy=-(hsh(i+9)*34+Math.floor(i/14)*20);
  const f=Math.min(1,k/fl),sy=250,x=rc[0]+ox+(1-f)*(hsh(i+5)-.5)*40,y=ENG.lerp(sy,rc[1]+oy-8,f*f);
  const tw=.75+.25*Math.sin(t*5+i);g.save();g.shadowColor=GOLD;g.shadowBlur=14;g.fillStyle=`rgba(255,214,102,${tw})`;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.restore()}
 g.restore()}
function verse(t,a,b,l1,l2,ref){if(t<a||t>=b)return;const ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=1255;
 g.fillStyle='rgba(5,10,16,.8)';rr(g,50,y-175,980,350,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,50,y-175,980,350,40);g.clip();const w=ENG.cl((t-a-.2)/1.4);g.beginPath();g.rect(1030-980*ENG.sm(w),y-175,980*ENG.sm(w)+2,350);g.clip();
 g.fillStyle=INK;g.font='400 72px SCH';g.textAlign='center';g.direction='rtl';g.fillText(l1,540,y-25);g.fillText(l2,540,y+75);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.fillText(ref,540,y+145);g.restore()}
let PH=0;const PW=520;
function phoneEnd(t){if(t<21.4||t>=24.4)return;if(!PH)PH=PW*SI.read.height/SI.read.width;const tin=t-21.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,255+PH*.3);g.scale(.6,.6);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.read,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.09*PW,.535*PH,.82*PW,.1*PH,24);g.stroke()}
 g.restore();g.restore()}
const Y=985;
const TOP=[
 [.05,2.4,[[['أيّهما',WH],['يرجح؟',GOLD]]],Y,88],
 [2.6,5.5,[[['كفّةٌ',WH],['ثقيلةٌ',GOLD],['بالتأجيل',WH]]],Y,80],
 [5.7,8.6,[[['وكفّةٌ',WH],['تنتظر',GOLD],['شيئًا',WH]]],Y,80],
 [8.8,11.8,[[['قال',WH],['الله',WH],['تعالى',GOLD]]],Y,84],
 [12.0,17.0,[[['هل',GOLD],['يستوي؟',GOLD]]],Y,96],
 [17.2,21.2,[[['حبّةً',GOLD],['بعد',WH],['حبّة',GOLD],['يرجح',WH],['العلم',GOLD]]],Y,70],
 [21.5,24.3,[[['درسٌ',GOLD],['اليوم',WH],['يكفي',WH]]],Y,80]];
function base(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';
 const bg=g.createRadialGradient(540,640,100,540,640,1300);bg.addColorStop(0,'#0c1a26');bg.addColorStop(1,'#03070c');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 if(t<24.4){const fade=t<21.3?1:1-ENG.cl((t-21.3)/.4);const z=1+.02*Math.min(1,t/10);g.save();g.translate(540,640);g.scale(z,z);g.translate(-540,-640);scene(t,fade);g.restore();
  verse(t,12.0,17.0,'قُلْ هَلْ يَسْتَوِي الَّذِينَ يَعْلَمُونَ','وَالَّذِينَ لَا يَعْلَمُونَ','سورة الزمر · 9');phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6)}
function render(t){base(t);endcard(t);
 if(t>29.1){const a=ENG.cl((t-29.1)/.7);g.save();g.globalAlpha=a;base(t-29.1+.05);g.restore()}}
