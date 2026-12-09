// فيديو 48: «الشمعة» — الرعد 28. بطل غير بشري: شمعة تصمد أمام الرياح ثم تُشعل غيرها.
const INK='#F4EBD0',FL1='#FFB84A',FL2='#FFE7A6';
const SI={};(async()=>{SI.listen=await load('assets/sc_listen.png');window.ready2=true})();
const hsh=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
const TBL=1340,CX=540;
const GUSTS=[[.35,.8],[1.0,.9],[1.7,1.0],[2.9,.8],[3.6,1.0],[4.3,1.1],[5.0,1.2],[5.7,1.3]];
const gust=t=>{let s=0;for(const[g0,a]of GUSTS)s+=a*Math.exp(-Math.pow((t-g0)/.22,2));return s};
function inten(t){ // شدّة الشعلة الرئيسة
 if(t<2.3)return 1-.12*gust(t);
 if(t<6.4)return Math.max(.28,1-.14*(t-2.3)-.22*gust(t));
 return .45+.55*ENG.E.out(ENG.cl((t-6.4)/1.4))}
function flame(x,y,h,lean,t,I,seed){ // شكل قطرة بتدرّج؛ (x,y) قاعدة الفتيل
 const f=1+.05*Math.sin(t*23+seed)+.035*Math.sin(t*37+seed*2),hh=h*I*f,ln=lean+.045*Math.sin(t*11+seed)+.03*Math.sin(t*17+seed*3);
 const w=h*.17*(.55+.45*I),tx=x+ln*hh*.9,ty=y-hh;
 g.save();g.globalCompositeOperation='lighter';
 const r=hh*3.2+40,gl=g.createRadialGradient(x+ln*hh*.3,y-hh*.45,5,x+ln*hh*.3,y-hh*.45,r);gl.addColorStop(0,`rgba(255,184,74,${.42*I})`);gl.addColorStop(.35,`rgba(255,150,50,${.14*I})`);gl.addColorStop(1,'rgba(255,150,50,0)');g.fillStyle=gl;g.fillRect(x-r-200,y-r-200,2*r+400,2*r+400);
 g.restore();
 const path=(k)=>{g.beginPath();g.moveTo(x,y+4);g.bezierCurveTo(x-w*k*1.5,y-hh*.1,x-w*k*1.2+ln*hh*.2,y-hh*.55,tx,ty);g.bezierCurveTo(x+w*k*1.2+ln*hh*.2,y-hh*.55,x+w*k*1.5,y-hh*.1,x,y+4);g.closePath()};
 let gr=g.createLinearGradient(0,y,0,ty);gr.addColorStop(0,'#FF8A2A');gr.addColorStop(.55,FL1);gr.addColorStop(1,'rgba(255,214,120,.65)');g.fillStyle=gr;path(1);g.fill();
 gr=g.createLinearGradient(0,y,0,ty+hh*.25);gr.addColorStop(0,'#FFF6D8');gr.addColorStop(1,FL2);g.fillStyle=gr;g.save();g.translate(0,hh*.04);path(.55);g.fill();g.restore();
 g.fillStyle='rgba(120,170,255,.55)';g.beginPath();g.ellipse(x,y-hh*.06,w*.34,hh*.08,0,0,7);g.fill()}
function candle(x,base,w,hgt,t,I,lean,seed,lit){
 // شمع
 const top=base-hgt;g.save();
 const gr=g.createLinearGradient(x-w/2,0,x+w/2,0);gr.addColorStop(0,'#bfb394');gr.addColorStop(.45,'#efe6cc');gr.addColorStop(1,'#a89c7d');g.fillStyle=gr;rr(g,x-w/2,top,w,hgt,10);g.fill();
 // حافة منصهرة وقطرة
 g.fillStyle='#f7efd8';g.beginPath();g.ellipse(x,top,w/2,w*.11,0,0,7);g.fill();g.fillStyle='rgba(255,190,90,'+(.55*I*(lit?1:0))+')';g.beginPath();g.ellipse(x,top,w*.34,w*.07,0,0,7);g.fill();
 g.fillStyle='#f3ead0';rr(g,x+w*.18,top,w*.12,hgt*.28+hsh(seed)*40,6);g.fill();
 g.strokeStyle='#1b1410';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x,top);g.lineTo(x+lean*10,top-w*.22);g.stroke();g.restore();
 if(lit&&I>.02)flame(x+lean*10,top-w*.2,w*1.5,lean,t,I,seed)}
