#!/usr/bin/env python3
"""Make the public edition's data: an invented market, plus free US government data.

    python3 tools/sample_data.py           write to data/ (refuses to replace existing files)
    python3 tools/sample_data.py --force   replace what is there

Every price, fund and company here is made up. The market is built to behave like a market: calm and stormy spells,
a deep crash, a fast crash, a year of rising interest rates, a few huge winners among many ordinary companies.
Real, free data is added from public/ when it is there: Treasury yields (tools/treasury.py) and insider
filings (tools/sec_insiders.py)."""
import argparse, json, math, random
from bisect import bisect_left
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
END = date(2026, 12, 24)
EPOCH = date(1970, 1, 1)
day = lambda s: (date.fromisoformat(s) - EPOCH).days
week = lambda d: (d + 3) // 7
sig = lambda v, n=4: float(f'{v:.{n}g}')
DAY0 = 10959  # January 3, 2000. Lessons show it as Year 1.

# Spells: first day, market growth over the spell, daily swing, interest rate at the end, fear level, growth-company lead
SPELLS = [('2000-01-03', 1.05, .010, 6.0, 20, .10), ('2000-03-20', .66, .012, 4.2, 26, -.45), ('2002-10-01', 1.75, .007, 4.7, 15, -.08),
          ('2007-10-08', .46, .021, 2.9, 38, .05), ('2009-03-09', 1.62, .010, 2.6, 21, .06), ('2011-05-02', .88, .014, 2.0, 29, .02),
          ('2011-10-10', 2.35, .0075, 2.0, 15, .25), ('2020-02-19', .68, .034, .9, 52, .06), ('2020-03-23', 1.85, .010, 1.5, 22, .14),
          ('2022-01-03', .79, .013, 3.9, 26, -.28), ('2023-01-03', 1.72, .008, 4.4, 15, .30)]

# Internal key: invented name. The keys are only labels that the lessons share; no real price is used anywhere.
FUNDS = {'SPY': 'Broad market fund', 'QQQ': 'Growth-heavy fund', 'IWM': 'Small company fund', 'EFA': 'Foreign stock fund', 'AGG': 'Bond market fund',
         'TLT': 'Long government bond fund', 'SHY': 'Short government bond fund', 'HYG': 'High-yield bond fund', 'GLD': 'Gold fund', 'VNQ': 'Property fund',
         'IWD': 'Value fund', 'IWF': 'Growth fund', 'MTUM': 'Momentum fund', 'TQQQ': '3x growth fund', 'PKW': 'Buyback fund', 'QUAL': 'Quality fund',
         'XYLD': 'Covered call fund', 'XLK': 'Technology', 'XLF': 'Banks and finance', 'XLE': 'Energy', 'XLU': 'Utilities', 'XLV': 'Health care',
         'XLY': 'Consumer extras', 'XLP': 'Consumer staples', 'XLI': 'Industrials', 'XLB': 'Materials', 'BTC-USD': 'Samplecoin'}
LISTED = {'MMM': 'Adderly Tape', 'AXP': 'Bramwell Card', 'AAPL': 'Orchard Devices', 'BA': 'Highmoor Aircraft', 'CAT': 'Ironbank Diggers', 'CVX': 'Cedar Basin Oil',
          'CSCO': 'Netherby Routers', 'KO': 'Fizzwell Drinks', 'DIS': 'Lanternlight Films', 'XOM': 'Eastmarch Oil', 'GE': 'Millrace Electric', 'GS': 'Hartwell Bank',
          'HD': 'Hammer & Pine', 'IBM': 'Pemberly Systems', 'INTC': 'Quarrystone Chips', 'JNJ': 'Willowmere Health', 'JPM': 'Stonebridge Bank', 'MCD': 'Sunny Fork Diners',
          'MRK': 'Aldergate Pharma', 'MSFT': 'Paneworks Software', 'NKE': 'Fleetfoot Shoes', 'PFE': 'Corran Medicines', 'PG': 'Cleanbrook Home', 'TRV': 'Umberfield Insurance',
          'RTX': 'Falconridge Aero', 'UNH': 'Carewell Plans', 'VZ': 'Signalpost Wireless', 'V': 'Tapwell Payments', 'WMT': 'Brightaisle Stores'}
