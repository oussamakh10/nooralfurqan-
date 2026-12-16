/* تحسينات تصميمية: مقياس مسافات، حدّ أدنى للخط ومناطق اللمس، تباين، أيقونات صح/خطأ، حركة أقل، خط نظام كبير. لا حذف. */
(function(){
  var css=
  ':root{--sp1:8px;--sp2:16px;--sp3:24px;--sp4:32px;--r-card:20px;--r-btn:14px;--r-pill:99px}'+
  /* خط: النصوص الثانوية لا تقل عن 15px، والشارات الصغيرة عن 13px */
  '#page small,#page p:not([class]),#page .muted,#page .fine,#page .hm-date,#page .hpinfo,#page .sdesc,#page .hr-note,#page .sl-note,#page .l3-meta,#page .l3-lbl,#page .l3-foot,#page .l3-no,#page .no,#page .pt21-t,#page .pt21-go,#page .dealtag,#page .r4-end,#page .old,#page p.fine,#page .h18-edit,#page .r5-khat,#page .tag,#page .btn.ghost{font-size:max(15px,.94em)!important}'+
  '#page .pill,#page .sbadge,#page .rar,#page em,#page span.un,#page .advtag,#page .hm-sal+*,#page .advtag,#page .un,#nav span{font-size:max(13px,.85em)!important}'+
  '#nav span{font-size:max(13px,.8rem)}'+
  /* لمس: 44px كحد أدنى */
  '#page button,#page [role=button],#page .iconbtn,#page .tag,#top button{min-height:44px!important}'+
  '#page .iconbtn,#page .iconbtn.sm,#page .a36-wd,#top .iconbtn{min-width:44px!important;min-height:44px!important}'+
  '#page .chip,#page .shopchip,#page .h18-edit,#page .l3-rec,#page .hr-gift,#page .r5-khat{min-height:44px!important;padding-block:8px}'+
  /* تباين: الذهبي على الكريمي أغمق في النهار */
  ':root[data-theme=light] #page .r5-khat,:root[data-theme=light] #page .rd-o{color:#8A6410!important}@media (prefers-color-scheme:light){:root:not([data-theme]) #page .r5-khat,:root:not([data-theme]) #page .rd-o{color:#8A6410!important}}'+
  /* صح/خطأ: أيقونة مع اللون */
  '#lesson .opt.right,#lesson .opt.wrong{position:relative;padding-inline-end:46px}'+
  '#lesson .opt.right::after,#lesson .opt.wrong::after{content:"";position:absolute;inset-inline-end:14px;top:50%;width:22px;height:22px;margin-top:-11px;border-radius:50%;background:#2E9E62 center/14px no-repeat;'+
  'background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'3.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M5 12.5l4.5 4.5L19 7.5\'/%3E%3C/svg%3E")}'+
  '#lesson .opt.wrong::after{background-color:#C4483C;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'3.2\' stroke-linecap=\'round\'%3E%3Cpath d=\'M6 6l12 12M18 6L6 18\'/%3E%3C/svg%3E")}'+
  '.r4-end{font-size:max(13px,.8rem)!important}.hm-hero small{font-size:max(13px,.85em)!important}'+
  ':root[data-theme=light] .r5-tile small{color:#8A6410!important}@media (prefers-color-scheme:light){:root:not([data-theme]) .r5-tile small{color:#8A6410!important}}'+
  /* حركة: احترام «تقليل الحركة» في كل مكان */
  '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}'+
  /* إعدادات: صفوف الخيارات العمودية (لغة/مظهر) لا تمدّد التسمية الفارغة 150px */
  '.wfoot .btn.sm{min-height:44px!important}'+
   '.lmain.rs{grid-template-columns:minmax(0,1fr)!important;justify-content:stretch!important}#lesson .tyw{margin-top:16px}#lesson .say{margin-bottom:4px}'+
   '#cele .setrow:has(>.opts2>.tag:nth-child(3))>span:first-child{flex:none!important}#cele .setrow>span:empty{display:none!important}'+
  /* خط نظام كبير: لا قصّ ولا تداخل */
  '#page .btn,#page .tag,#page .chip{overflow-wrap:anywhere}';
  var s=document.createElement('style');s.id='d43css';s.textContent=css;document.head.appendChild(s);
})();
