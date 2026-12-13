/* ===== system40: أيقونات بدل الإيموجي (النص محفوظ داخل الوسم) ===== */
(function(){
  if(window.__nfS40)return;window.__nfS40=1;
  var st='stroke-linecap="round" stroke-linejoin="round"';
  function F(c,d){return '<path fill="'+c+'" d="'+d+'"/>'}
  function K(c,d,w){return '<path fill="none" stroke="'+c+'" stroke-width="'+(w||2)+'" '+st+' d="'+d+'"/>'}
  function C(c,x,y,r){return '<circle fill="'+c+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>'}
  var HEART='M12 21C5 15.500 2 12.200 2 8.500A5 5 0 0 1 7 3.500c2 0 3.800 1 5 2.800 1.200-1.800 3-2.800 5-2.800a5 5 0 0 1 5 5c0 3.700-3 7-10 12.500z';
  var STAR='M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.400 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z';
  var FACE=C('#F5C242',12,12,10)+C('#5A3E12',8.500,10,1.300)+C('#5A3E12',15.500,10,1.300)+K('#5A3E12','M7.500 14c1 2.200 2.600 3 4.500 3s3.500-.8 4.500-3',1.800);
  var I={
   '🔥':F('#F2893A','M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-2.500 1.200-4 2.500-5.200.3 1.400 1 2.200 1.800 2.600C10 8 10.500 4.500 12 2z')+F('#FFD166','M12 12c.8 1.400 2.500 2.200 2.500 4a2.500 2.500 0 0 1-5 0c0-1.200.8-2 1.200-2.800.4.600.8.900 1.300.9z'),
   '🌙':F('#E6C473','M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z'),
   '🌅':F('#F2A65A','M3 17a9 9 0 0 1 18 0z')+K('#C97A2E','M2 20h20M12 4v3M5 8l2 2M19 8l-2 2'),
   '🌇':F('#E0795A','M3 17a9 9 0 0 1 18 0z')+K('#8A4A3A','M2 20h20M12 4v3M5 8l2 2M19 8l-2 2'),
   '☀':C('#F5C242',12,12,4.500)+K('#F5C242','M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'),
   '🎯':C('#D9604C',12,12,10)+C('#fff',12,12,6.500)+C('#D9604C',12,12,3.500)+C('#fff',12,12,1.200),
   '📖':F('#2A7F73','M3 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H3z')+F('#4DB0A0','M21 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z'),
   '📚':F('#B5603A','M4 3h5v18H4z')+F('#2A7F73','M10 5h5v16h-5z')+F('#BF9334','M16 4.500l4.500 1.300-4 15-4.500-1.300z'),
   '🌟':F('#F5C242',STAR),'⭐':F('#F5C242',STAR),'✨':F('#F5C242','M12 2l1.800 6.200L20 10l-6.200 1.800L12 18l-1.800-6.200L4 10l6.200-1.800z')+F('#FFE08A','M19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8z'),
   '🌿':F('#4FA36A','M20 4C9 4 4 9 4 16c0 1.500.4 2.800 1 4 1-2.500 3-4.500 6-6-2.500 2-4 4-4.800 6.500C16 20.500 20 15 20 4z'),
   '🌴':F('#7A5A3A','M11 10h2v11h-2z')+F('#4FA36A','M12 10C9 5 5 5 3 7c3 0 5 1 9 3zM12 10c3-5 7-5 9-3-3 0-5 1-9 3zM12 10c0-4 2-7 5-8-1 3-2 5-5 8zM12 10C12 6 10 3 7 2c1 3 2 5 5 8z'),
   '🪶':F('#5B7FB0','M20 3C10 3 5 9 5 16l-2 5 5-2c7 0 12-5 12-16z')+K('#fff','M6 18L17 7',1.500),
   '😄':FACE,'😊':FACE,
   '🎓':F('#3E5C76','M12 4L1 9.500l11 5.500 9-4.500V17h2V9.500z')+F('#5B7FB0','M5 13v4c0 1.500 3 3 7 3s7-1.500 7-3v-4l-7 3.500z'),
   '🦜':F('#4FA36A','M15 3c-4 0-7 3-7 7v2c-2 1-3 3-3 5 0 2 2 4 5 4h5c4 0 6-3 6-7 0-6-2-11-6-11z')+C('#fff',14,8,1.800)+C('#222',14.300,8,.8)+F('#F2893A','M19 8l3 1.500-3 2z'),
   '⚡':F('#F5C242','M13 2L4 14h7l-1 8 9-12h-7z'),
   '🔊':F('#5B7FB0','M3 9h4l5-4v14l-5-4H3z')+K('#5B7FB0','M16 8.500a5 5 0 0 1 0 7M18.500 6a8.500 8.500 0 0 1 0 12'),
   '🤍':F('#fff',HEART)+K('#B9AFA8',HEART,1.300),'💚':F('#3FB68B',HEART),'💛':F('#F5C242',HEART),'❤':F('#E5484D',HEART),'♥':F('#E5484D',HEART),
   '✅':C('#3FB68B',12,12,10)+K('#fff','M7.500 12.500l3 3 6-7',2.400),
   '❄':K('#7FC4E8','M12 2v20M3.300 7l17.400 10M3.300 17L20.700 7M9 3.500l3 2.500 3-2.500M9 20.500l3-2.500 3 2.500',2),
   '🎁':F('#D9604C','M3 10h18v11H3z')+F('#F2A65A','M2 7h20v4H2z')+F('#F5C242','M11 7h2v14h-2z')+K('#F5C242','M12 7C10 3 6 3.500 7 6c.5 1.200 3 1 5 1zM12 7c2-4 6-3.500 5-1-.5 1.200-3 1-5 1z',1.600),
   '💡':F('#F5C242','M12 2a7 7 0 0 0-4 12.700V17h8v-2.300A7 7 0 0 0 12 2z')+F('#8A7F78','M9 18h6v1.500a2.500 2.500 0 0 1-6 0z'),
   '📿':K('#B5835A','M12 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16z',4)+C('#8A5A3A',12,21,2),
   '🕌':F('#2A7F73','M12 3c3 2 5 4 5 7H7c0-3 2-5 5-7z')+F('#4DB0A0','M5 11h14v10H5z')+F('#2A7F73','M10 21v-4a2 2 0 0 1 4 0v4z'),
   '🔁':K('#2A7F73','M4 12V9a3 3 0 0 1 3-3h11M18 6l-3-3M18 6l-3 3M20 12v3a3 3 0 0 1-3 3H6M6 18l3 3M6 18l3-3',2.200),
   '🧭':C('#fff',12,12,10)+K('#5B7FB0','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',2)+F('#D9604C','M16 8l-2.500 5.500L8 16l2.500-5.500z'),
   '🔒':F('#8A7F78','M5 11h14v10H5z')+K('#8A7F78','M8 11V8a4 4 0 0 1 8 0v3',2.200),
   '⏱':K('#5B7FB0','M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.500 2M9 2h6',2.200),
   '🤲':F('#C9936A','M3 11c0 5 4 9 9 9s9-4 9-9c-2 1-4 2-9 2s-7-1-9-2z')+F('#E0B088','M3 8c3 1 6 1.500 9 1.500S18 9 21 8c-1 5-5 8-9 8s-8-3-9-8z'),
   '📤':K('#2A7F73','M12 15V3M8 7l4-4 4 4M4 14v6h16v-6',2.200),
   '⬇':K('#2A7F73','M12 3v13M7 12l5 5 5-5M4 21h16',2.200),
   '⚙':K('#8A7F78','M12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',2),
   '🤝':K('#C9936A','M2 12l5-4 5 2 5-2 5 4-8 7-3-2-3 2z',2.200),
   '👂':K('#C9936A','M8 21c2 0 3-1.500 3-3 0-2 3-2.500 3-6a5.500 5.500 0 0 0-11 0',2.400),
   '🎮':F('#5B6B9A','M6 8h12a4 4 0 0 1 4 4l-1 5a2.500 2.500 0 0 1-4.500 1L15 16H9l-1.500 2A2.500 2.500 0 0 1 3 17l-1-5a4 4 0 0 1 4-4z')+K('#fff','M8 11v3M6.500 12.500h3',1.800)+C('#F5C242',16,11,1.100)+C('#D9604C',18,13,1.100),
   '🎧':K('#5B7FB0','M4 15v-3a8 8 0 0 1 16 0v3',2.400)+F('#5B7FB0','M3 14h4v7H4a1 1 0 0 1-1-1zM17 14h4v6a1 1 0 0 1-1 1h-3z'),
   '🛍':F('#BF9334','M5 8h14l-1 13H6z')+K('#8A6A1F','M9 8V6a3 3 0 0 1 6 0v2',2),
   '🎲':F('#D9604C','M4 4h16v16H4z')+C('#fff',8.500,8.500,1.500)+C('#fff',15.500,8.500,1.500)+C('#fff',12,12,1.500)+C('#fff',8.500,15.500,1.500)+C('#fff',15.500,15.500,1.500),
   '🐜':C('#6B5148',6,14,3.500)+C('#6B5148',13,13,3)+C('#6B5148',19,11,2.500)+K('#6B5148','M5 9L3 6M12 9l1-3M19 7l2-2M7 18l-2 3M14 17l1 3',1.600),
   '🎙':F('#5B7FB0','M9 3h6v10a3 3 0 0 1-6 0z')+K('#5B7FB0','M5 11a7 7 0 0 0 14 0M12 18v3',2),
   '👥':C('#5B7FB0',9,8,3.500)+C('#8FA8CC',17,9,2.800)+F('#5B7FB0','M2 20c0-4 3-6 7-6s7 2 7 6z')+F('#8FA8CC','M16 14c3 0 6 1.500 6 5h-5c0-2-.5-3.500-1-5z'),
   '📜':F('#E8D9A8','M6 3h13v15a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-1h3z')+K('#8A6A1F','M10 8h6M10 12h6',1.800),
   '⚖':K('#8A7F78','M12 3v18M6 21h12M4 7h16M4 7l-2 7a3 3 0 0 0 6 0zM20 7l-2 7a3 3 0 0 0 6 0z',2),
   '🔤':K('#2A7F73','M4 18L8 6l4 12M5.500 14h5M15 8h5M15 13h5M15 18h5',2.200),
   '✍':K('#B5603A','M4 20l1-4L17 4l3 3L8 19zM14 7l3 3',2.200),
   '🔢':K('#5B7FB0','M6 4v8M6 4L4 6M12 8a2 2 0 1 1 4 0c0 2-4 3-4 6h4M4 20h16',2.200),
   '🔕':F('#8A7F78','M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z')+K('#D9604C','M3 3l18 18',2.400),
   '🔔':F('#C9951A','M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6z')+F('#8A6410','M10 19h4a2 2 0 0 1-4 0z'),
   '🔍':K('#8A7F78','M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5',2.400),
   '👑':F('#F5C242','M3 8l4 4 5-7 5 7 4-4-2 11H5z'),
   '🎩':F('#3A3A3A','M6 3h12v11H6zM2 16h20v3H2z')+F('#D9604C','M6 11h12v3H6z'),
   '👓':K('#3A3A3A','M3 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0zM13 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0zM11 12h2',2.200),
   '🧢':F('#5B7FB0','M4 15a8 8 0 0 1 16 0z')+F('#3E5C76','M2 15h14l-1 3H3z'),
   '🧕':F('#8E6FB8','M12 3c-5 0-7 4-7 8 0 5 3 9 7 10 4-1 7-5 7-10 0-4-2-8-7-8z')+F('#F2D0A9','M12 8c-3 0-4 2-4 4 0 3 2 5 4 5s4-2 4-5c0-2-1-4-4-4z')
  };
  var keys=Object.keys(I),RE=new RegExp('('+keys.map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('|')+')\\uFE0F?','g');
  var URL={};
  function url(k){return URL[k]||(URL[k]='url("data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'+I[k]+'</svg>')+'")')}
  var s=document.createElement('style');s.id='s40css';
  s.textContent='.ei{display:inline-block;width:1.15em;height:1.15em;font-size:0!important;line-height:0;vertical-align:-.2em;background-repeat:no-repeat;background-position:center;background-size:contain;overflow:hidden}';
  document.head.appendChild(s);
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,OPTION:1,TITLE:1,INPUT:1,NOSCRIPT:1};
  function doText(n){
    var p=n.parentNode;if(!p||SKIP[p.nodeName]||(p.classList&&p.classList.contains('ei'))||(p.closest&&p.closest('svg,[contenteditable],[data-noei]')))return;
    var t=n.nodeValue;if(!t)return;RE.lastIndex=0;if(!RE.test(t))return;
    RE.lastIndex=0;var fr=document.createDocumentFragment(),last=0,m;
    while((m=RE.exec(t))){
      if(m.index>last)fr.appendChild(document.createTextNode(t.slice(last,m.index)));
      var sp=document.createElement('span');sp.className='ei';sp.setAttribute('aria-hidden','true');sp.style.backgroundImage=url(m[1]);sp.textContent=m[0];fr.appendChild(sp);last=m.index+m[0].length;
    }
    if(last<t.length)fr.appendChild(document.createTextNode(t.slice(last)));
    p.replaceChild(fr,n);
  }
  function walk(root){
    if(!root)return;
    if(root.nodeType===3){doText(root);return}
    if(root.nodeType!==1||SKIP[root.nodeName]||root.nodeName==='svg')return;
    var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),a=[],x;
    while((x=tw.nextNode()))a.push(x);
    a.forEach(doText);
  }
  var q=[],busy=0;
  function flush(){busy=0;var l=q;q=[];l.forEach(function(n){if(n.isConnected)walk(n)})}
  var mo=new MutationObserver(function(ms){
    ms.forEach(function(m){if(m.type==='characterData')q.push(m.target);else m.addedNodes.forEach(function(n){q.push(n)})});
    if(!busy){busy=1;requestAnimationFrame(flush)}
  });
  function start(){walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