OTHER = {'T': 'Longwire Telecom', 'PEP': 'Popdale Drinks', 'NVDA': 'Voltedge Chips', 'TSLA': 'Joltline Motors', 'GME': 'Attic Games', 'CPRI': 'Marlowe Bags',
         'GEHC': 'Clearscan Imaging', 'GEV': 'Gridmoor Power', 'SOLV': 'Medifold Supplies', 'KD': 'Rackhaven Services', 'META': 'Chatterbox Social', 'NFLX': 'Reelhouse Streaming',
         'UTF': 'Pipeline Income Fund', 'GAB': 'Old Harbor Equity Fund', 'PDI': 'High Coupon Bond Fund',
         'XUTFX': 'Pipeline Income Fund, value per share', 'XGABX': 'Old Harbor Equity Fund, value per share', 'XPDIX': 'High Coupon Bond Fund, value per share'}
START = {'EFA': 1652, 'AGG': 1761, 'TLT': 1700, 'SHY': 1700, 'HYG': 1945, 'GLD': 1820, 'VNQ': 1813, 'MTUM': 2259, 'TQQQ': 2093, 'PKW': 1929, 'QUAL': 2272, 'XYLD': 2269,
         'BTC-USD': 2333, 'V': 1994, 'TSLA': 2113, 'GME': 1676, 'CPRI': 2189, 'GEHC': 2763, 'GEV': 2830, 'SOLV': 2830, 'KD': 2703, 'META': 2211, 'NFLX': 1690,
         'UTF': 1786, 'XUTFX': 1787, 'PDI': 2212, 'XPDIX': 2212}  # first week with a price
DAILY = {'SPY': DAY0, 'QQQ': DAY0, 'AAPL': DAY0, 'NVDA': DAY0, 'TSLA': 14789, 'INTC': DAY0, 'KO': DAY0, 'GME': 11731, 'GLD': 12740, 'JPM': DAY0,
         '^VIX': DAY0, 'META': 18631, 'NFLX': 18631, 'CPRI': 18631}
NO_VOLUME = {'^VIX', 'META', 'NFLX', 'CPRI'}
PAYOUT = {'T': .0011, '^TNX': 0, 'AAPL': .0002, 'GE': .0004, 'IBM': .0006, 'INTC': .0004, 'JPM': .0005, 'CPRI': 0, 'GAB': .0016, 'UTF': .0014, 'PDI': .0018}  # weekly dividends
# Extra growth per spell for sectors, from the bank crisis onward: crisis, sudden stop, boom, rate shock, technology boom
SECTORS = {'XLK': (.05, .10, .10, -.12, .55), 'XLF': (-.65, -.12, .12, .02, -.05), 'XLE': (.05, -.38, .30, .62, -.30), 'XLU': (.12, -.03, -.28, .18, -.30), 'XLV': (.20, .08, -.12, .16, -.35),
           'XLY': (-.06, -.02, .04, -.22, .08), 'XLP': (.32, .12, -.30, .18, -.35), 'XLI': (-.08, -.09, .06, .10, -.10), 'XLB': (-.02, -.05, .10, .06, -.28)}


