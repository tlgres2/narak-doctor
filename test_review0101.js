const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('app.js','utf8'),D=JSON.parse(fs.readFileSync('data/offline.js','utf8').slice('window.LEX_DATA='.length,-1));
const nodes={},node=id=>nodes[id]??(nodes[id]={innerHTML:'',hidden:false,classList:{add(){},remove(){}},querySelector(){return {insertAdjacentElement(){}}}});
const ctx={D,$:node,esc:x=>String(x??''),highlight:String,counterparts:()=>[],related:()=>[],orgs:()=>[],miniModes:[],annotationHTML:()=>'',counterpartHTML:()=>'',syncNotesPanel(){}};vm.createContext(ctx);
vm.runInContext(s.slice(s.indexOf('function displayLegalValue'),s.indexOf('const pairedGroups'))+s.slice(s.indexOf('function renderReview'),s.indexOf('function judge')),ctx);
let count=0;for(const q of D.questions.records.filter(q=>q.reissue_restriction)){ctx.renderReview(q,true,100);const h=node('review').innerHTML,c=ctx.details(q);for(const out of [h,c]){assert(!out.includes('"years"'));assert(!out.includes('"permanent"'));assert(out.includes(q.reissue_restriction.note));}count++;}assert.equal(count,16);console.log('16 structured reissue values: game review and codex PASS');
