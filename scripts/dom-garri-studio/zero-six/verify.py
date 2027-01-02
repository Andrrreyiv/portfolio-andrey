"""Verify the six-page source set locally. No network, writes or template execution."""
from pathlib import Path
import argparse
import hashlib
import json
import re

ROOT = Path(__file__).resolve().parent
PAGES = ('cafe', 'event', 'home', 'kvest', 'museum', 'slytherin')
TOKEN = re.compile(r'@@MG([0-9]+)@@')


def check(ok, path):
    if not ok:
        raise ValueError(f'Check failed for {path}')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def verify(bindings=None):
    info = json.loads((ROOT / 'release.json').read_text('utf8'))
    pages = info['pages']
    check(set(pages) == set(PAGES), 'pages')
    mapping = None
    if bindings:
        mapping = json.loads(bindings.read_text('utf8'))
    paths = set()
    tokens = set()
    checks = 0
    for slug in PAGES:
        page = pages[slug]
        count = 2 if slug == 'event' else 1
        check(page['templates'] == count, slug)
        check(len(page['checks']) == 18 and all(page['checks'].values()), slug)
        checks += len(page['checks'])
        files = ['head.txt'] + [f't123-{i}.txt' for i in range(1, count+1)]
        for filename in files:
            path = f'{slug}/{filename}'
            paths.add(path)
            template = (ROOT / 'src' / path).read_bytes()
            check(digest(template) == info['sha256'][path], path)
            body = template.decode('utf8')
            tokens.update(TOKEN.findall(body))
            if filename == 'head.txt':
                check('R55.2 native layers' in body and 'mg-wand-51' in body, path)
            if mapping is not None:
                # The last newline belongs to the repository, not to the template.
                restored = TOKEN.sub(lambda m: mapping['values'][m[1]], body.removesuffix('\n'))
                check(digest(restored.encode('utf8')) == mapping['sha256'][path], path)
    check(paths == set(info['sha256']), 'manifest')
    check(paths == {f.relative_to(ROOT / 'src').as_posix()
                    for f in (ROOT / 'src').rglob('*') if f.is_file()}, 'source set')
    check(sum(v['blocks'] for v in pages.values()) == 57, 'block count')
    check(sum(v['states'] for v in pages.values()) == 45, 'state count')
    if mapping is not None:
        check(tokens == set(mapping['values']) and paths == set(mapping['sha256']), 'bindings')
    print(f'{len(paths)} sources verified, {checks} recorded checks, '
          f'private round-trip: {"verified" if mapping is not None else "not requested"}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--bindings', type=Path, help='Private mapping outside the repository')
    verify(parser.parse_args().bindings)