def build(seed=11):
    rng = random.Random(seed)
    g = lambda s: rng.gauss(0, s)
    last = (END - EPOCH).days
    days = [d for d in range(DAY0, last + 1) if (EPOCH + timedelta(days=d)).weekday() < 5]
    N = len(days)
    at = lambda d: bisect_left(days, day(d) if isinstance(d, str) else d)
    cuts = [at(s[0]) for s in SPELLS] + [N]
    spell = [k for k in range(len(SPELLS)) for _ in range(cuts[k + 1] - cuts[k])]

    def steps(totals, sd):
        """Daily moves (as logs) that are random but add up to the total set for each spell."""
        out = []
        for k in range(len(SPELLS)):
            n = cuts[k + 1] - cuts[k]
            r = [g(sd[k] if isinstance(sd, (list, tuple)) else sd) for _ in range(n)]
            m = sum(r) / n
            out += [x - m + totals[k] / n for x in r]
        return out

    M = steps([math.log(s[1]) for s in SPELLS], [s[2] for s in SPELLS])
    G = steps([s[5] for s in SPELLS], .0045)
    # interest rates: a noisy path between the levels set for each spell
    Y, y = [], 6.4
    for k, s in enumerate(SPELLS):
        n, a, w = cuts[k + 1] - cuts[k], y, [0]
        for _ in range(n):
            w.append(w[-1] + g(.045 if a > 1.6 else .03))
        for i in range(1, n + 1):
            y = max(.45, a + (s[3] - a) * i / n + w[i] - w[n] * i / n)
            Y.append(y)
    dY = [0] + [b - a for a, b in zip(Y, Y[1:])]
    path = lambda r, v=50: [v := v * math.exp(max(-.6, min(.6, x))) for x in r]
    bond = lambda dur, carry=0, beta=0: [-dur * dY[i] / 100 + (Y[i] + carry) / 25200 + beta * M[i] + g(.0004) for i in range(N)]
    mix = lambda beta, sd, drift=0, grow=0: [beta * M[i] + grow * G[i] + drift / 252 + g(sd) for i in range(N)]
    P = {'SPY': path(M, 90), 'QQQ': path([1.08 * m + x + g(.002) for m, x in zip(M, G)], 80), 'IWM': path(mix(1.1, .005, -.01)), 'EFA': path(mix(.97, .004, -.028)),
         'AGG': path(bond(6, .3)), 'TLT': path(bond(17)), 'SHY': path(bond(1.9)), 'HYG': path(bond(3, 2.2, .38)), 'IWF': path(mix(1, .001, 0, .55)), 'IWD': path(mix(1, .001, 0, -.55)),
         'MTUM': path(mix(1, .004, .004, .2)), 'PKW': path(mix(1.02, .003, .001)), 'QUAL': path(mix(.97, .0025, .002, .1)), 'GLD': path([.02 * M[i] - 3 * dY[i] / 100 + .07 / 252 + g(.0095) for i in range(N)]),
         'VNQ': path([1.05 * M[i] - 4 * dY[i] / 100 - .012 / 252 + g(.007) for i in range(N)])}
    q = P['QQQ']
    P['TQQQ'] = [30.0]
    for i in range(1, N):
        P['TQQQ'].append(P['TQQQ'][-1] * max(.05, 1 + 3 * (q[i] / q[i - 1] - 1) - .00006))
    call, base, s0 = [40.0], 40.0, P['SPY'][0]  # each 21 days: collect 0.9%, give up gains above 1.3%
    for i in range(1, N):
        k = (i - 1) % 21 + 1
        call.append(base * (1 + .009 * k / 21 + min(P['SPY'][i] / s0 - 1, .013)))
        if k == 21:
            base, s0 = call[-1], P['SPY'][i]
    P['XYLD'] = call
    for s, x in SECTORS.items():
        era = {3: x[0], 7: x[1], 8: x[2], 9: x[3], 10: x[4] / 2}
        t = steps([era.get(k, rng.uniform(-.1, .1)) for k in range(len(SPELLS))], .0035)
        P[s] = path([m + v for m, v in zip(M, t)])
    coin = steps([0, 0, 0, 0, 0, 0, 2.2, -.35, 2.1, -1.35, 1.7], .034)
    a, b = at('2017-12-18'), at('2018-12-17')  # one long collapse inside the calm years
    for i in range(a, b):
        coin[i] -= 1.55 / (b - a)
    for i in range(at('2015-01-02'), a):
        coin[i] += 1.55 / (a - at('2015-01-02'))
    P['BTC-USD'] = path([.4 * m + c for m, c in zip(M, coin)])

    # Listed companies: market moves, luck of their own, and a tilt that changes every nine months or so.
    for s in LISTED:
        r, tilt, sd = [], 0, rng.uniform(.009, .015)
        for i in range(N):
            if i % 190 == 0:
                tilt = g(.0007)
            r.append(rng.choice((.9, 1, 1.1)) * M[i] + tilt + g(sd))
        P[s] = path(r)
    i0, n = at('2016-12-30'), len(LISTED)
    bench = P['SPY'][-1] / P['SPY'][i0]
    goal = [.18, .26, .32, .38, .42, .46, .5, .53, .56, .58, .6, .63, .65, .67, .7, .72, .75, .78, .81, .85, .9, .95, 1.03, 1.12, 1.25, 1.45, 1.8, 2.4]
    goal.append(n * .97 - sum(goal))  # one giant winner; with the pairs below, the average ends near the market
    names = [s for s in LISTED if s not in ('INTC', 'GE', 'AAPL')]
    rng.shuffle(names)
    order = ['INTC', 'GE'] + names + ['AAPL']
    for s, x in zip(order, goal):
        fix = math.log(x * bench / (P[s][-1] / P[s][i0])) / (N - 1 - i0)
        P[s] = [v * math.exp(fix * max(0, i - i0)) for i, v in enumerate(P[s])]

    # Pairs that share a business and drift back together, except the last one, which breaks for good.
    def gap(sd, half, brk=0):
        x, out, k = 0, [], math.log(2) / half
        for i in range(N):
            x += -k * x + g(sd)
            out.append(x + brk * max(0, (i - at('2015-06-01')) / N))
        return out
    twin = lambda s, *a: [v * math.exp(x) for v, x in zip(P[s], gap(*a))]
    P['PEP'], P['CVX'], P['GS'], P['AXP'] = twin('KO', .006, 45), twin('XOM', .007, 55), twin('JPM', .009, 70), twin('V', .008, 90, -1.5)

    P['T'] = path(mix(.6, .009, -.05))
    P['NVDA'] = path([1.4 * M[i] + 1.4 * G[i] + .05 / 252 + (.0032 if days[i] >= day('2023-01-03') and days[i] < day('2024-07-01') else 0) + g(.019) for i in range(N)], 4)
    P['TSLA'] = path(mix(1.5, .027, .12), 12)
    gme = mix(1, .022, -.12)
    k = at('2021-01-04')
    for j, v in enumerate([20, 21, 20, 22, 21, 24, 23, 26, 28, 31, 30, 37, 45, 43, 62, 88, 81, 134, 176, 121, 148, 96, 70, 74, 58, 49, 51, 44, 41, 43, 39, 36, 38, 35, 33, 41, 52, 47, 58, 54, 49, 46, 51, 44, 47, 42, 40, 43, 39, 41, 38, 36, 39, 37, 35, 36, 34, 35, 33, 34, 33, 32]):
        gme[k + j] = math.log(v / 20) if j == 0 else math.log(v / prev)
        prev = v
    P['GME'] = path(gme)
    scale = 20 / P['GME'][k]
    P['GME'] = [v * scale for v in P['GME']]
    # a $50 cash offer that a court blocks
    a, b = at('2023-08-10'), at('2024-10-25')
    bag = path(mix(1.1, .02, -.03))
    bag = [v * 33 / bag[a - 1] for v in bag]
    doubt = 0
    for i in range(a, b):
        doubt = .97 * doubt + g(.5)
        bag[i] = min(49.6, 44.5 + 4 * (i - a) / (b - a) - abs(doubt) * 1.4 - (4 if days[i] >= day('2024-04-22') else 0))
    tail = path([m + g(.02) for m in M[b:]], 22.4)
    P['CPRI'] = bag[:b] + tail

    for s, drift in (('GEHC', .02), ('GEV', .42), ('SOLV', -.06), ('KD', .14)):  # spin-offs: weak at first, then their own path
        r, i1 = mix(1.05, .017, drift), at(START[s] * 7)
        for i in range(i1, min(N, i1 + 110)):
            r[i] -= {'GEHC': .0006, 'GEV': 0, 'SOLV': .0030, 'KD': .0062}[s]
        P[s] = path(r)

    for s in ('META', 'NFLX'):
        r = mix(1.1, .015, .08)
        for d, x in {'META': {'2022-02-03': -.19, '2022-10-27': -.24, '2023-02-02': .17, '2024-02-02': .14, '2024-04-25': -.11}, 'NFLX': {'2022-01-21': -.16, '2022-04-20': -.28, '2024-01-24': .12}}[s].items():
            r[at(d)] = math.log(1 + x)
        P[s] = path(r)

    for fund, inside, usual, beta in (('UTF', 'XUTFX', -.07, 1.1), ('GAB', 'XGABX', .04, 1.1), ('PDI', 'XPDIX', .05, .6)):
        P[inside] = path(mix(beta, .003, -.04), 20)
        x, out = usual, []
        for i in range(N):
            x += .012 * (usual - x) + g(.006) + min(0, M[i]) * (.35 if spell[i] in (3, 7) else .05)
            out.append(P[inside][i] * (1 + max(-.42, x)))
        P[fund] = out
    vix, v = [], 20
    for i in range(N):
        v *= math.exp(.05 * math.log(SPELLS[spell[i]][4] / v) - 3 * M[i] + g(.045))
        vix.append(v)
    P['^VIX'], P['^TNX'] = vix, Y

    label = {**FUNDS, **LISTED, **OTHER, '^TNX': '10-year yield (%)', '^VIX': 'Fear index'}
    end = week(last)
    wk = {}
    for i, d in enumerate(days):
        wk[week(d)] = i
    px = {}
    for s in P:
        if s == '^VIX':
            continue
        w0 = START.get(s, week(DAY0))
        a = [sig(P[s][wk[w]]) for w in range(w0, end + 1)]
        px[s] = {'n': label[s], 'w0': w0, 'a': a}
        if s in PAYOUT or s.startswith('X') and s.endswith('X'):
            y = PAYOUT.get(s, 0)
            px[s]['c'] = a
            if s in ('UTF', 'GAB', 'PDI'):  # the lesson compares price with contents, so the dividends go into the total return
                px[s]['a'] = [sig(v * math.exp(-y * (len(a) - 1 - i))) for i, v in enumerate(a)]
            elif y:
                px[s]['c'] = [sig(v * math.exp(y * (len(a) - 1 - i))) for i, v in enumerate(a)]
    prices = {'dow2016': sorted(LISTED, key=LISTED.get), 'px': px, 'end': END.isoformat(), 'sample': True}
    dpx = {}
    for s, d0 in DAILY.items():
        j = at(d0)
        dpx[s] = {'i0': j, 'c': [sig(x) for x in P[s][j:]]}
        if s not in NO_VOLUME:
            v0 = at('2015-01-02')
            dpx[s].update(v0=v0, v=[sig(18 * math.exp(g(.25) + 22 * abs(P[s][i] / P[s][i - 1] - 1)), 3) for i in range(v0, N)])
    daily = {'cal': [days[0]] + [b - a for a, b in zip(days, days[1:])], 'px': dpx}
    return {'prices': prices, 'daily': daily, 'insiders': insiders(rng)}


