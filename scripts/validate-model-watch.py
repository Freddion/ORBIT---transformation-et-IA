"""Validate model-watch archives, dates and source references."""
import json
from pathlib import Path
from datetime import date
from jsonschema import Draft202012Validator,FormatChecker
root=Path(__file__).resolve().parents[1]
v=Draft202012Validator(json.loads((root/'docs/schemas/model-watch.schema.json').read_text()),format_checker=FormatChecker())
c=json.loads((root/'models/index.json').read_text());assert c['schema']=='orbit-model-catalogue-1'
seen=set();total=0
for e in c['editions']:
    assert e['id'] not in seen;seen.add(e['id'])
    path=(root/'models'/e['path']).resolve();assert path.is_relative_to(root/'models')
    p=json.loads(path.read_text());v.validate(p);assert (p['id'],p['date'])==(e['id'],e['date'])
    assert p['date']<=date.today().isoformat()
    events={x['id']:x for x in p['events']};assert len(events)==len(p['events'])
    providers={x['id'] for x in p['providers']};assert len(providers)==len(p['providers'])
    for x in p['events']:assert x['provider'] in providers and x['date']<=p['date'] and x['checked']<=date.today().isoformat()
    for x in p['providers']:
        assert all(id in events and events[id]['provider']==x['id'] for id in x['refs'])
    for x in p['synthesis']['sections']:assert set(x['refs'])<=events.keys()
    total+=len(events)
print(f'Model watch: {len(seen)} edition(s), {total} events; schema and references valid.')
