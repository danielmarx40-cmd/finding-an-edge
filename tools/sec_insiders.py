#!/usr/bin/env python3
"""Turn the SEC's public insider-transaction data set into public/insiders.json.

    python3 tools/sec_insiders.py 2026q3_form345.zip              use a file you downloaded
    SEC_CONTACT="you@example.com" python3 tools/sec_insiders.py   download the newest quarter

Files: https://www.sec.gov/data-research/sec-markets-data/insider-transactions-data-sets
The SEC asks automated visitors to say who they are, so a download needs SEC_CONTACT. It is sent to the SEC only and is
never written to a file. Then run tools/sample_data.py, which adds the result to the site's data."""
import argparse, csv, io, json, os, re, sys, urllib.error, urllib.request, zipfile
from collections import Counter
from datetime import date, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = 'https://www.sec.gov/files/structureddata/data/insider-transactions-data-sets/{}q{}_form345.zip'
MIN_TOTAL, MAX_FILING = 25_000, 5e9  # a single purchase above $5 billion is far more likely to be a typing error


def rows(z, name):
    """Rows of one table, whatever folder it is in and whatever case its column names use."""
    member = next((n for n in z.namelist() if n.rsplit('/', 1)[-1].upper() == name + '.TSV'), None)
    if not member:
        raise SystemExit(f'{name}.tsv is missing. Is this the SEC insider transactions data set?')
    with z.open(member) as f:
        for r in csv.DictReader(io.TextIOWrapper(f, 'utf8', errors='replace'), delimiter='\t', quoting=csv.QUOTE_NONE):
            yield {(k or '').strip().upper(): (v or '').strip() for k, v in r.items() if not isinstance(v, list)}


def iso(s):
    for f in ('%d-%b-%Y', '%Y-%m-%d', '%m/%d/%Y'):
        try:
            return datetime.strptime(s[:11].strip(), f).date().isoformat()
        except ValueError:
            pass
    return None


def num(s):
    try:
        return float(s.replace(',', ''))
    except ValueError:
        return 0.0


def role(rel, title):
    if re.search(r'\b(former|ex|assistant to|advis[eo]r to)\b', title, re.I):
        title = ''
    if re.search(r'\bceo\b|chief exec|principal exec', title, re.I):
        return 'CEO'
    if re.search(r'\bcfo\b|chief fin|principal fin', title, re.I):
        return 'CFO'
    return 'Officer' if 'officer' in rel.lower() else 'Director' if 'director' in rel.lower() else None


