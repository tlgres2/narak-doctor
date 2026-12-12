const assert=require('node:assert/strict');const E=require('./engine');const fs=require('fs');
let state=123456789;const rng=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
let total=0,eligible=0,changed=0,eligibleRuns=0;
for(const mode of ['authorities','toxicology','biostatistics','epidemiology','socialmedicine','durations']){
 const qs=JSON.parse(fs.readFileSync('data/minigames/'+mode+'.json')).records;
 for(const q of qs){const extras=q.confusion_options||[];if(extras.length)eligible++;assert.equal(new Set(extras).size,extras.length);assert(extras.every(x=>!q.options.includes(x)&&x!==q.answer));let varied=0;const seen=new Set();
 for(let i=0;i<200;i++){const result=E.factChoices(q,rng);total++;assert.equal(result.length,4);assert.equal(new Set(result.map(x=>x.label)).size,4);assert.equal(result.filter(x=>x.correct).length,1);assert.equal(result.find(x=>x.correct).label,q.answer);const added=result.filter(x=>!q.options.includes(x.label));assert(added.length<=1);assert(added.every(x=>extras.includes(x.label)));if(extras.length)eligibleRuns++;if(added.length){changed++;varied++;seen.add(added[0].label)}}
 if(extras.length){assert(varied>70&&varied<165,q.id+' rate '+varied);assert(seen.size>0)}else assert.equal(varied,0);
 }
}
console.log({total,eligible,eligibleRuns,changed,rate:changed/eligibleRuns});
