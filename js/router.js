const pages = {
  'import': 'pages/import.html',
  'manual': 'pages/manual.html',
  'sessions': 'pages/session.html',
  'session': 'pages/session.html',
  'ahkam': 'pages/ahkam.html',
  'appeals': 'pages/appeals.html',
  'khobara': 'pages/hkobara.html',
  'hkobara': 'pages/hkobara.html',
  'mahader': 'pages/mahader.html',
  'stats-month': 'pages/stats--month.html',
  'stats-week': 'pages/stats-week.html',
  'stats-year': 'pages/stats-year.html',
  'settings': 'pages/settings.html'
};

async function showPage(name){
  // اقفل الدروب داون
  document.querySelectorAll('.dropdown').forEach(d=>{
    if(d) d.style.display='none';
  });

  const container = document.getElementById('app-container');
  if(!container){
    alert('مفيش app-container');
    return;
  }

  // لو اسم الصفحة مش موجود افتح الاستيراد
  const url = pages[name] || pages['import'];

  try{
    // اضافة?v= عشان المتصفح ميقراش من الكاش الفاضي
    const res = await fetch(url + '?v=' + Date.now());
    if(!res.ok) throw new Error('الملف مش موجود: ' + url);
    const html = await res.text();

    // لو الملف فاضي
    if(!html.trim()){
      container.innerHTML = <div class="card" style="color:red">⚠️ ملف ${url} فاضي لسه - حط الكود جواه</div>;
      return;
    }

    container.innerHTML = html;

    // شغل دوال البحث تلقائيا
    setTimeout(()=>{
      if(name.includes('session') || name.includes('sessions')){
        if(typeof searchS === 'function') searchS();
      }
      if(name === 'ahkam'){
        if(typeof searchH === 'function') searchH();
      }
      if(name === 'appeals'){
        if(typeof renderAppeals === 'function') renderAppeals();
      }
      if(name === 'import'){
        updateStats();
      }
    }, 100);

  }catch(e){
    container.innerHTML = `
      <div class="card" style="color:red">
        <h3>خطأ تحميل الصفحة</h3>
        <p>الملف: ${url}</p>
        <p>الخطأ: ${e.message}</p>
        <p>اتأكد انك فاتح من Live Server وان فولدر pages موجود</p>
      </div>
    `;
    console.error(e);
  }
}

function toggleDrop(id){
  const el = document.getElementById(id);
  if(!el) return;
  const isVisible = el.style.display === 'flex';
  document.querySelectorAll('.dropdown').forEach(d=>d.style.display='none');
  el.style.display = isVisible? 'none' : 'flex';
}

function closeModal(id){
  const el = document.getElementById(id);
  if(el){
    el.style.display = 'none';
    el.classList.add('hidden');
  }
}

function openModal(id){
  const el = document.getElementById(id);
  if(el){
    el.classList.remove('hidden');
    el.style.display = 'flex';
  }
}

// اقفل الدروب داون لما تدوس بره
document.addEventListener('click', (e)=>{
  if(!e.target.closest('nav')){
    document.querySelectorAll('.dropdown').forEach(d=>d.style.display='none');
  }
});

// أول ما الصفحة تحمل افتح الاستيراد
document.addEventListener('DOMContentLoaded', ()=>{
  showPage('import');
  if(typeof updateStats === 'function') updateStats();
});