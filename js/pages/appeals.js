// ========== البحث في الاستئنافات ==========
let searchType='a';

function setType(t){
  searchType=t;
  document.getElementById('searchA').classList.add('hidden');
  document.getElementById('searchF').classList.add('hidden');
  document.getElementById('searchN').classList.add('hidden');
  if(t=='a') document.getElementById('searchA').classList.remove('hidden');
  if(t=='f') document.getElementById('searchF').classList.remove('hidden');
  if(t=='n') document.getElementById('searchN').classList.remove('hidden');
}

function searchA(){
  let list=[...DATA];
  if(searchType=='a'){
    const n=document.getElementById('qaNum').value.trim();
    const y=document.getElementById('qaYear').value.trim();
    if(n) list=list.filter(d=>String(d.raqm).trim()==n);
    if(y) list=list.filter(d=>String(d.sana).trim()==y);
  } else if(searchType=='f'){
    const n=document.getElementById('qfNum').value.trim();
    const y=document.getElementById('qfYear').value.trim();
    const c=document.getElementById('qfCourt').value.trim().toLowerCase();
    if(n) list=list.filter(d=>String(d.raqmAsas).includes(n));
    if(y) list=list.filter(d=>String(d.sanaAsas).includes(y));
    if(c) list=list.filter(d=>(d.mahkama||'').toLowerCase().includes(c));
  } else {
    const q=document.getElementById('qn')?.value.trim();
    if(q) list=list.filter(d=>(d.mostanef||'').includes(q)||(d.ded||'').includes(q));
  }
  renderA(list);
}

function renderA(list){
  const div=document.getElementById('resA');
  if(list.length==0){div.innerHTML='<p>لا نتائج</p>';return;}
  let h='<table><tr><th>رقم/سنة</th><th>المستأنف</th><th>ضده</th><th>النوع</th><th>القيد</th><th>آخر قرار</th></tr>';
  list.forEach(d=>{
    const last=d.jalsat.length?d.jalsat[d.jalsat.length-1].qarar:'-';
    h+=`<tr onclick="showDetails('${d.id}')"><td>${toArabicDigits(d.raqm)} / ${toArabicDigits(d.sana)}</td><td>${d.mostanef||''}</td><td>${d.ded||''}</td><td>${d.no3||''}</td><td>${fmtDateDMY(d.tarikhQaid)}</td><td>${last}</td></tr>`;
  });
  h+='</table>'; div.innerHTML=h;
}

function showDetails(id){
  const d=DATA.find(x=>x.id==id); if(!d) return;
  let html=`<h3>تفاصيل ${toArabicDigits(d.raqm)} / ${toArabicDigits(d.sana)} - ${d.mostanef||''}</h3><table><tr><th>التاريخ</th><th>القرار</th><th>نوع</th></tr>`;
  d.jalsat.forEach(s=>{html+=`<tr><td>${fmtDateDMY(s.tarikh)}</td><td>${s.qarar||''}</td><td>${s.no3||'adi'}</td></tr>`});
  html+='</table>';
  document.getElementById('modalBody').innerHTML=html;
  document.getElementById('modal').style.display='block';
}