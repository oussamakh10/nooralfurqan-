/* 14: رسوم قصص الأنبياء — مشاهد مرسومة (طبيعة وأشياء فقط، دون تصوير الأنبياء ولا الملائكة) تُدرج في قارئ القصص.
   كل قصة لها ثلاثة مشاهد تتدرّج مع صفحاتها. الرسوم تقريبية للتوضيح وتحتاج مراجعة شرعية قبل الإطلاق. */
(function(){
  var SKY={day:['#6DB7E4','#FCEFCB'],dusk:['#4A3F8C','#F3A57B'],night:['#09192C','#2A5676'],dawn:['#F2B47C','#CDE7E1'],storm:['#2D3D48','#7E94A0'],warm:['#EED3A0','#C08E52']};
  var STP=[[24,18,3.5],[58,44,2.5],[96,16,3],[132,38,2],[176,14,3.5],[214,36,2.5],[252,18,3],[290,42,2.5],[304,12,2],[40,72,2],[270,74,2],[150,60,2]];
  function T(x,y,s,i){return (y>=100?'<ellipse cx="'+x+'" cy="'+(y+1)+'" rx="'+(22*s)+'" ry="'+(4*s)+'" fill="#000" opacity=".12"/>':'')+'<g transform="translate('+x+' '+y+') scale('+s+')">'+i+'</g>'}
  function lt(c,p){var n=parseInt(c.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;r=Math.round(r+(255-r)*p);g=Math.round(g+(255-g)*p);b=Math.round(b+(255-b)*p);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
  var SGN=0;
  function sun(x,y,r,c){c=c||'#F7C948';var g='sgl'+(++SGN);return '<defs><radialGradient id="'+g+'"><stop offset="0" stop-color="'+c+'" stop-opacity=".6"/><stop offset=".45" stop-color="'+c+'" stop-opacity=".22"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient></defs><circle cx="'+x+'" cy="'+y+'" r="'+(r*4.6)+'" fill="url(#'+g+')"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+lt(c,.15)+'"/><circle cx="'+(x-r*.28)+'" cy="'+(y-r*.3)+'" r="'+(r*.5)+'" fill="#fff" opacity=".4"/>'}
  function moon(x,y,r){return '<path transform="translate('+x+' '+y+') rotate(-20)" d="M0 '+(-r)+'A'+r+' '+r+' 0 0 0 0 '+r+'A'+(r*1.35)+' '+(r*1.35)+' 0 0 1 0 '+(-r)+'Z" fill="#F7E7A8"/>'}
  function star(x,y,s,c){var k=s*.3;return '<path class="tw" d="M'+x+' '+(y-s)+'L'+(x+k)+' '+(y-k)+'L'+(x+s)+' '+y+'L'+(x+k)+' '+(y+k)+'L'+x+' '+(y+s)+'L'+(x-k)+' '+(y+k)+'L'+(x-s)+' '+y+'L'+(x-k)+' '+(y-k)+'Z" fill="'+(c||'#FFF3B0')+'"/>'}
  function stars(n){var h='';for(var i=0;i<(n||STP.length);i++)h+=star(STP[i][0],STP[i][1],STP[i][2]);return h}
  function cloud(x,y,s,c){return '<g transform="translate('+x+' '+y+') scale('+s+')"><g class="dr" fill="'+(c||'#fff')+'" opacity=".95"><ellipse rx="26" ry="9"/><ellipse cx="-14" cy="-6" rx="13" ry="9"/><ellipse cx="8" cy="-10" rx="15" ry="11"/></g></g>'}
  var DGN=0;
  function dunes(y,a,b){var g='dg'+(++DGN),r1='M0 '+(y+10)+'Q60 '+(y-14)+' 130 '+(y+6)+'T260 '+(y-4)+'T340 '+(y+8),r2='M0 '+(y+32)+'Q80 '+(y+8)+' 170 '+(y+28)+'T340 '+(y+22);return '<defs><linearGradient id="'+g+'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+lt(a,.18)+'"/><stop offset="1" stop-color="'+dk(a,.14)+'"/></linearGradient><linearGradient id="'+g+'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+lt(b,.1)+'"/><stop offset="1" stop-color="'+dk(b,.26)+'"/></linearGradient></defs><path d="M0 '+(y-14)+'Q60 '+(y-34)+' 140 '+(y-18)+'T340 '+(y-24)+'V180H0Z" fill="'+lt(a,.6)+'" opacity=".55"/><path d="M0 '+(y-4)+'Q70 '+(y-26)+' 150 '+(y-8)+'T340 '+(y-12)+'V180H0Z" fill="'+lt(a,.4)+'"/><path d="'+r1+'V180H0Z" fill="url(#'+g+'a)"/><path d="'+r1+'" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.6"/><path d="'+r2+'V180H0Z" fill="url(#'+g+'b)"/><path d="'+r2+'" fill="none" stroke="#fff" stroke-opacity=".26" stroke-width="1.6"/><path d="M0 '+(y+52)+'Q100 '+(y+38)+' 340 '+(y+48)+'V180H0Z" fill="#000" opacity=".08"/>'}
  function mount(x,w,h,c,gy,cap){gy=gy||140;return '<path d="M'+(x-w/2)+' '+gy+'L'+x+' '+(gy-h)+'L'+(x+w/2)+' '+gy+'Z" fill="'+c+'"/><path d="M'+x+' '+(gy-h)+'L'+(x+w/2)+' '+gy+'L'+(x+w*.1)+' '+gy+'Z" fill="#000" opacity=".12"/>'+(cap?'<path d="M'+(x-w*.11)+' '+(gy-h*.78)+'L'+x+' '+(gy-h)+'L'+(x+w*.11)+' '+(gy-h*.78)+'L'+x+' '+(gy-h*.7)+'Z" fill="#fff" opacity=".9"/>':'')}
  function sea(y,a,b){return '<rect y="'+y+'" width="320" height="'+(180-y)+'" fill="'+a+'"/><path class="wv" d="M-20 '+(y+8)+'q20 -9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V180H-20Z" fill="'+b+'" opacity=".55"/><path class="wv2" d="M-20 '+(y+30)+'q20 -9 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0V180H-20Z" fill="'+b+'" opacity=".4"/>'}
  var FR='M0 0Q26 -26 62 -8Q30 -12 0 0Z';
  function palm(x,y,s,d){var f='';[-45,-5,35].forEach(function(a){f+='<path d="'+FR+'" transform="rotate('+a+')" fill="#3E9B5C"/><path d="'+FR+'" transform="scale(-1 1) rotate('+a+')" fill="#4FB06D"/>'});
    return T(x,y,s,'<path d="M0 0Q8 -30 2 -62" stroke="#8A5A33" stroke-width="7" fill="none" stroke-linecap="round"/><g transform="translate(2 -62)">'+f+(d?'<circle cx="-6" cy="6" r="4" fill="#C9742E"/><circle cx="6" cy="8" r="4" fill="#C9742E"/><circle cx="0" cy="12" r="4" fill="#B5611F"/>':'')+'</g>')}
  function tree(x,y,s,leaf,fruit){leaf=leaf||'#4FA36A';var fr='';if(fruit)[[-14,-62],[10,-70],[16,-48],[-24,-44],[0,-52]].forEach(function(p){fr+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="'+fruit+'"/>'});
    return T(x,y,s,'<rect x="-5" y="-44" width="10" height="44" rx="3" fill="#8A5A33"/><circle cy="-58" r="26" fill="'+leaf+'"/><circle cx="-20" cy="-44" r="18" fill="'+leaf+'"/><circle cx="20" cy="-44" r="18" fill="'+leaf+'"/><circle cx="-8" cy="-66" r="14" fill="#fff" opacity=".1"/>'+fr)}
  function ark(x,y,s,rot){return '<g transform="translate('+x+' '+y+') rotate('+(rot||0)+') scale('+s+')"><path d="M-62 0L62 0Q52 24 20 26L-30 26Q-56 22 -62 0Z" fill="#8B5A33"/><path d="M-50 8L50 8" stroke="#6E4527" stroke-width="2"/><rect x="-32" y="-26" width="64" height="26" fill="#B9854F"/><path d="M-38 -26L0 -50L38 -26Z" fill="#7A4A28"/><circle cx="-14" cy="-13" r="4.5" fill="#F3D98B"/><circle cx="14" cy="-13" r="4.5" fill="#F3D98B"/></g>'}
  function whale(x,y,s){return T(x,y,s,'<path d="M-60 0Q-50 -34 0 -30Q50 -26 64 -2Q40 16 0 16Q-40 16 -60 0Z" fill="#5B7FA6"/><path d="M-60 0Q-84 -14 -86 -30Q-70 -26 -62 -14Q-72 -2 -86 8Q-76 10 -60 0Z" fill="#4C6C92"/><path d="M-30 6Q10 18 52 4Q30 14 0 14Q-20 14 -30 6Z" fill="#DCE8F2"/><circle cx="38" cy="-8" r="3.5" fill="#12212F"/><path d="M0 -30Q-4 -48 -14 -54M0 -30Q4 -48 14 -54" stroke="#BFE6F7" stroke-width="3" fill="none" stroke-linecap="round"/>')}
  function fire(x,y,s){return T(x,y,s,'<circle cy="-30" r="62" fill="#9BE7CF" opacity=".28"/><rect x="-26" y="-4" width="52" height="8" rx="4" fill="#6B4527" transform="rotate(-6)"/><rect x="-26" y="-4" width="52" height="8" rx="4" fill="#7A4F2C" transform="rotate(8)"/><path d="M0 0Q-34 -10 -24 -44Q-16 -32 -9 -54Q0 -78 7 -52Q18 -64 22 -38Q36 -12 0 0Z" fill="#F08A24"/><path d="M0 -2Q-18 -8 -12 -28Q-6 -22 -2 -38Q8 -26 10 -22Q20 -10 0 -2Z" fill="#F9D23C"/>')}
  function kaaba(x,y,s){return T(x,y,s,'<ellipse cy="2" rx="62" ry="12" fill="#E8DCC0"/><ellipse cy="2" rx="48" ry="8" fill="#D8C9A6"/><rect x="-30" y="-46" width="60" height="46" fill="#26262B"/><rect x="-30" y="-38" width="60" height="7" fill="#D8AE45"/><rect x="-7" y="-22" width="14" height="22" rx="1" fill="#D8AE45"/><rect x="14" y="-46" width="16" height="46" fill="#000" opacity=".18"/>')}
  function well(x,y,s){return T(x,y,s,'<rect x="-24" y="-28" width="48" height="28" fill="#A89478"/><ellipse cy="0" rx="24" ry="7" fill="#8F7C60"/><ellipse cy="-28" rx="24" ry="8" fill="#4A3C30"/><rect x="-28" y="-62" width="5" height="40" fill="#6C4A2B"/><rect x="23" y="-62" width="5" height="40" fill="#6C4A2B"/><rect x="-30" y="-66" width="60" height="6" rx="2" fill="#7A5634"/><path d="M0 -60V-36" stroke="#C9A878" stroke-width="2"/><path d="M-7 -36H7L5 -26H-5Z" fill="#8A5A33"/>')}
  function camel(x,y,s,c,fl){c=c||'#C99256';return '<g transform="translate('+x+' '+y+') scale('+(fl?-s:s)+' '+s+')"><g stroke="'+c+'" stroke-width="4" stroke-linecap="round"><path d="M-14 -18V0M-8 -18V0M10 -18V0M16 -18V0"/></g><ellipse cy="-27" rx="24" ry="11" fill="'+c+'"/><ellipse cx="-3" cy="-41" rx="9" ry="8" fill="'+c+'"/><path d="M16 -30L30 -52" stroke="'+c+'" stroke-width="8" stroke-linecap="round"/><ellipse cx="35" cy="-55" rx="9" ry="5" fill="'+c+'" transform="rotate(-18 35 -55)"/><circle cx="37" cy="-57" r="1.4" fill="#2b1a0e"/><path d="M-24 -30Q-32 -26 -30 -16" stroke="'+c+'" stroke-width="3" fill="none"/></g>'}
  function tent(x,y,s,c){return T(x,y,s,'<path d="M-32 0L0 -38L32 0Z" fill="'+(c||'#D9B27C')+'"/><path d="M0 -38L10 0H-10Z" fill="#000" opacity=".12"/><path d="M-8 0L0 -22L8 0Z" fill="#3B2A1F" opacity=".75"/>')}
  function pillars(x,y,s){var h='';[-34,0,34].forEach(function(p,i){var ht=70-i%2*14;h+='<rect x="'+(p-8)+'" y="'+(-ht)+'" width="16" height="'+ht+'" fill="#D7B98A"/><rect x="'+(p-12)+'" y="'+(-ht-7)+'" width="24" height="8" rx="2" fill="#C4A06B"/><rect x="'+(p-10)+'" y="-6" width="20" height="6" fill="#C4A06B"/>'});return T(x,y,s,h)}
  function palace(x,y,s){return T(x,y,s,'<rect x="-50" y="-42" width="100" height="42" fill="#EAD6AA"/><rect x="-58" y="-62" width="16" height="62" fill="#E2CB99"/><rect x="42" y="-62" width="16" height="62" fill="#E2CB99"/><path d="M-60 -62Q-50 -80 -40 -62Z" fill="#D8AE45"/><path d="M40 -62Q50 -80 60 -62Z" fill="#D8AE45"/><path d="M-22 -42Q0 -84 22 -42Z" fill="#D8AE45"/><path d="M-10 0V-18Q0 -30 10 -18V0Z" fill="#6B4A2A"/>')}
  function wheat(x,y,s){var h='';[-18,-6,6,18].forEach(function(p){h+='<path d="M'+p+' 0V-40" stroke="#C9A24A" stroke-width="2"/>';for(var i=0;i<4;i++)h+='<ellipse cx="'+(p+(i%2?3:-3))+'" cy="'+(-44+i*6)+'" rx="2.6" ry="4.4" fill="#E2B94C"/>'});return T(x,y,s,h)}
  function scales(x,y,s){return T(x,y,s,'<rect x="-3" y="-64" width="6" height="64" fill="#6C4A2B"/><rect x="-42" y="-66" width="84" height="5" rx="2" fill="#7A5634"/><path d="M-38 -62L-52 -26M-38 -62L-24 -26M38 -62L24 -26M38 -62L52 -26" stroke="#8A6B3F" stroke-width="1.5"/><path d="M-56 -26Q-38 -10 -20 -26Z" fill="#D8AE45"/><path d="M20 -26Q38 -10 56 -26Z" fill="#D8AE45"/><rect x="-14" y="0" width="28" height="6" rx="2" fill="#5E3F25"/>')}
  function sack(x,y,s,c){return T(x,y,s,'<path d="M-14 0Q-19 -22 -8 -30L8 -30Q19 -22 14 0Z" fill="'+(c||'#D6B27A')+'"/><rect x="-9" y="-34" width="18" height="5" rx="2.5" fill="#8A6B3F"/>')}
  function birds(){var h='';[[70,40,1],[100,28,.8],[130,46,.9],[190,32,1],[222,48,.8],[250,30,.9]].forEach(function(b){h+='<path d="M'+(b[0]-8*b[2])+' '+b[1]+'Q'+(b[0]-4*b[2])+' '+(b[1]-6*b[2])+' '+b[0]+' '+b[1]+'Q'+(b[0]+4*b[2])+' '+(b[1]-6*b[2])+' '+(b[0]+8*b[2])+' '+b[1]+'" stroke="#2F4A5C" stroke-width="2" fill="none" stroke-linecap="round"/>'});return h}
  function book(x,y,s){return T(x,y,s,'<path d="M-32 0Q-16 -8 0 0V-34Q-16 -42 -32 -34Z" fill="#FFF6DB"/><path d="M32 0Q16 -8 0 0V-34Q16 -42 32 -34Z" fill="#F6E8C0"/><path d="M-26 -26Q-16 -30 -6 -26M-26 -18Q-16 -22 -6 -18M26 -26Q16 -30 6 -26M26 -18Q16 -22 6 -18" stroke="#B9A06A" stroke-width="1.5" fill="none"/><path d="M-34 2Q-16 -6 0 2Q16 -6 34 2" stroke="#8B5A33" stroke-width="3" fill="none"/>')}
  function flower(x,y,s,c){return T(x,y,s,'<path d="M0 0V-30" stroke="#3E8F52" stroke-width="3"/><g fill="'+c+'"><circle cx="0" cy="-40" r="7"/><circle cx="-9" cy="-33" r="7"/><circle cx="9" cy="-33" r="7"/><circle cx="-6" cy="-24" r="7"/><circle cx="6" cy="-24" r="7"/></g><circle cy="-32" r="5" fill="#F7C948"/>')}
  function ant(x,y,s){return T(x,y,s,'<g stroke="#3B2417" stroke-width="2" stroke-linecap="round" fill="none"><path d="M-12 4L-18 12M-2 6L-4 15M8 4L14 12M-12 -2L-20 -4M8 -2L18 -6"/><path d="M-26 -14Q-30 -22 -36 -22M-26 -14Q-26 -24 -30 -28"/></g><ellipse cx="14" cy="-2" rx="13" ry="9" fill="#5B3A23"/><ellipse cx="-4" cy="0" rx="7" ry="6" fill="#6B452B"/><circle cx="-22" cy="-10" r="8" fill="#5B3A23"/><circle cx="-25" cy="-12" r="1.8" fill="#fff"/>')}
  function spout(x,y,s){return T(x,y,s,'<path d="M0 0Q-8 -28 -26 -34M0 0Q8 -28 26 -34M0 0V-40" stroke="#BFE6F7" stroke-width="4" fill="none" stroke-linecap="round"/>')}
  function rocks(x,y,s){return T(x,y,s,'<path d="M-40 0Q-36 -26 -12 -30Q10 -34 22 -20Q40 -12 42 0Z" fill="#9A9187"/><path d="M-12 -30Q10 -34 22 -20Q8 -22 -12 -30Z" fill="#fff" opacity=".18"/>')}
  function pool(x,y,s){return T(x,y,s,'<ellipse rx="34" ry="9" fill="#6FBCE0"/><ellipse rx="22" ry="5" fill="#9AD6F0"/><path d="M0 -6Q-6 -34 -22 -40M0 -6Q6 -34 22 -40M0 -6V-44" stroke="#9AD6F0" stroke-width="3.5" fill="none" stroke-linecap="round"/>')}
  function mihrab(){return '<path d="M104 180V84Q104 28 160 28Q216 28 216 84V180Z" fill="#6A4529"/><path d="M118 180V88Q118 44 160 44Q202 44 202 88V180Z" fill="#E9C97C"/><path d="M130 180V92Q130 58 160 58Q190 58 190 92V180Z" fill="#FFF0C4"/><path d="M160 20V50" stroke="#8A6B3F" stroke-width="2"/><path d="M150 50H170L166 66H154Z" fill="#D8AE45"/><circle cx="160" cy="70" r="26" fill="#FFE9A0" opacity=".35"/><rect x="40" y="150" width="240" height="30" fill="#8E3B3B"/><path d="M40 160H280M40 170H280" stroke="#D8AE45" stroke-width="2" opacity=".7"/>'}
  function tablet(x,y,s){return T(x,y,s,'<rect x="-12" y="-30" width="24" height="30" rx="10" fill="#EFE6CC"/><path d="M-6 -20H6M-6 -14H6M-6 -8H6" stroke="#9C8B62" stroke-width="2"/>')}
  function bread(x,y,s){return T(x,y,s,'<ellipse rx="34" ry="10" fill="#7A4F2C" cy="0"/><rect x="-4" y="0" width="8" height="26" fill="#6C4527"/><ellipse rx="10" ry="4" cx="-16" cy="-6" fill="#E3B66A"/><ellipse rx="10" ry="4" cx="2" cy="-8" fill="#EBC47E"/><ellipse rx="8" ry="5" cx="18" cy="-6" fill="#C96A4A"/><ellipse rx="7" ry="4" cx="-2" cy="-14" fill="#7DB36B"/>')}
  function bush(x,y,s){return T(x,y,s,'<circle cy="-34" r="64" fill="#FFD36E" opacity=".28"/><rect x="-4" y="-34" width="8" height="34" fill="#6B4527"/><path d="M0 -34L-18 -52M0 -34L18 -54M0 -34L0 -60" stroke="#6B4527" stroke-width="5" stroke-linecap="round"/>')}
  function wall(left){var d=left?'M0 20Q40 8 82 26L96 180H0Z':'M320 20Q280 8 238 26L224 180H320Z';var d2=left?'M0 20Q40 8 82 26':'M320 20Q280 8 238 26';return '<path d="'+d+'" fill="#3E8FC4"/><path class="wv" d="'+d2+'" stroke="#BFE6F7" stroke-width="5" fill="none" stroke-linecap="round"/><path d="'+(left?'M20 70Q50 60 74 76M14 110Q46 100 82 116':'M300 70Q270 60 246 76M306 110Q274 100 238 116')+'" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/>'}

  function elephant(x,y,s){return T(x,y,s,'<g fill="#7C828A"><rect x="-24" y="-16" width="11" height="16" rx="3"/><rect x="-8" y="-16" width="11" height="16" rx="3"/><rect x="10" y="-16" width="11" height="16" rx="3"/><rect x="25" y="-16" width="11" height="16" rx="3"/></g><ellipse cy="-32" rx="38" ry="25" fill="#8D939B"/><circle cx="-38" cy="-40" r="17" fill="#8D939B"/><path d="M-50 -34Q-66 -22 -60 -4" stroke="#8D939B" stroke-width="9" fill="none" stroke-linecap="round"/><ellipse cx="-28" cy="-42" rx="9" ry="13" fill="#7C828A"/><path d="M-48 -30Q-56 -24 -52 -18" stroke="#F4F0E4" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="-44" cy="-44" r="2" fill="#20262B"/><path d="M38 -40Q46 -30 42 -18" stroke="#7C828A" stroke-width="3" fill="none"/>')}
  function boat(x,y,s){return T(x,y,s,'<path d="M-34 0L34 0Q28 16 8 18L-18 18Q-30 14 -34 0Z" fill="#8B5A33"/><rect x="-1.5" y="-52" width="3" height="52" fill="#5E3F25"/><path d="M3 -50L34 -6L3 -6Z" fill="#F7EFD8"/><path d="M-3 -42L-24 -6L-3 -6Z" fill="#EADFC0"/>')}
  function mosque(x,y,s){return T(x,y,s,'<rect x="-52" y="-34" width="104" height="34" fill="#BF9A66"/><rect x="-52" y="-40" width="104" height="8" fill="#7E9B4B"/><path d="M-52 -40H52" stroke="#6B8640" stroke-width="2"/><path d="M-12 0V-18Q0 -28 12 -18V0Z" fill="#4A3320"/><rect x="34" y="-70" width="14" height="40" fill="#D2B07C"/><path d="M32 -70Q41 -90 50 -70Z" fill="#D8AE45"/><circle cx="41" cy="-84" r="2.4" fill="#F7E7A8"/><rect x="-44" y="-26" width="10" height="12" rx="2" fill="#3A2A1B" opacity=".6"/><rect x="-28" y="-26" width="10" height="12" rx="2" fill="#3A2A1B" opacity=".6"/>')}
  function hut(x,y,s){return T(x,y,s,'<rect x="-18" y="-24" width="36" height="24" fill="#D9B98A"/><rect x="-20" y="-28" width="40" height="6" fill="#8A6B3F"/><rect x="-5" y="-14" width="10" height="14" fill="#5A3E26"/>')}
  function vine(x,y,s){return T(x,y,s,'<ellipse cy="-14" rx="26" ry="14" fill="#4FA36A"/><ellipse cx="-12" cy="-8" rx="14" ry="10" fill="#3E8F52"/><g fill="#7B4C9B"><circle cx="-10" cy="-4" r="4"/><circle cx="-4" cy="0" r="4"/><circle cx="2" cy="-4" r="4"/><circle cx="8" cy="0" r="4"/><circle cx="-1" cy="4" r="4"/><circle cx="14" cy="-6" r="4"/></g>')}
  function dome(x,y,s){return T(x,y,s,'<ellipse cy="2" rx="60" ry="8" fill="#E3D9BC"/><rect x="-34" y="-30" width="68" height="30" fill="#D7CBA9"/><rect x="-34" y="-30" width="68" height="4" fill="#B8AA82"/><path d="M-30 -30Q0 -90 30 -30Z" fill="#E4B93E"/><path d="M0 -76V-90" stroke="#E4B93E" stroke-width="2"/><circle cy="-92" r="3" fill="#F7E7A8"/>')}
  function scroll(x,y,s){return T(x,y,s,'<rect x="-26" y="-20" width="52" height="20" rx="3" fill="#F4E8C6"/><rect x="-30" y="-22" width="8" height="24" rx="4" fill="#D9C28C"/><rect x="22" y="-22" width="8" height="24" rx="4" fill="#D9C28C"/><path d="M-16 -14H14M-16 -8H8" stroke="#8B7340" stroke-width="2"/><circle cx="12" cy="-4" r="4.5" fill="#B83A3A"/>')}
  function flag(x,y,s,c){return T(x,y,s,'<rect x="-1.5" y="-70" width="3" height="70" fill="#5E3F25"/><path class="wv" d="M1.5 -68Q16 -76 30 -68T58 -68V-44Q44 -36 30 -44T1.5 -44Z" fill="'+c+'"/>')}
  function crowd(){var h='';for(var r=0;r<3;r++)for(var i=0;i<16;i++)h+='<path d="M'+(14+i*19+(r%2)*9)+' '+(150+r*9)+'l5 -9l5 9z" fill="#fff" opacity="'+(0.95-r*.12)+'"/>';return h}

  var PGN=0,SKIN=['#EBC29B','#DDA97C','#C98F62','#B87C52'];
  function dk(c,p){var n=parseInt(c.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;r=Math.round(r*(1-p));g=Math.round(g*(1-p));b=Math.round(b*(1-p));return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
  function person(x,y,s,o){
    o=o||{};var id='pp'+(++PGN),rb=o.robe||'#F4F0E4',ac=o.acc||'#3E9B5C',hd=o.head||'#FFFFFF',sk=SKIN[(PGN*3+(o.woman?1:0))%4],gl=!!o.glow,h='';
    h+='<ellipse cx="'+x+'" cy="'+(y+1.5)+'" rx="'+(19*s)+'" ry="'+(4.2*s)+'" fill="#000" opacity=".18"/><g class="fg'+(o.main?' fm':'')+'"'+(o.label?' data-lb="'+o.label+'"':'')+' style="animation-delay:-'+((PGN%5)*.7).toFixed(1)+'s"><g transform="translate('+x+' '+y+') scale('+s+')"><g'+(o.pose==='sujud'?' transform="translate(-6 1) rotate(64)"':'')+'><rect x="-26" y="-68" width="52" height="72" fill="#000" fill-opacity="0"/>';
    h+='<defs><linearGradient id="'+id+'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+lt(rb,.35)+'"/><stop offset=".55" stop-color="'+rb+'"/><stop offset="1" stop-color="'+dk(rb,.16)+'"/></linearGradient>'+
      '<linearGradient id="'+id+'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+lt(ac,.12)+'"/><stop offset="1" stop-color="'+dk(ac,.22)+'"/></linearGradient>'+
      '<radialGradient id="'+id+'s" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="'+lt(sk,.25)+'"/><stop offset="1" stop-color="'+dk(sk,.1)+'"/></radialGradient>'+
      '<linearGradient id="'+id+'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+hd+'"/><stop offset="1" stop-color="'+dk(hd,.12)+'"/></linearGradient>'+
      (gl?'<radialGradient id="'+id+'a"><stop offset="0" stop-color="#FFFBD6" stop-opacity=".95"/><stop offset=".4" stop-color="#FFE27A" stop-opacity=".5"/><stop offset="1" stop-color="#FFD24A" stop-opacity="0"/></radialGradient><radialGradient id="'+id+'b"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#FFEDA0"/></radialGradient>':'')+'</defs>';
    if(o.staff&&!o.pose)h+='<path d="M21 2V-64Q21 -73 29 -70" stroke="#6E4527" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M21 2V-64" stroke="#A67846" stroke-width="1" fill="none" opacity=".6"/>';
    /* الغطاء الخلفي للمرأة */
    if(o.woman)h+='<path d="M-13 -46Q-14 -63 0 -63Q14 -63 13 -46L17 -12Q0 -4 -17 -12Z" fill="url(#'+id+'h)"/>';
    /* الثوب */
    h+='<path d="M-9 -36Q-17 -30 -17 -14L-19 0H19L17 -14Q17 -30 9 -36Q0 -40 -9 -36Z" fill="url(#'+id+'r)"/>'+
       '<path d="M-3 -34Q-8 -18 -6 0M6 -33Q9 -16 8 0" stroke="#000" stroke-opacity=".07" stroke-width="2" fill="none"/>'+
       '<path d="M-19 0H19" stroke="'+dk(ac,.1)+'" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>';
    /* ردن على الكتفين بلون الثوب مع حافة ملوّنة */
    h+='<path d="M-10 -36Q0 -40 10 -36Q18 -31 17 -22Q8 -26 0 -24Q-8 -26 -17 -22Q-18 -31 -10 -36Z" fill="'+dk(rb,.1)+'" opacity=".55"/><path d="M-6 -37Q0 -34 6 -37L3 -26Q0 -24 -3 -26Z" fill="url(#'+id+'c)"/><path d="M-17 -22Q-8 -26 0 -24Q8 -26 17 -22" stroke="url(#'+id+'c)" stroke-width="1.600" fill="none" stroke-linecap="round"/>';
    /* الحزام */
    h+='<path d="M-14 -17Q0 -13 14 -17" stroke="url(#'+id+'c)" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle cx="4" cy="-14.5" r="2" fill="'+lt(ac,.35)+'"/>';
    /* الأكمام والأيدي — حسب الوضعية */
    var ps=o.pose||'';
    function arm(pts,hx,hy,fl){var t='<path d="M'+pts+'" stroke="'+dk(rb,.06)+'" stroke-width="6.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M'+pts+'" stroke="'+lt(rb,.3)+'" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><circle cx="'+hx+'" cy="'+hy+'" r="3.300" fill="url(#'+id+'s)"/>';return fl?'<g transform="scale(-1 1)">'+t+'</g>':t}
    var sl='<path d="M-11 -32Q-21 -26 -19 -15Q-16 -13 -13 -15Q-14 -23 -8 -28Z" fill="url(#'+id+'r)"/>',sr='<path d="M11 -32Q21 -26 19 -15Q16 -13 13 -15Q14 -23 8 -28Z" fill="url(#'+id+'r)"/>',hl='<circle cx="-16.500" cy="-13.500" r="3" fill="url(#'+id+'s)"/>',hr='<circle cx="16.500" cy="-13.500" r="3" fill="url(#'+id+'s)"/>',dr=o.dir||1;
    if(ps==='dua')h+=arm('10 -32L20 -23L12 -43',12,-44.500)+arm('10 -32L20 -23L12 -43',12,-44.500,1);
    else if(ps==='up')h+=arm('10 -32L19 -48L17 -66',17,-68)+arm('10 -32L19 -48L17 -66',17,-68,1);
    else if(ps==='staff')h+=sl+hl+'<g transform="scale('+dr+' 1)"><path d="M13 -22L48 -76" stroke="#6E4527" stroke-width="3.200" stroke-linecap="round"/><path d="M13 -22L48 -76" stroke="#A67846" stroke-width="1" stroke-linecap="round" opacity=".6"/>'+arm('10 -32L16 -26L15 -22',15,-21.500)+'</g>';
    else if(ps==='point')h+=sl+hl+'<g transform="scale('+dr+' 1)">'+arm('10 -32L26 -34L38 -37',39.500,-37.500)+'</g>';
    else if(ps==='pointup')h+=sl+hl+'<g transform="scale('+dr+' 1)">'+arm('10 -32L24 -46L34 -62',35.500,-64)+'</g>';
    else if(ps==='sujud')h+=arm('-8 -30L-22 -16L-24 -4',-24,-2.500)+arm('8 -30L22 -16L24 -4',24,-2.500);
    else h+=sl+sr+hl+hr;
    /* الرأس */
    if(gl){
      h+='<circle class="pls" cy="-47" r="30" fill="url(#'+id+'a)"/>';
      for(var i=0;i<12;i++){var a=i*Math.PI/6,l=i%2?19:24;h+='<path class="pls" d="M'+(Math.cos(a)*14).toFixed(1)+' '+(-47+Math.sin(a)*14).toFixed(1)+'L'+(Math.cos(a)*l).toFixed(1)+' '+(-47+Math.sin(a)*l).toFixed(1)+'" stroke="#FFE680" stroke-width="1.400" stroke-linecap="round" opacity=".75"/>'}
      h+='<circle cy="-47" r="10.500" fill="url(#'+id+'b)"/>';
    }else h+='<rect x="-3" y="-42" width="6" height="7" rx="2" fill="'+dk(sk,.08)+'"/><ellipse cy="-47" rx="8.400" ry="9.200" fill="url(#'+id+'s)"/><ellipse cx="-5" cy="-44" rx="2" ry="1.400" fill="#E88" opacity=".16"/><ellipse cx="5" cy="-44" rx="2" ry="1.400" fill="#E88" opacity=".16"/>';
    if(!o.woman){
      /* عمامة ملفوفة */
      h+='<path d="M-11.500 -49Q-12 -62 0 -62Q12 -62 11.500 -49Q10 -55 0 -55Q-10 -55 -11.500 -49Z" fill="url(#'+id+'h)"/>'+
         '<path d="M-10 -53Q0 -58 10 -53M-11 -50Q0 -55 11 -50" stroke="'+dk(hd,.2)+'" stroke-width="1" fill="none" opacity=".7"/>'+
         '<path d="M-11.500 -49Q-14 -42 -12 -35Q-9 -39 -9 -45Z" fill="url(#'+id+'h)"/>';
      if(!gl)h+='<path d="M-6 -52Q0 -56 6 -52" stroke="#fff" stroke-opacity=".5" stroke-width="1.200" fill="none"/>';
    }else{
      h+='<path d="M-11 -48Q-11 -60 0 -60Q11 -60 11 -48Q9 -55 0 -55Q-9 -55 -11 -48Z" fill="url(#'+id+'h)"/><path d="M-11 -48Q-14 -34 -16 -22Q-8 -28 -8 -40Z" fill="url(#'+id+'h)"/><path d="M11 -48Q14 -34 16 -22Q8 -28 8 -40Z" fill="url(#'+id+'h)"/>';
    }
    if(o.old)h+='<path d="M-6.500 -42Q0 -26 6.500 -42Q0 -36 -6.500 -42Z" fill="#F1ECE0"/><path d="M-5 -40Q0 -30 5 -40" stroke="#CFC8B6" stroke-width=".8" fill="none"/>';
    return h+'</g></g></g>';
  }
  var PAL=[['#F4F0E4','#3E9B5C','#FFFFFF'],['#CFE6D8','#2F7F6A','#F4F0E4'],['#E8D6B0','#8A5A33','#FFF6E0'],['#BFD7EA','#35648A','#F4F0E4'],['#EBCFCF','#9B4A4A','#FFFFFF'],['#D9D2F0','#5E4BA0','#F4F0E4']];
  var ANCH={garden:[160,156,1.15],land:[150,158,1.2],night:[170,160,1.2],high:[60,152,1],arkbuild:[250,154,1.1],flood:[118,119,.62],arkend:[160,121,.58],ad:[170,158,1.2],wind:[150,158,1.1],camelrock:[175,160,1.2],ibsky:[150,158,1.2],fire:[100,160,1.3],kaaba:[90,158,1.2],city:[150,172,1.2],zamzam:[90,158,1.2],tents:[160,160,1.2],well:[95,160,1.2],caravan:[175,164,1.1],palace:[100,160,1.2],spring:[195,158,1.2],market:[215,158,1.2],nile:[70,152,1.1],bush:[95,162,1.2],sea:[160,176,1],tur:[90,164,1.2],mountain:[160,160,1.2],mtbirds:[160,160,1.2],valley:[95,160,1.2],gourd:[60,158,1.1],sanctuary:[160,172,1.25],palm:[60,160,1.2],table:[95,158,1.2],mosque:[100,160,1.2],mosquenight:[100,160,1.2],mosquedusk:[100,160,1.2],madina:[160,166,1.2],banners:[160,166,1.2],cave:[100,160,1.2],trench:[150,166,1.2],arafat:[160,170,1.2],uhud:[160,164,1.2],tree:[100,160,1.2],orchard:[160,168,1.2],aqsa:[90,162,1.2]};
  var EXK=[['k','w','o'],['o','k','w'],['w','o','k']],EXS=['city','market','tents','caravan','well','madina','banners','trench','uhud','arafat','kaaba','mosque','mosquenight','mosquedusk','orchard','palace','sanctuary','table','fire','ad','land','zamzam','spring','tur','cave'];
  function extras(name,a,id){
    if(!a||EXS.indexOf(name)<0)return '';
    var ks=EXK[id%3],xs=[40,85,125,205,245,285].filter(function(x){return Math.abs(x-a[0])>46}),o='';
    var pick=[xs[0],xs[Math.floor(xs.length/2)],xs[xs.length-1]];
    for(var i=0;i<3&&i<pick.length;i++){
      var k=ks[i],q=PAL[(id+i+2)%6],sc=k==='k'?a[2]*.58:a[2]*.9;
      o+=person(pick[i],a[1]+(k==='k'?0:2),sc,{robe:q[0],acc:q[1],head:k==='o'?'#E8E4DA':q[2],woman:k==='w'?1:0,old:k==='o'?1:0,staff:k==='o'});
    }
    return o}
  function figure(name,f,id){
    var a=ANCH[name],P=PAL[id%6];if(!f)return '';
    if(f.k==='p'&&name==='fivestars'){var o='';[70,115,160,205,250].forEach(function(x,i){var q=PAL[i%6];o+=person(x,164,1.05,{glow:1,label:'أحد أولي العزم من الرسل',robe:q[0],acc:q[1],head:q[2]})});return o}
    if(!a)return '';
    var ex=extras(name,a,id),pz=POSE[name]||'',dir=a[0]>170?-1:1;
    if(f.k==='p')return ex+person(a[0],a[1],a[2],{main:1,glow:1,robe:P[0],acc:P[1],head:P[2],staff:f.staff,pose:pz,dir:dir});
    if(f.k==='w')return ex+person(a[0],a[1],a[2],{main:1,woman:1,robe:P[0],acc:P[1],head:P[1],pose:pz==='staff'?'':pz,dir:dir});
    return ex+person(a[0],a[1],a[2],{main:1,robe:P[0],acc:P[1],head:P[2],woman:f.w?1:0,pose:pz==='staff'?'':pz,dir:dir});
  }

  var POSE={flood:'dua',arkend:'dua',fire:'dua',kaaba:'dua',night:'dua',high:'dua',tur:'dua',spring:'dua',gourd:'dua',table:'dua',sanctuary:'dua',cave:'dua',palm:'dua',
    sea:'staff',bush:'point',camelrock:'point',nile:'point',well:'point',palace:'point',market:'point',mountain:'point',mtbirds:'point',valley:'point',ibsky:'pointup',
    mosquenight:'dua',mosquedusk:'dua',mosque:'dua',trench:'point'};
  var EV={
   flood:function(){return '<g class="rs"><path d="M0 120Q20 112 40 120T80 120T120 120T160 120T200 120T240 120T280 120T320 120V180H0Z" fill="#3E86B0" opacity=".55"/></g><g class="wv2"><path d="M-20 130Q0 124 20 130T60 130T100 130T140 130T180 130T220 130T260 130T300 130V180H-20Z" fill="#2F6F96" opacity=".5"/></g>'},
   arkend:function(){return '<g class="bd"><ellipse cx="0" cy="52" rx="7" ry="3.500" fill="#fff"/><path d="M-2 51Q-6 42 -12 45Q-8 50 -2 52Z" fill="#fff" class="pls"/><path d="M6 52L16 55" stroke="#5E8F3E" stroke-width="1.600"/><ellipse cx="14" cy="53" rx="3" ry="1.500" fill="#6FA84A"/></g>'},
   arkbuild:function(){return '<g class="hm"><rect x="224" y="126" width="2.400" height="16" fill="#6E4527"/><rect x="219" y="122" width="12" height="5" rx="1.500" fill="#555"/></g>'},
   fire:function(){return '<ellipse class="pls" cx="160" cy="146" rx="64" ry="38" fill="#9FE3D0" opacity=".13"/>'+[[130,100],[150,86],[172,92],[192,104],[160,70]].map(function(p,i){return '<circle class="fl" style="animation-delay:-'+(i*.7)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="2.200" fill="#E9FFF6"/>'}).join('')},
   whale:function(){return [[120,118],[132,126],[176,120],[188,128],[150,134]].map(function(p,i){return '<circle class="up" style="animation-delay:-'+(i*.6)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="'+(2+i%2)+'" fill="#BFE6F5" opacity=".7"/>'}).join('')},
   gourd:function(){return '<path class="sw" d="M150 96Q130 80 108 84M150 96Q172 78 196 82" stroke="#3E8F52" stroke-width="2.500" fill="none"/>'},
   sea:function(){return '<path class="pls" d="M160 40L140 112H180Z" fill="#FFF3B0" opacity=".35"/>'+[[104,112],[112,100],[216,112],[208,100]].map(function(p,i){return '<circle class="up" style="animation-delay:-'+(i*.5)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="2.400" fill="#E6F6FF" opacity=".8"/>'}).join('')},
   camelrock:function(){return '<path class="pls" d="M112 150L124 128L116 112L130 98" stroke="#FFF3B0" stroke-width="3" fill="none" stroke-linejoin="round"/>'+[[104,150],[120,154],[132,150]].map(function(p,i){return '<circle class="up" style="animation-delay:-'+(i*.8)+'s" cx="'+p[0]+'" cy="'+p[1]+'" r="2" fill="#E8CE97"/>'}).join('')},
   bush:function(){return '<circle class="pls" cx="160" cy="120" r="30" fill="#FFD36E" opacity=".1"/><circle class="pls" cx="160" cy="120" r="46" fill="none" stroke="#FFE9A0" stroke-width="1.500" opacity=".4"/>'},
   tur:function(){return '<circle class="pls" cx="160" cy="50" r="22" fill="#FFE9A0" opacity=".22"/>'},
   spring:function(){return [100,108,116,124].map(function(x,i){return '<circle class="gs" style="animation-delay:-'+(i*.4)+'s" cx="'+x+'" cy="124" r="2.200" fill="#9ED8F0"/>'}).join('')},
   zamzam:function(){return [146,154,162,170,178].map(function(x,i){return '<circle class="gs" style="animation-delay:-'+(i*.35)+'s" cx="'+x+'" cy="134" r="2.200" fill="#9ED8F0"/>'}).join('')},
   well:function(){return '<g class="sw"><path d="M170 100V122" stroke="#6E4527" stroke-width="2"/><rect x="164" y="122" width="12" height="10" rx="2" fill="#8A5A33"/></g>'},
   nile:function(){return '<ellipse class="pls" cx="158" cy="154" rx="22" ry="7" fill="none" stroke="#E6F6FF" stroke-width="1.500" opacity=".6"/>'},
   city:function(){return [[60,20],[130,0],[200,10],[250,-6],[290,16]].map(function(p,i){return '<g class="fl" style="animation-delay:-'+(i*.7)+'s"><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.500" fill="#E86A3A"/><path d="M'+p[0]+' '+(p[1]-3)+'l-3 -10" stroke="#F3A04A" stroke-width="2"/></g>'}).join('')},
   palm:function(){return [[112,104],[128,108],[120,112]].map(function(p,i){return '<ellipse class="fl" style="animation-delay:-'+(i*.9)+'s" cx="'+p[0]+'" cy="'+p[1]+'" rx="2.500" ry="3.500" fill="#8A4B2A"/>'}).join('')},
   mtbirds:function(){return '<g class="bd" style="animation-duration:9s"><path d="M0 40q4 -5 8 0q4 -5 8 0" stroke="#3B4A52" stroke-width="1.800" fill="none"/></g><g class="bd" style="animation-duration:7s;animation-delay:-3s"><path d="M0 62q4 -5 8 0q4 -5 8 0" stroke="#3B4A52" stroke-width="1.800" fill="none"/></g>'},
   cave:function(){return '<circle class="pls" cx="160" cy="132" r="26" fill="#FFE9A0" opacity=".18"/><path d="M140 148Q160 124 180 148M146 148Q160 132 174 148" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/>'}
  };
  var SC={
   garden:['day',function(){return cloud(70,36,1)+cloud(240,28,.8)+sun(270,44,15)+dunes(104,'#6DBE7A','#4FA36A')+tree(80,150,1.15,'#3F9A5E','#E4574A')+tree(236,148,.9,'#4FA36A')+'<path d="M160 180Q150 150 170 140" stroke="#6FBCE0" stroke-width="8" fill="none"/>'}],
   land:['dawn',function(){return sun(250,98,18,'#F7B24A')+cloud(80,34,.9)+dunes(112,'#E6C98F','#D4AE6C')+palm(70,150,1.1,1)+palm(250,156,.8)}],
   night:['night',function(){return stars()+moon(260,44,18)+dunes(120,'#2F4E5C','#203945')+palm(60,160,.9)}],
   high:['night',function(){return stars()+moon(250,40,16)+cloud(70,100,1.5,'#93B8CF')+cloud(250,112,1.6,'#6F97B3')+mount(160,120,50,'#40667E',150)+book(160,102,.9)}],
   arkbuild:['day',function(){return cloud(70,34,1)+sun(268,40,14)+dunes(110,'#E6C98F','#D4AE6C')+ark(160,142,1.1)+tree(48,152,.8)+tree(280,152,.7)}],
   flood:['storm',function(){var r='';for(var i=0;i<26;i++)r+='<path d="M'+(i*13)+' '+(10+i*5%70)+'l-5 14" stroke="#CFE3EE" stroke-width="1.5" opacity=".7"/>';return cloud(70,34,1.6,'#5B6E7B')+cloud(240,30,1.7,'#4B5E6B')+'<path d="M200 40L184 76L198 76L186 110" stroke="#FFE680" stroke-width="3" fill="none" stroke-linejoin="round"/>'+r+sea(112,'#2F6F96','#4C93BE')+ark(160,122,1,-4)}],
   arkend:['dawn',function(){return sun(250,88,20,'#F7B24A')+cloud(70,36,1)+mount(80,150,70,'#8E7B66',112)+sea(112,'#5FB0D8','#A6DCEF')+ark(190,124,.95)}],
   ad:['day',function(){return cloud(80,32,1)+sun(268,40,14)+dunes(112,'#E8CE97','#D9B578')+pillars(100,146,1)+pillars(230,150,.8)}],
   wind:['storm',function(){var w='';[[30,50],[90,76],[160,44],[230,70],[270,30]].forEach(function(p){w+='<path class="wv" d="M'+p[0]+' '+p[1]+'q30 -14 60 0t40 -4" stroke="#E7EEF2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>'});return w+dunes(120,'#BFA27A','#A88B63')+pillars(250,152,.7)}],
   camelrock:['day',function(){return cloud(70,34,1)+sun(270,40,14)+mount(110,170,96,'#C79D6B',140)+dunes(120,'#E8CE97','#D9B578')+camel(220,156,.95)+palm(290,160,.8)}],
   ibsky:['dawn',function(){return stars(8)+star(60,50,10,'#FFF6B8')+moon(160,56,16)+sun(268,112,18,'#F7B24A')+dunes(122,'#CDB07B','#B99A66')}],
   fire:['night',function(){return stars()+dunes(128,'#3B4A52','#2D3A41')+fire(160,150,1.5)}],
   kaaba:['dawn',function(){return sun(60,62,14,'#F7B24A')+cloud(250,38,.9)+dunes(128,'#EADBB4','#D8C494')+kaaba(160,152,1.5)}],
   city:['night',function(){var h='';[[20,50],[62,64],[108,44],[158,60],[206,48],[254,66],[292,52]].forEach(function(b,i){h+='<rect x="'+b[0]+'" y="'+(150-b[1])+'" width="34" height="'+b[1]+'" fill="'+(i%2?'#3A5566':'#2F4756')+'"/><rect x="'+(b[0]+8)+'" y="'+(160-b[1])+'" width="6" height="9" fill="#F3D98B"/><rect x="'+(b[0]+20)+'" y="'+(160-b[1])+'" width="6" height="9" fill="#F3D98B" opacity=".6"/>'});return stars()+moon(262,40,15)+h+'<rect y="150" width="320" height="30" fill="#22394A"/>'}],
   zamzam:['day',function(){return cloud(70,34,1)+sun(268,38,14)+mount(50,110,56,'#B58B5E',130)+mount(270,110,50,'#BE9568',130)+dunes(118,'#E8CE97','#D9B578')+pool(160,150,1.2)}],
   tents:['dusk',function(){return stars(7)+moon(270,40,14)+dunes(118,'#B58B5E','#8F6C48')+tent(90,150,1.2)+tent(170,148,1)+tent(240,152,.9,'#C89B66')+palm(40,158,.8)}],
   well:['dusk',function(){return stars(8)+moon(60,40,13)+dunes(116,'#B58B5E','#8F6C48')+well(170,150,1.5)}],
   caravan:['dusk',function(){return stars(6)+sun(266,98,16,'#F29A55')+dunes(116,'#C59862','#A07844')+camel(70,148,.8,'#8E6A44')+camel(140,152,.8,'#8E6A44')+camel(210,148,.8,'#8E6A44')}],
   palace:['day',function(){return cloud(70,34,1)+sun(268,38,14)+dunes(120,'#E8CE97','#D9B578')+palace(160,146,1.3)+wheat(50,156,1)+wheat(280,156,1)}],
   spring:['dawn',function(){return sun(262,94,16,'#F7B24A')+dunes(112,'#E6C98F','#D4AE6C')+rocks(110,140,1.4)+pool(110,138,.9)+palm(250,156,1)}],
   market:['day',function(){return cloud(240,32,1)+sun(60,40,14)+'<path d="M40 74H280L270 96H50Z" fill="#E36C5B"/><path d="M80 74L74 96M140 74L136 96M200 74L200 96M260 74L264 96" stroke="#fff" stroke-width="10" opacity=".7"/><rect x="30" y="140" width="260" height="40" fill="#D9B578"/>'+scales(160,148,1.3)+sack(70,148,1.4,'#D6B27A')+sack(106,148,1.1,'#C99F62')+sack(250,148,1.3,'#D6B27A')}],
   nile:['day',function(){return cloud(80,34,1)+sun(262,38,14)+'<path d="M200 98L228 118L252 98L262 128L282 128L256 98Z" fill="#E3C48B"/><rect y="100" width="320" height="80" fill="#E6CB93"/><path d="M118 180Q146 142 136 122Q128 104 158 96L176 96Q152 108 168 126Q190 150 232 180Z" fill="#5FB0D8"/><ellipse cx="158" cy="152" rx="13" ry="6" fill="#B98A4A"/><path d="M145 152Q158 138 171 152Z" fill="#DDB874"/>'+'<path d="M40 150V110M52 154V104M64 150V114" stroke="#5E9F4B" stroke-width="3"/><ellipse cx="40" cy="108" rx="4" ry="9" fill="#7A5634"/><ellipse cx="52" cy="102" rx="4" ry="9" fill="#7A5634"/>'}],
   bush:['night',function(){return stars(8)+mount(70,150,70,'#2E3F4D',150)+mount(260,160,84,'#34495A',150)+'<rect y="146" width="320" height="34" fill="#243541"/>'+bush(160,150,1.5)+fire(160,114,.65)}],
   sea:['day',function(){return cloud(160,30,1.1)+sun(160,66,14)+sea(112,'#4C9CD0','#8CC8E8')+wall(true)+wall(false)+'<path d="M92 180L140 116H180L228 180Z" fill="#E3C98D"/>'}],
   tur:['dusk',function(){return stars(8)+'<path d="M160 56L120 0H200Z" fill="#FFE9A0" opacity=".32"/>'+mount(160,190,96,'#4F4468',150)+'<rect y="146" width="320" height="34" fill="#3A3150"/>'+sun(160,50,7,'#FFE9A0')+tablet(120,166,1.1)+tablet(200,166,1.1)}],
   mountain:['day',function(){return cloud(80,32,1)+sun(268,40,14)+mount(90,150,80,'#7DA0B8',140,1)+mount(220,170,100,'#6D8FAA',140,1)+dunes(124,'#9CCB8A','#78B070')}],
   mtbirds:['day',function(){return sun(262,40,15)+mount(80,170,90,'#7DA0B8',140,1)+mount(240,170,76,'#8FB0C6',140)+dunes(124,'#9CCB8A','#78B070')+birds()}],
   valley:['day',function(){return cloud(70,34,1)+sun(266,38,14)+dunes(104,'#7FC48A','#5FAE70')+flower(50,156,1.4,'#F2A1B8')+flower(260,158,1.5,'#F7C948')+flower(290,152,1.1,'#E98AA6')+ant(150,150,1.5)}],
   hoopoe:['day',function(){return cloud(70,34,1)+cloud(250,50,.9)+sun(270,34,13)+palace(70,150,.9)+dunes(128,'#E8CE97','#D9B578')+'@hoopoe'}],
   whale:['night',function(){return stars()+moon(260,40,16)+sea(104,'#17415E','#2A6A8F')+whale(150,126,1.3)+spout(196,98,1)}],
   gourd:['dawn',function(){return sun(262,92,16,'#F7B24A')+dunes(116,'#E6C98F','#D4AE6C')+'<ellipse cx="150" cy="96" rx="80" ry="30" fill="#4FA36A"/><ellipse cx="100" cy="112" rx="38" ry="18" fill="#3E8F52"/><ellipse cx="206" cy="112" rx="42" ry="20" fill="#5FB372"/><ellipse cx="150" cy="140" rx="14" ry="22" fill="#B9D88A"/><path d="M150 120V96" stroke="#3E8F52" stroke-width="3"/>'}],
   sanctuary:['warm',function(){return mihrab()}],
   palm:['dawn',function(){return sun(262,92,16,'#F7B24A')+cloud(80,34,.9)+dunes(112,'#E6C98F','#D4AE6C')+'<path d="M0 168Q80 150 150 164T320 160" stroke="#6FBCE0" stroke-width="8" fill="none"/>'+palm(120,158,1.25,1)+palm(230,160,1)}],
   table:['day',function(){return '<path d="M160 18L100 130H220Z" fill="#FFE9A0" opacity=".38"/>'+cloud(160,24,1.5)+dunes(122,'#E8CE97','#D9B578')+bread(160,142,1.5)}],
   fil:['dawn',function(){return sun(60,64,13,'#F7B24A')+dunes(122,'#EADBB4','#D8C494')+kaaba(236,152,1.1)+birds()+elephant(110,156,1.05)}],
   cave:['night',function(){return stars()+moon(262,40,16)+mount(160,240,104,'#6F6358',148)+'<path d="M136 148Q136 118 160 118Q184 118 184 148Z" fill="#1B140F"/>'+dunes(138,'#3B4A52','#2D3A41')}],
   ship:['day',function(){return cloud(70,34,1)+cloud(250,52,.8)+sun(266,34,13)+sea(104,'#4C9CD0','#8CC8E8')+boat(150,112,1.5)}],
   mosque:['day',function(){return cloud(70,34,1)+sun(268,38,14)+dunes(118,'#E6C98F','#D4AE6C')+palm(40,156,.9)+mosque(170,152,1.35)+palm(292,158,.8)}],
   mosquenight:['night',function(){return stars()+moon(60,44,16)+dunes(124,'#2F4E5C','#203945')+mosque(170,152,1.35)+'<rect x="-9" y="-26" width="9" height="12" fill="#FFD36E" transform="translate(150 152) scale(1.35)"/>'}],
   mosquedusk:['dusk',function(){return stars(6)+sun(262,98,15,'#F29A55')+dunes(120,'#C59862','#A07844')+mosque(160,152,1.35)}],
   madina:['dawn',function(){return sun(262,92,15,'#F7B24A')+cloud(70,34,.9)+dunes(118,'#9CCB8A','#7DB46F')+hut(70,148,1.3)+hut(130,154,1.1)+palm(190,158,1.3,1)+hut(236,150,1.2)+palm(290,160,1)}],
   orchard:['day',function(){return cloud(240,32,1)+sun(60,38,14)+mount(110,180,86,'#8DA6B5',130)+dunes(116,'#9CCB8A','#78B070')+vine(70,158,1.4)+vine(160,164,1.5)+vine(250,158,1.4)}],
   aqsa:['night',function(){return stars()+moon(60,44,16)+dunes(130,'#33505E','#243B48')+dome(170,150,1.4)}],
   miraj:['night',function(){return stars()+moon(70,44,16)+'<path d="M146 180L152 0H168L174 180Z" fill="#FFF3B0" opacity=".32"/>'+star(160,40,9,'#FFE680')+star(160,76,7,'#FFE680')+star(160,110,7,'#FFE680')+star(160,142,6,'#FFE680')+cloud(60,140,1.4,'#6F97B3')+cloud(260,150,1.5,'#4F7B98')}],
   trench:['day',function(){return cloud(70,34,1)+sun(268,38,14)+mount(60,150,64,'#B59A74',122)+dunes(116,'#E8CE97','#D9B578')+tent(240,126,.8)+tent(280,130,.7)+'<path d="M0 138L320 132V150L0 158Z" fill="#5B4636"/><path d="M0 134L320 128V133L0 139Z" fill="#8E7658"/>'+palm(60,170,.8)}],
   scroll:['warm',function(){return '<rect y="128" width="320" height="52" fill="#6C4A2B"/><rect y="124" width="320" height="8" fill="#8A6A44"/>'+scroll(80,150,1.6)+scroll(180,154,1.4)+scroll(250,148,1.5)+'<rect x="272" y="96" width="14" height="22" rx="3" fill="#2F2A26"/><path d="M279 96L292 56" stroke="#F4EFE0" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="60" r="34" fill="#FFE9A0" opacity=".25"/>'}],
   arafat:['day',function(){return cloud(70,34,1)+sun(268,38,14)+mount(160,230,66,'#B59A74',140)+dunes(124,'#E8CE97','#D9B578')+crowd()}],
   banners:['day',function(){return cloud(70,34,1)+sun(268,38,14)+dunes(114,'#E8CE97','#D9B578')+flag(90,152,1.2,'#3E9B5C')+flag(165,158,1.4,'#F4E9C8')+flag(240,152,1.2,'#C94A3E')}],
   uhud:['day',function(){return cloud(240,32,1)+sun(60,38,14)+mount(110,240,86,'#9C6F55',146)+mount(250,170,60,'#A97B5C',146)+dunes(128,'#E8CE97','#D9B578')}],
   tree:['day',function(){return cloud(70,34,1)+sun(268,38,14)+dunes(120,'#E8CE97','#D9B578')+tree(160,158,1.55,'#4FA36A')}],
   fivestars:['night',function(){return stars(8)+moon(60,48,16)+star(100,90,13,'#F7C948')+star(130,68,13,'#F7C948')+star(160,60,17,'#F7C948')+star(190,68,13,'#F7C948')+star(220,90,13,'#F7C948')+dunes(130,'#2F4E5C','#203945')}]
  };
  var MAP={60:['garden','high','garden','land','land','land','garden','land'],75:['high','high','high','night','night'],61:['land','land','arkbuild','flood','arkend','land','land','arkend','arkend'],62:['ad','ad','ad','wind','wind','ad','ad','wind'],63:['camelrock','camelrock','camelrock','camelrock','land','camelrock','camelrock','land'],64:['ibsky','ibsky','fire','land','night','kaaba','ibsky','mtbirds','tents','kaaba'],65:['city','city','tents','city','land','city','night','land'],76:['zamzam','zamzam','zamzam','night','kaaba','land','zamzam','land','land','land'],77:['tents','mountain','tents','night','tents','caravan','caravan','tents'],66:['ibsky','well','palace','palace','caravan','caravan','palace','palace','night','palace'],67:['garden','night','night','spring','garden','land','spring','garden'],68:['land','market','market','market','land','market','market','night'],69:['nile','nile','land','bush','palace','sea','land','well','tur','spring','sea'],78:['bush','palace','tur','tur','tur','land','land','land'],80:['mountain','mountain','land','land','night'],70:['mountain','mtbirds','mountain','night','sanctuary','palace','palace','sanctuary'],71:['palace','valley','hoopoe','hoopoe','palace','palace','valley','palace','palace'],72:['city','whale','whale','gourd','city','whale','night','whale'],73:['sanctuary','sanctuary','sanctuary','garden','garden','garden','sanctuary','high'],74:['sanctuary','sanctuary','palm','palm','mtbirds','high','table','land','garden'],79:['fivestars','fivestars','fivestars','fivestars','fivestars','fivestars','high']};
  var COV={60:'garden',75:'high',61:'arkbuild',62:'ad',63:'camelrock',64:'fire',65:'city',76:'zamzam',77:'tents',66:'well',67:'spring',68:'market',69:'sea',78:'tur',80:'mountain',70:'mtbirds',71:'hoopoe',72:'whale',73:'sanctuary',74:'palm',79:'fivestars'};
  (function(){
    var MAP2={1:['kaaba','land','fil','caravan','land'],36:['land','land','kaaba','land'],2:['kaaba','kaaba','valley','caravan','night'],37:['market','caravan','tents','land'],3:['cave','tents','scroll','night','night'],4:['tents','night','tents','land','kaaba'],5:['mountain','mountain','kaaba','tents','kaaba'],6:['ship','palace','ship','palace','madina'],14:['mountain','kaaba','land','scroll','uhud'],13:['scroll','tents','kaaba','night','night'],15:['mountain','orchard','mountain','orchard','night'],16:['aqsa','miraj','miraj','kaaba','miraj'],7:['mountain','madina','night','night','mountain'],8:['cave','cave','caravan','madina','madina'],9:['mosque','madina','mosque','scroll','mosque'],10:['banners','night','caravan','land','well'],17:['uhud','uhud','uhud','madina','uhud'],18:['trench','trench','trench','madina','trench'],48:['madina','madina','tents','madina','madina'],19:['caravan','tree','scroll','scroll','kaaba'],38:['caravan','banners','palm','land'],39:['scroll','scroll','palace','palace'],49:['caravan','mountain','kaaba','caravan','kaaba'],22:['banners','banners','banners','madina','madina'],11:['kaaba','kaaba','tents','kaaba','kaaba'],20:['mountain','mountain','mountain','land','orchard'],21:['banners','land','caravan','madina','camelrock'],12:['arafat','madina','arafat','arafat','arafat'],50:['madina','mosque','mosque','mosquedusk','mosque'],23:['market','market','mosque','land','mosque'],24:['kaaba','banners','night','mosquenight','land'],25:['market','well','scroll','madina','palm'],26:['madina','night','banners','madina','land'],27:['land','land','mosque','kaaba','madina'],28:['caravan','palm','madina','trench','palm'],29:['tents','ship','madina','uhud','madina'],30:['market','market','caravan','mosque','market'],31:['madina','scroll','mosque','madina','scroll'],32:['banners','banners','banners','land','banners'],40:['market','caravan','cave','tents','night'],41:['kaaba','mountain','kaaba','uhud','uhud'],42:['mosque','scroll','uhud','ship','land'],43:['caravan','zamzam','kaaba','land','land'],44:['madina','madina','caravan','scroll','land'],45:['land','tents','uhud','banners','madina'],46:['caravan','mosque','mosque','mosque','scroll'],47:['tents','cave','cave','tents','madina'],33:['mosque','mosque','mosque','palm'],34:['tents','madina','trench','mosque'],35:['market','mosquenight','valley','night'],51:['madina','madina','mosque','mosque','madina'],52:['mosquenight','mosquenight','night','mosquenight','mosque']};
    var COV2={1:'fil',36:'land',2:'kaaba',37:'caravan',3:'cave',4:'tents',5:'mountain',6:'ship',14:'kaaba',13:'tents',15:'orchard',16:'aqsa',7:'night',8:'cave',9:'mosque',10:'banners',17:'uhud',18:'trench',48:'madina',19:'tree',38:'banners',39:'scroll',49:'kaaba',22:'banners',11:'kaaba',20:'mountain',21:'caravan',12:'arafat',50:'mosquedusk',23:'market',24:'mosque',25:'well',26:'madina',27:'mosque',28:'palm',29:'madina',30:'market',31:'scroll',32:'banners',40:'market',41:'uhud',42:'scroll',43:'caravan',44:'caravan',45:'uhud',46:'mosque',47:'cave',33:'mosque',34:'madina',35:'valley',51:'mosque',52:'mosquenight'};
    for(var k in MAP2){MAP[k]=MAP2[k]}for(var c in COV2){COV[c]=COV2[c]}
  })();

  var GID=0;
  function art(name,fig,sid){
    var s=SC[name];if(!s)return '';
    var sk=SKY[s[0]],body=s[1]()+(EV[name]?EV[name]():''),ov='',gid='sag'+(++GID);
    if(body.indexOf('@hoopoe')>=0){body=body.replace('@hoopoe','');try{ov='<div class="sr-hp">'+hoopoe('cheer',92)+'</div>'}catch(e){}}
    var fg=fig?figure(name,fig,sid||0):'';
    return '<div class="sr-art" data-sc="'+name+'" aria-hidden="true"><svg viewBox="0 0 320 180" width="320" height="180"><defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+sk[0]+'"/><stop offset="1" stop-color="'+sk[1]+'"/></linearGradient><linearGradient id="'+gid+'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="'+gid+'f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1A0F05" stop-opacity=".12"/></linearGradient><radialGradient id="'+gid+'v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></radialGradient></defs><rect width="320" height="180" fill="url(#'+gid+')"/><rect y="88" width="320" height="56" fill="url(#'+gid+'h)"/>'+body+fg+'<rect y="120" width="320" height="60" fill="url(#'+gid+'f)"/><rect width="320" height="180" fill="url(#'+gid+'v)"/></svg>'+ov+'</div>';
  }
  window.__nfArt=art;window.__nfArtMap=MAP;window.__nfArtCov=COV;window.__nfArtNames=Object.keys(SC);window.__nfFigure=figure;

  var st=document.createElement('style');
  st.textContent=
   '.sr-art{position:relative;border-radius:22px;overflow:hidden;margin:0 0 14px;box-shadow:0 10px 24px -14px rgba(0,0,0,.55);border:1.5px solid rgba(242,201,76,.28);line-height:0}'+
   '.sr-art svg{display:block;width:100%;height:auto}'+
   '.sr-art .sr-hp{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);line-height:0;animation:srhp 3s ease-in-out infinite alternate}'+
   '@keyframes srhp{from{margin-bottom:0}to{margin-bottom:10px}}'+
   '.sr-art .tw{animation:srtw 2.6s ease-in-out infinite}.sr-art .tw:nth-child(2n){animation-delay:.9s}.sr-art .tw:nth-child(3n){animation-delay:1.6s}'+
   '@keyframes srtw{50%{opacity:.3}}'+
   '.sr-art .dr{animation:srdr 12s ease-in-out infinite alternate}@keyframes srdr{to{transform:translateX(14px)}}'+
   '.sr-art .wv{animation:srwv 4s ease-in-out infinite alternate}.sr-art .wv2{animation:srwv 5s ease-in-out infinite alternate-reverse}@keyframes srwv{to{transform:translateX(18px)}}'+
   '.sr-art .pls{animation:srpl 3.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes srpl{50%{opacity:.5;transform:scale(1.12)}}'+
   '.sr-art .fg{transform-box:fill-box;transform-origin:50% 100%;animation:srsw 3.8s ease-in-out infinite alternate}@keyframes srsw{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}'+
   '.sr-art .rs{animation:srrs 3.4s ease-in-out infinite alternate}@keyframes srrs{to{transform:translateY(-8px)}}'+
   '.sr-art .bd{animation:srbd 8s linear infinite}@keyframes srbd{from{transform:translateX(-30px)}to{transform:translateX(350px)}}'+
   '.sr-art .hm{transform-box:fill-box;transform-origin:50% 100%;animation:srhm .7s ease-in-out infinite alternate}@keyframes srhm{from{transform:rotate(-28deg)}to{transform:rotate(14deg)}}'+
   '.sr-art .fl{animation:srfl 3.6s linear infinite}@keyframes srfl{from{transform:translateY(0);opacity:1}to{transform:translateY(46px);opacity:0}}'+
   '.sr-art .up{animation:srup 3s linear infinite}@keyframes srup{from{transform:translateY(0);opacity:.9}to{transform:translateY(-30px);opacity:0}}'+
   '.sr-art .gs{animation:srgs 1.5s ease-in infinite}@keyframes srgs{from{transform:translateY(-12px);opacity:1}to{transform:translateY(14px);opacity:0}}'+
   '.sr-art .sw{transform-box:fill-box;transform-origin:50% 0;animation:srswg 2.4s ease-in-out infinite alternate}@keyframes srswg{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}'+
   '@media (prefers-reduced-motion:reduce){.sr-art *{animation:none!important}}';
  document.head.appendChild(st);

  function inject(){
    var sl=document.getElementById('sr-slide');if(!sl||sl.querySelector('.sr-art'))return;
    var nx=document.querySelector('.sr-rd [data-sira="pg"][data-id],.sr-rd [data-sira="quiz"][data-id]');if(!nx)return;
    var id=+nx.getAttribute('data-id'),m=MAP[id];if(!m)return;
    var segs=document.querySelectorAll('.sr-rd .sr-seg'),tot=segs.length,pg=document.querySelectorAll('.sr-rd .sr-seg.on').length-1,n=tot-2;
    if(tot<3||pg<0)return;
    var nm=(pg===0||pg>n)?(COV[id]||m[0]):(m[pg-1]||m[m.length-1]);
    var info=(window.__SIRA_ST||[]).filter(function(x){return x.id===id})[0],ch=info&&info.ch,fig=null;
    if(ch===9){fig={k:'p',staff:id===69||id===78};if(id===74&&pg>=1&&pg<=4)fig={k:'w'}}
    else if(ch===7)fig={k:'s',w:id===31||id===40||id===47};
    var h=art(nm,fig,id);if(!h)return;
    var t=sl.querySelector('.sr-banner');
    if(t)t.insertAdjacentHTML('afterend',h);
    else{t=sl.querySelector('.sr-pgc,.sr-fa');if(t)t.insertAdjacentHTML('beforebegin',h)}
  }
  var raf=0;
  new MutationObserver(function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;try{inject()}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
})();
