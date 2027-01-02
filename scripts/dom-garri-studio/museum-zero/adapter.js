/* Museum: editable Zero Block content -> responsive interactive layout, before initialization. */
(()=>{
'use strict';
const layout=document.getElementById('mg49-layout');
if(!layout||!layout.content)return;
const r=layout.content.querySelector('#mg5'), records=[], fields=[];
if(!r)return;
const groups=/*FIELDS*/null;
for(const [rec,ids] of groups){
 const block=document.getElementById(rec);
 if(block)records.push(block);
 for(const id of ids.split(' '))fields.push(block?.querySelector('[data-elem-id="'+id+'"] .tn-atom'));
}
if(records.length!==groups.length){console.warn('Museum: check Zero Block IDs');return}
const q=(sel,n=r)=>n?.querySelector(sel),all=(sel,n=r)=>Array.from(n?.querySelectorAll(sel)||[]);
const norm=s=>(s||'').replace(/\s+/g,' ').trim();
const read=n=>{
 if(!n)return '';
 const c=n.cloneNode(true);
 for(const b of all('br',c))b.replaceWith('\n');
 for(const b of all('p,div',c))b.append('\n');
 return c.textContent.trim();
};
const value=i=>read(fields[i]);
function bind(el,i){
 const n=typeof el==='string'?q(el):el, raw=value(i);
 if(!n||!raw)return;
 const a=fields[i].closest('a')||q('a',fields[i]),h=a?.getAttribute('href');
 if(n.matches('a')&&h&&/^(https:\/\/|#[\w-]+$|\/(?!\/)|tel:\+)/i.test(h))n.setAttribute('href',h);
 if(n.matches('a[href^="tel:"]')||n.closest('a[href^="tel:"]')){
   const p=n.closest('a'),num=raw.replace(/\D/g,'');
   if(num.length===11){p.href='tel:+'+num;p.setAttribute('aria-label','Позвонить по номеру '+norm(raw))}
 }
 if(norm(raw)===norm(read(n)))return;
 if(n.matches('td')){
   if(!/^[\d\s]+(?:₽|руб\.?)?$/i.test(raw))return;
   const cost=Number(raw.replace(/\D/g,''));
   if(!Number.isSafeInteger(cost)||cost<1||cost>1000000)return;
   n.textContent=money(cost);return;
 }
 if(n.matches('.r22-info,.nx-hint,.mg-more,a:has(svg),.mg-cta')){
   const t=Array.from(n.childNodes).find(t=>t.nodeType===3&&norm(t.data));
   if(t){if(norm(t.data)!==norm(raw))t.data=' '+norm(raw)+' ';return}
 }
 const seasonal=q('[data-holidays]',n);
 if(seasonal){
   const tail=norm(read(seasonal)),s=norm(raw);
   if(s.endsWith(tail)){n.firstChild.textContent=s.slice(0,-tail.length).trim();return}
 }
 if(n.matches('.dg48-mark div')){
   const [label,...rest]=raw.split('\n'),strong=document.createElement('strong');
   strong.textContent=label;n.replaceChildren(strong,document.createElement('br'),rest.join(' '));return;
 }
 if(n.children.length&&!n.matches('h1,p,summary,blockquote'))return;
 n.replaceChildren();
 raw.split(/\n+/).forEach((part,j)=>{if(j)n.append(document.createElement('br'));n.append(part.trim())});
}
function photo(el,i){
 const n=typeof el==='string'?q(el):el,f=fields[i],p=q('img',f);
 const url=p?.getAttribute('data-original')||f?.getAttribute('data-original')||p?.getAttribute('src');
 if(!n||!url||!/^https:\/\/[^"\s()]+$/i.test(url))return;
 if(n.matches('i')){
   if(!url.endsWith(i===103?'yandex-2022.webp':'2gis-2022.webp'))n.style.background='center/contain no-repeat url("'+url+'")';
   return;
 }
 if(url===n.getAttribute('src'))return;
 n.removeAttribute('srcset');n.removeAttribute('sizes');
 n.src=url;
 if(p?.alt)n.alt=p.alt;
 const zoom=n.closest('[data-r22-photo]');
 if(zoom)zoom.href=url;
}
function money(n){return n.toLocaleString('ru-RU').replace(/(\d)(?=(?:\d{3})+$)/g,'$1\u00a0')+'\u00a0₽'}
const price=n=>Number(n?.textContent.replace(/\D/g,''));
try{
 photo('.mg-brand img',0);bind('.mg-brand span',1);
 for(const nav of ['.mg-head nav','#mg-menu nav:not(.r8-short)','footer nav','.r8-short','.r8-rail']){
   all(nav+' a').forEach((a,j)=>bind(a,nav==='footer nav'?149+j:nav.startsWith('.r8-')?19+2*j:2+j));
 }
 bind('.mg-phone span',8);photo('.mg-scene img',9);bind('.r-exhibit span',10);
 bind('#mg-top h1',11);bind('.mg-intro p',12);
 all('#mg-top a').forEach((a,j)=>bind(a,[13,14,15,17,18][j]));
 bind('#mg-pick h2',31);photo('#mg-pick .mg-arch img',32);bind('.mg-arch figcaption',33);
 bind('.r22-info',34);bind('#r22-extra',35);
 all('#mg-pick .r22-program').forEach((row,j)=>{
  const k=[36,50,61][j],title=q('summary span',row);
  photo(q('summary img',row),k);bind(title,k+1);
  bind(q('em',row),k+3);bind(q('p',row),k+4);
  all('th,td',row).forEach((cell,l)=>bind(cell,k+5+l));
  const table=q('table',row),ask=q('[data-request]',row);
  if(title&&table&&ask){table.setAttribute('aria-label',title.textContent);ask.dataset.request=title.textContent}
  const min=Math.min(...all('td',row).map(price));
  if(min>0&&Number.isFinite(min))q('small',row).firstChild.textContent='от '+money(min);
 });
 const fares=all('.r22-program tbody tr:first-child td:first-of-type, .r22-program tbody tr:nth-child(2) td:first-of-type');
 const paired=price(fares[0])+price(fares[1]);
 if(paired>0)q('[data-family] b').textContent=money(paired);
 all('#mg-pick a').forEach((a,j)=>bind(a,75+j));
 for(const [section,k,selector] of [['#r8-art',78,'.vn-exhibits figure'],['#r8-album',88,'.mg-slide']]){
  bind(section+' h2',k);
  all(section+' '+selector).forEach((fig,j)=>{
   const x=k+j*3, t=q('template',fig);
   photo(q('img',t?t.content:fig),x+1);bind(q('h3',fig),x+2);bind(q('p',fig),x+3);
  });
 }
 bind('#guest-reviews h2',101);bind('.dg48-head',102);
 all('.dg48-mark').forEach((e,j)=>{photo(q('i',e),103+2*j);bind(q('div',e),104+2*j)});
 all('#guest-reviews figure').forEach((e,j)=>['blockquote','strong','span','a'].forEach((sel,k)=>bind(q(sel,e),107+4*j+k)));
 bind('#r8-faq h2',115);
 all('#r8-faq details').forEach((e,j)=>{bind(q('summary',e),116+j*2);bind(q('p',e),117+j*2)});
 bind('#r8-faq .mg-more',130);bind('#dg-journal-title',131);bind('#dg-journal-title + p',132);
 bind('#mg-map h2',133);photo(q('img',q('.mg-city template')?.content),134);
 bind('.mg-switch [data-station="museum"]',135);
 const address=q('#mg-address-museum');
 bind(q('h3',address),136);
 all('[data-r22-photo]',address).forEach((a,j)=>{photo(q('img',a),137+2*j);bind(q('span',a),138+2*j)});
 bind(q('b',address),141);
 all('p',address).forEach((n,j)=>bind(n,142+j));
 all('.mg-links a',address).forEach((n,j)=>bind(n,145+j));
 bind('footer a[href^="tel:"]',155);
}catch(e){console.warn('Museum: incomplete field import',e)}
for(const rec of records){rec.hidden=true;rec.style.setProperty('display','none','important');rec.inert=true}
r.dataset.museumFields=fields.filter(Boolean).length;
layout.replaceWith(r);
})();
