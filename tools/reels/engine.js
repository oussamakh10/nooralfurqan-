// محرك مشاهد: كاميرا بمفاتيح، تقدّم المشهد، أدوات حركة. يُضمَّن بعد prefix.html وقبل scene.js.
const ENG=(()=>{const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sm=x=>x*x*(3-2*x),lerp=(a,b,k)=>a+(b-a)*k;
 const E={out:x=>1-Math.pow(1-x,3),inout:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,back:x=>{const c=1.70158;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},sine:x=>.5-.5*Math.cos(Math.PI*x)};
 // كاميرا: مفاتيح [t,scale,x,y,easeName]
 function cam(keys,t){let k0=keys[0],k1=keys[keys.length-1];if(t<=k0[0])return{s:k0[1],x:k0[2],y:k0[3]};if(t>=k1[0])return{s:k1[1],x:k1[2],y:k1[3]};
  for(let i=0;i<keys.length-1;i++)if(t>=keys[i][0]&&t<keys[i+1][0]){const a=keys[i],b=keys[i+1],u=(E[b[4]||'inout'])(cl((t-a[0])/(b[0]-a[0])));return{s:lerp(a[1],b[1],u),x:lerp(a[2],b[2],u),y:lerp(a[3],b[3],u)}}}
 // تقدّم لحظة: {p:0..1, in:دخول, out:خروج}
 const beat=(t,a,b,din=.35,dout=.25)=>({p:cl((t-a)/(b-a)),on:t>=a&&t<b,in:cl((t-a)/din),out:cl((t-(b-dout))/dout)});
 // اهتزاز كاميرا يدوي خفيف (حياة) — حتمي
 const handheld=(t,amp=1.2)=>[Math.sin(t*1.7)*amp+Math.sin(t*3.1)*amp*.4,Math.cos(t*1.3)*amp+Math.sin(t*2.3)*amp*.4];
 // أثر ضوء (حتمي) لتوهّج يتنفّس
 const breathe=(t,f=.35)=>.5+.5*Math.sin(t*2*Math.PI*f);
 return{E,cam,beat,handheld,breathe,cl,sm,lerp}})();

// ===== بطاقة الختام v2: مراحل متتابعة، فكرة واحدة في كل مرحلة، بلا شخصيات =====
// تتطلّب: g, rr, GOLD (من prefix). تُستدعى بدل endc(t) عند t >= 24.4
function endcard(t){if(t<24.4)return;const T=t-24.4,cl=ENG.cl,E=ENG.E,sm=ENG.sm;
 g.save();g.setTransform(1,0,0,1,0,0);g.textAlign='center';g.textBaseline='alphabetic';
 g.fillStyle=`rgba(5,12,20,${cl(T/.4)})`;g.fillRect(0,0,1080,1920);
 const gl=g.createRadialGradient(540,900,40,540,900,760);gl.addColorStop(0,`rgba(242,193,74,${.13*cl(T/1.2)})`);gl.addColorStop(1,'rgba(242,193,74,0)');g.fillStyle=gl;g.fillRect(0,0,1080,1920);
 // أ) الاسم + السطر + الشعار اللفظي
 const ka=E.back(cl((T-.15)/.7)),mv=sm(cl((T-2.1)/.7)),ny=900-mv*170,ns=(.85+.15*Math.min(1,ka))*(1-.14*mv);
 g.save();g.globalAlpha=Math.min(1,ka)*(1-.18*mv);g.translate(540,ny);g.scale(ns,ns);g.shadowColor='rgba(242,193,74,.55)';g.shadowBlur=36;g.fillStyle=GOLD;g.font='800 132px TJ';g.fillText('نور الفرقان',0,0);g.shadowBlur=0;
 const lw=300*sm(cl((T-.9)/.6));g.fillStyle='rgba(242,193,74,.7)';g.fillRect(-lw/2,28,lw,5);
 g.globalAlpha=cl((T-1.1)/.6)*(1-.35*mv);g.fillStyle='#F4EBD0';g.font='600 46px TJ';g.fillText('تعلّم دينك بخطوات صغيرة',0,118);g.restore();
 // ب) الدعوة للتجربة
 const kb=E.back(cl((T-2.3)/.6));if(kb>0){const pu=1+.012*Math.sin(T*5);g.save();g.translate(540,1010);g.scale(Math.min(1,kb)*pu,Math.min(1,kb)*pu);g.globalAlpha=Math.min(1,kb);
  g.shadowColor='rgba(242,193,74,.45)';g.shadowBlur=34;const pg=g.createLinearGradient(0,-70,0,70);pg.addColorStop(0,'#ffd873');pg.addColorStop(1,'#e8a93a');g.fillStyle=pg;rr(g,-350,-72,700,144,72);g.fill();g.shadowBlur=0;
  g.fillStyle='#1a1622';g.font='800 58px TJ';g.fillText('جرّب الموقع الآن',0,4);g.font='600 34px TJ';g.fillText('الرابط في البايو',0,48);g.restore()}
 // ج) ملاحظة التطوير (خافتة) + دعوة للتعليق
 const kc=cl((T-3.9)/.6);if(kc>0){g.save();g.globalAlpha=.8*kc;g.translate(0,(1-kc)*16);g.fillStyle='#F4EBD0';g.font='600 38px TJ';g.fillText('التطبيق ما زال قيد التطوير',540,1220);g.fillStyle='rgba(244,235,208,.7)';g.font='500 34px TJ';g.fillText('عندك فكرة؟ اكتبها في التعليقات',540,1275);g.restore()}
 g.restore()}
