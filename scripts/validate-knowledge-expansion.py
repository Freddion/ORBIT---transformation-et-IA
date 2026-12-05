#!/usr/bin/env python3
"""Validate public JSON, references, campaign windows, and preservation.
Requires jsonschema; run from any directory. No network or writes.
"""
import collections, datetime as dt, hashlib, json, pathlib, subprocess
from urllib.parse import urlsplit
import jsonschema
ROOT = pathlib.Path(__file__).resolve().parents[1]
BASE = '8a5ed96a67d16c005715a178f749ad8f4a110e21'

def read(path):
    return json.loads((ROOT / path).read_text())

def old_bytes(path):
    return subprocess.check_output(['git', 'show', f'{BASE}:{path}'], cwd=ROOT)

def canonical(url):
    u = urlsplit(url)
    return (u.netloc.lower().removeprefix('www.'), u.path.rstrip('/'))

# Parse every repository JSON, including existing enrichments.
for path in ROOT.rglob('*.json'):
    if '.git' not in path.parts:
        json.loads(path.read_text())

catalogue = read('editions/index.json')
assert catalogue['schema'] == 'orbit-catalogue-1'
seen_editions, seen_ids, all_records, canonical_sources = set(), set(), {}, set()
campaign = []
for entry in catalogue['editions']:
    assert entry['id'] not in seen_editions
    seen_editions.add(entry['id'])
    assert pathlib.PurePosixPath(entry['path']).name == entry['path']
    payload = read('editions/' + entry['path'])
    jsonschema.Draft202012Validator(read('docs/schemas/edition.schema.json'), format_checker=jsonschema.FormatChecker()).validate(payload)
    assert payload['edition']['id'] == entry['id']
    for record in payload['records']:
        assert record['id'] not in seen_ids, ('duplicate id', record['id'])
        seen_ids.add(record['id'])
        all_records[record['id']] = record
        if record['id'].startswith('ORBIT-KE01-'):
            assert record['status'] == 'À valider'
            assert all(isinstance(v, str) for v in record.values())
            for field in ['methodology', 'facts', 'evidenceLimits', 'funding', 'sourceAccess', 'dataPeriod', 'evidenceLocator', 'strategicConclusion', 'actions']:
                assert record.get(field), (record['id'], field)
            assert urlsplit(record['url']).scheme == 'https'
            c = canonical(record['url'])
            assert c not in canonical_sources, ('duplicate source', record['id'])
            canonical_sources.add(c)
            campaign.append(record)

assert len(campaign) == 33
counts = collections.Counter(r['id'].split('-')[-1][0] for r in campaign)
assert counts == {'F': 16, 'R': 11, 'L': 6}, counts
for r in campaign:
    for related in r['relatedIds'].splitlines():
        assert related in all_records, ('missing relation', related)
    assert r['sourceDate'][:4] in {'2024', '2025', '2026'}
    if '-R' in r['id']:
        assert dt.date(2026, 9, 7) <= dt.date.fromisoformat(r['sourceDate']) <= dt.date(2026, 12, 5)
    for field, values in {
        'drivers': 'technologie|économie|démographie|société|réglementation|géopolitique|environnement|politiques publiques',
        'objects': 'organisation augmentée|travail augmenté|travailleur augmenté|RH augmentées|emploi et métiers',
        'contexts': 'monde|Canada|Québec|organisations intensives en connaissances|services financiers|régulateurs'
    }.items():
        assert set(r[field].split('|')) <= set(values.split('|'))

# Preserve original files byte-for-byte; catalogue entries retain their order.
for directory in ['editions', 'editorials']:
    old_cat = json.loads(old_bytes(directory + '/index.json'))
    new_cat = read(directory + '/index.json')
    assert new_cat['editions'][:len(old_cat['editions'])] == old_cat['editions']
    assert new_cat.get('enrichments', []) == old_cat.get('enrichments', [])
    for e in old_cat['editions'] + old_cat.get('enrichments', []):
        p = directory + '/' + e['path']
        assert (ROOT / p).read_bytes() == old_bytes(p), ('changed archive', p)
assert (ROOT / 'index.html').read_bytes() == old_bytes('index.html'), 'interface changed'
assert (ROOT / 'docs/FOUNDATION.md').read_bytes() == old_bytes('docs/FOUNDATION.md')
old_records = [r for e in json.loads(old_bytes('editions/index.json'))['editions'] for r in json.loads(old_bytes('editions/' + e['path']))['records']]
for old in old_records:
    for new in campaign:
        assert canonical(old['url']) != canonical(new['url']), ('existing source', new['id'])
        assert (old['title'].casefold(), old['org'].casefold()) != (new['title'].casefold(), new['org'].casefold())

editorial_ids = set()
for e in read('editorials/index.json')['editions']:
    assert e['id'] not in editorial_ids
    editorial_ids.add(e['id'])
    p = read('editorials/' + e['path'])
    jsonschema.Draft202012Validator(read('docs/schemas/perspective.schema.json'), format_checker=jsonschema.FormatChecker()).validate(p)
    assert p['id'] == e['id']
    refs = {r['id'] for r in p['references']}
    assert len(refs) == len(p['references'])
    assert set(p['corpus']) <= refs <= set(all_records)
    for s in p['sections']:
        assert set(s['refs']) <= refs
    assert len({t['key'] for t in p['trends']}) == len(p['trends'])

manifest = read('docs/campaigns/knowledge-expansion-01/sources.json')
assert {s['id'] for s in manifest['sources']} == {r['id'] for r in campaign}
assert all(s['primaryRetrieval'] or s['webVerification'] for s in manifest['sources'])
print(json.dumps({'ok': True, 'newRecords': len(campaign), 'waves': dict(counts), 'totalRecords': len(all_records), 'editions': len(seen_editions), 'perspectives': len(editorial_ids), 'preservedArchives': True, 'interfaceUnchanged': True}, ensure_ascii=False))
