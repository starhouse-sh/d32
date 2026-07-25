function doImport(){
  const file=document.getElementById('fileInput').files[0];
  if(!file){alert('اختار ملف المتداول');return;}
  const reader=new FileReader();
  reader.onload=function(e){
    let text=e.target.result.replace(/^\uFEFF/,'');
    const lines=text.split(/\r?\n/).filter(l=>l.trim()!='');
    if(lines.length<2){alert('الملف فاضي');return;}
    const delim=detectDelim(lines[0]);
    const rawH=lines[0].split(delim).map(x=>x.replace(/"/g,'').trim());
    const normH=rawH.map(norm);
    function findIdx(keys){
      for(let k of keys){
        let nk=norm(k);
        let i=normH.findIndex(h=>h.includes(nk));
        if(i>=0) return i;
      }
      return -1;
    }
    const map={
      raqm: findIdx(['رقم الاستئناف']),
      sana: findIdx(['سنه الاستئناف','سنة الاستئناف']),
      mostanef: findIdx(['اسم المستأنف']),
      ded: findIdx(['اسم المستأنف ضده']),
      no3: findIdx(['نوع الدعوي','نوع الدعوى']),
      asas: findIdx(['رقم الدعوي سنه الدعوي','رقم الدعوى']),
      mahkama: findIdx(['المحكمه الابتدائيه','المحكمة']),
      hokmAwal: findIdx(['حكم اول درجه']),
      sessDate: findIdx(['تاريخ الجلسه']),
      sessDec: findIdx(['قرار الجلسه']),
      hala: findIdx(['حاله القضيه','حالة القضية']),
      judge: findIdx(['كود القاضي']),
      mofrad: findIdx(['المفردات']),
      molahazat: findIdx(['ملحوظات']),
      tarikhQaid: findIdx(['تاريخ القيد'])
    };

    const groups={};
    for(let i=1;i<lines.length;i++){
      const cols=lines[i].split(delim).map(x=>x.replace(/"/g,'').trim());
      if(cols.length<3) continue;
      const g=(k)=>{ const idx=map[k]; return idx>=0&&idx<cols.length?cols[idx]:''; };
      let aNum=g('raqm'); let aYear=g('sana');
      if(!aNum) continue;
      aNum=aNum.replace(/\D/g,''); aYear=aYear.replace(/\D/g,'');
      const key=aNum+'_'+aYear;
      if(!groups[key]){
        groups[key]={
          id:Date.now()+i, raqm:aNum, sana:aYear,
          mostanef:g('mostanef'), ded:g('ded'), no3:g('no3'),
          raqmAsas:g('asas'), mahkama:g('mahkama'),
          hokmAwal:g('hokmAwal'), hala:g('hala')||'متداولة',
          mofradat:g('mofrad'), molahazat:g('molahazat'),
          judge:g('judge'), tarikhQaid:g('tarikhQaid'),
          jalsat:[]
        };
      }
      const sd=g('sessDate');
      if(sd) groups[key].jalsat.push({tarikh:sd, qarar:g('sessDec')||''});
    }

    DATA=Object.values(groups);
    saveData();
    document.getElementById('log').innerHTML=✅ تم حفظ ${DATA.length} استئناف<br>الأعمدة: ${rawH.join(' | ')};
    alert(تم استيراد ${DATA.length} قضية);
  };
  reader.readAsText(file,'UTF-8');
}

function doImportAhkam(){
  alert('استورد المتداول الأول وبعدين نظبط الأحكام');
}