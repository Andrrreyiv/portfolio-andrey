from local import *
from build import sections
from hashlib import sha256

def audit():
    files=[D/(name+'.html') for name,_,_ in sections]
    contents=[f.read_text('utf8') for f in files]
    manifest={}
    for f,html in zip(files,contents):
        body=BeautifulSoup(html,'lxml')
        urls=[e['src'] for e in body.select('img')]
        urls+=re.findall(r'url\(["\']?(https://[a-zA-Z0-9._/-]+)',html)
        assert all(u.startswith(A) and asset(u) for u in urls), (f,urls)
        assert not body.select('button,script,form,iframe,canvas,template,input,textarea,video,[hidden],[onload],[onclick],[onerror]'),f
        assert not re.search('javascript:|data:image/|@import',html,re.I),f
        manifest[f.name]=dict(sha256=sha256(f.read_bytes()).hexdigest(),chars=len(html),images=len(body.select('img')),links=len(body.select('a[href]')),assets=sorted(set(urls)))
    probe=r"""() => {
       const selectors = ['.mg-scene img','#mg-top h1','#mg-top h1+p','#mg-top .mg-cta','#mg-top .qt-link','#mg-top .nx-hint']
       return Object.fromEntries(selectors.map(s=>[s,['x','y','width','height'].map(k=>Math.round(document.querySelector(s).getBoundingClientRect()[k]))]))
    }"""
    out={}
    with sync_playwright() as pw:
        ctx=context(pw)
        orig=reference(ctx)
        page=ctx.new_page()
        failures=[]
        page.on('requestfailed',lambda r:failures.append(r.url))
        page.on('pageerror',lambda e:failures.append(str(e)))
        page.set_content('<!doctype html><html lang="ru">'+''.join(contents)+'</html>')
        page.evaluate('document.fonts.ready')
        for w in [320,360,375,390,480,640,760,768,960,980,1024,1200,1366,1440,1920]:
            orig.set_viewport_size(dict(width=w,height=844))
            page.set_viewport_size(dict(width=w,height=844))
            page.emulate_media(reduced_motion='reduce' if w in [320,375,480,760,960,1200,1366] else 'no-preference')
            page.wait_for_timeout(90)
            refgeo=orig.evaluate(probe)
            newgeo=page.evaluate(probe)
            diff={s:[b-a for a,b in zip(refgeo[s],xywh)] for s,xywh in newgeo.items() if xywh!=refgeo[s]}
            result=page.evaluate(r"""() => {
              const all=s=>[...document.querySelectorAll(s)]
              const ids=all('[id]').map(e=>e.id)
              const byText=e=>e.innerText?.trim().slice(0,40)||e.alt||e.className
              const heights=Object.fromEntries(all('body>div[id^="museum-"]').map(e=>[e.id,Math.ceil(e.getBoundingClientRect().height)]))
              const visible=all('h1,h2,h3,p,a,.museum-label,td,th,img').filter(e=>e.getBoundingClientRect().width>0)
              const overflow=visible.filter(e=>{const r=e.getBoundingClientRect();return r.left < -1 || r.right>innerWidth+1 || e.clientWidth>0 && e.scrollWidth>e.clientWidth+2}).map(byText)
              const hidden=all('img').filter(e=>!e.naturalWidth||!e.complete).map(e=>e.src)
              return {heights,overflow,images:all('img').length,invalid_images:hidden,scroll_width:document.documentElement.scrollWidth,
               unresolved_hash:all('a[href^="#"]').filter(e=>!ids.includes(e.hash.slice(1))).map(e=>e.hash),
               duplicate_ids:ids.filter((x,i)=>ids.indexOf(x)!==i),
               animations:document.getAnimations().length,
               fee_rows:all('#mg-pick tbody tr').length,
               active_prices:all('#mg-pick tbody td').every(e=>e.offsetWidth&&getComputedStyle(e).color==='rgb(255, 244, 219)'),
               loaded_fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)}
            }""")
            result['hero_diff_xywh']=diff
            result['ok']=not any(result[q] for q in ['overflow','invalid_images','unresolved_hash','duplicate_ids','animations']) and result['scroll_width']==w and result['active_prices'] and result['fee_rows']==5
            out[w]=result
            print(w,'ok' if result['ok'] else 'check',result['overflow'],diff,flush=True)
        ctx.browser.close()
    report={'source':'tilda/museum-t123.txt','network':'Intercepted. GET assets read from local mirrors only. All other requests aborted.','manifest':manifest,'widths':out,'load_errors':failures}
    (D/'qa/checks.json').write_text(json.dumps(report,indent=2,ensure_ascii=False),'utf8')
    assert not failures,failures
if __name__=='__main__':audit()
