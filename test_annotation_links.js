const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const D=JSON.parse(fs.readFileSync('data/offline.js','utf8').slice('window.LEX_DATA='.length,-1));
const s=fs.readFileSync('app.js','utf8'),ctx={D,esc:x=>String(x??'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),examDetailsFor:()=>'',infectionNotes:()=>'<p>clinical</p>'};
vm.createContext(ctx);vm.runInContext(s.slice(s.indexOf('function visibleCondition'),s.indexOf('function details(q)')),ctx);
const qs=[...D.questions.records,...['durations','authorities','infections','infectionextra'].flatMap(m=>D[m].records)];
let count=0;for(const q of qs){const h=ctx.annotationHTML(q);const links=D.annotations.annotations.filter(a=>a.publish&&(a.question_ids.includes(q.id)||a.mini_question_ids?.includes(q.id)||a.facts.some(f=>f.id===q.source_data_id)));for(const a of links)assert(h.includes(ctx.esc(a.title)),q.id+' '+a.id);assert(!h.includes('undefined'),q.id);assert((h.match(/class="annotation" open/g)||[]).length<=1,q.id);count+=links.length;}
for(const a of D.annotations.annotations.filter(a=>a.id.startsWith('LINK-')))for(const f of a.facts){assert(f.source_question_ids.length);assert(f.source_question_ids.every(i=>qs.some(q=>q.id===i)));}
console.log(qs.length+' legal questions rendered; '+count+' comparison links verified');
