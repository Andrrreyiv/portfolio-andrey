"""Verify that changing four Zero Block atoms changes the rendered museum.

Run with python -B -X utf8 qa/edit_check.py [draft.html]
No HTML is written. Both browser contexts are offline.
"""
import sys
sys.dont_write_bytecode = True

import argparse
from collections import Counter
from hashlib import sha256
from html import escape, unescape
import json
import os
from pathlib import Path
import re
import tempfile

from bs4 import BeautifulSoup
from playwright.sync_api import expect, sync_playwright

from check import QA, REPO, URL, amount, local_handler, picture

OUT = QA / 'edits'
LAYERS = QA.parent / 'example-fields.json'
DRAFT = QA.parent / 'draft.html'
TITLE = 'Прогулка по музею без экскурсовода'
ANSWER = 'Оставьте полтора часа на прогулку и творческое занятие.'
PRICE = '1 190 ₽'
IMAGE = 'm22-shelf.webp'
TAG = re.compile(r"""<(?:[^<>"']|"[^"]*"|'[^']*')*>""")


def normalize(text):
    return ' '.join(text.split())


def changed_html(source, layers):
    # Use source coordinates so scripts, templates and unrelated Zero layers stay byte-identical.
    soup = BeautifulSoup(source, 'html.parser')
    starts = [0] + [match.end() for match in re.finditer('\n', source)]
    changes, patches = {}, []
    assert len(layers) == 156
    assert normalize(layers[37][3]) == 'Самостоятельный визит'
    assert normalize(layers[45][3]) == '1 090 ₽'
    assert layers[92][4].endswith('/r11-ink.webp')
    assert layers[118][3] == 'Сколько времени оставить на музей?'
    image = layers[92][4].rsplit('/', 1)[0] + '/' + IMAGE
    for index, value in [(37, TITLE), (45, PRICE), (92, image), (119, ANSWER)]:
        rec, elem, kind, text, photo, _ = layers[index]
        selector = f'#{rec} .tn-elem[data-elem-id="{elem}"] .tn-atom'
        nodes = soup.select(selector)
        assert len(nodes) == 1, (index, selector, len(nodes))
        node = nodes[0]
        if kind == 'image':
            node = node.select_one('img[data-original]')
            assert node is not None and node.get('data-original') == photo, selector
        else:
            assert kind == 'text' and normalize(node.get_text()) == normalize(text), (index, node.get_text())
        pos = starts[node.sourceline - 1] + node.sourcepos
        tag = TAG.match(source, pos)
        assert tag, (index, pos)
        if kind == 'image':
            # Keep src (which may be a lazy-load placeholder) untouched.
            attr = re.search(r"""\sdata-original\s*=\s*(["'])(.*?)\1""", tag[0], re.S | re.I)
            assert attr and unescape(attr[2]) == photo
            start, end = pos + attr.start(2), pos + attr.end(2)
        else:
            # Replace just the text in the source atom, never a repeated value in the adapter.
            # Tilda may wrap this single-line value in one or more spans.
            while len(node.find_all(recursive=False)) == 1:
                child = node.find(recursive=False)
                if normalize(child.get_text()) != normalize(text):
                    break
                node = child
                tag = TAG.match(source, starts[node.sourceline - 1] + node.sourcepos)
            start = tag.end()
            end = source.index('</' + node.name + '>', start)
            assert normalize(BeautifulSoup(source[start:end], 'html.parser').get_text()) == normalize(text)
        assert value != (photo or text)
        patches.append((start, end, escape(value)))
        changes[index] = dict(record=rec, element=elem, before=photo or text, after=value)
    for start, end, replacement in sorted(patches, reverse=True):
        source = source[:start] + replacement + source[end:]
    return source.encode('utf8'), changes


