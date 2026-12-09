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
