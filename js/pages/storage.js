let DATA = JSON.parse(localStorage.getItem('DATA32')||'[]');
let AHKAM = JSON.parse(localStorage.getItem('AHKAM32')||'[]');

function saveData(){
  localStorage.setItem('DATA32', JSON.stringify(DATA));
  updateStats();
}
function saveAhkam(){
  localStorage.setItem('AHKAM32', JSON.stringify(AHKAM));
}
function updateStats(){
  const cAll=document.getElementById('countAll');
  if(cAll) cAll.textContent=DATA.length;
  const cMah=document.getElementById('countMahgoz');
  if(cMah) cMah.textContent=DATA.filter(d=>d.hala&&d.hala.includes('محجوز')).length;
  const cHokm=document.getElementById('countHokm');
  if(cHokm) cHokm.textContent=AHKAM.length;
}
function toArabicDigits(n){ return String(n); }
function detectDelim(l){ return (l.match(/;/g)||[]).length>(l.match(/,/g)||[]).length?';':','; }
function norm(s){ return String(s||'').replace(/[\u064B-\u065F]/g,'').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/أ|إ|آ/g,'ا').replace(/\s+/g,'').replace(/_/g,'').toLowerCase(); }
function fmtDateFromInput(d){ return d; }

document.addEventListener('DOMContentLoaded', updateStats);