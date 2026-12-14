"""Basic pre-deployment checks for a Narak Doctor static site."""
import json
import re
import shutil
import subprocess
from pathlib import Path

root=Path(__file__).resolve().parent
for name in ['index.html','style.css','engine.js','app.js','audio.js','.nojekyll']:
    assert (root/name).is_file(), f'Missing {name}'
page=(root/'index.html').read_text(encoding='utf-8')
for name in ['style.css','engine.js','audio.js','app.js']:
    assert re.search(r'''(?:src|href)=["']'''+re.escape(name)+r'''(?:\?[^"']*)?["']''',page), f'Missing reference: {name}'
data={name:json.loads((root/'data'/f'{name}.json').read_text(encoding='utf-8')) for name in ('questions','unresolved','tips','institutions')}
records=data['questions']['records']
ids=[r['id'] for r in records]
assert len(ids)==len(set(ids))==725, f'Unexpected question IDs: {len(ids)}'
assert all(r.get('approval_status')=='READY' and r.get('question_ready') is True for r in records)
assert len(data['unresolved']['records'])==29
assert len(data['tips']['tips'])==114
assert len(data['institutions']['institutions'])==50
codes=data['questions']['answer_codes']
assert all(codes[r['answer_code']]==r['answer'] for r in records)
off=(root/'data'/'offline.js').read_text(encoding='utf-8')
assert off.startswith('window.LEX_DATA=') and off.endswith(';')
assert len(off)>100000, 'offline data seems incomplete'
if shutil.which('node'):
    for script in ['engine.js','audio.js','app.js']:
        subprocess.run(['node','--check',str(root/script)],check=True,stdout=subprocess.DEVNULL)
missing=[f'assets/sprite/{n}' for n in ['banner.png','gameover.png',*(f'player_0{i}.png' for i in range(1,6))] if not (root/'assets'/'sprite'/n).exists()]
print(f'OK: questions={len(records)}, unresolved=29, tips=114, institutions=50')
print('Optional image assets not included:',', '.join(missing) if missing else '(all included)')

# v0.8 data integrity
from collections import Counter
exams=json.loads((root/'data/exam_index.json').read_text(encoding='utf-8'))['exams']
ann=json.loads((root/'data/annotations.json').read_text(encoding='utf-8'))['annotations']
inf=json.loads((root/'data/minigames/infections.json').read_text(encoding='utf-8'))['records']
assert len(exams)==120 and len({e['id'] for e in exams})==120
assert len(inf)==91 and Counter(x['grade'] for x in inf)=={1:18,2:21,3:28,4:24}
assert len({x['id'] for x in inf})==91 and not set(ids)&{x['id'] for x in inf}
assert all(set(x['question_ids'])<=set(ids) for x in ann)
assert all(set(x.get('exam_refs',[]))<={e['id'] for e in exams} for x in ann)
assert len({f['id'] for x in ann for f in x['facts']})==sum(len(x['facts']) for x in ann)
offline=json.loads(off[len('window.LEX_DATA='):-1])
for k,v in offline.items():
    path=root/'data'/('minigames/' if k in ('infections','infectionextra','durations','authorities','toxicology','biostatistics','epidemiology','socialmedicine') else '')/(k+'.json')
    assert v==json.loads(path.read_text(encoding='utf-8')),f'Offline mismatch: {k}'
print(f'OK: exams={len(exams)}, annotations={len(ann)}, infections={len(inf)}, offline data identical')

for mode in ("durations","authorities"):
    rs=offline[mode]["records"]
    assert len(rs)==len({r["id"] for r in rs})
    assert all(len(set(r["options"]))==4 and r["answer"] in r["options"] for r in rs)
    assert all(r["game_mode"]==mode for r in rs)
    for r in rs:
        for field,key in [("exam_evidence","mini_game_ids"),("related_exam_evidence","related_mini_game_ids")]:
            assert all(r["id"] in next(e for e in exams if e["id"]==ev["id"])[key] for ev in r[field])
    print(f"OK: {mode}={len(rs)}")

mini_ids={r['id'] for m in ('infections','durations','authorities','infectionextra') for r in offline[m]['records']}
assert len(mini_ids)==91+179+108+155 and not mini_ids.intersection(ids)
for a in ann:
    assert set(a.get('mini_question_ids',[]))<=mini_ids
facts={f['id']:a for a in ann for f in a['facts']}
for m,n in [('durations',179),('authorities',108)]:
    assert len(offline[m]['records'])==n
    for q in offline[m]['records']:
        if '-084-' in q['id']:
            assert q['source_data_id'] in facts
            assert q['id'] in facts[q['source_data_id']]['mini_question_ids']
print('OK: v0.8.4 linked facts and question IDs')

tox=offline['toxicology']
assert len(tox['records'])==228 and len(tox['profiles'])==119
assert len({q['id'] for q in tox['records']})==228
assert all(len(set(q['options']))==4 and q['answer'] in q['options'] for q in tox['records'])
assert all(q['profile_id'] in {p['id'] for p in tox['profiles']} for q in tox['records'])
print('OK: toxicology 228 questions, 119 profiles')

st=offline['biostatistics']; assert len(st['records'])==71
assert len({q['id'] for q in st['records']})==71
assert all(len(set(q['options']))==4 and q['answer'] in q['options'] for q in st['records'])
assert all(q['law'] in {n['group'] for n in st['notes']} for q in st['records'])
print('OK: biostatistics 71 questions')
for mode,count in [('epidemiology',75),('socialmedicine',74)]:
    dataset=offline[mode]; qs=dataset['records']; ids2={q['id'] for q in qs}
    assert len(qs)==len(ids2)==count
    assert all(q['game_mode']==mode and len(set(q['options']))==4 and q['answer'] in q['options'] and q['importance'] in (1,2,3) for q in qs)
    assert all(any(n['group']==q['law'] and (not n.get('answers') or q['answer'] in n['answers']) for n in dataset['notes']) for q in qs)
    assert all(e['question_id'] in ids2 for e in dataset['exams'])
    assert all(e['id'] in {x['id'] for x in dataset['exams']} for q in qs for e in q['exam_evidence'])
    print('OK:',mode,count,'questions')
