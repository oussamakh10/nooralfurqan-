// فيديو 52: «العصر» — ساعة رملية من جسيمات؛ الوقت يسقط حبّةً حبّة. العناوين في مركز العين (y=985).
const INK='#F4EBD0',NP=1500,HX=540,HY=560,TDR=16.5,FALL=.85;
const SI={};let TOPP=[],BOTP=[];
const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const bw=y=>14+(HY-y)/260*156; // نصف عرض الكأس العلوية
(async()=>{await document.fonts.load('400 82px SCH');await document.fonts.load('800 60px TJ');
 SI.read=await load('assets/sc_read.png');
 let a=[],b=[];
 for(let i=0;i<NP;i++){const y=335+hsh(i)*205,w=bw(y)*.86;a.push([HX+(hsh(i+1)*2-1)*w,y]);
  const x=(hsh(i+2)*2-1)*150,h=235*(1-Math.abs(x)/160)*Math.pow(hsh(i+3),.35);b.push([HX+x,826-h*hsh(i+4)])}
 a.sort((p,q)=>p[1]-q[1]);b.sort((p,q)=>q[1]-p[1]);TOPP=a;BOTP=b;window.ready2=true})();
function glass(al,glow){g.save();g.globalAlpha=al;g.strokeStyle=GOLD;g.lineWidth=7;g.lineJoin='round';g.shadowColor=GOLD;g.shadowBlur=16+glow*40;
 g.beginPath();g.moveTo(HX-190,262);g.lineTo(HX+190,262);g.bezierCurveTo(HX+190,420,HX+22,500,HX+14,HY);g.bezierCurveTo(HX+22,620,HX+190,700,HX+190,858);g.lineTo(HX-190,858);
 g.bezierCurveTo(HX-190,700,HX-22,620,HX-14,HY);g.bezierCurveTo(HX-22,500,HX-190,420,HX-190,262);g.closePath();g.stroke();
 g.shadowBlur=0;g.lineWidth=14;g.beginPath();g.moveTo(HX-215,248);g.lineTo(HX+215,248);g.moveTo(HX-215,872);g.lineTo(HX+215,872);g.stroke();g.restore()}
function sand(t,al){g.save();g.globalAlpha=al;for(let i=0;i<NP;i++){const r=.1+i/NP*TDR,tw=.7+.3*Math.sin(t*4+i);let x,y;
  if(t<r){[x,y]=TOPP[i]}else if(t<r+FALL){const k=(t-r)/FALL,e=k*k;x=HX+(hsh(i+7)-.5)*10*(1-k);y=HY-60+e*(BOTP[i][1]-HY+60);if(k>.9){x=ENG.lerp(x,BOTP[i][0],(k-.9)*10)}}else{[x,y]=BOTP[i]}
  g.fillStyle=`rgba(242,193,74,${.85*tw})`;g.fillRect(x-2.2,y-2.2,4.4,4.4)}
 const gl=g.createRadialGradient(HX,HY,10,HX,HY,260);g.restore()}
function hourglass(t){const a=t<17.2?1:Math.max(.0,1-ENG.cl((t-17.2)/.8)*.0);const fade=t<21.3?(t<17.2?1:.3):1-ENG.cl((t-21.3)/.4)*1;const al=Math.max(0,Math.min(1,fade));if(al<=0)return;
 const tg=ENG.cl((t-8.8)/1.2)*(t<17.2?1:.4);
 g.save();const rot=(t>=16.9&&t<17.2)?0:0;glass(al,tg);sand(t,al);g.restore()}
function verse(t,a,b,l1,l2,ref){if(t<a||t>=b)return;const ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=1235;
 g.fillStyle='rgba(5,10,16,.8)';rr(g,50,y-175,980,350,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,50,y-175,980,350,40);g.clip();const w=ENG.cl((t-a-.2)/1.3);g.beginPath();g.rect(1030-980*ENG.sm(w),y-175,980*ENG.sm(w)+2,350);g.clip();
 g.fillStyle=INK;g.font='400 76px SCH';g.textAlign='center';g.direction='rtl';g.fillText(l1,540,y-25);g.fillText(l2,540,y+75);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.fillText(ref,540,y+145);g.restore()}
const PW=520,PH=PW*1688/780;
function phoneEnd(t){if(t<21.4||t>=24.4)return;const tin=t-21.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,255+PH*.3);g.scale(.6,.6);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.read,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.03*PW,.075*PH,.94*PW,.14*PH,24);g.stroke()}
 g.restore();g.restore()}
const Y=985;
const TOP=[
 [.05,2.4,[[['كم',WH],['رملةً',GOLD],['سقطت',WH],['اليوم؟',GOLD]]],Y,84],
 [2.6,5.5,[[['الوقت',WH],['يمرّ…',GOLD]]],Y,84],
 [5.7,8.6,[[['ولا',WH],['يعود',GOLD]]],Y,84],
 [8.8,11.8,[[['أقسم',WH],['الله',WH],['بـ',WH],['العصر',GOLD]]],Y,80],
 [12.0,17.0,[[['خسارةٌ…',GOLD],['إلا',WH],['من؟',GOLD]]],Y,80],
 [17.2,21.2,[[['فماذا',WH],['ستفعل',WH],['بدقيقتك',GOLD],['القادمة؟',GOLD]]],Y,70],
 [21.5,24.3,[[['دقيقةٌ',GOLD],['تكفي',WH],['للبداية',WH]]],Y,76]];
function base(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';
 const bg=g.createRadialGradient(540,700,100,540,700,1300);bg.addColorStop(0,'#0c1a26');bg.addColorStop(1,'#03070c');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 if(t<24.4){const z=1+.02*Math.min(1,t/10);g.save();g.translate(540,700);g.scale(z,z);g.translate(-540,-700);hourglass(t);g.restore();
  verse(t,12.0,17.0,'وَالْعَصْرِ ۝ إِنَّ الْإِنسَانَ','لَفِي خُسْرٍ','سورة العصر · 1–2');
  verse(t,17.2,21.2,'إِلَّا الَّذِينَ آمَنُوا','وَعَمِلُوا الصَّالِحَاتِ','سورة العصر · 3');phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6)}
function render(t){base(t);endcard(t);
 if(t>29.1){const a=ENG.cl((t-29.1)/.7);g.save();g.globalAlpha=a;base(t-29.1+.05);g.restore()}}
