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
    assert re.search(r'''(?:src|href)=["']'''+re.escape(name)+r'''["']''',page), f'Missing reference: {name}'
data={name:json.loads((root/'data'/f'{name}.json').read_text(encoding='utf-8')) for name in ('questions','unresolved','tips','institutions')}
records=data['questions']['records']
ids=[r['id'] for r in records]
assert len(ids)==len(set(ids))==720, f'Unexpected question IDs: {len(ids)}'
assert all(r.get('approval_status')=='READY' and r.get('question_ready') is True for r in records)
assert len(data['unresolved']['records'])==29
assert len(data['tips']['tips'])==113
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
print(f'OK: questions={len(records)}, unresolved=29, tips=113, institutions=50')
print('Optional image assets not included:',', '.join(missing) if missing else '(all included)')