def build(path):
    with zipfile.ZipFile(path) as z:
        subs = {r['ACCESSION_NUMBER']: r for r in rows(z, 'SUBMISSION')}
        owners, codes, buys, lines, held = {}, Counter(), [], {}, {}

        def note(r, d=''):
            """Remember the newest total reported for each account (direct, or each kind of indirect holding) of a filer."""
            a, s = r['ACCESSION_NUMBER'], r.get('SHRS_OWND_FOLWNG_TRANS', '')
            if a in owners and a in subs:
                box = held.setdefault((subs[a].get('ISSUERCIK'), min(owners[a])), {})
                k = (r.get('DIRECT_INDIRECT_OWNERSHIP', ''), r.get('NATURE_OF_OWNERSHIP', '').upper())
                new = (iso(subs[a].get('FILING_DATE', '')) or '', d, num(s) if s else -1)
                box[k] = max(box.get(k, new), new)
        for r in rows(z, 'REPORTINGOWNER'):
            what = role(r.get('RPTOWNER_RELATIONSHIP', ''), r.get('RPTOWNER_TITLE', ''))
            if what:  # leaves out large shareholders who are neither officers nor directors
                owners.setdefault(r['ACCESSION_NUMBER'], {})[r.get('RPTOWNERCIK') or r.get('RPTOWNERNAME')] = what
        for r in rows(z, 'NONDERIV_TRANS'):
            codes[r.get('TRANS_CODE', '')] += 1
            a = r['ACCESSION_NUMBER']
            note(r, iso(r.get('TRANS_DATE', '')) or '')
            lines.setdefault(a, set()).update({('day', iso(r.get('TRANS_DATE', ''))), ('shares', num(r.get('TRANS_SHARES', '')))})
            if r.get('TRANS_CODE') == 'P' and r.get('TRANS_ACQUIRED_DISP_CD', 'A') != 'D' and a in owners and a in subs:
                n, p = num(r.get('TRANS_SHARES', '')), num(r.get('TRANS_PRICEPERSHARE', ''))
                if 0 < n * p < MAX_FILING:
                    buys.append((a, iso(r.get('TRANS_DATE', '')), n, p, num(r.get('SHRS_OWND_FOLWNG_TRANS', ''))))
        if any(n.rsplit('/', 1)[-1].upper() == 'NONDERIV_HOLDING.TSV' for n in z.namelist()):
            for r in rows(z, 'NONDERIV_HOLDING'):
                note(r)
    amended = lambda a: subs[a].get('DOCUMENT_TYPE', '').upper().endswith('/A')
    who = lambda a: (subs[a].get('ISSUERCIK'), min(owners[a]))
    filed = lambda a: iso(subs[a].get('FILING_DATE', '')) or ''
    # A corrected filing (4/A) replaces the lines it restates: same person, and the same day or number of shares.
    fixes = {}
    for a in subs:
        if a in owners and amended(a):
            fixes.setdefault(who(a), []).append(a)

    def replaced(a, d, n):
        for b in fixes.get(who(a), []):
            of = iso(subs[b].get('DATE_OF_ORIG_SUB', ''))
            if (filed(b), b) > (filed(a), a) and (amended(a) or not of or of == filed(a)) and {('day', d), ('shares', n)} & lines.get(b, set()):
                return True
        return False
    firms, first, corrected = {}, {}, set()
    for a, d, n, p, after in buys:
        if replaced(a, d, n):
            corrected.add(subs[a].get('ISSUERCIK', ''))
            continue
        s, cik = subs[a], subs[a].get('ISSUERCIK', '')
        f = firms.setdefault(cik, {'s': s, 'v': 0, 'who': {}, 'bought': Counter(), 'f': {}, 'am': False})
        f['who'].setdefault(min(owners[a]), set()).update(owners[a].values())  # related people on one form count once
        f['f'][a] = max(f['f'].get(a, ''), filed(a))
        f['am'] |= amended(a)
        if first.setdefault((cik, d, n, p, after), a) != a:
            continue  # the same purchase, reported again by a related person
        f['v'] += n * p
        f['bought'][min(owners[a])] += n
    out = []
    for cik, f in firms.items():
        if f['v'] < MIN_TOTAL or not cik.isdigit():
            continue
        grew = []
        for o, n in f['bought'].items():
            totals = [x[2] for x in held.get((cik, o), {}).values()]
            if totals and min(totals) >= 0:  # a blank total means the size of the stake is not known
                grew.append(999 if sum(totals) <= n else min(999, n / (sum(totals) - n) * 100))
        links = [f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{a.replace('-', '')}/{a}-index.htm" for a in sorted(f['f'], key=lambda a: f['f'][a], reverse=True)]
        raw = f['s'].get('ISSUERTRADINGSYMBOL', '').upper().strip()
        sym = '' if raw in ('N/A', 'NA', 'NONE') else next(iter(re.findall(r'[A-Z0-9][A-Z0-9.\-]*', raw.split(':')[-1])), '')
        row = {'t': sym or str(int(cik)), 'c': f['s'].get('ISSUERNAME', ''), 'd': max(f['f'].values()),
               'n': len(f['who']), 'v': round(f['v']), 'roles': sorted(set().union(*f['who'].values())), 'g': round(max(grew)) if grew else None, 'f': links}
        out.append({**row, 'am': 1} if f['am'] or cik in corrected else row)
    out.sort(key=lambda r: (r['d'], r['v']), reverse=True)
    days = sorted(d for d in map(filed, subs) if d)
    if not out or not days:
        raise SystemExit('No insider purchases found, so nothing was changed.')
    return {'source': 'SEC insider transactions data set', 'recent': out,
            'mix': {'P': codes['P'], 'all': sum(codes.values()), 'when': f'{days[0]} to {days[-1]}'}}


def download(folder):
    contact = os.environ.get('SEC_CONTACT', '').strip()
    if '@' not in contact:
        raise SystemExit('Set SEC_CONTACT to an email address the SEC can use, or download the ZIP yourself and pass its path.')
    y, q = date.today().year, (date.today().month - 1) // 3
    for _ in range(3):
        y, q = (y - 1, 4) if q < 1 else (y, q)
        try:
            with urllib.request.urlopen(urllib.request.Request(URL.format(y, q), headers={'User-Agent': f'insider-filings-course {contact}'}), timeout=120) as r:
                p = folder / f'{y}q{q}_form345.zip'
                p.write_bytes(r.read())
                return p
        except urllib.error.HTTPError as e:
            if e.code != 404:
                raise SystemExit(f'The SEC answered {e.code}. Nothing was changed.')
        q -= 1
    raise SystemExit('No recent data set found. Nothing was changed.')


if __name__ == '__main__':
    import tempfile
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('zip', nargs='?', type=Path)
    ap.add_argument('--out', type=Path, default=ROOT / 'public/insiders.json')
    a = ap.parse_args()
    with tempfile.TemporaryDirectory() as t:
        d = build(a.zip or download(Path(t)))
    a.out.write_text(json.dumps(d, separators=(',', ':'), ensure_ascii=False), 'utf8')
    print(f"Wrote {len(d['recent'])} companies, filed {d['mix']['when']}, to {a.out}")
