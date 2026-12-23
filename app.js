const $=id=>document.getElementById(id);
const POWER=['secret','best','worst','never','always','free','easy','fast','proven','mistake','truth','stop','start','ultimate','simple'];
function score(t){let s=0;const notes=[];const len=t.length;
 if(len>=35&&len<=60){s+=35;notes.push('✅ Ideal length');}else if(len<35){s+=15;notes.push('⚠ A bit short');}else{s+=10;notes.push('⚠ May get cut off');}
 if(/\d/.test(t)){s+=20;notes.push('✅ Has a number');}else notes.push('Add a number for clicks');
 if(POWER.some(w=>t.toLowerCase().includes(w))){s+=25;notes.push('✅ Power word');}else notes.push('Add a power word (secret, best, easy…)');
 if(t.includes('?')||t.includes('!')){s+=10;notes.push('✅ Curiosity punctuation');}
 if(/[A-Z]{3,}/.test(t)){s+=10;notes.push('✅ Emphasis word');}
 return {s:Math.min(100,s),notes};}
function gen(){const t=$('topic').value.trim()||'this topic',k=$('kw').value.trim()||t;
 const T=[`7 ${k} Tips Nobody Tells You`,`How to Master ${t} (Simple Guide)`,`STOP Making These ${t} Mistakes`,`The Truth About ${t} in 2026`,`I Tried ${t} for 30 Days — Honest Results`,`${k}: Beginner to Pro in One Video`,`5 Secrets of ${t} Experts Use Daily`,`Why ${t} Is Easier Than You Think`,`Best ${k} Tools — Free and Easy`,`What Happens When You Start ${t}?`,`${t} Explained in 10 Minutes`,`Never Do This With ${t} Again`];
 $('out').innerHTML=T.map(x=>{const sc=score(x);return `<div class="item"><span class="tag">Score ${sc.s}</span><b>${x}</b> <button onclick="navigator.clipboard.writeText('${x.replace(/'/g,"")}')">Copy</button></div>`;}).join('');}
$('mine').addEventListener('input',e=>{const sc=score(e.target.value);$('score').innerHTML=e.target.value?`<div class="item"><span class="kpi">${sc.s}/100</span><br>${sc.notes.join('<br>')}</div>`:'';});
