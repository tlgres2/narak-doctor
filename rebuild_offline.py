import json
from pathlib import Path
p = Path(__file__).resolve().parent / 'data'
d = {k: json.loads((p / (k + '.json')).read_text(encoding='utf-8')) for k in ('questions','unresolved','tips','institutions')}
(p / 'offline.js').write_text('window.LEX_DATA=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';', encoding='utf-8')
