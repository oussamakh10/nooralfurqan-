// فيديو 47: «نافذة الثالثة فجرًا» — قصة بلا شخصيات: عسر ويسر (الشرح 5-6) ثم أول درس
const GOLDW='#FFD27A',NIGHT1='#050D16',NIGHT2='#10283A';
const SI={};(async()=>{SI.learn=await load('assets/sc_learn.png');window.ready2=true})();
const COLS=5,ROWS=6,WW=110,WH_=140,GX=60,GY=48,BX=145,BY=640,LC=2,LR=2;
const wx=c=>BX+c*(WW+GX),wy=r=>BY+r*(WH_+GY);
const LX=wx(LC)+WW/2,LY=wy(LR)+WH_/2;
const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const dawn=t=>cl((t-14.0)/5.5); // 0 ليل → 1 فجر
function sky(t){const d=dawn(t);const top=mixc(NIGHT1,'#2a5a6a',d),bot=mixc(NIGHT2,'#f0b765',d*d);const gr=g.createLinearGradient(0,0,0,1920);gr.addColorStop(0,top);gr.addColorStop(.55,mixc(top,bot,.5));gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,1080,1920);
 // نجوم تخبو مع الفجر
 for(let i=0;i<70;i++){const x=hsh(i)*1080,y=hsh(i+99)*620+60,a=(.25+.5*Math.abs(Math.sin(t*1.2+i)))*(1-d)*(.4+.6*hsh(i+7));g.fillStyle=`rgba(255,246,220,${a})`;g.beginPath();g.arc(x,y,1+hsh(i+3)*2,0,7);g.fill()}
 if(d>0){const r=g.createRadialGradient(540,700,10,540,700,820);r.addColorStop(0,`rgba(255,214,140,${.55*d})`);r.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=r;g.fillRect(0,0,1080,1500)}}
function building(t){
 g.fillStyle=mixc('#070f17','#27495a',dawn(t));g.fillRect(100,BY-60,880,1500);
 g.fillStyle='#0b1a26';g.fillRect(100,BY-60,880,14);
 const d=dawn(t);
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const x=wx(c),y=wy(r),lit=(c===LC&&r===LR);
  let on;if(lit)on=1;else{const off=.15+hsh(c*7+r*13)*1.9,fk=cl((t-off)/.12);on=t<off?1:0;if(t>=off&&t<off+.12)on=1-fk;
   if(t>=off&&t<off+.12&&Math.floor((t-off)*60)%2)on=.5}
  // عند الفجر تُطفأ النافذة المضاءة تدريجيًا لأن الضوء الطبيعي يكفي
  if(lit)on=1-.55*d;
  const a=on;g.fillStyle=mixc(mixc('#0c1c29','#3d6577',d),GOLDW,a);
  if(a>0.05){g.shadowColor=GOLDW;g.shadowBlur=26*a}
  g.fillRect(x,y,WW,WH_);g.shadowBlur=0;
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+WW/2-2,y,4,WH_);g.fillRect(x,y+WH_*.55,WW,4)}}
function scene(t,s,fx,fy){g.save();g.translate(540,960);g.scale(s,s);g.translate(-fx,-fy);sky(t);building(t);g.restore()}
let ZOOM=3.6;
function cam(t){const c=ENG.cam([[0,1,540,960],[2.3,1.07,540,960,'sine'],[6.4,ZOOM,LX,LY,'inout'],[14.4,ZOOM,LX,LY,'inout'],[16.8,1,540,960,'inout']],t);const h=ENG.handheld(t,1.4);return[c.s,c.x+h[0]/c.s,c.y+h[1]/c.s]}
// بطاقة الآية
function verse(t,a,b,txt,src,y){if(t<a||t>=b)return;const k=eb(cl((t-a)/.45)),ko=cl((t-(b-.35))/.35);g.save();g.globalAlpha=Math.min(1,k)*(1-ko);
 g.fillStyle='rgba(5,13,22,.72)';rr(g,60,y-190,960,400,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,60,y-190,960,400,40);g.clip();const w=cl((t-a-.15)/1.1);g.beginPath();g.rect(1020-960*sm(w),y-190,960*sm(w)+2,400);g.clip();
 g.fillStyle=INK;g.font='400 92px SCH';g.textAlign='center';g.fillText(txt,540,y+30);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.textAlign='center';g.fillText(src,540,y+150);g.restore()}
const INK='#F4EBD0';
// الهاتف
const PW=520,PH=PW*1688/780;
function phoneEnd(t){if(t<19.4||t>=24.4)return;const tin=t-19.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,520+PH*.5);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.learn,-PW/2,0,PW,PH);
 const hk=cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=eb(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=Math.min(1,kk);rr(g,-PW/2+.03*PW-6*(1-kk),.385*PH-6*(1-kk),.94*PW+12*(1-kk),.2*PH+12*(1-kk),24);g.stroke()}
 g.restore();g.restore()}
const TOP=[
 [.05,2.2,[[['الثالثة',GOLD],['فجرًا…',GOLD]]],330,92],
 [1.0,2.3,[[['نافذة',WH],['واحدة',WH],['ما',WH],['زالت',WH],['مضاءة',GOLD]]],470,60],
 [2.6,6.2,[[['خلفها',WH],['قلبٌ',GOLD],['متعب',GOLD]],[['كل',WH],['شيء',WH],['ثقيل…',WH]]],300,72],
 [6.5,10.4,[[['ثم',WH],['تذكّر',WH],['آيةً',GOLD]]],330,78],
 [10.6,14.2,[[['مرّتان',GOLD],['في',WH],['موضعين',WH]],[['وكأنها',WH],['تطمئنك',GOLD]]],330,72],
 [14.6,18.8,[[['الفجر',WH],['لا',WH],['يأتي',WH],['فجأة',WH]],[['يبدأ',WH],['بخيط',GOLD],['ضوء',GOLD]]],300,70],
 [19.6,24.3,[[['وكذلك',WH],['العلم:',WH]],[['يبدأ',WH],['بدرسٍ',GOLD],['واحد',GOLD]]],250,70]];
const CAP=[];
function render(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';
 if(t<24.4){const [s,fx,fy]=cam(t);scene(t,s,fx,fy);
  if(t>=6.4&&t<14.4){g.fillStyle='rgba(5,13,22,.35)';g.fillRect(0,0,1080,1920)}
  verse(t,7.2,10.4,'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا','سورة الشرح · 5',900);
  verse(t,11.0,14.3,'إِنَّ مَعَ الْعُسْرِ يُسْرًا','سورة الشرح · 6',900);
  phoneEnd(t)}
 if(t>=19.4&&t<24.4){}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6);
 endc(t);
}
// دالة مزج الألوان
function mixc(a,b,k){const p=s=>{if(s[0]==='#')return[1,3,5].map(j=>parseInt(s.slice(j,j+2),16));return s.match(/\d+/g).map(Number)};const A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+')'}
