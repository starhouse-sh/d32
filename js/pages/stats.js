// ========== الإحصائيات ==========
let months=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];

function populateMonths(){
  const el=document.getElementById('statsMonth'); if(!el) return;
  el.innerHTML=months.map((m,i)=>`<option value="${i+1}">${m}</option>`).join('');
  const yEl=document.getElementById('statsYear'); if(yEl){ let y=new Date().getFullYear(); yEl.innerHTML=''; for(let i=y-2;i<=y+1;i++) yEl.innerHTML+=`<option value="${i}" ${i==y?'selected':''}>${i}</option>`; }
}
function populateWeekMonths(){ populateMonths(); const el=document.getElementById('weekMonth'); if(el) el.innerHTML=months.map((m,i)=>`<option value="${i+1}">${m}</option>`).join(''); }

function buildStats(){
  const m=parseInt(document.getElementById('statsMonth').value);
  const y=parseInt(document.getElementById('statsYear').value);
  let total=0, mahgoz=0, mahkom=0, matbo3=0;
  DATA.forEach(d=>{
    if(!d.jalsat) return;
    d.jalsat.forEach(j=>{
      const pd=parseDateStr(j.tarikh);
      if(pd && pd.mo==m && pd.y==y){
        total++;
        if((j.qarar||'').includes('محجوز')) mahgoz++;
        if((j.qarar||'').includes('شطب')) matbo3++;
      }
    });
  });
  mahkom=AHKAM.filter(h=>{ const pd=parseDateStr(h.tarikh); return pd&&pd.mo==m&&pd.y==y; }).length;
  const area=document.getElementById('sheet1Print');
  if(!area) return;
  area.innerHTML=`<table><tr><th>البيان</th><th>العدد</th></tr>
  <tr><td>إجمالي الجلسات في ${months[m-1]} ${toArabicDigits(y)}</td><td>${toArabicDigits(total)}</td></tr>
  <tr><td>محجوز للحكم</td><td>${toArabicDigits(mahgoz)}</td></tr>
  <tr><td>محكوم فيه</td><td>${toArabicDigits(mahkom)}</td></tr>
  <tr><td>مشطوب</td><td>${toArabicDigits(matbo3)}</td></tr></table>`;
}

function buildYearStats(){
  let map={};
  DATA.forEach(d=>{ const y=d.sana; if(!map[y]) map[y]={count:0}; map[y].count++; });
  const area=document.getElementById('yearSummaryPrint'); if(!area) return;
  let html='<table><tr><th>السنة القضائية</th><th>عدد الملفات</th></tr>';
  Object.keys(map).sort().forEach(y=>{ html+=`<tr><td>${toArabicDigits(y)}</td><td>${toArabicDigits(map[y].count)}</td></tr>`; });
  html+='</table>'; area.innerHTML=html;
}

function buildWeekStats(){
  const m=parseInt(document.getElementById('weekMonth')?.value||new Date().getMonth()+1);
  const y=parseInt(document.getElementById('weekYear')?.value||new Date().getFullYear());
  let weeks={1:0,2:0,3:0,4:0};
  DATA.forEach(d=>{
    d.jalsat?.forEach(j=>{
      const pd=parseDateStr(j.tarikh);
      if(pd&&pd.mo==m&&pd.y==y){
        const week=Math.ceil(pd.d/7); if(week<=4) weeks[week]++;
      }
    });
  });
  const area=document.getElementById('weekPrintArea'); if(!area) return;
  let html=`<h4>إحصائية شهر ${months[m-1]} ${toArabicDigits(y)} (أسبوعية)</h4><table><tr><th>الأسبوع</th><th>العدد</th></tr>`;
  for(let i=1;i<=4;i++) html+=`<tr><td>الأسبوع ${toArabicDigits(i)}</td><td>${toArabicDigits(weeks[i])}</td></tr>`;
  html+='</table>'; area.innerHTML=html;
}

function printSheet1(){ window.print(); }
function printYearSummary(){ window.print(); }
function printWeekStats(){ window.print(); }