const SIDE=[[-230,.9],[230,.9],[-430,.78],[430,.78]],XFER=[15.0,15.8,16.6,17.4];
function room(t,I){const gl=g.createRadialGradient(CX,900,60,CX,980,1200);gl.addColorStop(0,`rgba(70,46,24,${.55*I+.1})`);gl.addColorStop(.5,'rgba(18,14,16,1)');gl.addColorStop(1,'#07090c');g.fillStyle='#07090c';g.fillRect(-600,-600,2280,3200);g.fillStyle=gl;g.fillRect(-600,-600,2280,3200);
 // طاولة
 const tg=g.createLinearGradient(0,TBL,0,TBL+500);tg.addColorStop(0,'#2a1e16');tg.addColorStop(1,'#0e0a08');g.fillStyle=tg;g.fillRect(-600,TBL,2280,900);
 g.fillStyle=`rgba(255,184,74,${.09*I})`;g.beginPath();g.ellipse(CX,TBL+6,380,26,0,0,7);g.fill();
 // غبار ضوئي
 for(let i=0;i<30;i++){const x=hsh(i)*1080,y=1500-((t*(20+hsh(i+5)*30)+hsh(i+9)*1400)%1300),a=.07+.12*Math.abs(Math.sin(t+i));g.fillStyle=`rgba(255,220,150,${a*(.4+I)})`;g.beginPath();g.arc(x,y,1.5+hsh(i+2)*2.5,0,7);g.fill()}}
const WORDS=['قلق','تعب','خوف','انشغال','همّ'];
function windFX(t){if(t<.2||t>6.6)return;const gs=gust(t);
 for(let i=0;i<16;i++){const sp=900+hsh(i)*700,x=((t*sp+hsh(i+3)*2400)%2400)-500,y=520+hsh(i+8)*900;g.strokeStyle=`rgba(210,225,235,${(.05+.17*gs)*(.5+hsh(i+1))})`;g.lineWidth=2+hsh(i+4)*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+120+gs*140,y+8*Math.sin(t*5+i));g.stroke()}
 if(t>2.4){WORDS.forEach((w,i)=>{const a=2.5+i*.7,k=(t-a)/2.4;if(k<0||k>1)return;g.save();g.globalAlpha=Math.sin(Math.PI*k)*.55;g.fillStyle=INK;g.font='700 46px TJ';g.textAlign='center';g.fillText(w,-100+k*1300,640+i*85+Math.sin(t*3+i)*14);g.restore()})}}
function sparks(t){XFER.forEach((a,i)=>{const k=ENG.cl((t-a)/.55);if(k<=0||k>=1)return;const [dx,sc]=SIDE[i],x0=CX,y0=TBL-340-40,x1=CX+dx,y1=TBL-340*sc-40,x=ENG.lerp(x0,x1,ENG.sm(k)),y=ENG.lerp(y0,y1,k)-Math.sin(k*Math.PI)*130;g.save();g.globalCompositeOperation='lighter';const gr=g.createRadialGradient(x,y,0,x,y,40);gr.addColorStop(0,'rgba(255,230,160,.95)');gr.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=gr;g.fillRect(x-40,y-40,80,80);g.restore()})}
function world(t){const I=inten(t),gs=gust(t),lean=t<6.4?gs*.55:.04;
 const c=ENG.cam([[0,1.3,CX,1010],[2.3,1.45,CX,1020,'sine'],[6.4,1.95,CX,1030,'inout'],[14.4,1.95,CX,1030,'inout'],[17.4,.72,CX,1130,'inout']],t),h=ENG.handheld(t,1.2);
 g.save();g.translate(540,960);g.scale(c.s,c.s);g.translate(-(c.x+h[0]/c.s),-(c.y+h[1]/c.s));
 room(t,Math.max(I,.35));
 SIDE.forEach(([dx,sc],i)=>{const on=t>XFER[i]+.45,k=on?ENG.E.out(ENG.cl((t-XFER[i]-.45)/.7)):0;candle(CX+dx,TBL,120*sc,340*sc,t,k*(.9),.03,i+11,on)});
 candle(CX,TBL,120,340,t,I,lean,1,true);
 windFX(t);sparks(t);g.restore()}
