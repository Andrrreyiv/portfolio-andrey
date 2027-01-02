"""Offline functional comparison of a museum HTML snapshot with the R48 contract."""
import argparse
from collections import Counter
from hashlib import sha256
import json
import mimetypes
import os
from pathlib import Path
import re
import tempfile
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright


QA = Path(__file__).resolve().parent
REPO = QA.parents[3]
BASELINE = REPO / 'scripts/dom-garri-studio/tilda/museum-t123.txt'
URL = json.loads((BASELINE.parent / 'seo.json').read_text('utf8'))['museum']['canonical']
QTICKETS = 'https://qtickets.ru/organizer/19704?event_ids=249277,237313,225597'
VIEWS = [(390, 844, False), (1366, 844, False), (320, 844, True)]


def local_handler(content, assets, network):
    """Every request terminates here. There is deliberately no network fallback."""
    def handle(route):
        req = route.request
        url = urlsplit(req.url)
        if req.method != 'GET':
            network['non_get'].append(req.method)
        elif req.url == URL and req.resource_type == 'document':
            network['documents'] += 1
            return route.fulfill(content_type='text/html; charset=utf-8', body=content)
        elif url.netloc == 'andrrreyiv.github.io' and url.path.startswith('/portfolio-andrey/dom-garri'):
            rel = unquote(url.path.removeprefix('/portfolio-andrey/'))
            if '..' not in rel and ':' not in rel and '\\' not in rel:
                for root in assets:
                    path = (root / rel).resolve()
                    if path.is_relative_to(root) and path.is_file():
                        mime = mimetypes.guess_type(str(path))[0] or 'application/octet-stream'
                        network['assets'][req.resource_type] += 1
                        return route.fulfill(content_type=mime, body=path.read_bytes(),
                                             headers={'Access-Control-Allow-Origin': '*'})
            network['missing'].append(rel)
        else:
            network['blocked'][url.hostname or 'other'] += 1
        return route.abort('blockedbyclient')
    return handle


def amount(node):
    return int(re.sub(r'\D', '', node.inner_text()))


def picture(node):
    expect(node).to_be_visible()
    node.evaluate("img => img.decode()")
    assert node.evaluate('img => img.complete && img.naturalWidth > 0')
    return node.evaluate("img => img.currentSrc.split('/').pop()")


