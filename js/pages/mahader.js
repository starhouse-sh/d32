// ========== محاضر الجلسات ==========
function buildMahdar(){
  const dateVal=document.getElementById('mhDate').value;
  const type=document.getElementById('mhType').value;
  if(!dateVal){ alert('اختر تاريخ الجلسة'); return; }
  const dt=new Date(dateVal);
  const target={d:dt.getDate(),mo:dt.getMonth()+1,y:dt.getFullYear()};
  let list=[];
  DATA.forEach(ap=>{
    if(!ap.jalsat) return;
    ap.jalsat.forEach(j=>{
      const dateStr=(j.asasy&&parseDateStr(j.asasy))?j.asasy:j.tarikh;
      const pd=parseDateStr(dateStr);
      if(pd && pd.d==target.d && pd.mo==target.mo && pd.y==target.y){
        const qarar=j.qarar||'';
        const isMahgoz=qarar.includes('محجوز')||qarar.includes('للحكم');
        if((type=='all') || (type=='mahgoz'&&isMahgoz) || (type=='motadawel'&&!isMahgoz)){
          list.push({ap,qarar,dateStr});
        }
      }
    });
  });
  list.sort((a,b)=>parseInt(a.ap.raqm)-parseInt(b.ap.raqm));
  let html=`<div style="text-align:center;border:2px solid #000;padding:10px;margin-bottom:10px">
  <h3>محضر جلسة يوم ${toArabicDigits(target.d)} / ${toArabicDigits(target.mo)} / ${toArabicDigits(target.y)}</h3>
  <p>الدائرة ${toArabicDigits(loadDairaSettings().dairaNo)} - ${loadDairaSettings().week}</p></div>`;
  html+='<table><tr><th>م</th><th>رقم القضية</th><th>الخصوم</th><th>القرار</th></tr>';
  list.forEach((o,i)=>{
    html+=`<tr><td>${toArabicDigits(i+1)}</td><td>${toArabicDigits(o.ap.raqm)}/${toArabicDigits(o.ap.sana)}</td><td>${o.ap.mostanef||''}<br>ضد<br>${o.ap.ded||''}</td><td>${o.qarar}</td></tr>`;
  });
  html+='</table>';
  document.getElementById('mhDisplay').innerHTML=html;
  document.getElementById('mhPrintArea').innerHTML=html;
  document.getElementById('mhCount').innerHTML='عدد القضايا: '+toArabicDigits(list.length);
}
function printMahdar(){ const content=document.getElementById('mhPrintArea').innerHTML; const w=window.open('','','width=900,height=700'); w.document.write('<html><head><meta charset="UTF-8"><style>body{font-family:Tahoma;direction:rtl} table{width:100%;border-collapse:collapse} th,td{border:1px solid #000;padding:5px;font-size:11px}</style></head><body>'+content+'</body></html>'); w.document.close(); w.print(); }