const INKC=INK;
function verse(t,a,b){if(t<a||t>=b)return;const k=ENG.E.back(ENG.cl((t-a)/.5)),ko=ENG.cl((t-(b-.4))/.4);g.save();g.globalAlpha=Math.min(1,ENG.cl((t-a)/.4))*(1-ko);const y=1280;
 g.fillStyle='rgba(8,6,5,.74)';rr(g,60,y-215,960,430,40);g.fill();g.strokeStyle='rgba(242,193,74,.5)';g.lineWidth=3;g.stroke();
 g.save();rr(g,60,y-215,960,430,40);g.clip();const w=ENG.cl((t-a-.2)/1.3);g.beginPath();g.rect(1020-960*ENG.sm(w),y-215,960*ENG.sm(w)+2,440);g.clip();
 g.fillStyle=INK;g.font='400 88px SCH';g.textAlign='center';g.fillText('أَلَا بِذِكْرِ اللَّهِ',540,y-35);g.fillText('تَطْمَئِنُّ الْقُلُوبُ',540,y+85);g.restore();
 g.fillStyle=GOLD;g.font='700 36px TJ';g.textAlign='center';g.fillText('سورة الرعد · 28',540,y+180);g.restore()}
const PW=520,PH=PW*1688/780;
function phoneEnd(t){if(t<19.4||t>=24.4)return;const tin=t-19.4,k=spring(tin,.62,1.9);const x=lerp(540+760,540,k),rot=lerp(.07,0,k)+Math.sin(t*1.3)*.004;
 g.save();g.translate(x,520+PH*.5);g.rotate(rot);g.translate(0,-PH/2);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=60;g.shadowOffsetY=30;rr(g,-PW/2-10,-10,PW+20,PH+20,56);g.fillStyle='#050d0c';g.fill();g.shadowBlur=0;g.shadowOffsetY=0;g.strokeStyle='rgba(242,193,74,.4)';g.lineWidth=3;g.stroke();
 g.save();rr(g,-PW/2,0,PW,PH,46);g.clip();g.drawImage(SI.listen,-PW/2,0,PW,PH);
 const hk=ENG.cl((tin-.9)/.4);if(hk>0){const pu=.5+.5*Math.sin(t*5),kk=ENG.E.out(hk);g.strokeStyle=GOLD;g.lineWidth=7;g.shadowColor=GOLD;g.shadowBlur=18+14*pu;g.globalAlpha=kk;rr(g,-PW/2+.04*PW,.24*PH,.92*PW,.5*PH,24);g.stroke()}
 g.restore();g.restore()}
const TOP=[
 [.05,2.2,[[['تهبّ',WH],['الرياح…',GOLD]],[['والشمعة',WH],['صغيرة',WH]]],330,86],
 [2.6,6.3,[[['قلقٌ',WH],['وتعبٌ',WH],['وخوف',GOLD]]],330,76],
 [6.7,10.4,[[['ثم',WH],['قرأ',WH],['قولَ',WH],['الله',GOLD]]],330,76],
 [10.6,14.3,[[['الطمأنينة',GOLD],['ليست',WH],['غياب',WH],['الرياح',WH]],[['بل',WH],['قلبٌ',WH],['يذكر',GOLD]]],300,64],
 [14.7,19.2,[[['وشمعةٌ',WH],['ثابتة',GOLD],['تُشعل',WH],['غيرها',GOLD]]],300,66],
 [19.7,24.3,[[['كن',WH],['نورًا',GOLD]],[['ابدأ',WH],['بتلاوة',WH],['اليوم',GOLD]]],250,70]];
const CAP=[];
function render(t){
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1080,1920);g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#07090c';g.fillRect(0,0,1080,1920);
 if(t<24.4){world(t);
  // تعتيم خفيف خلف النص العلوي
  const tg=g.createLinearGradient(0,0,0,640);tg.addColorStop(0,'rgba(7,9,12,.7)');tg.addColorStop(1,'rgba(7,9,12,0)');g.fillStyle=tg;g.fillRect(0,0,1080,640);
  verse(t,6.9,14.3);phoneEnd(t)}
 for(const T of TOP)kt(t,T[0],T[1],T[2],T[3],T[4],'TJ',6);
 endc(t);
}