def run_view(browser, html, assets, out, width, height, reduce):
    network = dict(documents=0, assets=Counter(), blocked=Counter(), missing=[], non_get=[])
    errors, checks, facts = [], {}, {}
    ctx = browser.new_context(viewport=dict(width=width, height=height), locale='ru-RU',
                              has_touch=width < 700, is_mobile=width < 700, offline=True,
                              reduced_motion='reduce' if reduce else 'no-preference',
                              service_workers='block', accept_downloads=False)
    ctx.route('**/*', local_handler(html, assets, network))
    page = ctx.new_page()
    page.set_default_timeout(3700)
    page.on('pageerror', lambda exc: errors.append(str(exc)[:280]))
    def check(name, action):
        try:
            action()
            checks[name] = True
        except Exception as exc:
            import traceback
            source = [f for f in traceback.extract_tb(exc.__traceback__) if f.filename == __file__]
            where = source[-1].line if source else ''
            checks[name] = f'{where} | {type(exc).__name__} {exc}'[:540]
            print(width, name, checks[name], flush=True)
            page.screenshot(path=out / f'{width}-fail-{name}.jpg', quality=82)
    def snap(name):
        page.screenshot(path=out / f'{width}-{name}.jpg', quality=85)
    def center(node):
        node.evaluate("el => el.scrollIntoView({block:'center',behavior:'instant'})")
        page.wait_for_timeout(145)
    root = page.locator('#mg5')
    q = root.locator
    page.goto(URL, wait_until='domcontentloaded')
    page.wait_for_timeout(450)
    page.evaluate('document.fonts.ready')

    def hero():
        snap('hero')
        expect(root).to_have_count(1)
        expect(root).to_have_attribute('data-page', 'museum')
        expect(page.locator('h1')).to_have_count(1)
        expect(q('h1')).to_have_text('Музей Гарри Поттера', use_inner_text=True)
        expect(q('h1')).to_be_in_viewport(ratio=0.95)
        expect(q('#mg-top .mg-cta')).to_have_attribute('href', '#mg-pick')
        expect(q('#mg-top .mg-cta')).to_be_in_viewport()
        facts['cover'] = picture(q('.mg-scene img:not(.r-under)'))
        assert 'm22-throne' in facts['cover']
        facts['cta'] = q('#mg-top .mg-cta').bounding_box()
        facts['fonts'] = page.evaluate("Array.from(document.fonts).filter(f=>f.status==='loaded').map(f=>f.family)")
        assert root.evaluate("el=>el.classList.contains('mg-still')") == reduce

    def effect(section, scene, label=None):
        btn = section.locator('.fx-replay')
        fx = section.locator('canvas.fx-light')
        expect(btn).to_have_count(1)
        expect(fx).to_have_attribute('data-scene', scene)
        if label:
            expect(btn).to_have_attribute('aria-label', label)
        facts.setdefault('effects', {})[scene] = btn.get_attribute('aria-label')
        if reduce:
            expect(btn).to_be_hidden()
            expect(fx).not_to_have_attribute('data-active', '1')
        else:
            expect(btn).to_be_visible()
            btn.click()
            expect(fx).to_have_attribute('data-active', '1')
            assert fx.evaluate("el=>el.width>1&&el.height>1")
            if scene in ('plantlamp', 'botanics'):
                expect(q('.mg-frame')).to_have_attribute('data-unveil', scene)

    def rooms():
        for i, (name, scene) in enumerate([('Золотой трон', 'museum'), ('У котла с зельем', 'potion'),
                                          ('Хрустальный шар', 'portal'), ('Платформа 9¾', 'platform')]):
            if i:
                q('[data-room="1"]').click()
            expect(q('.r-exhibit span')).to_have_text(name)
            picture(q('.mg-scene img:not(.r-under)'))
            effect(q('#mg-top'), scene)
        q('[data-room="1"]').click()
        expect(q('.r-exhibit span')).to_have_text('Золотой трон')

    def qtickets():
        links = q('a.qt-link')
        facts['qtickets'] = links.evaluate_all('els=>els.map(e=>e.href)')
        assert facts['qtickets'] == [QTICKETS] * 2
        for node in links.all():
            expect(node).to_be_visible()
            expect(node).to_have_attribute('target', '_blank')
            assert 'noopener' in node.get_attribute('rel').split()

    def family():
        q('#mg-top [data-family]').click()
        expect(q('#r8-t0')).to_be_visible()
        expect(q('#r8-t0 .r8-sum output')).to_be_in_viewport()
        assert amount(q('#r8-t0 .r8-sum output')) == amount(q('[data-family] b')) == 2380
        q('#mg-pick [aria-controls="r22-extra"]').click()
        expect(q('#r22-extra')).to_be_visible()
        q('#mg-pick [aria-controls="r22-extra"]').click()
        expect(q('#r22-extra')).to_be_hidden()

    def ticket(i):
        names = ['Самостоятельный визит', 'Экскурсия с волшебником', 'Мини-мастер-класс']
        rates = [[[1090,1290],[1290,1490]], [[1590,1890]], [[1590,1890],[1990,2380]]]
        cards = q('.mg-rates details')
        expect(cards).to_have_count(3)
        card = cards.nth(i)
        expect(card.locator('summary')).to_contain_text(names[i])
        center(card.locator('summary'))
        picture(card.locator('summary img'))
        if not card.evaluate('el=>el.open'):
            card.locator('summary').click()
        expect(q('.mg-rates details[open]')).to_have_count(1)
        expect(card.locator('table')).to_be_visible()
        assert [[amount(td) for td in tr.locator('td').all()] for tr in card.locator('tbody tr').all()] == rates[i]
        switch = card.locator('.r8-calc')
        if switch.get_attribute('aria-expanded') != 'true':
            switch.click()
        paper = card.locator('.r8-paper')
        expect(paper).to_be_visible()
        days = paper.locator('.r8-sw button')
        expect(days).to_have_text(['Будни', 'Выходные'])
        steps = paper.locator('.r8-step')
        totals = facts.setdefault('prices', {})[names[i]] = []
        def verify(day, count=1, child=1, variant=0):
            expect(days.nth(day)).to_have_attribute('aria-pressed', 'true')
            expect(days.nth(1-day)).to_have_attribute('aria-pressed', 'false')
            value = amount(paper.locator('.r8-sum output'))
            totals.append(value)
            assert value == rates[i][variant][day]*count + (child*rates[i][1][day] if i==0 else 0)
        verify(0)
        days.nth(1).click()
        verify(1)
        steps.first.locator('button').last.click()
        verify(1,2)
        if i == 0:
            steps.last.locator('button').last.click()
            verify(1,2,2)
            center(paper)
            snap('family')
            steps.last.locator('button').first.click()
        steps.first.locator('button').first.click()
        days.first.click()
        verify(0)
        if i == 2:
            paper.locator('select').select_option(index=1)
            verify(0,variant=1)
            days.last.click()
            verify(1,variant=1)
        switch.click()
        expect(paper).to_be_hidden()

    def exhibits():
        center(q('#r8-art'))
        for i in [1,2,0]:
            q('[data-vn-pick]').nth(i).click()
            expect(q('[data-vn-pick]').nth(i)).to_have_attribute('aria-pressed', 'true')
            expect(q('#r8-art figure:visible')).to_have_count(1)
            picture(q('#r8-art figure').nth(i).locator('img'))
            q('.vn-zoom').click()
            expect(q('.vn-zoom')).to_have_attribute('aria-pressed','true')
            q('.vn-zoom').click()
            expect(q('.vn-zoom')).to_have_attribute('aria-pressed','false')

    def gallery():
        center(q('.mg-frame'))
        expect(q('.mg-slide')).to_have_count(4)
        for i, scene in enumerate(['botanics','plantlamp','throne','leaves']):
            if i:
                q('.mg-gallery [data-dir="1"]').click()
            slide = q('.mg-slide[aria-hidden="false"]')
            expect(slide).to_have_attribute('data-fx', scene)
            expect(q('[data-frame]').nth(i)).to_have_attribute('aria-pressed','true')
            facts.setdefault('gallery', {})[scene] = picture(slide.locator('img'))
            if i == 1:
                expect(slide.locator('h3')).to_have_text('Кабинет писателя')
            effect(q('.mg-frame'), scene, slide.get_attribute('data-action'))
            if i == 1:
                page.wait_for_timeout(530)
                snap('gallery')
        q('[data-dir="-1"]').click()
        expect(q('.mg-slide[aria-hidden=false]')).to_have_attribute('data-fx','throne')
        q('.v-expand').click()
        expect(q('dialog[open]')).to_have_count(1)
        page.keyboard.press('Escape')
        expect(q('dialog[open]')).to_have_count(0)

    def faq():
        items = q('#r8-faq details')
        expect(items).to_have_count(7)
        facts['faq'] = []
        for item in items.all():
            summary = item.locator('summary')
            summary.click()
            expect(item.locator('p')).to_be_visible()
            assert item.locator('p').inner_text().strip()
            facts['faq'].append(summary.inner_text().strip())
            summary.click()
            expect(item.locator('p')).to_be_hidden()

    def map_test():
        center(q('.mg-city'))
        picture(q('.mg-city img'))
        expect(q('#mg-address-museum')).to_be_visible()
        for target, key in [('station','cafe'), ('pin','slytherin'), ('station','dynamo'), ('pin','museum')]:
            q(f'[data-{target}="{key}"]').click()
            expect(q('[data-address]:visible')).to_have_count(1)
            expect(q(f'#mg-address-{key}')).to_be_visible()
            for kind in ['pin','station']:
                expect(q(f'[data-{kind}="{key}"]')).to_have_attribute('aria-pressed','true')
        address = q('#mg-address-museum')
        expect(address).to_contain_text('проспект Мира, 119, стр. 519')
        expect(address.locator('a[href="https://yandex.ru/maps/org/muzey_magii_i_fokusov/91382280811/"]')).to_be_visible()
        center(address)
        snap('address')

    def layout():
        facts['overflow'] = page.evaluate('document.documentElement.scrollWidth - innerWidth')
        assert facts['overflow'] <= 1
        assert not errors, errors[:2]
        assert not network['missing'], network['missing'][:2]
        assert network['documents'] == 1 and not network['non_get']
        assert len(ctx.pages) == 1 and page.evaluate('!navigator.onLine')
    check('hero',hero)
    check('rooms',rooms)
    check('qtickets',qtickets)
    check('family',family)
    for i in range(3):
        check(f'ticket{i}',lambda: ticket(i))
    check('exhibits',exhibits)
    check('gallery',gallery)
    check('faq',faq)
    check('map',map_test)
    check('layout',layout)
    ctx.close()
    print(width, sum(v is True for v in checks.values()), '/', len(checks), flush=True)
    return dict(width=width,height=height,reduced_motion=reduce,checks=checks,facts=facts,
                network=network,errors=errors)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('html', nargs='?', default=BASELINE, type=Path)
    parser.add_argument('--assets', action='append', type=Path, default=[])
    parser.add_argument('--name')
    args = parser.parse_args()
    name = args.name or ('r48' if args.html.resolve() == BASELINE else 'draft')
    if not re.fullmatch(r'[A-Za-z0-9_-]+',name):
        parser.error('Use a folder name containing only letters, digits, hyphens or underscores.')
    out = QA / name
    out.mkdir(exist_ok=True)
    html = args.html.read_bytes()
    if args.html.resolve() == BASELINE:
        html = (b'<!doctype html><html lang="ru"><head><meta charset="utf-8">'
                b'<meta name="viewport" content="width=device-width,initial-scale=1"></head>'
                b'<body><div id="allrecords">' + html + b'</div></body></html>')
    assets = [root.resolve() for root in args.assets + [REPO]]
    report = dict(file=args.html.name,sha256=sha256(html).hexdigest(),views=[])
    # Keep temporary browser profiles and its working directory inside the QA directory.
    os.chdir(QA)
    with tempfile.TemporaryDirectory(dir=QA) as temp:
        os.environ.update(TEMP=temp, TMP=temp, TMPDIR=temp)
        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel='chrome',headless=True,args=[
                '--disable-background-networking','--disable-sync','--disable-component-update',
                '--disable-domain-reliability','--disable-quic','--host-resolver-rules=MAP * ~NOTFOUND'])
            report['browser'] = browser.version
            for view in VIEWS:
                report['views'].append(run_view(browser, html, assets, out, *view))
                (out/'checks.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),'utf8')
            browser.close()
    return int(any(v is not True for r in report['views'] for v in r['checks'].values()))


if __name__ == '__main__':
    raise SystemExit(main())
