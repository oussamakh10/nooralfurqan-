// فيديو 53: «الميزان» (الزمر 9) — كفّة تثقلها حجارة التأجيل، وكفّة العلم تمتلئ حبّةً حبّة فترجح. العناوين في y=985.
// فيديو 54: «الصدى» (البقرة 152) — نبضات ذكر تخفت في الظلام، ثم تعود نبضة ذهبية أكبر فتضيء المكان. العناوين في y=985.
const INK='#F4EBD0',CX=540,CY=520;
const SI={};const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
(async()=>{await document.fonts.load('400 82px SCH');await document.fonts.load('800 60px TJ');
 SI.read=await load('assets/sc_read.png');window.ready2=true})();
function ring(r,al,w,col){if(al<=0||r<=0)return;g.save();g.globalAlpha=Math.min(1,al);g.strokeStyle=col;g.lineWidth=w;g.shadowColor=col;g.shadowBlur=22;g.beginPath();g.arc(CX,CY,r,0,7);g.stroke();g.restore()}
function scene(t,al){if(al<=0)return;g.save();g.globalAlpha=al;
 // نجوم خافتة تُضاء مع الصدى
 const lit=ENG.cl((t-19.2)/2.2);
 for(let i=0;i<46;i++){const a=hsh(i)*6.283,d=150+hsh(i+5)*380,x=CX+Math.cos(a)*d,y=CY+Math.sin(a)*d*.9,on=ENG.cl(lit*1.6-d/600);
  g.fillStyle=`rgba(255,226,140,${.12+.75*on*(.7+.3*Math.sin(t*3+i))})`;g.beginPath();g.arc(x,y,2+2.5*on,0,7);g.fill()}
 // وهج مركزي
 const gw=.25+.75*lit+.2*ENG.cl((t-12)/1.2)*(t<17.5?1:0);const rg=g.createRadialGradient(CX,CY,5,CX,CY,300);rg.addColorStop(0,`rgba(255,214,102,${.55*gw})`);rg.addColorStop(1,'rgba(255,214,102,0)');g.fillStyle=rg;g.fillRect(0,0,1080,1100);
 // نبضات تخفت (من 0.4 إلى 8): كل نبضة تتسع ثم تتلاشى قبل أن تعود
 for(let i=0;i<5;i++){const t0=.4+i*1.5,k=(t-t0)/3.4;if(k<0||k>1||t>9)continue;ring(40+ENG.E.out(k)*340,(1-k)*.9,6,'#e8b23c')}
 // نبضة الذهاب والعودة (بعد الآية)
 for(let j=0;j<3;j++){const t0=17.3+j*1.35,k=(t-t0)/1.5;if(k>=0&&k<1)ring(40+ENG.E.out(k)*420,(1-k*.6)*.9,6,'#e8b23c');
  const k2=(t-(t0+1.1))/1.1;if(k2>=0&&k2<1){const r=560*(1-ENG.sm(k2))+36;ring(r,.55+.45*k2,10+8*k2,'#ffe08a')}}
 // نواة (القلب)
 const pul=.5+.5*Math.sin(t*4);g.save();g.shadowColor=GOLD;g.shadowBlur=24+gw*40+pul*10;g.fillStyle=GOLD;g.beginPath();g.arc(CX,CY,22+10*gw+3*pul,0,7);g.fill();g.restore();
 g.restore()}
function verse(t,a,b,l1,l2,ref){if(t<a||t>=b)return;const ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=1255;
 g.fillStyle='rgba(5,10,16,.8)';rr(g,50,y-175,980,350,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,50,y-175,980,350,40);g.clip();const w=ENG.cl((t-a-.2)/1.4);g.beginPath();g.rect(1030-980*ENG.sm(w),y-175,980*ENG.sm(w)+2,350);g.clip();
 g.fillStyle=INK;g.font='400 96px SCH';g.textAlign='center';g.direction='rtl';g.fillText(l1,540,y+10);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.fillText(ref,540,y+145);g.restore()}
let PH=0;const PW=520;
function phoneEnd(t){if(t<21.4||t>=24.4)return;if(!PH)PH=PW*SI.read.height/SI.read.width;const tin=t-21.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,255+PH*.3);g.scale(.6,.6);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.read,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.06*PW,.245*PH,.88*PW,.095*PH,28);g.stroke()}
 g.restore();g.restore()}
const Y=985;
const TOP=[
 [.05,2.4,[[['كم',WH],['مرّةً',GOLD],['ذكرتَ',WH],['الله',GOLD],['اليوم؟',WH]]],Y,72],
 [2.6,5.5,[[['نبضةٌ',GOLD],['ثم',WH],['تخفت',WH]]],Y,84],
 [5.7,8.6,[[['ينشغل',WH],['القلب',GOLD],['فيصمت',WH]]],Y,80],
 [8.8,11.8,[[['قال',WH],['الله',WH],['تعالى',GOLD]]],Y,84],
 [12.0,17.0,[[['وعدٌ',GOLD],['من',WH],['الله',GOLD]]],Y,92],
 [17.2,21.2,[[['تذكره',GOLD],['فيذكرك',WH]]],Y,92],
 [21.5,24.3,[[['دقائقُ',GOLD],['قليلةٌ',WH],['تكفي',WH]]],Y,80]];
function base(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';
 const bg=g.createRadialGradient(540,640,100,540,640,1300);bg.addColorStop(0,'#0c1a26');bg.addColorStop(1,'#03070c');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 if(t<24.4){const fade=t<21.3?1:1-ENG.cl((t-21.3)/.4);const z=1+.02*Math.min(1,t/10);g.save();g.translate(540,640);g.scale(z,z);g.translate(-540,-640);scene(t,fade);g.restore();
  verse(t,12.0,17.0,'فَاذْكُرُونِي أَذْكُرْكُمْ','','سورة البقرة · 152');phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6)}
function render(t){base(t);endcard(t);
 if(t>29.1){const a=ENG.cl((t-29.1)/.7);g.save();g.globalAlpha=a;base(t-29.1+.05);g.restore()}}
