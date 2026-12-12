(function(root){'use strict';
const groups=[['ADMIN_FINE','FINE','PRISON','PRISON_OR_FINE','DEATH_OR_PRISON','CORRECTIVE_ORDER','WARNING'],['LICENSE_REVOCATION','LICENSE_SUSPENSION','LICENSE_EFFECT_SUSPENSION','CERTIFICATE_REVOCATION','CERTIFICATE_SUSPENSION_UNTIL_REPORT','LICENSE_OR_CERTIFICATE_REVOCATION_OR_SUSPENSION'],['BUSINESS_SUSPENSION','HANDLING_OR_BUSINESS_SUSPENSION','PERMIT_REVOCATION','DESIGNATION_REVOCATION','PERMIT_DESIGNATION_APPROVAL_REVOCATION','CLOSURE','PERMIT_REVOCATION_OR_CLOSURE','PERMIT_REVOCATION_OR_CLOSURE_OR_SUSPENSION','PERMIT_REVOCATION_OR_SUSPENSION_OR_CORRECTION','MEDICAL_BUSINESS_SUSPENSION_OR_REVOCATION_OR_CLOSURE','DESIGNATION_REVOCATION_OR_SUSPENSION','BUSINESS_SUSPENSION_OR_CLOSURE','CORRECTIVE_ORDER','WARNING'],['CORRECTIVE_ORDER','CORRECTION_ETC','CORRECTION_OR_SUSPENSION_ETC','CORRECTION_OR_USE_RESTRICTION','ADVERTISING_CORRECTION_MEASURES','EDUCATION_ORDER','WARNING','MOVEMENT_RESTRICTION'],['ADMIN_SURCHARGE','ADMIN_FINE','FINE','RECOVERY','RECOVERY_AND_REFUND','FUNDING_SUSPENSION','FEE_REDUCTION','PUBLIC_DISCLOSURE']];
const mercy=[['FINE','PRISON_OR_FINE'],['PRISON','PRISON_OR_FINE'],['WARNING','CORRECTIVE_ORDER']];
// Administrative labels that overlap in meaning must not compete, even on HARD.
const atoms={LICENSE_REVOCATION:['lr'],LICENSE_SUSPENSION:['ls'],LICENSE_EFFECT_SUSPENSION:['le'],CERTIFICATE_REVOCATION:['cr'],CERTIFICATE_SUSPENSION_UNTIL_REPORT:['cs'],LICENSE_OR_CERTIFICATE_REVOCATION_OR_SUSPENSION:['lr','ls','cr','cs'],BUSINESS_SUSPENSION:['bs'],HANDLING_OR_BUSINESS_SUSPENSION:['bs','hs'],PERMIT_REVOCATION:['pr'],DESIGNATION_REVOCATION:['dr'],PERMIT_DESIGNATION_APPROVAL_REVOCATION:['pr','dr','ar'],CLOSURE:['cl'],PERMIT_REVOCATION_OR_CLOSURE:['pr','cl'],PERMIT_REVOCATION_OR_CLOSURE_OR_SUSPENSION:['pr','cl','bs'],PERMIT_REVOCATION_OR_SUSPENSION_OR_CORRECTION:['pr','bs','co'],MEDICAL_BUSINESS_SUSPENSION_OR_REVOCATION_OR_CLOSURE:['bs','pr','cl'],DESIGNATION_REVOCATION_OR_SUSPENSION:['dr','bs'],BUSINESS_SUSPENSION_OR_CLOSURE:['bs','cl'],CORRECTIVE_ORDER:['co'],CORRECTION_ETC:['co'],CORRECTION_OR_SUSPENSION_ETC:['co','bs'],CORRECTION_OR_USE_RESTRICTION:['co','ur'],ADVERTISING_CORRECTION_MEASURES:['ad','pub'],PUBLIC_DISCLOSURE:['pub'],RECOVERY:['rec'],RECOVERY_AND_REFUND:['rec','refund']};
// The legal answer stays intact. Only the visible lane label is simplified.
// Explicit mappings are safer than splitting Korean legal terms on '·' or '등'.
const displayAtoms={
 PRISON_OR_FINE:['벌금'],FINE:['벌금'],ADMIN_FINE:['과태료'],PRISON:['징역'],DEATH_OR_PRISON:['사형','징역'],
 CORRECTIVE_ORDER:['시정명령'],WARNING:['경고'],CORRECTION_ETC:['시정명령'],CORRECTION_OR_SUSPENSION_ETC:['시정명령','정지명령'],
 CORRECTION_OR_USE_RESTRICTION:['시정명령','시설·장비 사용 제한','시설·장비 사용 금지'],
 PERMIT_REVOCATION_OR_SUSPENSION_OR_CORRECTION:['개설허가 취소','업무정지','시정명령'],
 PERMIT_REVOCATION_OR_CLOSURE_OR_SUSPENSION:['허가취소','폐쇄명령','업무정지'],
 PERMIT_REVOCATION_OR_CLOSURE:['허가취소','폐쇄명령'],
 MEDICAL_BUSINESS_SUSPENSION_OR_REVOCATION_OR_CLOSURE:['의료업 정지','개설허가 취소','폐쇄명령'],
 LICENSE_OR_CERTIFICATE_REVOCATION_OR_SUSPENSION:['면허취소','면허자격정지','자격취소','자격정지'],
 LICENSE_REVOCATION:['면허취소'],LICENSE_SUSPENSION:['면허자격정지'],LICENSE_EFFECT_SUSPENSION:['면허 효력 정지'],
 CERTIFICATE_REVOCATION:['자격취소'],CERTIFICATE_SUSPENSION_UNTIL_REPORT:['자격정지'],
 DESIGNATION_REVOCATION:['지정취소'],DESIGNATION_REVOCATION_OR_SUSPENSION:['지정취소','업무정지'],
 BUSINESS_SUSPENSION_OR_CLOSURE:['영업정지','폐쇄명령'],CLOSURE:['폐쇄명령'],BUSINESS_SUSPENSION:['업무정지'],
 HANDLING_OR_BUSINESS_SUSPENSION:['업무정지','취급정지'],
 PERMIT_DESIGNATION_APPROVAL_REVOCATION:['허가취소','지정취소','승인취소'],PERMIT_REVOCATION:['허가취소'],
 ADVERTISING_CORRECTION_MEASURES:['위반행위 중지','위반사실 공표','정정광고 명령'],
 MOVEMENT_RESTRICTION:['이동금지'],RECOVERY_AND_REFUND:['부당이득 징수','환자 환급'],RECOVERY:['부당이득 징수'],
 FUNDING_SUSPENSION:['재정 지원 중단'],FEE_REDUCTION:['수가 차감'],PUBLIC_DISCLOSURE:['위반사실 공표'],
 ADMIN_SURCHARGE:['과징금'],EDUCATION_ORDER:['교육명령']
};
// Terms in a compound answer are ALTERNATIVES (not separate simultaneous penalties).
const equivalentLabels={
 '개설허가 취소':'허가취소','의료업 정지':'업무정지','취급정지':'업무정지',
 '영업정지':'업무정지','자격정지':'면허자격정지','정지명령':'업무정지',
 '시설·장비 사용 금지':'시설·장비 사용 제한'
};
const canonical=s=>equivalentLabels[s]||s;
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s||'').replace(/[\s·.,!?()]/g,'');
function components(k,codes){return displayAtoms[k]||[codes[k]]}
function choices(q,records,codes,mode,r=Math.random){
 const answer=q.answer_code;
 const answerLabels=components(answer,codes);
 const answerAtoms=new Set((answer==='PRISON_OR_FINE'?['벌금','징역']:answer==='DEATH_OR_PRISON'?['사형','징역']:answerLabels).map(canonical));
 const blocked=new Set(records.filter(x=>x.id!==q.id&&x.law===q.law&&norm(x.case)===norm(q.case)).map(x=>x.answer_code));
 // Rare sanctions appear together only when the answer itself is rare.
 const rare=new Set(['DEATH_OR_PRISON','ADVERTISING_CORRECTION_MEASURES','MOVEMENT_RESTRICTION','RECOVERY_AND_REFUND','FEE_REDUCTION','FUNDING_SUSPENSION']);
 const preferred={
  ADMIN_FINE:['FINE','PRISON','PRISON_OR_FINE','CORRECTIVE_ORDER','WARNING','BUSINESS_SUSPENSION','ADMIN_SURCHARGE','LICENSE_SUSPENSION'],
  FINE:['ADMIN_FINE','PRISON','PRISON_OR_FINE','CORRECTIVE_ORDER','WARNING','BUSINESS_SUSPENSION'],
  PRISON:['ADMIN_FINE','FINE','PRISON_OR_FINE','CORRECTIVE_ORDER','WARNING','BUSINESS_SUSPENSION'],
  PRISON_OR_FINE:['ADMIN_FINE','FINE','PRISON','CORRECTIVE_ORDER','WARNING','BUSINESS_SUSPENSION'],
  CORRECTIVE_ORDER:['WARNING','ADMIN_FINE','FINE','BUSINESS_SUSPENSION','ADMIN_SURCHARGE','PERMIT_REVOCATION','CLOSURE'],
  WARNING:['CORRECTIVE_ORDER','ADMIN_FINE','FINE','BUSINESS_SUSPENSION','LICENSE_SUSPENSION'],
  BUSINESS_SUSPENSION:['WARNING','CORRECTIVE_ORDER','ADMIN_FINE','PERMIT_REVOCATION','CLOSURE','ADMIN_SURCHARGE'],
  LICENSE_REVOCATION:['LICENSE_SUSPENSION','CERTIFICATE_REVOCATION','LICENSE_EFFECT_SUSPENSION','CORRECTIVE_ORDER','WARNING'],
  LICENSE_SUSPENSION:['LICENSE_REVOCATION','LICENSE_EFFECT_SUSPENSION','CERTIFICATE_REVOCATION','WARNING','CORRECTIVE_ORDER'],
  DEATH_OR_PRISON:['PRISON','PRISON_OR_FINE','FINE','ADMIN_FINE','BUSINESS_SUSPENSION']
 };
 const candidateCodes=Object.keys(codes).filter(k=>k!==answer&&!blocked.has(k)&&(!rare.has(k)||rare.has(answer)));
 const answerLabel=answerLabels[Math.floor(r()*answerLabels.length)];
 const selected=[{code:answer,label:answerLabel,correct:true}];
 const used=new Set([canonical(answerLabel)]);
 const near=preferred[answer]||groups.filter(g=>g.includes(answer)).flat().filter(k=>!rare.has(k)||rare.has(answer));
 const ranked=shuffle(candidateCodes,r).map(k=>({k,weight:near.includes(k)?9:1}));
 // Always protect all the legally valid answer components from distractors.
 const eligible=()=>{
  let pool=[];
  for(const {k,weight} of ranked){
   if(selected.some(x=>x.code===k))continue;
   if((mode!=='HARD')&&mercy.some(pair=>pair.includes(answer)&&pair.includes(k)))continue;
   const variants=components(k,codes).filter(label=>!answerAtoms.has(canonical(label))&&!used.has(canonical(label)));
   if(!variants.length)continue;
   if((atoms[answer]||[]).some(a=>(atoms[k]||[]).includes(a)))continue;
   pool.push({k,weight,variants});
  }
  return pool;
 };
 const addChoice=(item)=>{
  const label=item.variants[Math.floor(r()*item.variants.length)];
  selected.push({code:item.k,label,correct:false});used.add(canonical(label));
 };
 // Exam-friendly contrast: let '벌금' and '과태료' coexist frequently.
 // The helper still respects mercy mode, answer aliases and one-correct-answer safety.
 const tryAdd=(code)=>{
  let found=eligible().find(x=>x.k===code);
  if(!found)return false;
  addChoice(found);return true;
 };
 if(answer==='FINE'&&r()<.82)tryAdd('ADMIN_FINE');
 else if(answer==='ADMIN_FINE'&&r()<.82)tryAdd('FINE');
 else if(['PRISON_OR_FINE','PRISON','CORRECTIVE_ORDER','WARNING','BUSINESS_SUSPENSION','LICENSE_SUSPENSION'].includes(answer)&&r()<.60){
  // First take both if space permits, otherwise just the fine category.
  tryAdd('FINE');
  tryAdd('ADMIN_FINE');
 }
 while(selected.length<4){
  let pool=eligible();
  if(!pool.length)throw Error('Not enough distinct choices '+q.id);
  const local=pool.filter(x=>near.includes(x.k));
  if(local.length>=4-selected.length)pool=local;
  let t=r()*pool.reduce((n,x)=>n+x.weight,0),choice=pool[pool.length-1];
  for(const x of pool){t-=x.weight;if(t<0){choice=x;break}}
  addChoice(choice);
 }
 return shuffle(selected,r);
}
function pick(records,mode,recent,r=Math.random){let pool=records.filter(q=>!recent.includes(q.id));if(!pool.length)pool=records;if(mode==='EASY'){let t=r(),s=t<.7?3:t<.95?2:1;let sub=pool.filter(q=>q.importance===s);if(sub.length)pool=sub}return pool[Math.floor(r()*pool.length)]}
// Mini-game core study prioritizes importance without repeating the last few items.
function pickStudy(records,mode,recent,r=Math.random){
 if(!records.length)throw Error('Empty study pool');
 if(mode!=='EASY'&&recent.length>=records.length)recent.length=0;
 let pool=records.filter(q=>!recent.includes(q.id));
 if(!pool.length)pool=records;
 if(mode==='EASY'){
  const tiers=[{n:3,w:70},{n:2,w:25},{n:1,w:5}].map(t=>({...t,pool:pool.filter(q=>q.importance===t.n)})).filter(t=>t.pool.length);
  if(tiers.length){let x=r()*tiers.reduce((a,t)=>a+t.w,0);for(const t of tiers){x-=t.w;if(x<0){pool=t.pool;break}}}
 }
 const q=pool[Math.floor(r()*pool.length)];recent.push(q.id);
 if(mode==='EASY'){const keep=Math.min(6,Math.floor(records.length/3),records.length-1);while(recent.length>keep)recent.shift()}
 return q;
}
function outcome(energy,correct,remaining,total,importance=2){const rate=({1:90,2:80,3:70})[importance]??80;return {energy:correct?Math.min(150,energy+2):Math.max(0,Math.floor(energy*rate/100)),points:correct?100+Math.round(100*Math.max(0,Math.min(1,remaining/total))):0}}
function extraInfectionChoices(q,r=Math.random){const g=q.grade;if(![0,1,2,3,4].includes(g))throw Error("Invalid EXTRA grade "+q.id);const b=g===0||(g!==1&&r()<({2:.15,3:.7,4:.7}[g]));return (b?[2,3,4,0]:[1,2,3,4]).map(n=>({code:n===0?"NOT_STATUTORY":"GRADE_"+n,label:n===0?"아님":n+"급",correct:n===g}))}
function pickInfectionExtra(records,mode,recent,r=Math.random){if(mode!=="EASY")return pickStudy(records,mode,recent,r);let available=records.filter(q=>!recent.includes(q.id));if(!available.length)available=records;const grades=[...new Set(available.map(q=>q.grade))];const weights=grades.map(g=>g===0?.25:1);let ticket=r()*weights.reduce((a,b)=>a+b,0),grade=grades[grades.length-1];for(let i=0;i<grades.length;i++){ticket-=weights[i];if(ticket<0){grade=grades[i];break}}const subset=available.filter(q=>q.grade===grade);const local=[];const q=pickStudy(subset,mode,local,r);recent.push(q.id);while(recent.length>Math.min(6,Math.floor(records.length/3),records.length-1))recent.shift();return q;}
function infectionChoices(q){if(![1,2,3,4].includes(q.grade))throw Error("Invalid infection grade "+q.id);return [1,2,3,4].map(n=>({code:"GRADE_"+n,label:n+"급",correct:n===q.grade}))}
// Curated per-question alternatives only; similarity ranks, never authorizes.
function similarity(a,b){
 const grams=s=>{s=String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');return new Set([...s].slice(0,-1).map((c,i)=>c+[...s][i+1]))};
 const A=grams(a),B=grams(b);let overlap=0;for(const x of A)if(B.has(x))overlap++;return (A.size+B.size)?2*overlap/(A.size+B.size):0;
}
function factChoices(q,r=Math.random){
 if(!Array.isArray(q.options)||q.options.length!==4||new Set(q.options).size!==4||!q.options.includes(q.answer))throw Error("Invalid fact choices "+q.id);
 let labels=[...q.options];
 const extra=Array.isArray(q.confusion_options)?[...new Set(q.confusion_options)].filter(x=>typeof x==='string'&&x.trim()&&!labels.includes(x)&&norm(x)!==norm(q.answer)):[];
 if(extra.length&&r()<.65){
  // Preserve two original distractors. Replace the least similar original (random ties).
  const old=shuffle(labels.filter(x=>x!==q.answer),r).sort((a,b)=>similarity(a,q.answer)-similarity(b,q.answer))[0];
  const weighted=extra.map(x=>({x,w:1+4*similarity(x,q.answer)}));let t=r()*weighted.reduce((a,b)=>a+b.w,0),chosen=weighted[weighted.length-1].x;
  for(const e of weighted){t-=e.w;if(t<0){chosen=e.x;break}}
  labels[labels.indexOf(old)]=chosen;
 }
 return shuffle(labels.map((label,i)=>({code:q.id+"-"+i,label,correct:label===q.answer})),r);
}
const api={choices,infectionChoices,extraInfectionChoices,pickInfectionExtra,factChoices,pick,pickStudy,outcome,mercy,atoms,norm,components,canonical,displayAtoms};if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(typeof window!=='undefined'?window:globalThis);
