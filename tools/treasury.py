#!/usr/bin/env python3
"""Download the 10-year Treasury yield from the US Treasury and keep one value a week.

    python3 tools/treasury.py          writes public/treasury.json"""
import csv, io, json, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime
from pathlib import Path

URL = ('https://home.treasury.gov/resource-center/data-chart-center/interest-rates/daily-treasury-rates.csv/{y}/all'
       '?type=daily_treasury_yield_curve&field_tdr_date_value={y}&page&_format=csv')
week = lambda d: ((d - date(1970, 1, 1)).days + 3) // 7


def year(y):
    req = urllib.request.Request(URL.format(y=y), headers={'User-Agent': 'educational-research-script/1.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        rows = csv.DictReader(io.StringIO(r.read().decode('utf8')))
        return [(datetime.strptime(r['Date'], '%m/%d/%Y').date(), float(r['10 Yr'])) for r in rows if r.get('10 Yr')]


def main():
    with ThreadPoolExecutor(3) as ex:
        days = sorted(x for part in ex.map(year, range(2000, date.today().year + 1)) for x in part)
    by = {week(d): v for d, v in days}
    first, last = min(by), max(by)
    out, v = [], None
    for w in range(first, last + 1):
        v = by.get(w, v)
        out.append(v)
    if len(days) < 6000 or not all(0 < x < 10 for x in out):
        raise SystemExit('The Treasury data looks incomplete. Nothing was changed.')
    f = Path(__file__).resolve().parent.parent / 'public/treasury.json'
    f.write_text(json.dumps({'source': 'US Treasury, daily par yield curve rates', 'end': days[-1][0].isoformat(), 'w0': first, 'a': out}, separators=(',', ':')), 'utf8')
    print(f'{len(days)} days to {days[-1][0]}')


if __name__ == '__main__':
    main()
