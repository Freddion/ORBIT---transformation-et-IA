"""Validate additive Perspective metadata and all references against the actual corpus."""
from pathlib import Path
import json
from jsonschema import Draft202012Validator,FormatChecker
root=Path(__file__).resolve().parents[1]
v=Draft202012Validator(json.loads((root/'docs/schemas/perspective.schema.json').read_text()),format_checker=FormatChecker())
records={r['id']:r for e in json.loads((root/'editions/index.json').read_text())['editions'] for r in json.loads((root/'editions'/e['path']).read_text())['records']}
ids=set()
for e in json.loads((root/'editorials/index.json').read_text())['editions']:
    assert e['id'] not in ids;ids.add(e['id'])
    file=(root/'editorials'/e['path']).resolve();assert file.is_relative_to(root/'editorials')
    p=json.loads(file.read_text());v.validate(p);assert p['id']==e['id'] and p['date']==e['date']
    corpus=set(p['corpus']);refs={r['id'] for r in p['references']}
    assert len(refs)==len(p['references']) and corpus==refs and corpus<=records.keys(),p['id']
    for s in p['sections']:assert set(s['refs'])<=corpus
    for q in p.get('hrQuestions',[]):assert set(q['refs'])<=corpus
print(f'{len(ids)} Perspectives: schemas, archives, corpus and RH references valid.')
