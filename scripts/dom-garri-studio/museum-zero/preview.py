"""Build a network-free, non-submitting preview of the interactive template with imported fields."""
from pathlib import Path
import re, shutil, json
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
root=here/'preview'
assets=root/'assets'
assets.mkdir(exist_ok=True,parents=True)
base=here.parents[2]
from build import fixtures as stub
assert stub.count('class="tn-atom"')==156 and '<script' not in stub
domain='https://andrrreyiv.github.io/portfolio-andrey/dom-garri-five/assets/'
code=(here/'draft.txt').read_text('utf8')
files=set(re.findall(re.escape(domain)+r'([A-Za-z0-9._-]+)',code+stub))
files.update(['m22-potions.webp','m22-divination.webp','disk-18-048.webp'])
for f in list(files):
 if f.endswith('.webp'):files.add('mini-'+f)
roots=[base/'dom-garri-five/assets']
for file in sorted(files):
 for dest in roots:
  a=dest/file
  if a.is_file():
   shutil.copyfile(a,assets/file)
   break
 else:
  assert file.startswith('mini-'),file
code=re.sub(r'<link[^>]*?rel=preconnect[^>]*>|<link[^>]*?as="font"[^>]*>', '',code)
code=re.sub(r' crossorigin(="[^"]*")?| integrity="[^"]*"', '',code)
body=(stub+code).replace(domain,'assets/')
body=body.replace("if(!n||!url||!/^https:", "if(!n||!url||!url.startsWith('assets/')&&!/^https:")
top="""<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' file:; style-src 'unsafe-inline' file:; img-src file: data:; font-src file: data:; base-uri 'none'; form-action 'none'; connect-src 'none'; object-src 'none'">
<title>Музей · Локальная проверка интерактива</title></head><body>
<script>
document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation()},true);
document.addEventListener('click',e=>{
 const a=e.target.closest('a'),h=a?.getAttribute('href');
 if(!h||h.startsWith('#')||h.startsWith('assets/'))return;
 e.preventDefault();e.stopImmediatePropagation();
 const box=document.getElementById('offline-help');box.showModal();
},true);
</script>
<dialog id="offline-help" style="border:1px solid #cfa354;border-radius:12px;padding:24px;color:#ffe4ad;background:#091423;max-width:min(420px,80vw);font:18px/1.5 Georgia">
Это локальная копия Музея. Переход на другие страницы, покупка и отправка заявок отключены.
<br><button type="button" style="margin-top:16px;padding:12px 20px;font:inherit" onclick="this.closest('dialog').close()">Вернуться к просмотру</button></dialog>
<div id="allrecords">"""
target=root/'museum.html'
target.write_text(top+body+'</div></body></html>','utf8',newline='\n')
print('preview',len(files),len(list(assets.iterdir())),flush=True)
with sync_playwright() as pw:
 br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND'])
 seen=[]
 for width in [390,1366]:
  c=br.new_context(offline=True,viewport={'width':width,'height':844},service_workers='block')
  c.route('https://**/*',lambda route:route.abort())
  pg=c.new_page()
  pg.set_default_timeout(3900)
  errors=[]
  pg.on('pageerror',lambda e: errors.append(str(e)[:110]))
  pg.on('requestfailed',lambda r: errors.append(urlsplit(r.url).path.split('/')[-1]))
  pg.goto(target.as_uri())
  pg.wait_for_selector('#mg5 .fx-replay')
  assert pg.locator('#mg5').get_attribute('data-museum-fields')=='156'
  assert pg.locator('form').count()==0
  pg.locator('#mg-top a.qt-link').click()
  assert pg.locator('#offline-help').is_visible()
  pg.locator('#offline-help button').click()
  for i,name in enumerate(['У котла с зельем','Хрустальный шар','Платформа 9¾','Золотой трон']):
   pg.locator('[data-room="1"]').click()
   pg.locator('.r-exhibit span',has_text=name).wait_for(state='visible')
  pg.locator('[data-family]').click()
  pg.locator('.r8-sum output').first.wait_for()
  assert re.sub(r'\D','',pg.locator('.r8-sum output').first.inner_text())=='2380'
  pg.locator('#r8-album').scroll_into_view_if_needed()
  pg.locator('.mg-slide[aria-hidden="false"] img').first.evaluate('el=>el.decode()')
  pg.locator('#r8-faq summary').nth(1).click()
  pg.locator('#mg-map').scroll_into_view_if_needed()
  pg.locator('#mg-address-museum img').first.evaluate('el=>el.decode()')
  seen.append({'width':width,'fields':156,'errors':errors})
  print(seen[-1],flush=True)
  c.close()
 br.close()
 (root/'check.json').write_text(json.dumps(seen,ensure_ascii=False,indent=2),'utf8')
 assert not any(a['errors'] for a in seen)
