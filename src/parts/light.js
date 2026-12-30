/* المظهر الفاتح: طبقات الصفحات صُمّمت داكنة، فنولّد منها نسخة فاتحة عند اختيار «فاتح» (أو «بعد المغرب» نهارًا) */
(function(){
  const PRE='html[data-theme="light"]';
  let el=null,timer=0;const cache=new WeakMap();
  function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;let h=0,s=0;
    if(d){s=d/(1-Math.abs(2*l-1));h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}return [h,s,l]}
  const out=(h,s,l,a)=>'hsla('+Math.round(h)+','+Math.round(s*100)+'%,'+Math.round(l*100)+'%,'+(+a.toFixed(2))+')';
  function map(c,role){
    let r,g,b,a=1;
    if(c[0]==='#'){let x=c.slice(1);if(x.length<6)x=x.split('').map(q=>q+q).join('');r=parseInt(x.slice(0,2),16);g=parseInt(x.slice(2,4),16);b=parseInt(x.slice(4,6),16);if(x.length===8)a=parseInt(x.slice(6),16)/255}
    else if(c==='white'){r=g=b=255}else if(c==='black'){r=g=b=0}
    else{const n=c.match(/[\d.]+/g);if(!n||n.length<3)return c;r=+n[0];g=+n[1];b=+n[2];if(n[3]!==undefined)a=+n[3]}
    if(a===0)return c;
    const [h,s,l]=rgb2hsl(r,g,b),gold=h>30&&h<58&&s>.5;
    if(role==='bg'){
      if(l>.95&&a<.5)return out(150,.55,.2,a*.6);
      if(l<.45){if(l<.08&&s<.25&&a<.85)return c;return out(h,Math.min(s,.4),Math.min(.98,.9+l*.22),a)}
      return c}
    if(role==='fg'){if(gold&&l>.84)return out(155,.45,.12,a);if(gold&&l>.4)return out(h,.85,.24,a);if(l>.55)return out(h,Math.min(s,.5),.15+(1-l)*.45,a);return c}
    if(role==='line'){if(l<.45)return out(h,Math.min(s,.35),.58,a);if(l>.95)return out(150,.35,.34,Math.min(a,.8));if(gold)return out(h,.8,.38,Math.max(a,.85));if(l>.7)return out(h,Math.min(s,.35),.45,a);return c}
    if(role==='shadow'){return l<.3?out(h,s,.25,a*.3):c}
    return c;
  }
  const COL=/#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|\bwhite\b(?!-)|\bblack\b(?!-)/g;
  function role(p){
    if(p[0]==='-'&&p[1]==='-'){if(/^--(bg|surface|card|soft|tint|bar|arch|page)/.test(p)||p==='--accent-soft')return 'bg';
      if(/^--(fg|muted|mut|ink|barfg|accent-t|gold-t)/.test(p))return 'fg';if(/^--line/.test(p))return 'line';return ''}
    if(/^background/.test(p))return 'bg';
    if(p==='color'||p==='-webkit-text-fill-color')return 'fg';
    if(/shadow/.test(p))return 'shadow';
    if(/^(border|outline)/.test(p))return /radius|width|style|spacing|collapse|offset/.test(p)?'':'line';
    return '';
  }
  function split(t,ch){const a=[];let d=0,q='',s=0;for(let i=0;i<t.length;i++){const c=t[i];
    if(q){if(c===q&&t[i-1]!=='\\')q=''}else if(c==='"'||c==="'")q=c;else if(c==='('||c==='[')d++;else if(c===')'||c===']')d--;else if(c===ch&&!d){a.push(t.slice(s,i));s=i+1}}
    a.push(t.slice(s));return a}
  function scope(sel){return split(sel,',').map(function(x){x=x.trim();
    if(/^html(?![\w-])/.test(x))return PRE+x.slice(4);
    if(/^:root(?![\w-])/.test(x))return PRE+x.slice(5);
    return PRE+' '+x}).join(',')}
  function walk(rules,buf){
    for(const r of rules){
      if(r.media){if(!/print|prefers-color-scheme/.test(r.media.mediaText)){const sub=[];walk(r.cssRules,sub);if(sub.length)buf.push('@media '+r.media.mediaText+'{'+sub.join('')+'}')}continue}
      if(!r.selectorText||r.selectorText.indexOf('data-theme')>=0||/\.fx52/.test(r.selectorText))continue; /* شاشة بداية الدرس تبقى داكنة */
      const keep=[];
      for(const d of split(r.style.cssText,';')){
        const i=d.indexOf(':');if(i<0)continue;const p=d.slice(0,i).trim(),ro=role(p);if(!ro)continue;
        let v=d.slice(i+1).trim();
        if(v.indexOf('url(')<0){
          if(ro==='fg')v=v.replace(/var\(--(gold2?|accent)\)/g,'#7A5A0A');
          v=v.replace(COL,function(c){return map(c,ro)});
        }
        keep.push(p+':'+v);
      }
      if(keep.length)buf.push(scope(r.selectorText)+'{'+keep.join(';')+'}');
    }
  }
  function build(){
    if(document.documentElement.getAttribute('data-theme')!=='light')return;
    const buf=[];
    for(const s of document.styleSheets){if(s.ownerNode===el||(s.ownerNode&&s.ownerNode.hasAttribute&&s.ownerNode.hasAttribute('data-nolight')))continue;try{
      /* نعيد استعمال نتيجة كل ورقة أنماط لم تتغير */
      const k=(s.ownerNode&&s.ownerNode.textContent||'');let c=cache.get(s);
      if(!c||c.k!==k){const b=[];walk(s.cssRules,b);c={k:k,v:b.join('\n')};cache.set(s,c)}
      buf.push(c.v)}catch(e){}}
    if(!el){el=document.createElement('style');el.id='lightmode'}
    const css=buf.join('\n')+
      PRE+','+PRE+' body{color-scheme:light}'+PRE+'{background:#EEF4EC!important}'+
      PRE+'.h62 #page .h62 .h-bar{background:rgba(20,70,55,.2)}'+PRE+'.h62 #page .h62 .h-bar i{background:#14594A}'+
      PRE+'.h62 #page .h62 .h-play{background:#14594A;color:#FFF3C4}'+
      PRE+'.h62 #page .h62 .hmt i{background:#CFE6D6!important;color:#14573F!important}'+
      PRE+'.h62 #page .h62 .h-week i{background:rgba(20,70,55,.16)}'+PRE+'.h62 #page .h62 .h-week .on i{background:#D9A521}'+
      PRE+'.lp53 #page .ln-ring .s0{fill:#FBF1D2}';
    if(el.textContent!==css)el.textContent=css;
    if(el.parentNode!==document.head||document.head.lastElementChild!==el)document.head.appendChild(el);
  }
  function later(){clearTimeout(timer);timer=setTimeout(build,60)}
  new MutationObserver(function(){build()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  new MutationObserver(function(m){if(m.some(x=>[...x.addedNodes].some(n=>n.nodeName==='STYLE'&&n!==el)))later()}).observe(document.documentElement,{childList:true,subtree:true});
  build();
  document.addEventListener('DOMContentLoaded',build);
  setTimeout(build,1500);
})();
