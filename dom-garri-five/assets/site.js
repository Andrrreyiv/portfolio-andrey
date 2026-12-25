(()=>{
'use strict';
const root=document.getElementById('mg5');
if(!root||root.dataset.ready)return;
root.dataset.ready=1;
const $=(s,p=root)=>p.querySelector(s),all=(s,p=root)=>Array.from(p.querySelectorAll(s));
function partyRoute(venue){
 return root.dataset.event+'?venue='+venue+'#mg-pick';
}
const on=(s,fn)=>all(s).forEach(el=>el.addEventListener('click',()=>fn(el)));
const page=root.dataset.page, assets=new URL('.',document.currentScript.src),query=new URLSearchParams(location.search);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let still=reduced.matches;
function motion(value){
 still=value;
 root.classList.toggle('mg-still',value);
 root.classList.toggle('mg-override',!value&&reduced.matches);
 all('[data-motion]').forEach(x=>{
  const label=value?'Включить анимацию':'Остановить анимацию';
  x.textContent=label;x.title=label;
 });
 const replay=$('.w-rerun');if(replay)replay.hidden=value;
}
try{still=still||sessionStorage.getItem('mg5:pause')==='1'}catch{}
motion(still);
on('[data-motion]',()=>{
 motion(!still);
 try{sessionStorage.setItem('mg5:pause',still?'1':'0')}catch{}
});
reduced.addEventListener?.('change',()=>motion(reduced.matches));
const head=$('.mg-head'),sticky=()=>head.classList.toggle('mg-fixed',scrollY>45);
addEventListener('scroll',sticky,{passive:true});sticky();
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(({target:t,isIntersecting:v})=>{
  t.classList.toggle('mg-away',!v);
  if(v)t.classList.add('mg-seen');
 }));
 all('.mg-hero,.mg-section,footer').forEach(t=>io.observe(t));
}
for(let j=0;j<20;j++){
 const i=document.createElement('i');
 i.style.cssText='--x:'+((17+37*j)%97)+'%;--y:'+((31*j)%68)+'%;--r:'+(j%4*2+3)+'px;--s:'+(5+j%6)+'s;--d:-'+(j*.87)+'s';
 $('.mg-sparks').append(i);
}
let tick=0;
if(matchMedia('(pointer:fine)').matches)root.addEventListener('pointermove',ev=>{
 if(still||ev.pointerType!=='mouse'||ev.timeStamp-tick<44||document.hidden)return;
 tick=ev.timeStamp;
 const i=document.createElement('i');
 i.className='mg-trail';
 i.style.cssText='--x:'+(ev.clientX-5)+'px;--y:'+(ev.clientY+5)+'px;--r:'+(4+Math.random()*9)+'px';
 root.append(i);setTimeout(()=>i.remove(),720);
},{passive:true});
on('[data-open]',el=>$('#'+el.dataset.open).showModal());
on('[data-close],#mg-menu a',el=>el.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 if(e.target!==d)return;
 const b=d.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
}));
const film=$('#mg-film'),video=$('video',film);
all('[data-film]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 film.showModal();$('[role=status]',film).textContent='';
 video.src=a.href;
 video.play().catch(()=>{if(film.open)$('[role=status]',film).textContent='Если ролик не запускается в браузере, откройте оригинал.';});
}));
film.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();});
function pressed(key,value){all('[data-'+key+']').forEach(el=>el.setAttribute('aria-pressed',el.dataset[key]===value));}
function city(k){
 pressed('pin',k);pressed('station',k);
 all('[data-address]').forEach(el=>el.hidden=el.dataset.address!==k);
 if($('.mg-map').dataset.near)mount($('[data-address]:not([hidden]) template'));
}
on('[data-pin],[data-station]',el=>city(el.dataset.pin||el.dataset.station));
let generation=0;
async function change(filename,alt){
 const id=++generation,box=$('.mg-arch div'),old=all('img',box).at(-1);
 const src=new URL(filename+'.webp',assets).href;
 $('.w-retry',box)?.remove();
 if(src===old.src){old.hidden=false;old.alt=alt;$('.mg-arch figcaption').textContent=alt;return;}
 const img=new Image();
 img.alt=alt;img.src=src;img.style.opacity='0';
 try{await img.decode()}catch{
  if(generation!==id)return;
  all('img',box).forEach(i=>i.hidden=true);
  $('.mg-arch figcaption').textContent=alt;
  const retry=document.createElement('button');retry.className='w-retry';
  retry.textContent='Загрузить фотографию ещё раз';retry.onclick=()=>change(filename,alt);
  box.append(retry);return;
 }
 if(generation!==id)return;
 old.after(img);
 $('.mg-arch figcaption').textContent=alt;
 img.getBoundingClientRect();img.style.opacity='1';
 setTimeout(()=>{if(img===all('img',box).at(-1))all('img',box).slice(0,-1).forEach(x=>x.remove());},still?0:600);
}
function mount(t){
 if(t)t.replaceWith(t.content.cloneNode(true));
}
function near(el,load){
 if(!('IntersectionObserver' in window)){load();return;}
 const observer=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}
 },{rootMargin:'320px'});
 observer.observe(el);
}
const slides=all('.mg-slide');
near($('.mg-gallery'),()=>slides.forEach(s=>mount($('template',s))));
near($('.mg-map'),()=>{$('.mg-map').dataset.near='1';mount($('.mg-city template'));mount($('[data-address]:not([hidden]) template'));});
let index=0,spin=0;
async function turn(dir){
 const next=(index+dir+slides.length)%slides.length, token=++spin;
 mount($('template',slides[next]));const img=$('img',slides[next]);img.loading='eager';
 try{await img.decode()}catch{if(token===spin)frame.dispatchEvent(new CustomEvent('albumerror',{detail:next}));return}
 if(token!==spin)return;
 index=next;slides.forEach((s,i)=>s.setAttribute('aria-hidden',i!==index));pressed('frame',String(index));
 $('.mg-turn span').textContent='0'+(index+1)+' / 0'+slides.length;
 frame.dispatchEvent(new CustomEvent('albumchange',{detail:index}));
}
on('[data-dir]',b=>turn(+b.dataset.dir));
const galleryNav=document.createElement('div');galleryNav.className='w-gallery-nav';
slides.forEach((s,i)=>{
 const b=document.createElement('button');b.dataset.frame=i;
 b.textContent=$('h3',s).textContent;b.setAttribute('aria-pressed',i===0);
 b.onclick=()=>turn(i-index);galleryNav.append(b);
});
$('.mg-frame').after(galleryNav);
const frame=$('.mg-frame');let x,y;
frame.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
frame.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;if(Math.abs(dx)>55&&Math.abs(dy)<Math.abs(dx)*.65)turn(Math.sign(dx));},{passive:true});
frame.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}});
let message='';
const rub=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const field=$('#mg-count');
function counter(refresh){
 const patch=v=>{field.value=Math.min(+field.max,Math.max(+field.min,Math.round(v||0)));refresh()};
 on('[data-step]',b=>patch(+field.value+Number(b.dataset.step)));
 field.addEventListener('input',()=>{if(field.value&&field.validity.valid)refresh()});
 field.addEventListener('change',()=>patch(+field.value));
 field.addEventListener('blur',()=>patch(+field.value));
}
const allowed=['dynamo','museum','slytherin'],venue=query.get('venue');
if(page==='event'){
 const prices=JSON.parse($('#mg-fees').textContent);
 const places={dynamo:['Дом Гарри','disk-banquet','Праздничный стол в Доме Гарри'],museum:['Музей на ВДНХ','museum-1','Лаборатория музея на ВДНХ'],slytherin:['Подземелье Слизерин','slytherin-1','Подземелье Слизерин']};
 let place=allowed.includes(venue)?venue:'dynamo',kind=query.get('occasion')==='graduation'?'graduation':'birthday',day='weekday',selected='',show='Фокусы';
 const home=$('#mg-place').getAttribute('href');
 function update(){
  const n=+field.value,grad=kind==='graduation';
  const p=prices[place].filter(a=>a.occasion===kind);
  const title=places[place][0],date=grad?'Выпускной':day==='weekday'?'Будни':'Выходные';
  const amounts=allowed.map(key=>{
   const valid=prices[key].filter(t=>t.occasion===kind&&t[day]!=null&&t.base&&(!t.capacity||n<=t.capacity));
   return valid.length?'от '+rub(Math.min(...valid.map(t=>t[day]+Math.max(n-t.base,0)*(t.extra||0)))):'По запросу';
  });
  all('[data-spot]').forEach((el,i)=>{
   let b=$('.w-estimate',el);
   if(!b){b=document.createElement('b');b.className='w-estimate';$('span',el).append(b);}
   b.textContent=amounts[i];
  });
  $('.w-context').textContent=(grad?'Выпускной':'День рождения · '+date.toLowerCase())+' · '+(grad?'участников':'детей')+': '+n;
  pressed('spot',place);pressed('occasion',kind);pressed('day',day);
  $('.mg-row .mg-switch').hidden=grad;
  $('.mg-step label').textContent=grad?'Всего с сопровождающими':'Дети';
  const cost=a=>{
   let v=a[day];
   if(v==null)return 'Только будни';
   if(a.capacity&&n>a.capacity)return grad?'По запросу':'До 5 детей';
   const extra=a.extra?Math.max(0,n-a.base)*a.extra:0;
   return (a.from||extra?'от ':'')+rub(v+extra);
  };
  all('[data-pkg]').forEach(el=>{
   const a=p.find(t=>t.id===el.dataset.pkg);
   el.hidden=el.dataset.venue!==place||!a;
   if(el.hidden)return;
   $('b',el).textContent=cost(a);
   el.disabled=!grad&&(!a[day]||n>a.capacity);
   const detail=a.minutes?(a.minutes/60)+' ч':'Будни до 18:00';
   const count=grad?'до '+a.base+' чел.':a.base?a.base+' в цене':'лимит уточняется';
   $('small',el).textContent=detail+' · '+count+(a.extra&&n>a.base?' + '+(n-a.base)+' × '+rub(a.extra):'');
  });
  const a=p.find(t=>t.id===selected);
  all('[data-pkg]').forEach(el=>el.setAttribute('aria-pressed',!el.hidden&&el.dataset.pkg===selected&&!el.disabled));
  const box=$('.mg-recap'),btn=$('[data-request]');
  if(!a||(!grad&&(!a[day]||n>a.capacity))){
   box.innerHTML='<b>Выберите программу из списка</b><p>Стоимость и условия зависят от состава компании.</p>';
   btn.disabled=true;return;
  }
  btn.disabled=false;
  const showPick=grad&&place==='dynamo';
  const text=a.title+' · '+cost(a)+(a.base?'':' за пакет');
  box.innerHTML='<span class="v-picked">Ваш выбор · '+title+'</span><b>'+text+'</b><p>'+a.includes+'</p><p>'+a.note+'</p>'+(showPick?'<label>Шоу на выбор <select id="mg-show"><option>Фокусы</option><option>Тесла</option><option>Крио</option></select></label>':'');
  if(showPick){
   $('#mg-show').value=show;
   $('#mg-show').onchange=e=>{show=e.target.value;message=summary();};
  }
  function summary(){return title+'. '+(grad?'Выпускной, участников с сопровождающими: ':'День рождения, детей: ')+n+'. '+(grad?'':date+'. ')+text+'.'+(showPick?' Шоу «'+show+'».':'')+(!a.base?' Уточните, пожалуйста, цену для нашего числа гостей.':'');}
  message=summary();
 }
 function choose(){
  selected=prices[place].find(a=>a.occasion===kind&&(kind==='graduation'||(a[day]&&(!a.capacity||+field.value<=a.capacity)))).id;
  $('#mg-place').href=place==='dynamo'?home:root.dataset[place];
  if(!matchMedia('(max-width:760px)').matches)change(places[place][1],places[place][2]);
  city(place);update();
 }
 on('[data-spot]',b=>{if(place!==b.dataset.spot){place=b.dataset.spot;choose();}});
 on('[data-day]',b=>{day=b.dataset.day;update();});
 on('[data-occasion]',b=>{if(kind!==b.dataset.occasion){kind=b.dataset.occasion;choose();}});
 on('[data-pkg]',b=>{selected=b.dataset.pkg;update();});
 choose();counter(update);
 matchMedia('(max-width:760px)').addEventListener('change',e=>{if(!e.matches)change(places[place][1],places[place][2])});
}
if(page==='kvest'){
 let where=venue==='dynamo'||venue==='slytherin'?venue:'all';
 const list=all('[data-game]');
 function reveal(el){
  const k=el.dataset.loc;
  change(el.dataset.photo,'Игра · '+(k==='dynamo'?'Динамо':'Проспект Мира'));
  city(k);all('.mg-quests>.mg-sheet>.mg-more,.mg-faq>.mg-more').forEach(a=>a.href=partyRoute(k));
 }
 function filter(){
  pressed('where',where);const n=+field.value;
  const matches=list.filter(el=>{
   const d=el.dataset;
   el.hidden=(where!=='all'&&d.loc!==where)||+d.age>+$('#mg-age').value||+d.limit<n;
   const sums=d.sums.split(',');
   let min=$('.w-min',el);if(!min){min=document.createElement('span');min.className='w-min';$('summary',el).append(min);}
   min.textContent='от '+rub(+sums[0]+Math.max(n-d.base,0)*800);
   all('.mg-cost b',el).forEach((b,i)=>b.textContent=rub(+sums[i]+Math.max(n-d.base,0)*800));
   return !el.hidden;
  });
  const active=matches.find(x=>x.open)||matches[0];
  list.forEach(x=>x.open=x===active);
  const endings=['игр','игра','игры','игры','игры','игр'];
  $('#mg-results').textContent=active?matches.length+' '+endings[matches.length]+' · Цена за команду · До 60 минут':'Для такой команды здесь нет игры. Выберите другую площадку или программу для группы.';
  $('.mg-quests').classList.toggle('v-empty',!active);
  $('[data-recover]').hidden=!!active||where==='all';
  if(active)reveal(active);
  else {
   all('.mg-quests>.mg-sheet>.mg-more,.mg-faq>.mg-more').forEach(a=>a.href=where==='all'?root.dataset.event+'#mg-pick':partyRoute(where));
   if(where!=='all')city(where);
  }
 }
 on('[data-where]',b=>{where=b.dataset.where;filter()});
 on('[data-recover]',()=>{where='all';filter();$('[data-where=all]').focus({preventScroll:true})});
 $('#mg-age').onchange=filter;counter(filter);filter();
 list.forEach(el=>el.addEventListener('toggle',()=>{
  if(el.open&&!el.hidden){list.forEach(x=>{if(x!==el)x.open=false;});reveal(el);}
 }));
}
all('.mg-rates details,.mg-taste details').forEach(el=>el.addEventListener('toggle',()=>{
 if(!el.open)return;
 all('details',el.parentElement).forEach(x=>{if(x!==el)x.open=false;});
 if(el.closest('.mg-rates')){
  const options=page==='museum'?[['disk-18-030','Стена живых портретов'],['museum-4','Распределение'],['disk-11-085','Мастерская музея']]:[['slytherin-2','Кабинет зельеварения'],['slytherin-3','Зелёная гостиная'],['disk-19-090','На столе мастера']];
  change(...options[all('details',el.parentElement).indexOf(el)]);
 }
 if(el.dataset.taste)change(el.dataset.taste,{'cafe-05-109':'Под шапкой сливок','cafe-05-144':'Со льдом и мятой','cafe-05-008':'Золотые крылья'}[el.dataset.taste]);
}));
on('[data-request]',b=>{
 let value=message;
 if(b.dataset.request){
  const game=b.closest('[data-game]');
  value=game?'Квест «'+b.dataset.request+'». '+(game.dataset.loc==='dynamo'?'Динамо':'Проспект Мира')+'. Игроков: '+field.value+'.':(page==='museum'?'Музей на ВДНХ':'Подземелье Слизерин')+'. '+b.dataset.request+'.';
 }
 $('.mg-summary').textContent='Здравствуйте! Подскажите, пожалуйста, свободные даты и итоговую стоимость.\n\n'+value;
 $('#mg-request [role=status]').textContent='';
 $('#mg-request').showModal();
});
on('[data-copy]',async()=>{
 const node=$('.mg-summary'),status=$('#mg-request [role=status]');
 try{await navigator.clipboard.writeText(node.textContent);status.textContent='Текст скопирован.';}
 catch{const select=getSelection();select.selectAllChildren(node);status.textContent='Текст выделен. Выберите «Копировать».';}
});
})();