def inspect(browser, content, assets, facts, edited, layers, width):
    label = ('edited' if edited else 'original') + '-' + str(width)
    net = dict(documents=0, assets=Counter(), blocked=Counter(), missing=[], non_get=[])
    errors = []
    facts.update(network=net, errors=errors)
    context = browser.new_context(offline=True, service_workers='block', accept_downloads=False,
                                  locale='ru-RU', viewport=dict(width=width, height=844),
                                  is_mobile=width < 700, has_touch=width < 700)
    context.route('**/*', local_handler(content, assets, net))
    page = context.new_page()
    page.set_default_timeout(4300)
    page.on('pageerror', lambda error: errors.append(str(error)[:220]))
    q = page.locator('#mg5').locator

    def snap(section, node):
        node.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
        page.wait_for_timeout(380)
        page.screenshot(path=OUT / f'{label}-{section}.jpg', quality=83)

    try:
        page.goto(URL, wait_until='domcontentloaded')
        expect(page.locator('#mg5')).to_have_count(1)
        page.evaluate('document.fonts.ready')
        card = q('.mg-rates details').first
        summary = card.locator('summary')
        expect(summary).to_be_visible()
        facts['summary'] = normalize(summary.inner_text())
        expect(summary).to_contain_text(TITLE if edited else layers[37][3])
        if not card.evaluate('el=>el.open'):
            summary.click()
        expect(card.locator('table')).to_be_visible()
        facts['prices'] = [amount(cell) for cell in card.locator('tbody td').all()]
        assert facts['prices'] == [1190 if edited else 1090, 1290, 1290, 1490], facts['prices']
        snap('table', card.locator('table'))
        if card.locator('.r8-calc').get_attribute('aria-expanded') != 'true':
            card.locator('.r8-calc').click()
        paper = card.locator('.r8-paper')
        expect(paper).to_be_visible()
        expect(paper.locator('.r8-step output')).to_have_text(['1', '1'])
        days = paper.locator('.r8-sw button')
        expect(days.first).to_have_attribute('aria-pressed', 'true')
        total = paper.locator('.r8-sum output')
        expect(total).to_be_visible()
        facts['weekday'] = amount(total)
        facts['formula'] = normalize(paper.locator('.r8-sum span').first.inner_text())
        assert facts['weekday'] == (2480 if edited else 2380), facts['weekday']
        snap('calculation', paper)
        days.last.click()
        facts['weekend'] = amount(total)
        assert facts['weekend'] == 2780
        days.first.click()
        assert amount(total) == facts['weekday']
        q('.mg-frame').scroll_into_view_if_needed()
        q('.mg-gallery [data-dir="1"]').click()
        slide = q('.mg-slide[aria-hidden="false"]')
        expect(slide).to_have_attribute('data-fx', 'plantlamp')
        expect(slide.locator('h3')).to_have_text('Кабинет писателя')
        facts['photo'] = picture(slide.locator('img'))
        assert facts['photo'] == (IMAGE if edited else 'r11-ink.webp'), facts['photo']
        snap('gallery', q('.mg-frame'))
        faq = q('#r8-faq details').nth(1)
        expect(faq.locator('summary')).to_have_text(layers[118][3])
        if not faq.evaluate('el=>el.open'):
            faq.locator('summary').click()
        expect(faq.locator('p')).to_be_visible()
        facts['faq'] = normalize(faq.locator('p').inner_text())
        assert facts['faq'] == normalize(ANSWER if edited else layers[119][3]), facts['faq']
        snap('faq', faq)
        assert not errors and not net['missing'] and not net['non_get'], (errors,net)
        assert page.evaluate('!navigator.onLine') and net['documents'] == len(context.pages) == 1
        facts['passed'] = True
        print(label, facts['weekday'], facts['weekend'], facts['photo'], 'OK', flush=True)
    except Exception as exc:
        facts.update(passed=False, error=str(exc)[:500])
        page.screenshot(path=OUT / f'{label}-fail.jpg', quality=83)
        raise
    finally:
        context.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', nargs='?', default=DRAFT, type=Path)
    parser.add_argument('--assets', action='append', type=Path, default=[])
    parser.add_argument('--width', type=int, default=390)
    args = parser.parse_args()
    original = args.html.read_bytes()
    layers = json.loads(LAYERS.read_text('utf8'))
    edited, changes = changed_html(original.decode('utf8'), layers)
    assets = [root.resolve() for root in args.assets + [REPO]]
    report = dict(file=args.html.name, width=args.width, sha256=sha256(original).hexdigest(),
                  changed_sha256=sha256(edited).hexdigest(), changes=changes, passed=False)
    OUT.mkdir(exist_ok=True)
    os.chdir(OUT)
    try:
        with tempfile.TemporaryDirectory(dir=OUT) as temp:
            os.environ.update(TEMP=temp, TMP=temp, TMPDIR=temp)
            with sync_playwright() as pw:
                browser = pw.chromium.launch(channel='chrome', headless=True, args=[
                    '--disable-background-networking','--disable-sync','--disable-component-update',
                    '--disable-domain-reliability','--disable-quic','--host-resolver-rules=MAP * ~NOTFOUND'])
                report['browser'] = browser.version
                for label, content in [('original',original), ('edited',edited)]:
                    report[label] = {}
                    inspect(browser,content,assets,report[label],label=='edited',layers,args.width)
                browser.close()
        report['passed'] = True
    finally:
        (OUT/f'checks-{args.width}.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),'utf8')


if __name__ == '__main__':
    main()
