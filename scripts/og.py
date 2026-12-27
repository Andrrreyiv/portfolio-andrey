"""Обновление существующих карточек для соцсетей, 1200 × 630.

Запуск из корня проекта через python scripts/og.py.
Нужны Playwright и Chromium (python -m playwright install chromium) или Chrome.
Браузер загружает шрифты и обложки из локальных файлов проекта.
"""
import json
from html import escape
from pathlib import Path
from xml.etree import ElementTree

from playwright.sync_api import Error, sync_playwright


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'assets'
OUT = ASSETS / 'og'
STYLE = """
* { margin: 0; box-sizing: border-box }
body {
  width: 1200px; height: 630px; overflow: hidden; position: relative; padding: 52px 56px;
  background: #071633; color: #F7FAFF; font: 500 25px/1.2 Onest;
  letter-spacing: -.025em;
}
p { color: #82C4FF }
h1 {
  position: absolute; top: 49%; transform: translateY(-50%); width: 485px;
  font: 650 66px/1.04 Onest; letter-spacing: -.058em; text-wrap: balance;
}
em { display: block; color: #82C4FF; font: italic 600 1.15em/1.02 Playfair; letter-spacing: -.03em }
footer { position: absolute; bottom: 46px; display: flex; align-items: center; gap: 16px; font-weight: 600 }
footer svg { color: #82C4FF; width: 60px }
img {
  width: 568px; max-height: 514px; object-fit: contain; position: absolute;
  right: 56px; top: 50%; transform: translateY(-50%); border-radius: 16px;
  outline: 1px solid #82C4FF35; outline-offset: -1px;
}
.home h1 { width: 562px; font-size: 92px; line-height: 1.08 }
.home em { font: inherit; letter-spacing: inherit }
.home footer { bottom: 54px; font-size: 30px }
.brand { position: absolute; width: 560px; top: 35px; right: 34px }
"""


def mark():
    """Берём контур монограммы из иконки без цвета фона и без внешних полей."""
    path = ElementTree.parse(ROOT / 'favicon.svg').find('{*}path').attrib['d']
    return f'<path fill-rule="evenodd" d="{path}"/>'


def brand(symbol):
    waves = ''.join(
        f'<path transform="rotate({i * 1.7} 50 50) translate(0 {i * 1.6})" '
        'd="M-25 64 Q34 119 56 56 T125 40"/>' for i in range(-16, 17)
    )
    return f"""
    <svg class="brand" viewBox="-4 -4 108 108">
      <defs>
        <linearGradient id="face" x1="0" y1="0" x2=".42" y2="1">
          <stop stop-color="#82C4FF"/><stop offset=".38" stop-color="#F7FAFF"/>
          <stop offset=".8" stop-color="#82C4FF"/><stop offset="1" stop-color="#164AC5"/>
        </linearGradient>
        <radialGradient id="fade" gradientUnits="userSpaceOnUse" cx="50" cy="50" r="54">
          <stop offset=".58" stop-color="#82C4FF"/><stop offset="1" stop-color="#82C4FF" stop-opacity="0"/>
        </radialGradient>
        <mask id="curves" mask-type="alpha" maskUnits="userSpaceOnUse" x="-4" y="-4" width="108" height="108">
          <circle cx="50" cy="50" r="54" fill="url(#fade)"/>
        </mask>
      </defs>
      <g fill="none" stroke="#82C4FF" mask="url(#curves)" stroke-width=".15" opacity=".52">{waves}</g>
      <g fill="#164AC5" transform="translate(-1.5 2.5)">{symbol}</g>
      <g fill="url(#face)">{symbol}</g>
    </svg>
    """


def cards(symbol):
    yield 'home', 'Портфолио', 'Сайты и AI <em>для бизнеса</em>', brand(symbol)
    data = json.loads((ROOT / 'content/cases.json').read_text(encoding='utf-8'))
    for case in data['cases']:
        cover = case['cover']
        filename = f"{cover['img']}-{max(cover['widths'])}.webp"
        yield case['slug'], case['dir'], case['titleHtml'], f'<img src="assets/img/{filename}" alt="">'


def render(page, symbol, slug, label, title, visual):
    home = slug == 'home'
    logo = '' if home else f'<svg viewBox="0 12 100 76" fill="currentColor">{symbol}</svg>'
    page.set_content(f"""<!doctype html><html lang="ru"><head>
      <meta charset="utf-8"><base href="{ROOT.as_uri()}/">
      <link rel="stylesheet" href="assets/css/tokens.css"><style>{STYLE}</style></head>
      <body class="{'home' if home else 'case'}">
      <p>{escape(label)}</p><h1>{title}</h1>{visual}
      <footer>{logo}Андрей Брыкун</footer></body></html>""")
    page.evaluate("document.fonts.ready")
    page.evaluate("""() => {
      const h = document.querySelector('h1'), img = document.querySelector('img');
      if (img && !img.naturalWidth) throw Error(img.src);
      if (![...document.fonts].some(f => f.family === 'Onest' && f.status === 'loaded'))
        throw Error('Onest');
      if (img && ![...document.fonts].some(f => f.family === 'Playfair' && f.status === 'loaded'))
        throw Error('Playfair');
      let size = parseInt(getComputedStyle(h).fontSize);
      while (h.scrollWidth > h.clientWidth || h.scrollHeight > 350) {
        if (--size < 45) throw Error(h.innerText);
        h.style.fontSize = size + 'px';
      }
    }""")
    page.screenshot(path=OUT / (slug + '.png'), type='png')


def main():
    symbol = mark()
    existing = {p.stem for p in OUT.glob('*.png')}
    with sync_playwright() as pw:
        try:
            browser = pw.chromium.launch()
        except Error:
            browser = pw.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': 1200, 'height': 630}, reduced_motion='reduce')
        page.goto((ASSETS / 'css/tokens.css').as_uri())
        for slug, label, title, visual in cards(symbol):
            if slug in existing:
                render(page, symbol, slug, label, title, visual)
                print(slug)
        browser.close()


if __name__ == '__main__':
    main()
