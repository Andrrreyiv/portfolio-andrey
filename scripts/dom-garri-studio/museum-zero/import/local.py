from pathlib import Path
import json,re,mimetypes
from playwright.sync_api import sync_playwright
from urllib.parse import unquote,urlsplit
from bs4 import BeautifulSoup
D=Path(__file__).resolve().parent
R=D.parents[1]/'tilda'
A='https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/'
pr=D.parents[3]
url=json.loads((R/'seo.json').read_text('utf8'))['museum']['canonical']
ref='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="allrecords">'+(R/'museum-t123.txt').read_text('utf8')+'</div></body></html>'
def asset(u):
    p=urlsplit(u)
    if p.netloc=='andrrreyiv.github.io' and p.path.startswith('/portfolio-andrey/dom-garri'):
        rel=unquote(p.path[len('/portfolio-andrey/'):])
        if '..' in rel or chr(92) in rel:return
        for root in (pr,):
            a=root/rel
            if a.is_file():return a
def route(r):
    if r.request.method!='GET':return r.abort()
    u=r.request.url
    if u==url and r.request.resource_type=='document':
        return r.fulfill(content_type='text/html; charset=utf-8',body=ref)
    a=asset(u)
    if a:return r.fulfill(headers={'Access-Control-Allow-Origin':'*'},content_type=mimetypes.guess_type(a)[0] or 'application/octet-stream',body=a.read_bytes())
    return r.abort()
def context(pw):
    br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-background-networking','--disable-sync'])
    ctx=br.new_context(viewport={'width':1366,'height':865},locale='ru-RU',service_workers='block',reduced_motion='reduce')
    ctx.route('**/*',route)
    return ctx
def reference(ctx):
    p=ctx.new_page()
    p.goto(url,wait_until='domcontentloaded')
    p.evaluate('document.fonts.ready')
    p.wait_for_timeout(500)
    return p
if __name__=='__main__':
    (D/'qa').mkdir(exist_ok=True)
    with sync_playwright() as pw:
        ctx=context(pw)
        p=reference(ctx)
        for w in [1366,390]:
            p.set_viewport_size(dict(width=w,height=844))
            p.wait_for_timeout(200)
            p.screenshot(path=str(D/f'qa/ref{w}.jpg'),quality=85)
            print(p.evaluate('''() => Object.fromEntries([...document.querySelectorAll('#mg5,header,section,.r8-rail,.dg-journal,footer,.mg-hero img,.mg-hero h1,.mg-hero p,.mg-hero .mg-cta,.mg-hero .qt-link,.mg-hero .nx-hint')].map(e=>[e.id||e.className||e.tagName,[...['x','y','width','height'].map(k=>Math.round(e.getBoundingClientRect()[k])),getComputedStyle(e).font]]))'''))
        (D/'qa/reference.txt').write_text(p.locator('#mg5').evaluate('e=>e.outerHTML'),'utf8')
        ctx.browser.close()
