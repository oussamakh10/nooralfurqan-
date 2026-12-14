/* ===== هدهد: توضيح الاسم المشترك «زينب» قبل الإجابة ===== */
(function(){
  let stage=0;
  const QUAL=/(بنت|جحش|خزيم|مساكين|زوج|ازواج|أزواج|اخري|أخرى|اخرى|ابنه|ابنة|بنات|ام المؤمنين|أم المؤمنين|zaynab bint|zainab bint)/i;
  const ZB=/(زينب|زينت|zaynab|zainab|zeinab)/i;
  const OTH=/(اخر|أخر|غير|other|autre)/i, WIFE=/(زوج|نبي|رسول|مؤمنين|نعم|ايوه|اي نعم|wife|wives|yes|oui|épouse)/i;
  const T=function(a,e,f){return LANG==='fr'?f:(LANG==='en'?e:a)};
  function say(q,t,chips){
    AS.push({r:'u',t:q,fu:false});
    AS.push({r:'a',t:t,h:'<p>'+esc(t)+'</p>'+(chips?'<div class="chips" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+chips.map(function(c){return '<button class="bchip" data-act="ask-chip" data-q="'+esc(c)+'">'+esc(c)+'</button>'}).join('')+'</div>':'')});
    renderAssistant();
  }
  const base=askSend;
  askSend=function(txt,retry){
    const inp=$('#asq'),q=(typeof txt==='string'?txt:(inp&&inp.value)||'').trim();
    if(!q||retry)return base(txt,retry);
    const was=stage;stage=0;
    if(was===1){
      if(OTH.test(q)&&!WIFE.test(q)){if(inp)inp.value='';say(q,'...');return}
      if(WIFE.test(q)&&!ZB.test(q)){if(inp)inp.value='';
        say(q,T('من زوجات النبي ﷺ اثنتان باسم زينب: زينب بنت جحش، وزينب بنت خزيمة المعروفة بـ«أم المساكين» رضي الله عنهما. عن أيّهما تسأل؟','Two of the Prophet’s ﷺ wives were named Zaynab: Zaynab bint Jahsh, and Zaynab bint Khuzaymah, known as “Umm al-Masakin”, may Allah be pleased with them. Which one do you mean?','Deux épouses du Prophète ﷺ se nommaient Zaynab : Zaynab bint Jahsh et Zaynab bint Khuzayma, connue comme « Oumm al-Masakin », qu’Allah les agrée. De laquelle parlez-vous ?'),
          [T('زينب بنت جحش','Zaynab bint Jahsh','Zaynab bint Jahsh'),T('زينب بنت خزيمة','Zaynab bint Khuzaymah','Zaynab bint Khuzayma')]);return}
    }
    if(ZB.test(q)&&!QUAL.test(q)&&q.split(/\s+/).length<=5){
      if(inp)inp.value='';stage=1;
      say(q,T('هل تقصد زوجة من زوجات النبي ﷺ، أم زينب أخرى؟','Do you mean one of the Prophet’s ﷺ wives, or another Zaynab?','Parlez-vous d’une des épouses du Prophète ﷺ, ou d’une autre Zaynab ?'),
        [T('زوجة من زوجات النبي ﷺ','One of the Prophet’s wives','Une épouse du Prophète'),T('أخرى','Another','Une autre')]);return}
    return base(txt,retry);
  };
})();
