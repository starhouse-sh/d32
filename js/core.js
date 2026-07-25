// ========== قاعدة البيانات ==========
let DATA = [];
const KEY = 'appeals_v42_data';
let AHKAM = [];
const KEY_H = 'ahkam_v5_data';

// ========== دوال مساعدة ==========
function toArabicDigits(s){
  if(s==null||s=='') return '-';
  const ar=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  return String(s).replace(/[0-9]/g, d=>ar[d]);
}

function fmtDateDMY(s){
  if(!s) return '-';
  let d,m,y;
  let mt=String(s).match(/(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})/);
  if(mt){ d=mt[1]; m=mt[2]; y=mt[3]; }
  else {
    mt=String(s).match(/(\d{4})[-\/](\d{1,2})[-\/](\d{1,2})/);
    if(mt){ y=mt[1]; m=mt[2]; d=mt[3]; }
    else return toArabicDigits(s);
  }
  return toArabicDigits(`${parseInt(d)} / ${parseInt(m)} / ${y}`);
}

function fmtDateFromInput(val){
  if(!val) return '';
  const dt=new Date(val);
  return `${dt.getDate()} / ${dt.getMonth()+1} / ${dt.getFullYear()}`;
}

function parseDateStr(s){
  if(!s) return null;
  let m=s.match(/(\d+)\D+(\d+)\D+(\d+)/);
  if(!m) return null;
  let d=parseInt(m[1]),mo=parseInt(m[2]),y=parseInt(m[3]);
  if(m[1].length==4){ y=parseInt(m[1]); mo=parseInt(m[2]); d=parseInt(m[3]); }
  return {d,mo,y};
}

function sameDate(a,b){ return a&&b&&a.d==b.d&&a.mo==b.mo&&a.y==b.y; }

function detectDelim(l){
  const c1=(l.match(/;/g)||[]).length;
  const c2=(l.match(/,/g)||[]).length;
  const c3=(l.match(/،/g)||[]).length;
  if(c1>=c2&&c1>=c3) return ';';
  if(c3>=c2) return '،';
  return ',';
}

function norm(h){ return h.replace(/^\uFEFF/,'').trim().toLowerCase().replace(/_/g,' ').replace(/\s+/g,' ').trim(); }

// ========== التحميل والحفظ ==========
function loadData(){
  try{
    DATA=JSON.parse(localStorage.getItem(KEY)||'[]');
    DATA.forEach(function(d){ if(d.zawgy==null) d.zawgy=1; });
  }catch(e){ DATA=[]; }
}

function saveData(){ localStorage.setItem(KEY, JSON.stringify(DATA)); }

function loadAhkam(){
  try{ AHKAM=JSON.parse(localStorage.getItem(KEY_H)||'[]'); }catch(e){AHKAM=[];}
}

function saveAhkam(){ localStorage.setItem(KEY_H, JSON.stringify(AHKAM)); }

function clearData(){
  if(!confirm('مسح كل البيانات؟'))return;
  localStorage.removeItem(KEY);
  localStorage.removeItem(KEY_H);
  DATA=[]; AHKAM=[];
  document.getElementById('log').innerHTML='✅ تم المسح';
  updateStats();
}

function updateStats(){
  const mahgoz=DATA.filter(d=>d.hala && d.hala.includes('محجوز')).length;
  try{
    document.getElementById('statData').innerHTML=toArabicDigits(DATA.reduce(function(s,d){return s+(d.zawgy==null?1:d.zawgy);},0)) + ' <small>(' + toArabicDigits(DATA.length) + ' ملف)</small>';
  }catch(e){
    const el=document.getElementById('statData');
    if(el) el.innerHTML=toArabicDigits(DATA.length);
  }
  const el1=document.getElementById('statAhkam');
  if(el1) el1.innerHTML=toArabicDigits(AHKAM.length);
  const el2=document.getElementById('statMahgoz');
  if(el2) el2.innerHTML=toArabicDigits(mahgoz);
  const elK=document.getElementById('countKhobara');
  if(elK){
    const khList = DATA.filter(d=> d.jalsat && d.jalsat.some(j=> (j.qarar||'').includes('خبير') || (j.qarar||'').includes('طب شرعي'))).length;
    elK.textContent = khList;
  }
}

function closeM(id){ document.getElementById(id).style.display='none'; }

// تحميل أولي
loadData();
loadAhkam();