def insiders(rng):
    first = ['Amber', 'Birch', 'Copper', 'Delta', 'Elm', 'Fern', 'Granite', 'Harbor', 'Indigo', 'Juniper', 'Kestrel', 'Lark', 'Maple', 'North', 'Opal', 'Pine', 'Quill', 'River', 'Slate', 'Thistle', 'Umber', 'Vale', 'Willow', 'Yarrow', 'Zephyr']
    second = ['Analytics', 'Bank', 'Biologics', 'Brands', 'Cables', 'Dental', 'Energy', 'Foods', 'Freight', 'Gaming', 'Homes', 'Insurance', 'Labs', 'Lending', 'Logistics', 'Marine', 'Materials', 'Media', 'Metals', 'Motors', 'Networks', 'Optics', 'Paper', 'Robotics', 'Seeds', 'Software', 'Steel', 'Textiles', 'Travel', 'Water']
    pool = [f'{a} {b}' for a in first for b in second]
    rng.shuffle(pool)

    def buy(i, d):
        n = min(8, 1 + int(rng.expovariate(1.1)))
        chief = rng.random() < .35
        roles = (['CEO'] if chief else []) + (['CFO'] if n > 1 and rng.random() < .3 else [])
        roles = sorted(set(roles + (['Director'] if n > len(roles) or not roles else []) + (['Officer'] if n > 2 and rng.random() < .4 else [])))
        return {'t': f'EX{i:03d}', 'c': pool[i], 'd': d.isoformat(), 'n': max(n, len(roles)), 'v': round(25000 * 10 ** rng.triangular(0, 2.6, .5)),
                'roles': roles, 'g': 999 if rng.random() < .08 else round(rng.expovariate(.055))}

    cohort = []
    for i in range(600):
        b = buy(i, date(2025, 10, 1) + timedelta(days=rng.randrange(84)))
        b['pre'] = round(rng.gauss(-6, 24), 1)
        edge = .015 * min(b['n'], 4) + (.02 if b['pre'] < -20 else 0)  # a small, noisy edge for clusters and fallen prices
        for m, sd, mk in ((3, .20, 3), (6, .30, 6), (12, .42, 13)):
            b[f'r{m}'], b[f's{m}'] = round(max(-96, (math.exp(rng.gauss(math.log(1 + mk / 100) - sd * sd / 2 + edge * m / 12 - .02, sd)) - 1) * 100), 1), mk
        cohort.append(b)
    out = {'cohort': cohort, 'recent': [buy(600 + i, END - timedelta(days=1 + rng.randrange(26))) for i in range(120)]}
    real = ROOT / 'public/insiders.json'  # made from SEC filings by tools/sec_insiders.py
    if real.exists():
        out.update(json.loads(real.read_text('utf8')))
    return out


def everything():
    D = build()
    f = ROOT / 'public/treasury.json'
    if f.exists():
        D['prices']['treasury'] = json.loads(f.read_text('utf8'))
    return D


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--force', action='store_true')
    ap.add_argument('--data', type=Path, default=ROOT / 'data')
    a = ap.parse_args()
    files = {n: a.data / f'{n}.json' for n in ('prices', 'daily', 'insiders')}
    if not a.force and any(f.exists() for f in files.values()):
        raise SystemExit(f'{a.data} already has data. Use --force to replace it.')
    a.data.mkdir(parents=True, exist_ok=True)
    for n, d in everything().items():
        files[n].write_text(json.dumps(d, separators=(',', ':'), ensure_ascii=False), 'utf8')
    print(f'Wrote the invented market to {a.data}')
