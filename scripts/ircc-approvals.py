"""
Builds lib/ircc-approvals.json: how many temporary-residence applications IRCC
finalized and approved, by nationality, behind /tools/visa-approval-rates and
/canada-visa-ratio-pakistan.

    python -I scripts/ircc-approvals.py <folder>

<folder> holds four spreadsheets from IRCC's open data set "Operational Processing -
Monthly IRCC Updates" (open.canada.ca, 9b34e712-513f-44e9-babf-9df4f7256550), saved
from https://www.ircc.canada.ca/opendata-donneesouvertes/data/ as:

    TR-Processed.xlsx   Open Data - OPS TR Processed en.xlsx
    TR-Approved.xlsx    Open Data - OPS TR Approved en.xlsx
    V1-Approved.xlsx    Open Data - OPS TRV V-1 Approved en.xlsx
    SP-Processed.xlsx   Open Data - OPS SP Processed en.xlsx

Uses only the standard library. IRCC rounds every count to the nearest 5 and hides
counts from 1 to 4, which become null here, never 0. The script stops if the layout
has moved, if a total does not match its months, or if more applications were approved
than finalized, rather than write a wrong number. IRCC updates the files monthly.
"""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

M = '{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
FILES = {'processed': 'TR-Processed.xlsx', 'approved': 'TR-Approved.xlsx', 'visitor': 'V1-Approved.xlsx', 'study': 'SP-Processed.xlsx'}


def col(ref):
    n = 0
    for ch in re.match(r'[A-Z]+', ref)[0]:
        n = n * 26 + ord(ch) - 64
    return n - 1


def rows(path):
    with zipfile.ZipFile(path) as z:
        shared = []
        if 'xl/sharedStrings.xml' in z.namelist():
            for si in ET.fromstring(z.read('xl/sharedStrings.xml')).iter(M + 'si'):
                shared.append(''.join(t.text or '' for t in si.iter(M + 't')))
        sheet = sorted(n for n in z.namelist() if re.match(r'xl/worksheets/sheet\d+\.xml$', n))[0]
        for r in ET.fromstring(z.read(sheet)).iter(M + 'row'):
            out = {}
            for c in r.iter(M + 'c'):
                v = c.find(M + 'v')
                if c.get('t') == 'inlineStr':
                    text = ''.join(t.text or '' for t in c.iter(M + 't'))
                elif v is None:
                    continue
                else:
                    text = shared[int(v.text)] if c.get('t') == 's' else v.text
                out[col(c.get('r'))] = re.sub(r'\s+', ' ', text).strip()
            yield out


def num(s):
    if s is None or s in ('', '--', '–', '-'):
        return None
    n = float(s.replace(',', ''))
    if n != int(n) or n < 0:
        sys.exit(f'not a whole count: {s}')
    return int(n)


def table(path):
    """{country: {year: {month or 'Total': count}}} plus the source line."""
    years, heads, data, source = {}, {}, {}, ''
    for r in rows(path):
        joined = ' '.join(r.values())
        if 'Data Source' in joined:
            source = joined
        if not years and any(re.fullmatch(r'20\d\d', v) for v in r.values()):
            years = {c: v for c, v in r.items() if re.fullmatch(r'20\d\d', v)}
            continue
        if years and not heads and 'January' in joined:
            heads = r
            starts = sorted(years)
            cols = {c: (years[max(s for s in starts if s <= c)], h) for c, h in heads.items() if h}
            continue
        if heads and 0 in r and len(r) > 10:
            name = r[0].strip()
            data[name] = {}
            for c, (y, h) in cols.items():
                data[name].setdefault(y, {})[h[:3] if h != 'Total' else 'Total'] = num(r.get(c))
    if not heads or 'Total' not in data:
        sys.exit(f'{path}: layout not recognised')
    for y, m in data['Total'].items():
        s = sum(v or 0 for k, v in m.items() if k != 'Total')
        if abs(s - (m['Total'] or 0)) > 40:
            sys.exit(f'{path}: {y} months add to {s}, total says {m["Total"]}')
    return data, source


folder = Path(sys.argv[1])
t = {k: table(folder / f) for k, f in FILES.items()}
sources = {s for _, s in t.values() if s}
if len({re.search(r'as of (.+)$', s)[1] for s in sources}) != 1:
    sys.exit(f'the files are from different months: {sources}')
p, a, v, s = (t[k][0] for k in ('processed', 'approved', 'visitor', 'study'))
years = sorted(p['Total'])
last = list(p['Total'][years[-1]])
months = [m for m in last if m != 'Total']

NAMES = {'Total': 'All nationalities'}
out = {}
for name in p:
    if re.search(r'^Other|unknown|stateless|Not stated', name, re.I):
        continue
    row = {'p': [], 'a': [], 'v': [], 's': []}
    for y in years:
        P, A = p[name][y]['Total'], a.get(name, {}).get(y, {}).get('Total')
        if P is not None and A is not None and A > P + 10:
            sys.exit(f'{name} {y}: approved {A} is more than finalized {P}')
        row['p'].append(P)
        row['a'].append(A)
        row['v'].append(v.get(name, {}).get(y, {}).get('Total'))
        row['s'].append(s.get(name, {}).get(y, {}).get('Total'))
    out[NAMES.get(name, name)] = row


def recent(name):
    r = []
    for y in years[-2:]:
        for m in [k for k in p[name][y] if k != 'Total']:
            r.append([f'{m} {y}', p[name][y][m], a[name][y][m]])
    return r[-12:]


result = {
    'asOf': re.search(r'as of (.+)$', sources.pop())[1],
    'years': years,
    'months': months,
    'countries': out,
    'recent': {'Pakistan': recent('Pakistan')},
}
Path('lib/ircc-approvals.json').write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(f"{len(out)} rows, {years[0]}-{years[-1]} ({months[0]}-{months[-1]}), {result['asOf']}")
for n in ('All nationalities', 'Pakistan', 'India', 'Bangladesh', 'Nigeria', 'Saudi Arabia'):
    r = out[n]
    print(n, [f'{A}/{P}={100 * A / P:.1f}%' for P, A in zip(r['p'], r['a'])], 'visitor', r['v'], 'study', r['s'])
