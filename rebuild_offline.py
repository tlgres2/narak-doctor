import json
from pathlib import Path
p = Path(__file__).resolve().parent / 'data'
d = {k: json.loads((p / (k + '.json')).read_text(encoding='utf-8')) for k in ('questions','unresolved','tips','institutions','annotations','exam_index','creator')}
for mode in ('infections','infectionextra','durations','authorities','toxicology','biostatistics','epidemiology','socialmedicine'):
    d[mode]=json.loads((p/'minigames'/(mode+'.json')).read_text(encoding='utf-8'))
(p / 'offline.js').write_text('window.LEX_DATA=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';', encoding='utf-8')
