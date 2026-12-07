"""Validate all Signal editions, catalogue, references and knowledge links."""
import json
from pathlib import Path
from jsonschema import Draft202012Validator, FormatChecker
root=Path(__file__).resolve().parents[1]
schema=json.loads((root/'docs/schemas/signal.schema.json').read_text())
v=Draft202012Validator(schema,format_checker=FormatChecker())
cat=json.loads((root/'signals/index.json').read_text())
assert cat['schema']=='orbit-signal-catalogue-1'
known=set()
for e in json.loads((root/'editions/index.json').read_text())['editions']:
    known.update(r['id'] for r in json.loads((root/'editions'/e['path']).read_text())['records'])
seen=set();total=0
for e in cat['editions']:
    assert e['id'] not in seen;seen.add(e['id'])
    path=(root/'signals'/e['path']).resolve();assert path.is_relative_to(root/'signals')
    p=json.loads(path.read_text());v.validate(p)
    assert (p['id'],p['date'])==(e['id'],e['date'])
    ids={a['id'] for a in p['articles']};assert len(ids)==len(p['articles'])
    assert len({a['url'] for a in p['articles']})==len(p['articles'])
    for a in p['articles']:
        assert set(a['relatedIds'])<=known
        assert a['published']<=p['date']
    for s in p['editorial']['sections']:assert set(s['refs'])<=ids
    total+=len(p['articles'])
print(f'Signal: {len(seen)} edition(s), {total} articles; schema, references and knowledge links valid.')