(()=>{
 const root=document.getElementById('mg5'),q=s=>root.querySelector(s);
 const hero=q('.mg-hero'),replay=document.createElement('button');
 replay.className='w-rerun';
 replay.textContent='Повторить заставку';
 replay.hidden=root.classList.contains('mg-still');
 q('footer [data-motion]').after(replay);
 replay.onclick=()=>{
  if(root.classList.contains('mg-still'))return;
  hero.scrollIntoView({block:'start',behavior:'instant'});
  hero.getAnimations({subtree:true}).forEach(a=>{if(a instanceof CSSAnimation){a.currentTime=0;a.play();}});
  q('.mg-intro .mg-cta').focus({preventScroll:true});
 };
 if(root.dataset.page==='event'){
  const mq=matchMedia('(max-width:760px)');
  const where=q('#mg-place');
  const move=()=>{if(mq.matches)q('.mg-venues').append(where);else q('.mg-plan .mg-preview').append(where);};
  mq.addEventListener('change',move);move();
 }
})();

(()=>{
 const root=document.querySelector('#mg5');
 if(!root||root.dataset.album)return;
 root.dataset.album='ready';
 const q=(sel,host=root)=>host.querySelector(sel), many=(sel,host=root)=>Array.from(host.querySelectorAll(sel));
 const frame=q('.mg-frame'),strip=q('.w-gallery-nav'),slides=many('.mg-slide'),tiles=many('[data-frame]');
 const icon=d=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const button=(cl,label,svg)=>{const b=document.createElement('button');b.type='button';b.className=cl;b.setAttribute('aria-label',label);b.innerHTML=svg;return b};
 const expand=button('v-expand','Развернуть фотографию',icon('M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'));
 expand.setAttribute('aria-haspopup','dialog');frame.append(expand);
 frame.tabIndex=0;frame.setAttribute('role','group');frame.setAttribute('aria-label','Фотографии. Листайте стрелками');
 strip.setAttribute('role','group');strip.setAttribute('aria-label','Выберите фотографию');
 const media=slides.map(s=>q('img',s)||q('img',q('template',s).content));
 const title=i=>q('h3',slides[i]).textContent;
 const mountTiles=()=>tiles.forEach((b,i)=>{
  b.setAttribute('aria-label',title(i));
  const img=media[i].cloneNode();img.alt='';img.loading='lazy';img.decoding='async';img.draggable=false;
  const span=document.createElement('span');span.textContent=title(i);
  b.replaceChildren(img,span);
 });
 if('IntersectionObserver' in window){
  const watcher=new IntersectionObserver(rows=>{
   if(rows.some(r=>r.isIntersecting)){watcher.disconnect();mountTiles()}
  },{rootMargin:'320px'});
  watcher.observe(frame);
 }else mountTiles();
 const notice=document.createElement('div');notice.className='v-status';notice.setAttribute('role','status');
 const info=document.createElement('span');const retry=button('mg-more','Повторить загрузку','Загрузить ещё раз');
 notice.append(info,retry);notice.hidden=true;strip.after(notice);
 const modal=document.createElement('dialog');modal.className='v-view';modal.setAttribute('aria-label','Просмотр фотографий');
 const close=button('mg-close','Закрыть фото',icon('M5 5l14 14M19 5 5 19'));
 const prev=button('v-prev','Назад',icon('M20 12H4m7-7-7 7 7 7')),next=button('v-next','Вперёд',icon('M4 12h16m-7-7 7 7-7 7'));
 const full=new Image();full.decoding='async';
 const caption=document.createElement('div');caption.className='v-caption';caption.setAttribute('aria-live','polite');
 const bar=document.createElement('div');bar.className='v-bar';bar.append(prev,caption,next);
 modal.append(close,bar);root.append(modal);
 let current=0;
 const display=()=>{
  const text=(current+1)+' из '+slides.length+' · '+title(current);
  q('.mg-turn span').setAttribute('aria-label',text);
  expand.setAttribute('aria-label','Развернуть фото «'+title(current)+'»');
  if(modal.open){
   full.src=media[current].src;full.alt=title(current);caption.textContent=text;
   if(!full.isConnected)bar.before(full);
  }
 };
 display();
 const move=dir=>q('[data-dir="'+dir+'"]').click();
 const show=()=>{if(!modal.open){modal.showModal();display();close.focus({preventScroll:true})}};
 expand.onclick=show;
 frame.addEventListener('click',e=>{if(!e.target.closest('button,.mg-turn'))show()});
 close.onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
 modal.onclose=()=>{strip.after(notice);expand.focus({preventScroll:true});full.remove();full.removeAttribute('src')};
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 modal.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}};
 let origin;
 full.addEventListener('touchstart',e=>origin=e.touches.length===1?e.touches[0]:null,{passive:true});
 full.addEventListener('touchend',e=>{if(!origin)return;const t=e.changedTouches[0],x=t.clientX-origin.clientX;
  if(Math.abs(x)>60&&Math.abs(t.clientY-origin.clientY)<Math.abs(x)*.65)move(x<0?1:-1);origin=null;
 },{passive:true});
 frame.addEventListener('albumerror',e=>{
  if(modal.open)modal.append(notice);
  info.textContent='Не удалось открыть фото.';notice.hidden=false;
  retry.onclick=()=>{const img=media[e.detail];img.src=img.src;tiles[e.detail].click()};
 });
 frame.addEventListener('albumchange',e=>{
  const last=current;current=e.detail;notice.hidden=true;display();
  frame.dataset.reverse=String((last-1+slides.length)%slides.length===current);
  if(current!==last&&!modal.open){
   frame.classList.add('v-turn');
   slides[last].classList.remove('v-discover');slides[current].classList.add('v-discover');
  }
 });
 // A hand-drawn gilded line traces the frame once as it enters the viewport.
 const ns='http://www.w3.org/2000/svg';
 const trim=document.createElementNS(ns,'svg');trim.setAttribute('class','v-filigree');
 trim.setAttribute('aria-hidden','true');trim.setAttribute('viewBox','0 0 960 540');trim.setAttribute('preserveAspectRatio','none');
 trim.innerHTML='<path pathLength="1" d="M480 9H55Q9 9 9 55V485Q9 531 55 531H480M480 9H905Q951 9 951 55V485Q951 531 905 531H480"/>';
 frame.append(trim);
 // An engraved star travels along the ribbon as each section is reached.
 many('.mg-section .mg-deco').forEach(el=>{
  const curl=document.createElementNS(ns,'svg');curl.setAttribute('class','v-ink');curl.setAttribute('aria-hidden','true');
  curl.setAttribute('viewBox','0 0 360 44');
  const left='<path pathLength="1" d="M153 22H72C42 22 63 1 77 17C89 32 46 37 31 24C24 18 18 21 9 22M132 22q-9-10-19-6t-18 6"/><path class="v-diamond" d="M88 22l6-4 6 4-6 4zM7 22l4-3 4 3-4 3z"/>';
  curl.innerHTML=left+'<g transform="translate(360 0) scale(-1 1)">'+left+'</g>';
  el.append(curl);
 });
 const city=q('.mg-city');
 const compass=document.createElementNS(ns,'svg');
 compass.setAttribute('class','v-locate');compass.setAttribute('viewBox','0 0 100 100');compass.setAttribute('aria-hidden','true');
 compass.innerHTML='<circle cx="50" cy="50" r="44" stroke-dasharray="1 9" pathLength="120"/><path d="M50 0v11m0 78v11M0 50h11m78 0h11M16 16l7 7m54 54 7 7M16 84l7-7m54-54 7-7"/>';
 city.append(compass);
 const position=()=>{
  const pin=q('[data-pin][aria-pressed=true]');
  if(!pin)return;
  compass.style.left=pin.style.left;compass.style.top=pin.style.top;
 };
 position();
 new MutationObserver(position).observe(city,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 // The plate on each photograph catches light when the user changes a choice.
 const hit=q('.mg-arch');
 const seal= document.createElement('span');seal.className='v-seal';seal.setAttribute('aria-hidden','true');
 seal.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="39" stroke-dasharray="1 5"/><path d="M50 3Q53 47 97 50Q53 53 50 97Q47 53 3 50Q47 47 50 3ZM22 22L78 78M22 78L78 22"/></svg>';
 hit.append(seal);
 let cycle=0;
 const flash=()=>{
  seal.classList.remove('v-lit');cancelAnimationFrame(cycle);
  cycle=requestAnimationFrame(()=>{cycle=requestAnimationFrame(()=>seal.classList.add('v-lit'))});
 };
 root.addEventListener('click',e=>{
  if(e.target.closest('[data-spot],[data-pkg],[data-occasion],.mg-rates summary,.mg-taste summary,[data-game] summary'))flash();
 });
 if(root.dataset.page==='event'){
  const amount=q('.mg-recap');
  new MutationObserver(()=>{q('b',amount)?.classList.add('v-price')}).observe(amount,{childList:true});
 }
})();
