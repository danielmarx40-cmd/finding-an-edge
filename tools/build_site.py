#!/usr/bin/env python3
"""Collect the files to publish: python3 tools/build_site.py [folder] [--repo owner/name]

Stops if the data is not the invented market, so a private copy can never be published by mistake. It also turns on
"Report a mistake" links, limits the page to its own files (a content security policy), and gives the offline copy a new
name whenever anything changes, so returning readers do not keep an old version."""
import argparse, hashlib, json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FILES = ['index.html', 'style.css', 'sw.js', 'manifest.webmanifest', 'js', 'icons', 'fonts', 'data/prices.json', 'data/daily.json', 'data/insiders.json']
POLICY = ("default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; "
          "connect-src 'self'; manifest-src 'self'; worker-src 'self'; base-uri 'none'; form-action 'none'")


def swap(path, old, new):
    s = path.read_text('utf8')
    if s.count(old) != 1:
        raise SystemExit(f'{path.name}: expected exactly one "{old}"')
    path.write_text(s.replace(old, new), 'utf8')


def build(out, repo='', root=ROOT):
    if repo and not re.fullmatch(r'[\w.-]+/[\w.-]+', repo):
        raise SystemExit('The repository must look like owner/name.')
    if json.loads((root / 'data/prices.json').read_text('utf8')).get('sample') is not True:
        raise SystemExit('data/prices.json is not the invented market. Nothing was built. Run tools/sample_data.py in a clean copy.')
    if out.exists():
        raise SystemExit(f'{out} already exists. Remove it first or choose another folder.')
    for f in FILES:
        (out / f).parent.mkdir(parents=True, exist_ok=True)
        (shutil.copytree if (root / f).is_dir() else shutil.copyfile)(root / f, out / f)
    for junk in out.rglob('.DS_Store'):
        junk.unlink()
    swap(out / 'js/core.js', "const REPO='';", f"const REPO='{repo}';")
    swap(out / 'index.html', '<meta charset="utf-8">', f'<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="{POLICY}">')
    h = hashlib.sha256()
    for f in sorted(p for p in out.rglob('*') if p.is_file()):
        h.update(f.relative_to(out).as_posix().encode() + f.read_bytes())
    s = (out / 'sw.js').read_text('utf8')
    s, n = re.subn(r"const CACHE='finding-an-edge-[^']*'", f"const CACHE='finding-an-edge-{h.hexdigest()[:12]}'", s)
    if n != 1:
        raise SystemExit('sw.js: cache name not found')
    (out / 'sw.js').write_text(s, 'utf8')
    return sum(1 for p in out.rglob('*') if p.is_file())


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('out', nargs='?', type=Path, default=ROOT / '_site')
    ap.add_argument('--repo', default='')
    a = ap.parse_args()
    print(f'{build(a.out, a.repo)} files ready in {a.out}')
