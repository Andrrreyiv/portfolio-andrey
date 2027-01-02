"""Rehearse the draft against the previous offline snapshot. No external writes."""
from pathlib import Path
from html import escape,unescape
import re,json
here=Path(__file__).resolve().parent
base=here.parent/'tilda'
old=(base/'museum-t123.txt').read_text('utf8')
mirror='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><div id="allrecords">'+old+'</div></body></html>'
layers=json.loads((here/'example-fields.json').read_text('utf8'))
groups={}
for row in layers: groups.setdefault(row[0],[]).append(row)
assert [len(x) for x in groups.values()]==[31,47,10,13,14,16,2,16,7]
ids=[[rec,' '.join(x[1] for x in rows)] for rec,rows in groups.items()]
script=(here/'adapter.js').read_text('utf8').replace('/*FIELDS*/null',json.dumps(ids))
assert '</script' not in script.lower() and old.count('id="mg5"')==1
start=old.index('<div data-event=')
end=old.index('<script>',start)
draft=old[:start]+'<template id="mg49-layout">'+old[start:end]+'</template><script>'+script+'</script>'+old[end:]
assert len(draft)<65535
(here/'draft.txt').write_text(draft,'utf8',newline='\n')
def stub(row):
    rec,eid,typ,txt,img,link=row
    content=escape(unescape(txt)).replace('\n','<br>')
    tag='a' if link else 'div'
    anchor=' href="'+escape(link)+'"' if link else ''
    if img:content=f'<img data-original="{escape(img)}" src="{escape(img)}" loading="lazy">'
    return f'<div class="tn-elem" data-elem-id="{eid}"><{tag} class="tn-atom"{anchor}>{content}</{tag}></div>'
fixtures=''.join(f'<div id="{rec}" class="t-rec" data-record-type="396">'+''.join(map(stub,rows))+'</div>' for rec,rows in groups.items())
a=mirror.index(old)
b=mirror.index(old[-100:])+100
assert re.sub(r'\s+',' ',old)==re.sub(r'\s+',' ',mirror[a:b])
insert=mirror.rfind('<div id="rec',0,a)
if insert<0 or a-insert>1200:insert=a
sim=mirror[:insert]+fixtures+mirror[insert:a]+draft+mirror[b:]
(here/'draft.html').write_text(sim,'utf8',newline='\n')
print('draft',len(draft),'ids',len(layers),'sections',len(groups),'insert',insert, 'T123',a)
