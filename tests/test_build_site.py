"""Checks tools/build_site.py: python3 tests/test_build_site.py"""
import json, sys, tempfile, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'tools'))
import build_site as b


class T(unittest.TestCase):
    def project(self, t, sample=True):
        """A copy of the project's page with small stand-in data, plus files that must stay out."""
        import shutil
        r = Path(t) / 'project'
        shutil.copytree(b.ROOT, r, ignore=shutil.ignore_patterns('data', 'private', '.git', '.claude', '_site', '__pycache__'))
        (r / 'data').mkdir()
        for n in ('prices', 'daily', 'insiders'):
            (r / f'data/{n}.json').write_text(json.dumps({'sample': sample} if n == 'prices' else {}))
        (r / 'data/course.json').write_text('{}')
        return r

    def test_public_build(self):
        with tempfile.TemporaryDirectory() as t:
            out = Path(t) / 'site'
            b.build(out, 'someone/course', self.project(t))
            self.assertIn("const REPO='someone/course';", (out / 'js/core.js').read_text('utf8'))
            self.assertIn('Content-Security-Policy', (out / 'index.html').read_text('utf8'))
            self.assertEqual({p.name for p in (out / 'data').iterdir()}, {'prices.json', 'daily.json', 'insiders.json'})
            self.assertEqual({p.name for p in out.iterdir()}, {'index.html', 'style.css', 'sw.js', 'manifest.webmanifest', 'js', 'data', 'icons', 'fonts'})

    def test_refuses_private_data_and_odd_names(self):
        with tempfile.TemporaryDirectory() as t:
            r = self.project(t, sample=False)
            with self.assertRaises(SystemExit):
                b.build(Path(t) / 'a', '', r)
            self.assertFalse((Path(t) / 'a').exists())
            with self.assertRaises(SystemExit):
                b.build(Path(t) / 'b', "x'; alert(1)//", r)


if __name__ == '__main__':
    unittest.main()
