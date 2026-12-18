(function(){
  var K='vz_quran_v1',rows=[],cfg={};
  function $(i){return document.getElementById(i);}
  try{rows=JSON.parse(localStorage.getItem(K+'_log')||'[]');}catch(e){rows=[];}
  try{cfg=JSON.parse(localStorage.getItem(K+'_cfg')||'{}');}catch(e){cfg={};}
  function save(){localStorage.setItem(K+'_log',JSON.stringify(rows));localStorage.setItem(K+'_cfg',JSON.stringify(cfg));}
  function todayStr(){var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10);}
  function render(){
    var p=plan(cfg);
    var msg=$('msg');msg.hidden=true;
    if(p.error){$('perday').textContent='—';msg.hidden=false;msg.textContent=p.error;return;}
    $('perday').textContent=p.perDay.toLocaleString('ar-EG');
    $('perdaylbl').textContent='صفحة في اليوم · '+p.span.toLocaleString('ar-EG')+' يوم';
    $('fill').style.width=Math.min(100,p.pct)+'%';
    $('pct').textContent=p.pct.toLocaleString('ar-EG')+'%';
    $('left').textContent=p.leftPages.toLocaleString('ar-EG');
    $('days').textContent=p.leftDays.toLocaleString('ar-EG');
    $('state').textContent=p.finished?'خلصت 🎉':p.state;
    $('advice').textContent=p.finished?'مبروك، الختمة كملت.':'عشان تخلّص في الميعاد من النهاردة: '+p.catchUp.toLocaleString('ar-EG')+' صفحة كل يوم.';
    var tb=$('rows');tb.innerHTML='';
    rows.slice().reverse().forEach(function(r){
      var tr=document.createElement('tr');
      tr.innerHTML='<td></td><td></td><td></td><td><button class="mini">حذف</button></td>';
      tr.children[0].textContent=r.date;
      tr.children[1].textContent=(r.current||0).toLocaleString('ar-EG');
      tr.children[2].textContent=(r.pages||0).toLocaleString('ar-EG');
      tr.querySelector('button').onclick=function(){rows=rows.filter(function(x){return x.date!==r.date;});save();render();};
      tb.appendChild(tr);
    });
    $('empty').hidden=rows.length>0;
  }
  $('save').onclick=function(){
    cfg.total=Number($('total').value)||604;cfg.start=$('start').value;cfg.end=$('end').value;
    cfg.current=Number($('current').value)||0;cfg.today=todayStr();
    save();render();
  };
  $('today').onclick=function(){
    var p=plan(cfg);
    if(p.error){$('msg').hidden=false;$('msg').textContent='احسب الخطة الأول.';return;}
    var cur=Math.min(cfg.total,cfg.current+p.catchUp);
    var prev=cfg.current;cfg.current=cur;cfg.today=todayStr();
    rows=rows.filter(function(r){return r.date!==cfg.today;});
    rows.push({date:cfg.today,current:cur,pages:cur-prev});
    $('current').value=cur;save();render();
  };
  $('reset').onclick=function(){if(confirm('تمسح الخطة والسجل؟')){rows=[];cfg={};save();$('current').value='';render();}};
  (function init(){
    var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());
    var t=d.toISOString().slice(0,10);
    $('start').value=cfg.start||t;
    if(cfg.end)$('end').value=cfg.end;
    else{var e=new Date(d.getTime()+29*86400000);$('end').value=e.toISOString().slice(0,10);cfg.end=e.toISOString().slice(0,10);}
    if(cfg.total)$('total').value=cfg.total;
    if(cfg.current)$('current').value=cfg.current;
    cfg.start=cfg.start||t;cfg.total=cfg.total||604;cfg.current=cfg.current||0;cfg.today=t;
    render();
  })();
})();
