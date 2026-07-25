// ========== متغيرات تسديد الأحكام ==========
let currentHokmTasdeedList=[];
let currentHokmIdx=0;
let counters={taaid:0,ta3dil:0,elghaa:0,tamhidi:0,i3ada:0};

function searchH(){
  const dateVal=document.getElementById('qhDate').value;
  const judgeVal=document.getElementById('qhJudge')?.value.trim();
  let filtered=[...AHKAM];
  if(dateVal){
    const dt=new Date(dateVal);
    const target={d:dt.getDate(),mo:dt.getMonth()+1,y:dt.getFullYear()};
    filtered=filtered.filter(h=>{ const pd=parseDateStr(h.tarikh); return pd && pd.d==target.d && pd.mo==target.mo && pd.y==target.y; });
  }
  if(judgeVal){
    filtered=filtered.filter(h=>String(h.judge||'').trim()==judgeVal);
  }
  renderH(filtered);
}

function renderH(list){
  const div=document.getElementById('resH');
  if(!div) return;
  if(list.length==0){
    div.innerHTML='<p style="padding:20px;text-align:center">لا توجد أحكام بهذا الفلتر - إجمالي المحفوظ: '+toArabicDigits(AHKAM.length)+'</p>';
    return;
  }
  let h='<table><tr><th class="hkam">م</th><th class="hkam">رقم / سنة</th><th class="hkam">المستأنف</th><th class="hkam">كود القاضي</th><th class="hkam">قرار الحكم</th><th class="hkam">نوع</th><th class="hkam">إجراءات</th></tr>';
  list.forEach((hk,i)=>{
    const linked=DATA.find(d=>String(d.raqm)==String(hk.raqm)&&String(d.sana)==String(hk.sana));
    const mostanef=linked?linked.mostanef:hk.mostanef||'-';
    let typeTxt=(hk.no3_qat3i||hk.no3_tamhidi||hk.no3_hokm||'-');
    h+=`<tr><td>${toArabicDigits(i+1)}</td><td><b>${toArabicDigits(hk.raqm)} / ${toArabicDigits(hk.sana)}</b></td><td>${mostanef}</td><td style="background:#fff3cd;font-weight:bold;text-align:center">${toArabicDigits(hk.judge||'-')}</td><td style="background:#e8f5e9">${hk.qarar||'-'}<br><small>${fmtDateDMY(hk.tarikh)}</small></td><td>${typeTxt}</td><td><button class="btn btn-red" style="padding:2px 5px" onclick="delHokm(${AHKAM.indexOf(hk)})">🗑</button></td></tr>`;
  });
  h+='</table>';
  div.innerHTML=h;
}

function clearFilterH(){ document.getElementById('qhDate').value=''; const j=document.getElementById('qhJudge'); if(j) j.value=''; renderH(AHKAM); }
function delHokm(idx){ if(!confirm('حذف الحكم؟'))return; AHKAM.splice(idx,1); saveAhkam(); searchH(); }

function openTasdeedHokm(){
  let list=[];
  const dateVal=document.getElementById('qhDate').value;
  if(dateVal){
    const dt=new Date(dateVal); const target={d:dt.getDate(),mo:dt.getMonth()+1,y:dt.getFullYear()};
    DATA.forEach(ap=>{
      const last=ap.jalsat.length?ap.jalsat[ap.jalsat.length-1]:null;
      if(last){
        const pd=parseDateStr(last.tarikh);
        if(pd && pd.d==target.d && pd.mo==target.mo && pd.y==target.y && (last.qarar.includes('محجوز') || ap.hala.includes('محجوز'))){
          list.push({ap,s:last});
        }
      }
    });
  }
  if(list.length==0){
    DATA.forEach(ap=>{
      if(ap.hala && ap.hala.includes('محجوز')){
        const last=ap.jalsat[ap.jalsat.length-1];
        list.push({ap,s:last});
      }
    });
  }
  if(list.length==0){ alert('لا توجد قضايا محجوزة للحكم'); return; }
  currentHokmTasdeedList=list; currentHokmIdx=0;
  counters={taaid:0,ta3dil:0,elghaa:0,tamhidi:0,i3ada:0};
  AHKAM.forEach(h=>{ if(h.no3_qat3i=='تأييد') counters.taaid++; if(h.no3_qat3i=='تعديل') counters.ta3dil++; if(h.no3_qat3i=='إلغاء') counters.elghaa++; });
  updateCounters(); showHokmCase();
  document.getElementById('modalTasdeedHokm').style.display='block';
}

