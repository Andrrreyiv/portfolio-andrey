from local import *

# Keep only declarations that match each exported fragment. No script is included in a fragment.
extract=r"""
({html,section,prefix,custom})=>{
 const doc=new DOMParser().parseFromString(html, 'text/html'), root=doc.querySelector('#mg5')
 const pick=q=>root.querySelector(q), all=q=>[...root.querySelectorAll(q)]
 let pieces=section.split('|').map(pick)
 const main=doc.createElement('main')
 root.replaceChildren(main)
 for(let e of pieces){
  if(e.tagName==='HEADER')root.prepend(e)
  else if(e.tagName==='FOOTER')root.append(e)
  else main.appendChild(e)
 }
 root.className='mg-still'
 all('template').forEach(e=>e.replaceWith(e.content))
 all('.vn-options,.mg-switch,.mg-route,.v-locate,.mg-map article[hidden],.mg-map .mg-pin:not([data-pin=museum]),footer button,.v-expand,.v-filigree,.w-gallery-nav,.v-status').forEach(e=>e.remove())
 all('.mg-away').forEach(e=>e.classList.remove('mg-away'))
 all('.mg-pin').forEach(e=>{
    const pin=doc.createElement('a')
    pin.style.cssText=e.style.cssText
    pin.className='mg-pin'
    pin.href=pick('#mg-address-museum .mg-links a').getAttribute('href')
    pin.setAttribute('aria-label','Музей Гарри Поттера на карте')
    pin.textContent='Музей'
    e.replaceWith(pin)
 })
 all('.vn-exhibits figure').forEach(e=>{
    e.hidden=false
    const img=e.querySelector('.vn-photo img')
    img.parentNode.outerHTML='<a class="vn-photo" target="_blank" rel="noopener" href="'+img.src+'">'+img.outerHTML+'</a>'
 })
 all('.mg-frame,.mg-slide').forEach(e=>{
   e.removeAttribute('aria-hidden')
   e.className=e.tagName==='FIGURE'?'museum-room':'museum-rooms'
 })
 all('.mg-faq p').forEach(e=>{
   if(e.textContent.includes('Здесь можно подготовить запрос.'))e.textContent=e.textContent.replace(' Здесь можно подготовить запрос.','')
 })
 all('[data-holidays]').forEach(e=>{
    e.style.display='block'
    if(e.firstElementChild?.tagName==='BR')e.firstElementChild.remove()
 })
 all('script,style,canvas,form,dialog,iframe,video,[data-motion],.fx-replay,.nx-reading,.mg-emblem,.r-exhibit button,.mg-toggle,.r8-bill,button[data-request],.vn-zoom,.mg-turn,.nx-tail,.r8-rail svg').forEach(e=>e.remove())
 all('img').forEach(e=>{e.removeAttribute('loading'); e.removeAttribute('sizes'); e.removeAttribute('srcset'); e.removeAttribute('decoding')})
 all('a').forEach(e=>{if(e.getAttribute('href')?.startsWith('/'))e.href='https://xn--80afocqzca.xn--p1ai'+e.getAttribute('href')})
 all('section').forEach(e=>e.classList.add('mg-seen'))
 all('.mg-rates .r22-info button').forEach(e=>e.remove())
 all('#r22-extra').forEach(e=>{e.hidden=false; e.style.display='block'})
 all('details').forEach(e=>{
   const card=doc.createElement('div')
   card.className=e.className+' museum-card'
   card.append(...e.childNodes)
   const summary=card.querySelector('summary')
   if(summary){const title=doc.createElement('div');title.className='museum-label';title.append(...summary.childNodes);summary.replaceWith(title)}
   e.replaceWith(card)
 })
 const match=s=>{
   if(/:(?:hover|focus|active|visited|target)\b/.test(s))return false
   try{return !!doc.querySelector(s.replace(/::?(?:before|after|marker)\b/g,''))}
   catch{return false}
 }
 function splitSelectors(s){
   let depth=0, parts=[],out=''
   for(let c of s){
    if(c==='('||c==='[')depth++
    if(c===')'||c===']')depth--
    if(c===','&&!depth){parts.push(out.trim());out=''}
    else out+=c
   }
   parts.push(out.trim());return parts
 }
 function rules(rs){
   const content=[]
   for(let rule of rs){
     if(rule instanceof CSSFontFaceRule){if(!/MGInk/.test(rule.cssText))content.push(rule.cssText); continue}
     if(rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule){
        if(rule.conditionText.includes('no-preference'))continue
        let nested=rules(rule.cssRules)
        if(nested)content.push((rule instanceof CSSMediaRule?'@media ':'@supports ')+rule.conditionText+'{'+nested+'}')
        continue
     }
     if(!(rule instanceof CSSStyleRule))continue
     let parts=splitSelectors(rule.selectorText).filter(t=>t.includes('#mg5')||t.includes('.dg48-')||t.includes('.r22-')).filter(t=>!t.includes(':has(#mg5)')).filter(match)
     if(!parts.length)continue
     let body=rule.style.cssText.replace(/(?:animation|transition)(?:-[a-z-]+)?:[^;]+;/g,'').replace(/[a-z-]+:\s*;/g,'').trim()
     if(body)content.push(parts.map(t=>t.includes('#mg5')?t:'#mg5 '+t).join(',')+'{'+body+'}')
   }
   return content.join('\n')
 }
 const css=[...document.styleSheets].filter(s=>!s.href||s.href.includes('andrrreyiv.github.io')).map(s=>{try{return rules(s.cssRules)}catch{return ''}}).join('\n')
 root.id=prefix
 for (let e of [root,...all('*')]){
  for(let a of [...e.attributes])if((a.name.startsWith('data-')&&!['data-page','data-reader','data-ready'].includes(a.name))||a.name.startsWith('on')) e.removeAttribute(a.name)
 }
 return {html:root.outerHTML,css:(css+'\n'+custom).replaceAll('#mg5','#'+prefix)}
}
"""
hero="""
#mg5 .mg-head{position:relative;top:0}
#mg5 .mg-hero .r-exhibit{min-height:46px}
#mg5 .mg-hero .mg-rim{justify-content:space-between}
#mg5 .mg-hero .mg-scene img{width:100%;height:100%;object-fit:cover}
#mg5 .mg-hero .mg-intro .nx-hint b{font:700 clamp(19px,1.63vw,25px)/1.2 MGManor,Georgia,serif;font-variant-numeric:lining-nums;color:#ffdf97}
#mg5 .r8-rail{overflow:visible;flex-wrap:wrap}
@media(max-width:760px){#mg5 .r8-rail{display:flex;flex-flow:row wrap;justify-content:center;gap:0 12px;height:auto;padding:8px 0}}
"""
prices="""
#mg5 .museum-card{border-top:1px solid #977b48;padding:18px 0 24px}
#mg5 .museum-label{display:flex;align-items:center;gap:12px;color:#ffdf97;font:700 clamp(21px,2vw,29px)/1.12 MGManor,Georgia,serif}
#mg5 .museum-label img{flex:none;width:66px;height:66px;object-fit:cover;border-radius:50%;border:1px solid #b19768}
#mg5 .museum-label small{margin-left:auto;text-align:right;font:750 17px/1.35 MGManrope,sans-serif;white-space:nowrap}
#mg5 .museum-label em{display:block;color:#d5c9b9;font:500 14px/1.4 MGManrope,sans-serif;white-space:normal}
#mg5 .museum-card p{font:500 16px/1.5 MGManrope,sans-serif;color:#fff4db;margin:12px 0}
#mg5 .museum-card table{width:100%;border-collapse:collapse;font:500 16px/1.4 MGManrope,sans-serif}
#mg5 .museum-card th,#mg5 .museum-card td{padding:7px 0;text-align:right;border-bottom:1px solid #715e4666}
#mg5 .museum-card th:first-child{text-align:left}
#mg5 .museum-card tbody th,#mg5 .museum-card tbody td{color:#fff4db}
#mg5 .museum-card thead th{color:#ffdf97}
#mg5 .r22-info{padding-bottom:18px;color:#fff4db}
@media(max-width:540px){
#mg5 .museum-label{display:grid;grid-template-columns:52px 1fr;gap:4px 12px;font-size:23px}
#mg5 .museum-label img{width:52px;height:52px;grid-row:span 2}
#mg5 .museum-label small{margin:0;text-align:left;font-size:16px;white-space:normal}
#mg5 .museum-label em{display:block;margin-top:3px}
#mg5 .museum-card table{font-size:14px}
#mg5 .museum-card th{font-weight:600;max-width:100px}
}
"""
art="""
#mg5 #r8-art .vn-collection{display:block}
#mg5 #r8-art h2{text-align:center;margin:0 auto 34px}
#mg5 #r8-art .vn-exhibits{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:38px 5%}
#mg5 #r8-art .vn-exhibits figure{display:block}
#mg5 #r8-art .vn-exhibits figure:first-child{grid-column:1/-1;display:grid;grid-template-columns:55fr 40fr;gap:6%;align-items:center}
#mg5 #r8-art .vn-exhibits figcaption{grid-area:auto;min-height:0;margin:20px 0 0}
#mg5 #r8-art .vn-photo{display:block;grid-area:auto;aspect-ratio:3/2}
#mg5 #r8-art .vn-photo img{width:100%;height:100%}
#mg5 #r8-art h3{margin-bottom:10px}
@media(max-width:760px){#mg5 #r8-art .vn-exhibits{grid-template-columns:1fr;gap:32px}#mg5 #r8-art .vn-exhibits figure:first-child{display:block}}
"""
rooms="""
#mg5 #r8-album .mg-wrap{display:block}
#mg5 #r8-album .mg-wrap>.mg-title h2{text-align:center}
#mg5 #r8-album .mg-wrap .mg-title .mg-deco{display:flex}
#mg5 #r8-album .museum-rooms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
#mg5 #r8-album .museum-room{position:relative;display:flex;align-items:end;isolation:isolate;min-height:clamp(390px,35vw,550px);overflow:hidden;border:1px solid #977b48;border-radius:4px;padding:clamp(22px,2.4vw,36px)}
#mg5 #r8-album .museum-room img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;z-index:-2}
#mg5 #r8-album .museum-room:before{content:'';position:absolute;inset:0;background:linear-gradient(to top,#050b16 2%,#070f1cc7 32%,#07101b00 70%);z-index:-1}
#mg5 #r8-album h3{font:700 clamp(27px,2.6vw,43px)/1.05 MGManor,Georgia,serif;color:#ffdf97;text-wrap:balance;margin:0 0 10px}
#mg5 #r8-album p{font:500 clamp(16px,1.2vw,19px)/1.42 MGManrope,sans-serif;color:#fff4db}
@media(max-width:760px){#mg5 #r8-album .museum-rooms{grid-template-columns:1fr;gap:18px}#mg5 #r8-album .museum-room{min-height:clamp(375px,103vw,480px)}}
"""
faq="""
#mg5 #r8-faq .museum-card{border-top:1px solid #977b48;padding:20px 0 24px}
#mg5 #r8-faq .museum-label{font:650 clamp(24px,2vw,32px)/1.2 MGManor,Georgia,serif;color:#ffdf97;text-wrap:balance}
#mg5 #r8-faq .museum-card p{font:500 clamp(16px,1.18vw,20px)/1.5 MGManrope,sans-serif;color:#fff4db;margin-top:10px}
#mg5 #r8-faq .museum-card span{margin-top:5px}
"""
address="""
#mg5 #mg-map .mg-pin{display:flex;align-items:center;justify-content:center;min-width:76px;border-radius:22px;background:#ffdf97;color:#28180e}
#mg5 #mg-map .mg-city img{width:100%;height:100%;object-fit:cover;border-radius:50%}
#mg5 #mg-map #mg-address-museum{display:block}
#mg5 #mg-map .mg-city{display:block}
"""
sections=[
 ('01-hero','header|#mg-top|.r8-rail',hero),
 ('02-tickets','#mg-pick',prices.replace('#mg5 ','#mg5 #mg-pick .mg-rates ')),
 ('03-exhibits','#r8-art',art),
 ('04-rooms','#r8-album',rooms),
 ('05-reviews','#guest-reviews',''),
 ('06-questions','#r8-faq',faq),
 ('07-journal','.dg-journal',''),
 ('08-address','#mg-map',address),
 ('09-footer','footer',''),
]
def build():
    (D/'qa').mkdir(exist_ok=True)
    with sync_playwright() as pw:
        ctx=context(pw)
        p=reference(ctx)
        html=p.locator('#mg5').evaluate('e=>e.outerHTML')
        for name,section,custom in sections:
            import sys
            if len(sys.argv)>1 and name not in sys.argv[1:]:continue
            data=p.evaluate(extract,dict(html=html,section=section,prefix='museum-'+name,custom=custom))
            css=re.sub(r'url\("?(?!https?:|#|data:)([a-zA-Z0-9._-]+)"?\)',lambda m:'url("'+A+m[1]+'")',data['css'])
            css=re.sub(r'([;:,{}]) +',r'\1',css)
            body='<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body:has(>#museum-'+name+'){margin:0;background:#070f1c}\n'+css+'</style>\n'+data['html']
            (D/(name+'.html')).write_text(body,'utf8')
            print(name,len(body),flush=True)
            q=ctx.new_page()
            q.set_content('<!doctype html><meta charset="utf-8">'+body)
            q.evaluate('document.fonts.ready')
            for width in (1366,390,320):
                q.set_viewport_size(dict(width=width,height=844))
                q.wait_for_timeout(70)
                print(width,q.evaluate('() => [document.documentElement.scrollWidth,document.body.scrollHeight,[...document.images].filter(e=>!e.naturalWidth).map(e=>e.src)]'),flush=True)
                q.screenshot(path=str(D/f'qa/{name}-{width}.jpg'),full_page=True,quality=86)
            q.close()
        ctx.browser.close()
if __name__=='__main__':build()
