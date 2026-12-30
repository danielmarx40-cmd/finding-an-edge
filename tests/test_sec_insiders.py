"""Checks tools/sec_insiders.py on a small made-up data set, without a network: python3 tests/test_sec_insiders.py"""
import sys, tempfile, unittest, zipfile
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools'))
import sec_insiders as s

SUB = [('ACCESSION_NUMBER', 'FILING_DATE', 'DOCUMENT_TYPE', 'ISSUERCIK', 'ISSUERNAME', 'ISSUERTRADINGSYMBOL')]
OWN = [('ACCESSION_NUMBER', 'RPTOWNERCIK', 'RPTOWNER_RELATIONSHIP', 'RPTOWNER_TITLE')]
TR = [('ACCESSION_NUMBER', 'TRANS_DATE', 'TRANS_CODE', 'TRANS_SHARES', 'TRANS_PRICEPERSHARE', 'TRANS_ACQUIRED_DISP_CD', 'SHRS_OWND_FOLWNG_TRANS')]
HOLD = [('ACCESSION_NUMBER', 'SHRS_OWND_FOLWNG_TRANS', 'DIRECT_INDIRECT_OWNERSHIP', 'NATURE_OF_OWNERSHIP')]


def filing(k, cik, owner, rel, title, trades, form='4', filed='05-AUG-2026'):
    a = f'0000000001-26-{k:06d}'
    SUB.append((a, filed, form, cik, 'EXAMPLE CO ' + cik, 'EX' + cik))
    OWN.append((a, owner, rel, title))
    TR.extend((a,) + t for t in trades)
    return a


filing(1, '11', 'a', 'Officer', 'Chief Executive Officer', [('03-AUG-2026', 'P', '1000', '50', 'A', '2000')])
filing(2, '11', 'b', 'Director', '', [('04-AUG-2026', 'P', '1000', '10', 'A', '11000'), ('04-AUG-2026', 'A', '900', '0', 'A', '11900')])
filing(3, '11', 'fund', 'TenPercentOwner', '', [('04-AUG-2026', 'P', '99999', '10', 'A', '99999')])      # not an officer or director
filing(4, '22', 'c', 'Director', '', [('03-AUG-2026', 'P', '1000', '900', 'A', '1000')])                    # price typed wrongly
FIX = filing(5, '22', 'c', 'Director', '', [('03-AUG-2026', 'P', '1000', '90', 'A', '1000')], '4/A', '09-AUG-2026')
filing(6, '33', 'd', 'Director', '', [('03-AUG-2026', 'P', '10', '10', 'A', '20')])                         # too small
filing(7, '44', 'e', 'Officer', 'CFO', [('03-AUG-2026', 'P', '5000', '20', 'A', '10000')])
filing(8, '44', 'f', 'Director', '', [('03-AUG-2026', 'P', '5000', '20', 'A', '10000')])                    # same purchase, related person
filing(9, '55', 'g', 'Officer', 'President', [('03-AUG-2026', 'S', '5000', '20', 'D', '100')])

JOINT = filing(10, '66', 'h1', 'Director', '', [('03-AUG-2026', 'P', '1000', '100', 'A', '5000')])
OWN += [(JOINT, 'h2', 'Director', ''), (JOINT, 'h3', 'Director', '')]                                      # one form, three related filers
IRA = filing(11, '77', 'i', 'Director', '', [('03-AUG-2026', 'P', '1000', '100', 'A', '1000')])            # small account, large holding elsewhere
HOLD.append((IRA, '999000', 'I', 'By trust'))
filing(12, '88', 'j', 'Officer', 'Former CEO', [('03-AUG-2026', 'P', '1000', '100', 'A', '')])             # total left blank
filing(13, '99', 'k', 'Director', '', [('03-AUG-2026', 'P', '700', '100', 'A', '700')])
filing(14, '99', 'k', 'Director', '', [('03-AUG-2026', 'J', '700', '0', 'A', '700')], '4/A', '09-AUG-2026')  # corrected: not a purchase


class T(unittest.TestCase):
    def setUp(self):
        with tempfile.TemporaryDirectory() as t:
            p = Path(t) / 'x.zip'
            with zipfile.ZipFile(p, 'w') as z:
                for n, rows in (('SUBMISSION', SUB), ('REPORTINGOWNER', OWN), ('NONDERIV_TRANS', TR), ('NONDERIV_HOLDING', HOLD)):
                    z.writestr(f'{n}.tsv', '\n'.join('\t'.join(r) for r in rows))
            self.d = s.build(p)
        self.by = {r['t']: r for r in self.d['recent']}

    def test_only_sizeable_purchases_by_officers_and_directors(self):
        self.assertEqual(set(self.by), {'EX11', 'EX22', 'EX44', 'EX66', 'EX77', 'EX88'})
        r = self.by['EX11']
        self.assertEqual((r['n'], r['v'], r['roles'], r['g'], r['d']), (2, 60000, ['CEO', 'Director'], 100, '2026-08-05'))

    def test_correction_replaces_the_original(self):
        r = self.by['EX22']
        self.assertEqual((r['v'], r['am'], r['d'], r['g']), (90000, 1, '2026-08-09', 999))
        self.assertEqual(r['f'], [f"https://www.sec.gov/Archives/edgar/data/22/{FIX.replace('-', '')}/{FIX}-index.htm"])

    def test_same_purchase_is_counted_once(self):
        self.assertEqual((self.by['EX44']['v'], self.by['EX44']['n']), (100000, 2))

    def test_people_filing_together_count_once(self):
        self.assertEqual((self.by['EX66']['n'], self.by['EX66']['v']), (1, 100000))

    def test_stake_uses_every_account_and_admits_when_unknown(self):
        self.assertEqual((self.by['EX77']['g'], self.by['EX88']['g'], self.by['EX88']['roles']), (0, None, ['Officer']))

    def test_every_company_links_to_filings_and_names_nobody(self):
        for r in self.d['recent']:
            self.assertTrue(r['f'])
            self.assertEqual(set(r) - {'am'}, {'t', 'c', 'd', 'n', 'v', 'roles', 'g', 'f'})
        self.assertEqual((self.d['mix']['P'], self.d['mix']['all']), (12, 15))


if __name__ == '__main__':
    unittest.main()
