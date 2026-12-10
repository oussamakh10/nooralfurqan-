// فيديو 51: «اقرأ» — العلق 1. جسيمات ضوء تتجمّع لتكتب أول كلمة نزلت، ثم تصير صفحة.
const INK='#F4EBD0',CXp=540,CYp=820,NP=1800,SHIFT=480;
const SI={};let TG=[],PG=[];
const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
(async()=>{await document.fonts.load('400 420px SCH');await document.fonts.load('800 60px TJ');
 SI.read=await load('assets/sc_read.png');
 const oc=document.createElement('canvas');oc.width=1080;oc.height=520;const c=oc.getContext('2d');window.OC=oc;c.fillStyle='#F2C14A';c.textAlign='center';c.direction='rtl';c.font='400 420px SCH';c.fillText('اقْرَأْ',540,340);
 const d=c.getImageData(0,0,1080,520).data,pts=[];for(let y=0;y<520;y+=4)for(let x=0;x<1080;x+=4)if(d[(y*1080+x)*4+3]>128)pts.push([x,y+SHIFT]);
 for(let i=0;i<NP;i++)TG.push(pts[Math.floor(i*pts.length/NP)]);
 // صفحة: 13 سطرًا من «كلمات» نقطية
 const spans=[];for(let l=0;l<13;l++){let x=170;const row=[];while(x<880){const w=60+hsh(l*17+row.length)*150;if(x+w>910)break;row.push([x,x+w]);x+=w+26}spans.push(row)}
 for(let i=0;i<NP;i++){const l=Math.floor(hsh(i+400)*13),row=spans[l],sp=row[Math.floor(hsh(i+500)*row.length)];PG.push([sp[0]+hsh(i+600)*(sp[1]-sp[0]),600+l*66+(hsh(i+700)-.5)*8])}
 window.ready2=true})();
const TA=8.0,TD=14.8;
function orbit(i,t){const c=ENG.lerp(1,.26,ENG.sm(ENG.cl((t-2.3)/5.7))),a=hsh(i)*6.2832,r=150+hsh(i+1)*640,w=(.22+hsh(i+2)*.5)*(i%2?1:-1)*(1+t*.07);
 return[CXp+r*c*Math.cos(a+w*t),CYp+r*c*Math.sin(a+w*t)*.62]}
function pos(i,t){let p=orbit(i,Math.min(t,TA)),k=0,k2=0;const dl=hsh(i+3)*.55;
 if(t>=TA){k=ENG.E.out(ENG.cl((t-TA-dl)/1.1));p=[ENG.lerp(p[0],TG[i][0],k),ENG.lerp(p[1],TG[i][1],k)]}
 if(t>=TD){k2=ENG.E.inout(ENG.cl((t-TD-dl)/1.3));p=[ENG.lerp(TG[i][0],PG[i][0],k2),ENG.lerp(TG[i][1],PG[i][1],k2)]}
 return[p[0],p[1],k,k2]}
function particles(t){if(!TG.length)return;const dimEnd=t>19.4?.35:1;g.save();
 for(const pass of[0,1]){g.globalCompositeOperation=pass?'lighter':'source-over';
  for(let i=0;i<NP;i++){const [x,y,k,k2]=pos(i,t),tw=.55+.45*Math.sin(t*3+i),s=(2.6+hsh(i+9)*2.6)*(pass?3.2:1);
   const r=Math.round(ENG.lerp(190,255,Math.max(k,k2))),gg=Math.round(ENG.lerp(220,205,Math.max(k,k2))),b=Math.round(ENG.lerp(240,120,Math.max(k,k2)));
   g.fillStyle=`rgba(${r},${gg},${b},${(pass?.07:.8)*tw*dimEnd})`;g.fillRect(x-s/2,y-s/2,s,s)}}
 g.restore()}
function wordSolid(t){const a=ENG.cl((t-9.5)/.9)*(t<TD?1:1-ENG.cl((t-TD)/.8));if(a<=0)return;g.save();g.globalAlpha=a*.92;g.shadowColor='rgba(242,193,74,.7)';g.shadowBlur=50;if(window.OC)g.drawImage(window.OC,0,SHIFT);g.restore()}
function pageGlow(t){const a=ENG.cl((t-TD)/1.5);if(a<=0)return;g.save();g.globalAlpha=a*(t>19.4?.4:1);const gr=g.createRadialGradient(540,880,50,540,880,620);gr.addColorStop(0,'rgba(242,193,74,.14)');gr.addColorStop(1,'rgba(242,193,74,0)');g.fillStyle=gr;g.fillRect(0,0,1080,1920);g.restore()}
function verse(t,a,b){if(t<a||t>=b)return;const ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=1235;
 g.fillStyle='rgba(5,10,16,.8)';rr(g,50,y-175,980,350,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,50,y-175,980,350,40);g.clip();const w=ENG.cl((t-a-.2)/1.3);g.beginPath();g.rect(1030-980*ENG.sm(w),y-175,980*ENG.sm(w)+2,350);g.clip();
 g.fillStyle=INK;g.font='400 82px SCH';g.textAlign='center';g.direction='rtl';g.fillText('اقْرَأْ بِاسْمِ رَبِّكَ',540,y-25);g.fillText('الَّذِي خَلَقَ',540,y+80);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.fillText('سورة العلق · 1',540,y+145);g.restore()}
const PW=520,PH=PW*1688/780;
function phoneEnd(t){if(t<19.4||t>=24.4)return;const tin=t-19.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,255+PH*.3);g.scale(.6,.6);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.read,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.03*PW,.075*PH,.94*PW,.14*PH,24);g.stroke()}
 g.restore();g.restore()}
const TOP=[
 [.05,2.2,[[['ما',WH],['أول',GOLD],['كلمة',GOLD],['نزلت؟',WH]]],985,88],
 [2.5,5.2,[[['كلمةٌ',WH],['واحدة…',GOLD]]],985,82],
 [5.3,7.9,[[['بدأ',WH],['بها',WH],['الوحي',GOLD]]],985,82],
 [8.2,10.8,[[['أول',WH],['ما',WH],['نزل',WH],['من',WH],['القرآن',GOLD]]],985,72],
 [11.0,14.6,[[['أمرٌ',WH],['بسيط:',WH],['اقرأ',GOLD]]],985,76],
 [15.0,19.2,[[['وماذا',WH],['لو',WH],['بدأتَ',GOLD],['بصفحة؟',GOLD]]],985,72],
 [19.7,24.3,[[['اقرأ',GOLD],['اليوم',WH],['صفحةً',WH],['واحدة',GOLD]]],985,72]];
function render(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';
 const bg=g.createRadialGradient(540,900,100,540,900,1300);bg.addColorStop(0,'#0c1a26');bg.addColorStop(1,'#03070c');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 if(t<24.4){const z=1+.02*Math.min(1,t/8);g.save();g.translate(540,900);g.scale(z,z);g.translate(-540,-900);pageGlow(t);particles(t);wordSolid(t);g.restore();
  verse(t,11.0,14.6);phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6);
 endcard(t)}