function showHokmCase(){
  if(currentHokmTasdeedList.length==0) return;
  const o=currentHokmTasdeedList[currentHokmIdx];
  const ap=o.ap;
  document.getElementById('hokmTop').innerHTML=`القضية رقم ${toArabicDigits(currentHokmIdx+1)} - ${toArabicDigits(ap.raqm)} / ${toArabicDigits(ap.sana)} - ${ap.mostanef||''}`;
  document.getElementById('hokmCounter').innerHTML=`${toArabicDigits(currentHokmIdx+1)} / ${toArabicDigits(currentHokmTasdeedList.length)}`;
  document.getElementById('hokmDetails').innerHTML=`<b>ضده:</b> ${ap.ded||'-'} | <b>آخر جلسة:</b> ${fmtDateDMY(o.s.tarikh)}`;
  document.getElementById('ta3dilText').value=''; document.getElementById('elghaaText').value=''; document.getElementById('taaidText').value='';
}

function prevHokmCase(){ if(currentHokmIdx>0){ currentHokmIdx--; showHokmCase(); } }
function nextHokmCase(){ if(currentHokmIdx < currentHokmTasdeedList.length-1){ currentHokmIdx++; showHokmCase(); } }
function updateCounters(){ const el=document.getElementById('hokmCounters'); if(el) el.innerHTML=`تأييد: ${toArabicDigits(counters.taaid)} - تعديل: ${toArabicDigits(counters.ta3dil)} - إلغاء: ${toArabicDigits(counters.elghaa)}`; }
function toggleDrop(id,e){ e.stopPropagation(); document.getElementById(id).classList.toggle('show'); }
function setElghaa(txt){ document.getElementById('elghaaText').value=txt; document.getElementById('elghaaDiv').classList.remove('show'); }
function setTaaid(txt){ document.getElementById('taaidText').value=txt; document.getElementById('taaidDiv').classList.remove('show'); }

function saveQat3i(type){
  const o=currentHokmTasdeedList[currentHokmIdx];
  const ap=DATA.find(x=>x.id==o.ap.id);
  let qarar='';
  if(type=='تعديل') qarar=document.getElementById('ta3dilText').value.trim();
  else if(type=='إلغاء') qarar=document.getElementById('elghaaText').value.trim();
  else if(type=='تأييد') qarar=document.getElementById('taaidText').value.trim();
  if(!qarar){ alert('اكتب منطوق الحكم'); return; }
  const qhDateVal=document.getElementById('qhDate').value;
  const fmt=qhDateVal?fmtDateFromInput(qhDateVal):fmtDateFromInput(new Date().toISOString().split('T')[0]);
  const obj={id:Date.now()+Math.random(),raqm:ap.raqm,sana:ap.sana,tarikh:fmt,judge:ap.judge||'',qarar,no3_hokm:'قطعي',no3_qat3i:type,mostanef:ap.mostanef,ded:ap.ded};
  AHKAM.push(obj);
  if(type=='تأييد') counters.taaid++; if(type=='تعديل') counters.ta3dil++; if(type=='إلغاء') counters.elghaa++;
  updateCounters(); ap.hala='محكوم فيها - '+type;
  saveAhkam(); saveData(); searchH();
  if(currentHokmIdx < currentHokmTasdeedList.length-1){ currentHokmIdx++; showHokmCase(); } else { alert('✅ تم تسديد كل الأحكام'); closeM('modalTasdeedHokm'); }
}