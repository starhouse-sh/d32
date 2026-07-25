function searchS(){
  const date=document.getElementById('qsDate')?.value;
  const div=document.getElementById('resS');
  if(!div) return;
  let list=DATA;
  if(date) list=DATA.filter(d=>d.jalsat.some(j=>j.tarikh==date));
  if(list.length==0){ div.innerHTML='<p>مفيش جلسات</p>'; return; }
  let html='<table><tr><th>رقم</th><th>سنة</th><th>المستأنف</th><th>القرار</th></tr>';
  list.forEach(d=>{
    html+=<tr><td>${d.raqm}</td><td>${d.sana}</td><td>${d.mostanef}</td><td>${d.jalsat[0]?.qarar||''}</td></tr>;
  });
  html+='</table>';
  div.innerHTML=html;
}

function openTasdeed(){
  const d=document.getElementById('qsDate')?.value;
  if(!d){alert('اختر تاريخ الجلسة الأول من فوق');return;}
  document.getElementById('tasdeedDateLabel').textContent=d;
  const m=document.getElementById('modalTasdeed');
  m.classList.remove('hidden');
  m.style.display='flex';
}

function confirmTasdeed(){
  const qarar=document.getElementById('tasdeedQarar').value;
  const next=document.getElementById('tasdeedNext').value;
  const date=document.getElementById('qsDate').value;
  if(!qarar){alert('اكتب القرار');return;}
  let count=0;
  DATA.forEach(item=>{
    item.jalsat.forEach(j=>{
      if(j.tarikh==date){ j.qarar=qarar; count++; }
    });
    if(next && item.jalsat.some(j=>j.tarikh==date)){
      item.jalsat.push({tarikh:next, qarar:''});
    }
  });
  saveData();
  closeModal('modalTasdeed');
  searchS();
  alert(تم تسديد ${count} جلسة);
}

function openTasdeedHokm(){
  const m=document.getElementById('modalTasdeedHokm');
  m.classList.remove('hidden');
  m.style.display='flex';
}
function confirmTasdeedHokm(){ closeModal('modalTasdeedHokm'); }
function closeModal(id){ document.getElementById(id).style.display='none'; document.getElementById(id).classList.add('hidden'); }