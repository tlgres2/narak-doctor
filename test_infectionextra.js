const assert=require('node:assert/strict'), E=require('./engine'), fs=require('fs');
const read=n=>JSON.parse(fs.readFileSync('data/minigames/'+n+'.json'));
const d=read('infectionextra'),classic=read('infections').records, p=new Map(d.profiles.map(x=>[x.id,x]));
assert.equal(p.size,138);assert.equal(d.records.length,155);assert.equal(d.groups.length,25);
assert.equal(new Set(d.records.map(x=>x.id)).size,155);assert(classic.every(q=>p.get(q.id).grade===q.grade));
assert(d.groups.every(g=>g.profile_ids.every(id=>p.has(id))));assert(d.profiles.every(x=>x.source_ids.every(id=>d.sources[id])));
let state=12345;const rng=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),counts={};
for(const q of d.records){assert(q.question_ready&&!q.retired);assert.equal(q.grade,p.get(q.profile_id).grade);let c=counts[q.grade]??={b:0,n:0};for(let i=0;i<200;i++){let a=E.extraInfectionChoices(q,rng);assert.equal(a.filter(x=>x.correct).length,1);assert.equal(a.find(x=>x.correct).code,q.answer_code);let labels=a.map(x=>x.label).join(',');assert(['1급,2급,3급,4급','2급,3급,4급,아님'].includes(labels));c.n++;if(a[3].label==='아님')c.b++}}
for(const q of classic)assert.equal(E.infectionChoices(q).map(x=>x.label).join(','),'1급,2급,3급,4급');
for(const [g,c] of Object.entries(counts))assert(Math.abs(c.b/c.n-d.lane_rules.probability_B[g])<.04);
let recent=[];for(let cycle=0;cycle<3;cycle++){let seen=new Set();for(let i=0;i<155;i++){let q=E.pickInfectionExtra(d.records,'NORMAL',recent,rng);assert(!seen.has(q.id));seen.add(q.id)}}
recent=[];let easy={};for(let i=0;i<10000;i++){let q=E.pickInfectionExtra(d.records,'EASY',recent,rng);easy[q.grade]=(easy[q.grade]||0)+1}
console.log({laneTests:31000,counts,normalCycles:3,easy});
