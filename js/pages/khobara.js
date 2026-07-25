let currentKhobaraFilter='all';
function getKhobaraList(){
  let L=[];
  DATA.forEach(d=>{
    let is=false;
    if(d.jalsat) d.jalsat.forEach(j=>{ if((j.qarar||'').includes('خبير') || (j.qarar||'').includes('طب شرعي')) is=true; });
    if(is) L.push(d);
  });
  return L;
}
function renderKhobara(){
  let list=getKhobaraList();
  document.getElementById('countKhobara').textContent=list.length;
  const el=document.getElementById('khobaraList');
  if(!el) return;
  if(list.length==0){ el.innerHTML='<p style="text-align:center;padding:20px">لا توجد قضايا خبراء</p>'; return; }
  let h='<table><tr><th>رقم</th><th>الخصوم</th><th>آخر قرار</th></tr>';
  list.forEach(d=>{ h+=`<tr><td>${d.raqm}/${d.sana}</td><td>${d.mostanef||''} ضد ${d.ded||''}</td><td>${d.jalsat[d.jalsat.length-1]?.qarar||''}</td></tr>`; });
  h+='</table>'; el.innerHTML=h;
}
function filterKhobara(f){ currentKhobaraFilter=f; renderKhobara(); }