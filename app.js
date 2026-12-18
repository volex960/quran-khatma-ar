// خطة ختم القرآن — الحسابات (تشتغل على Node)
function dayNum(s){var p=String(s||'').split('-');if(p.length!==3)return NaN;return Date.UTC(+p[0],+p[1]-1,+p[2])/86400000;}
function daysBetween(a,b){var x=dayNum(a),y=dayNum(b);if(!isFinite(x)||!isFinite(y))return 0;return Math.round(y-x);}
function plan(o){
  o=o||{};
  var total=Number(o.total)||604, cur=Math.max(0,Number(o.current)||0);
  var start=o.start||'', end=o.end||'', today=o.today||start;
  var span=daysBetween(start,end)+1;
  if(span<1)return {error:'تاريخ الختم لازم يكون بعد البداية'};
  var perDay=Math.ceil(total/span);
  var elapsed=Math.min(span,Math.max(0,daysBetween(start,today)+1));
  var expected=Math.min(total,perDay*elapsed);
  var leftDays=Math.max(1,daysBetween(today,end)+1);
  var leftPages=Math.max(0,total-cur);
  var catchUp=Math.ceil(leftPages/leftDays);
  var pct=total?Math.round(cur/total*1000)/10:0;
  var state=cur>=expected?'في الميعاد أو متقدم':'متأخر';
  return {span:span,perDay:perDay,expected:expected,leftDays:leftDays,leftPages:leftPages,
          catchUp:catchUp,pct:pct,state:state,diff:cur-expected,finished:leftPages===0};
}
function target(planObj){return planObj&&!planObj.error?planObj.catchUp:0;}
if(typeof module!=='undefined')module.exports={dayNum:dayNum,daysBetween:daysBetween,plan:plan,target:target};
