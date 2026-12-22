/* ===== APP PHONE MOCK with real screenshots (assets/app/*.png). 
   phone(t,{cx,cy,w,h, in:0, vis:[[t,v]...], screens:[[a,b,'home'],...], taps:[[t,x,y]...], hl:[[a,b,x,y,w,h]...]})
   x,y of taps/hl are relative to the phone centre. Aspect of screenshots = 1:2 -> keep h=2w. ===== */
function phone(t,o){const cx=o.cx||610,cy=o.cy||960,PW=o.w||380,PH=o.h||760;let vis=o.vis?kf(t,o.vis):1;if(vis<=.001)return;
 // --- دخول: يصعد من الأسفل بنابض ناعم + ميلان بسيط يستقر + هالة تتسع + لمعة تمر على الزجاج ---
 let z=1,rot=0,dy=(1-vis)*220,k=1;const IN=o.in;
 if(IN!=null&&t<IN+1.6){k=spring(t-IN+.05,.7,1.5);const ks=Math.min(1,Math.max(0,k));z=.86+.14*k;rot=(1-Math.min(1,k))*-.10;dy+=(1-k)*420}
 dy+=Math.sin(t*1.2)*6;rot+=Math.sin(t*.9)*.006;
 g.save();g.globalAlpha=vis;g.translate(cx,cy+dy);g.rotate(rot);g.scale(z,z);
 // هالة دخول
 if(IN!=null&&t>=IN&&t<IN+1.1){const u=(t-IN)/1.1;g.save();g.globalAlpha=vis*(1-u)*.6;g.strokeStyle=o.glow||'rgba(125,255,176,.9)';g.lineWidth=10*(1-u)+2;rr(g,-PW/2-14-u*120,-PH/2-14-u*120,PW+28+u*240,PH+28+u*240,60+u*80);g.stroke();g.restore()}
 // ظل أرضي ناعم
 g.save();g.globalAlpha=vis*.45;g.fillStyle='rgba(0,0,0,.9)';g.filter='blur(26px)';g.beginPath();g.ellipse(0,PH/2+46,PW*.46,22,0,0,7);g.fill();g.filter='none';g.restore();
 // الجسم: إطار معدني رفيع
 const R=Math.min(60,PW*.2),B=Math.max(9,PW*.04);
 g.save();g.shadowColor=o.glow||'rgba(125,255,176,.35)';g.shadowBlur=34;
 const fr=g.createLinearGradient(-PW/2,-PH/2,PW/2,PH/2);fr.addColorStop(0,'#5b636d');fr.addColorStop(.35,'#1b1f25');fr.addColorStop(.7,'#0c0e12');fr.addColorStop(1,'#4a525c');
 g.fillStyle=fr;rr(g,-PW/2-B,-PH/2-B,PW+2*B,PH+2*B,R+B*.6);g.fill();g.restore();
 g.fillStyle='#050607';rr(g,-PW/2-B+3,-PH/2-B+3,PW+2*B-6,PH+2*B-6,R+B*.4);g.fill();
 // أزرار جانبية
 g.fillStyle='#2b3037';rr(g,PW/2+B-1,-PH*.22,5,PH*.12,2);g.fill();rr(g,-PW/2-B-4,-PH*.26,5,PH*.07,2);g.fill();rr(g,-PW/2-B-4,-PH*.16,5,PH*.07,2);g.fill();
 // الشاشة
 g.save();rr(g,-PW/2,-PH/2,PW,PH,R*.78);g.clip();g.fillStyle='#08130f';g.fillRect(-PW/2,-PH/2,PW,PH);
 // تقريب داخل الشاشة (z) نحو نقطة (x,y) من 0..1
 let zz=1,zx=0,zy=0;if(o.zoom){zz=kf(t,o.zoom.map(c=>[c[0],c[1].z||1,c[2]||'eio']));const fx=kf(t,o.zoom.map(c=>[c[0],c[1].x!=null?c[1].x:.5,c[2]||'eio'])),fy=kf(t,o.zoom.map(c=>[c[0],c[1].y!=null?c[1].y:.5,c[2]||'eio']));zx=(fx-.5)*PW;zy=(fy-.5)*PH}
 g.save();if(zz!==1){g.translate(zx,zy);g.scale(zz,zz);g.translate(-zx,-zy)}
 const f=.3;for(const s of o.screens||[]){let a=0;if(t>=s[0]&&t<s[1])a=1;if(t>=s[0]-f&&t<s[0])a=Math.max(a,(t-(s[0]-f))/f);if(t>=s[1]&&t<s[1]+f)a=Math.max(a,1-(t-s[1])/f);const im=IM[s[2]];if(a>0&&im){const sc=PW/im.width,hh=im.height*sc,e=eo(Math.min(1,Math.max(0,a)));g.globalAlpha=vis*e;
   const inn=t<s[0]?(1-e)*18:0;g.drawImage(im,-PW/2,-PH/2+inn,PW,hh)}}
 g.globalAlpha=vis;
 for(const kk of o.taps||[]){const u=(t-kk[0])/.6;if(u<0||u>1)continue;g.strokeStyle=`rgba(255,255,255,${.85*(1-u)})`;g.lineWidth=6;g.beginPath();g.arc(kk[1],kk[2],10+eo(u)*(PW*.18),0,7);g.stroke();g.fillStyle=`rgba(125,255,176,${.45*(1-u)})`;g.beginPath();g.arc(kk[1],kk[2],PW*.05*(1-u*.4),0,7);g.fill()}
 for(const h of o.hl||[]){if(t<h[0]||t>=h[1])continue;const kq=.5+.5*Math.sin(t*5),ap=Math.min(1,(t-h[0])/.25);g.globalAlpha=vis*ap;g.strokeStyle=`rgba(242,193,74,${.55+.4*kq})`;g.lineWidth=5;g.shadowColor=GOLD;g.shadowBlur=14;rr(g,h[2]-4*(1-ap),h[3]-4*(1-ap),h[4]+8*(1-ap),h[5]+8*(1-ap),18);g.stroke();g.shadowBlur=0}
 g.restore();
 // زجاج: انعكاس خفيف ثابت + لمعة عند الدخول
 g.globalAlpha=vis*.07;const gl=g.createLinearGradient(-PW/2,-PH/2,PW/2,PH*.1);gl.addColorStop(0,'#fff');gl.addColorStop(.45,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(-PW/2,-PH/2,PW,PH);
 if(IN!=null&&t>=IN+.35&&t<IN+1.25){const u=(t-IN-.35)/.9,xx=-PW*.9+u*PW*2.0;g.globalAlpha=vis*.22*Math.sin(u*Math.PI);g.fillStyle='#fff';g.save();g.rotate(.5);g.fillRect(xx-30,-PH,60,PH*2);g.restore()}
 g.globalAlpha=vis;
 g.restore();g.restore()}
// pointing arrow (bobbing) e.g. «الرابط في البايو»
function arrowUp(t,a,b,x,y,label){if(t<a||t>=b)return;const k=cl((t-a)/.4),al=Math.min(1,k)*(1-cl((t-(b-.3))/.3)),bo=Math.sin(t*6)*14;g.save();g.globalAlpha=al;g.translate(x,y+bo);g.fillStyle=GOLD;g.shadowColor=GOLD;g.shadowBlur=26;g.beginPath();g.moveTo(0,-90);g.lineTo(80,10);g.lineTo(32,10);g.lineTo(32,90);g.lineTo(-32,90);g.lineTo(-32,10);g.lineTo(-80,10);g.closePath();g.fill();g.restore();
 if(label)pill(t,a,b,label,x,y+150+bo*.3,GOLD,46,'rgba(30,22,6,.94)','#fff3d0')}
