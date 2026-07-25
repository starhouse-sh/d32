function loadDairaSettings(){
  var def={dairaNo:32,week:'الأول',sessionTime:'صباحي',neyaba:'',amin:'',judges:{A:'',B:'',C:'',D:'',E:'',F:'',G:''}};
  try{var s=JSON.parse(localStorage.getItem('dairaSettings')||'null'); if(s) def={...def,...s, judges:{...def.judges,...(s.judges||{})}};}catch(e){} return def;
}
function saveDairaSettingsTab(){
  var s=loadDairaSettings();
  s.dairaNo=document.getElementById('set_dairaNo2').value||32;
  s.week=document.getElementById('set_week2').value;
  s.neyaba=document.getElementById('set_neyaba2').value;
  s.amin=document.getElementById('set_amin2').value;
  ['A','B','C','D','E','F','G'].forEach(function(c){ var el=document.getElementById('set_judge_'+c+'2'); if(el) s.judges[c]=el.value; });
  localStorage.setItem('dairaSettings',JSON.stringify(s));
  alert('✅ تم حفظ بيانات الدائرة');
}