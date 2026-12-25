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
for(let j=0;j<8;j++){
 const i=document.createElement('i');
 i.style.cssText='--x:'+((17+37*j)%97)+'%;--y:'+((31*j)%68)+'%;--r:'+(j%4*2+3)+'px;--s:'+(5+j%6)+'s;--d:-'+(j*.87)+'s';
 $('.mg-sparks').append(i);
}
on('[data-open]',el=>$('#'+el.dataset.open).showModal());
on('[data-close],#mg-menu a',el=>el.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 if(e.target!==d)return;
 const b=d.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
}));
const film=$('#mg-film'),video=$('video',film);
const filmStatus=$('[role=status]',film);
let playback=0,awaiting;
function playerNote(note){
 clearTimeout(awaiting);
 if(film.open)filmStatus.textContent=note;
}
video.addEventListener('error',()=>{if(video.hasAttribute('src'))playerNote('Видео не загрузилось. Откройте оригинал по ссылке ниже.')});
video.addEventListener('playing',()=>{
 const ready=()=>{if(video.videoWidth&&video.videoHeight)playerNote('')};
 if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(ready);else ready();
});
all('[data-film]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const run=++playback;
 film.showModal();playerNote('Загружаем видео…');
 video.poster=$('.mg-scene img').currentSrc||$('.mg-scene img').src;
 video.src=a.href;
 awaiting=setTimeout(()=>{if(run===playback)playerNote('Загрузка затянулась. Можно открыть оригинал ниже.')},10000);
 video.play().catch(e=>{if(run===playback)playerNote(e.name==='NotAllowedError'?'Нажмите кнопку воспроизведения.':'Не удалось запустить видео. Можно открыть оригинал ниже.')});
}));
film.addEventListener('close',()=>{++playback;clearTimeout(awaiting);video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();});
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
 b.setAttribute('aria-label',$('h3',s).textContent);const title=document.createElement('span');title.textContent=$('h3',s).textContent;b.append(title);b.setAttribute('aria-pressed',i===0);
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
 const graduationEnd=Date.parse('2027-07-01T00:00:00+03:00');
 let place=allowed.includes(venue)?venue:'dynamo',kind=query.get('occasion')==='graduation'?'graduation':'birthday',day='weekday',selected='',show='Фокусы';
 const home=$('#mg-place').getAttribute('href');
 function closeGraduations(){
  if(Date.now()<graduationEnd)return;
  $('[data-occasion=graduation]').closest('.mg-switch').hidden=true;
  all('[data-graduation]').forEach(el=>el.hidden=true);
  if(kind==='graduation'){kind='birthday';selected='';}
 }
 function update(){
  closeGraduations();
  const n=+field.value,grad=kind==='graduation';
  const p=prices[place].filter(a=>a.occasion===kind);
  const title=places[place][0],date=grad?'Выпускной':day==='weekday'?'Будни':'Выходные';
  const total=a=>a[day]==null||!a.base||(a.capacity&&n>a.capacity)?null:a[day]+Math.max(0,n-a.base)*(a.extra||0);
  all('[data-spot]').forEach(el=>{
   const valid=prices[el.dataset.spot].filter(t=>t.occasion===kind).map(total).filter(v=>v!=null);
   let b=$('.w-estimate',el);
   if(!b){b=document.createElement('b');b.className='w-estimate';$('span',el).append(b);}
   b.textContent=valid.length?'от '+rub(Math.min(...valid)):'По запросу';
  });
  $('.w-context').textContent=(grad?'Выпускной':'День рождения · '+date.toLowerCase())+' · '+(grad?'участников':'детей')+': '+n;
  pressed('spot',place);pressed('occasion',kind);pressed('day',day);
  $('.mg-row .mg-switch').hidden=grad;
  $('.mg-step label').textContent=grad?'Всего с сопровождающими':'Дети';
  const cost=a=>{
   if(a[day]==null)return 'Только будни';
   const v=total(a);
   if(v==null)return grad?'По запросу':'До '+a.capacity+' детей';
   return (a.from||v>a[day]?'от ':'')+rub(v);
  };
  all('[data-pkg]').forEach(el=>{
   const a=p.find(t=>t.id===el.dataset.pkg);
   el.hidden=el.dataset.venue!==place||!a;
   if(el.hidden)return;
   $('b',el).textContent=cost(a);
   el.disabled=!grad&&total(a)==null;
   const detail=a.minutes?(a.minutes/60)+' ч':'Будни до 18:00';
   const count=grad?'до '+a.base+' чел.':'до '+a.base+' детей';
   $('small',el).textContent=detail+' · '+count+(a.extra&&n>a.base?' + '+(n-a.base)+' × '+rub(a.extra):'');
  });
  const a=p.find(t=>t.id===selected);
  all('[data-pkg]').forEach(el=>el.setAttribute('aria-pressed',!el.hidden&&el.dataset.pkg===selected&&!el.disabled));
  const box=$('.mg-recap'),btn=$('[data-request]');
  if(!a||(!grad&&total(a)==null)){
   const reason=a?.id==='mini'?(day==='weekend'?'«Алохомора» проходит только в будни до 18:00, кроме праздников.':'«Алохомора» рассчитана максимум на 5 детей.'):'';
   box.innerHTML='<b>Выберите '+(reason?'другую программу':'программу из списка')+'</b><p>'+(reason||'Стоимость и условия зависят от состава компании.')+'</p>';
   message='';btn.disabled=true;return;
  }
  btn.disabled=false;
  const showPick=grad&&place==='dynamo';
  const text=a.title+' · '+cost(a);
  const terms=grad?'Выпускные до 30 июня 2027 года включительно. ':a.extra?'За каждого ребёнка сверх '+a.base+' доплата '+rub(a.extra)+'. ':'';
  box.innerHTML='<span class="v-picked">Ваш выбор · '+title+'</span><b>'+text+'</b><p>'+a.includes+'</p><p>'+terms+a.note+'</p>'+(showPick?'<label>Шоу на выбор <select id="mg-show"><option>Фокусы</option><option>Тесла</option><option>Крио</option></select></label>':'');
  if(showPick){
   $('#mg-show').value=show;
   $('#mg-show').onchange=e=>{show=e.target.value;message=summary();};
  }
  function summary(){return title+'. '+(grad?'Выпускной, участников с сопровождающими: ':'День рождения, детей: ')+n+'. '+(grad?'':date+'. ')+text+'.'+(showPick?' Шоу «'+show+'».':'');}
  message=summary();
 }
 function choose(){
  closeGraduations();
  selected=prices[place].find(a=>a.occasion===kind&&(kind==='graduation'||(a[day]&&(!a.capacity||+field.value<=a.capacity)))).id;
  $('#mg-place').href=place==='dynamo'?home:root.dataset[place];
  partyPhoto();
  city(place);update();
 }
 on('[data-spot]',b=>{if(place!==b.dataset.spot){place=b.dataset.spot;choose();}});
 on('[data-day]',b=>{day=b.dataset.day;update();});
 on('[data-occasion]',b=>{if(kind!==b.dataset.occasion){kind=b.dataset.occasion;choose();}});
 on('[data-pkg]',b=>{selected=b.dataset.pkg;update();});
 choose();counter(update);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()>=graduationEnd)update()});
 function partyPhoto(){
  const file=places[place][1];
  const small=place==='dynamo'?'disk-banquet-sm':file+'-tile';
  change(matchMedia('(max-width:760px)').matches?small:file,places[place][2]);
 }
 matchMedia('(max-width:760px)').addEventListener('change',partyPhoto);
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
   el.hidden=(where!=='all'&&d.loc!==where)||(+$('#mg-age').value!==99&&+d.age!==+$('#mg-age').value)||+d.limit<n;
   const sums=d.sums.split(',');
   let min=$('.w-min',el);if(!min){min=document.createElement('span');min.className='w-min';$('summary',el).append(min);}
   min.textContent='от '+rub(+sums[0]+Math.max(n-d.base,0)*800);
   all('.mg-cost b',el).forEach((b,i)=>b.textContent=rub(+sums[i]+Math.max(n-d.base,0)*800));
   return !el.hidden;
  });
  const active=matches.find(x=>x.open)||matches[0];
  list.forEach(x=>x.open=x===active);
  const endings=['игр','игра','игры','игры','игры','игр'];
  $('#mg-results').textContent=active?matches.length+' '+endings[matches.length]+' · Цена за команду · До 60 минут':'Нет подходящих игр. Измените категорию или площадку.';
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
  value=b.dataset.request==='Тайна домика эльфов'?'Квест для класса «Тайна домика эльфов». Динамо. От 6 лет. Участников: '+$('#r-kids').value+'. Предварительная сумма: '+$('.r-class-price output').textContent+'. Хочу уточнить дату и условия для группы.':game?'Квест «'+b.dataset.request+'». '+(game.dataset.loc==='dynamo'?'Динамо':'Проспект Мира')+'. Игроков: '+field.value+'.':(page==='museum'?'Музей на ВДНХ':'Подземелье Слизерин')+'. '+b.dataset.request+'.';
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
  const move=()=>{q('.mg-plan .mg-preview').append(where);};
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
 frame.addEventListener('click',e=>{if(!e.target.closest('button,.mg-turn,.spell-stage'))show()});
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

(()=>{
'use strict';
const app=document.getElementById('mg5');
if(!app||app.dataset.wand)return;
const page=app.dataset.page,q=s=>app.querySelector(s),album=q('.v-view'),gallery=q('.mg-frame');
const still=()=>app.classList.contains('mg-still')||document.hidden;
const lines={
 candle:'M-5 10V-2H5V10ZM0 -3C-6 -5 0 -11 1 -13Q7 -4 0 -3M-5 4L5 0M-5 10L5 6',
 letter:'M-12 -7H12V8H-12ZM-12 -7L0 2L12 -7M-12 8L-4 0M12 8L4 0',
 gift:'M-10 -2V10H10V-2ZM-12 -6H12V-2H-12ZM0 10V-6C-16 -9 -6 -16 0 -6C9 -16 14 -8 0 -6',
 key:'M0 0L10 10M5 5L9 1M9 9L12 6M-1 -1C-5 5 -15 -3 -9 -9C-3 -15 5 -5 -1 -1Z',
 hat:'M-12 7Q0 3 12 7Q13 11 0 11Q-14 11 -12 7ZM-8 6L-1 -8L9 -11L4 -5L8 6M-6 2Q0 0 6 2',
 moon:'M5 -10A11 11 0 1 0 9 7Q-5 5 5 -10ZM8 -6V2M4 -2H12',
 flask:'M-4 -11H4M-2 -11V-4L-10 7Q-11 11 -6 11H6Q11 11 10 7L2 -4V-11M-6 2Q-4 4 0 2T6 2',
 snake:'M7 -7Q9 -12 2 -11C-12 -10 -10 -1 0 0C15 2 6 11 -2 9Q-10 7 -6 4Q-4 3 -2 5M7 -7L10 -5L12 -7M10 -5L10 -2',
 hex:'M0 -12L9 -5L-9 5L0 12L9 5L-9 -5ZM0 -12V12M-12 0H-7M7 0H12',
 broom:'M-3 3L10 -10M-5 1L0 6L-9 11L-13 8ZM-3 4L-10 9M-2 -1L2 3',
 bean:'M-7 9C-19 -2 6 -19 10 -6S0 15 -7 9ZM-7 9C3 9 -3 -7 8 -8',
 tea:'M-10 -2H7Q7 7 0 8H-3Q-10 7 -10 -2ZM7 0Q15 -4 11 3L5 5M-12 11H10M-4 -5Q-1 -8 -4 -11M1 -5Q4 -8 1 -11',
 compass:'M0 -10A10 10 0 1 0 .1 -10M-6 6L-2 -2L6 -6L2 2ZM0 -13V-8M-13 0H-8M13 0H8M0 13V8',
 lock:'M-8 -1H8V11H-8ZM-5 -1V-5A5 5 0 0 1 5 -5V-1M0 3V7',
 quill:'M-10 12Q-5 -3 10 -11Q11 2 3 4L4 1L-2 7L-8 8M9 -10L-7 8'
};
const themes={
 event:[['gift','letter','candle'],'#ffdc81','#ff9585','Зажечь свечи'],
 museum:[['hat','moon','quill'],'#ffe8ae','#c6bdff','Взмах пера'],
 slytherin:[['snake','hex','flask'],'#96ffce','#42dbae','Тёмные чары'],
 cafe:[['broom','bean','tea'],'#ffe0a2','#ffb370','Полёт трёх мётел'],
 kvest:[['key','lock','compass'],'#ffe0a3','#96dbff','Поймать ключ']
};
const [icons,gold,tint,label]=themes[page];
const shapes=icons.map(k=>new Path2D(lines[k]));
app.style.setProperty('--spell',gold);
app.dataset.wand=icons.join(' ');
const canvas=document.createElement('canvas');
canvas.className='spell-dust';canvas.setAttribute('aria-hidden','true');
const ctx=canvas.getContext('2d');
const dust=[],thread=[];
let pending=0,last=0,no=0,px,py,glide=0;
function reset(){
 cancelAnimationFrame(pending);pending=0;last=0;px=py=undefined;
 dust.length=thread.length=0;canvas.remove();
}
function fit(){
 const d=Math.min(1.5,devicePixelRatio||1);
 canvas.width=Math.round(innerWidth*d);canvas.height=Math.round(innerHeight*d);ctx.setTransform(d,0,0,d,0,0);
}
function tick(t){
 ctx.clearRect(0,0,innerWidth,innerHeight);
 if(still()||!canvas.isConnected){reset();return}
 while(thread.length&&t-thread[0].t>270)thread.shift();
 ctx.lineJoin=ctx.lineCap='round';
 if(thread.length>1){
  for(let i=1;i<thread.length;i++){
   const a=thread[i-1],b=thread[i];if(b.split)continue;
   const f=Math.max(0,1-(t-b.t)/270);
   ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
   ctx.strokeStyle=tint;ctx.globalAlpha=f*.19;ctx.lineWidth=5*f+.1;ctx.stroke();
   ctx.strokeStyle=gold;ctx.globalAlpha=f*.9;ctx.lineWidth=1.6*f+.1;ctx.stroke();
  }
 }
 for(let i=dust.length-1;i>=0;i--){
  const s=dust[i],u=Math.max(0,(t-s.t)/s.life);
  if(u>=1){dust.splice(i,1);continue}
  ctx.save();
  ctx.translate(s.x+s.dx*u,s.y+s.dy*u+13*u*u);
  ctx.rotate(s.rot+u*s.turn);
  ctx.globalAlpha=Math.min(1,(1-u)*1.75);
  if(s.glyph){
   const z=s.r*(.75+Math.sin(u*Math.PI)*.3);
   ctx.scale(z,z);ctx.lineWidth=3.6;ctx.strokeStyle='#120f1da6';ctx.stroke(s.glyph);
   ctx.lineWidth=1.55;ctx.strokeStyle=s.color;ctx.stroke(s.glyph);
  }else{
   const r=s.r*(1-u);ctx.fillStyle=s.color;
   ctx.beginPath();ctx.moveTo(0,-r*1.9);ctx.quadraticCurveTo(0,-.3,r,0);ctx.quadraticCurveTo(0,.3,0,r*1.9);
   ctx.quadraticCurveTo(0,.3,-r,0);ctx.quadraticCurveTo(0,-.3,0,-r*1.9);ctx.fill();
  }
  ctx.restore();
 }
 ctx.globalAlpha=1;
 if(dust.length||thread.length)pending=requestAnimationFrame(tick);
 else reset();
}
function mark(x,y,burst,container){
 if(!ctx||still())return;
 if(canvas.parentElement!==container){reset();fit();container.append(canvas)}
 const t=performance.now(),distance=Math.hypot(x-px,y-py);
 if(!burst&&distance<5)return;
 const split=!last||t-last>100||distance>150||burst;
 if(!split)glide+=distance;
 thread.push({x,y,t,split});px=x;py=y;last=t;
 const count=burst?15:2;
 for(let j=0;j<count;j++){
  const glyph=burst?j%5===0:!j&&glide>=66;
  if(glyph)glide=0;
  const a=j/count*Math.PI*2+Math.random()*.3,speed=burst?(glyph?60:26+Math.random()*38):0;
  dust.push({x,y,t,life:glyph?910:400+Math.random()*380,glyph:glyph?shapes[no++%3]:null,
    dx:burst?Math.cos(a)*speed:(Math.random()-.5)*26,dy:burst?Math.sin(a)*speed:-14-Math.random()*26,
    color:j%2?tint:gold,rot:Math.random()*.5-.25,turn:(Math.random()-.5)*(glyph?.8:5),r:glyph?(burst?.95:.82):1.6+Math.random()*2.2});
 }
 if(dust.length>65)dust.splice(0,dust.length-65);
 if(!pending)pending=requestAnimationFrame(tick);
}
function surface(target){
 const dlg=target.closest('dialog');
 return dlg?(dlg===album?album:null):app;
}
app.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||e.target.closest('video,input,select')||still())return;
 const host=surface(e.target);if(host)mark(e.clientX,e.clientY,false,host)
},{passive:true});
app.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('video,input,select,[data-motion],.mg-close,.v-expand'))return;
 const host=surface(e.target);if(host)mark(e.clientX,e.clientY,true,host)
},{passive:true});
album.addEventListener('close',reset);
window.addEventListener('resize',reset,{passive:true});
document.addEventListener('visibilitychange',reset);

// Linework for the five interactive scenes.
const motif={
 event:'<path d="M22 77H98M28 75V52Q31 48 36 50T47 50T58 50T69 50T80 50T92 51V75ZM28 59Q39 70 50 59Q60 70 70 59Q80 70 92 59"/><path d="M39 49V31H44V49M57 49V23H63V49M76 49V31H81V49"/><g class="sp-flames" fill="#ffb452"><path d="M41 29Q35 26 42 17Q48 27 41 29M60 21Q52 16 61 6Q69 19 60 21M78 29Q71 26 79 17Q86 27 78 29"/></g><path d="M7 72H18M102 72H113M7 62L18 67M102 67L113 62"/>',
 museum:'<path d="M18 72Q24 62 35 71L39 83H16ZM25 64H35M29 70Q63 43 90 18"/><path d="M42 59Q45 21 103 8L91 30L80 34L88 35Q82 51 59 52L64 47ZM53 45L61 29M66 37L78 21M67 39L80 37"/><path d="M43 74C64 57 74 87 90 69C97 61 79 59 81 71Q85 81 110 67"/>',
 slytherin:'<path d="M58 14Q80 26 92 25V48Q90 69 60 84Q29 68 28 48V25Q48 25 58 14ZM59 7L97 21V49Q97 73 60 90Q22 73 22 49V21Z"/><path d="M72 34Q66 24 56 29C28 42 77 43 72 56Q69 68 45 63Q44 58 53 59C93 58 28 51 45 33Q59 19 72 34ZM72 34L77 38L81 35M77 38L79 42"/><circle cx="64" cy="29" r="1"/>',
 kvest:'<g class="sp-wing"><path d="M40 43Q14 42 6 16Q28 17 42 36M14 30Q17 52 41 49M24 42Q28 58 42 53"/></g><g class="sp-wing"><path d="M54 43Q75 43 90 16Q68 17 53 36M81 30Q75 52 53 49M70 42Q66 58 52 53"/></g><path d="M42 52L83 84L89 76L85 72L80 75L76 72L80 68L75 64L70 69L51 52"/><circle cx="47" cy="45" r="11"/><circle cx="47" cy="45" r="6"/>',
 cafe:'<path fill="#895331" d="M7 67Q23 50 43 53L51 63Q35 85 10 82L16 76L6 76L14 71Z"/><path d="M43 53Q77 40 106 18Q112 14 114 19Q117 26 50 63ZM34 54L41 72M39 53L46 68M35 57L14 67M38 61L11 75M40 66L19 79"/><path d="M54 53L89 34M26 61L17 68M45 52L50 62"/>'
};
const art=k=>'<svg viewBox="0 0 120 96" fill="#161524" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+motif[k]+'</svg>';
const cast=document.createElement('button');
cast.className='spell-cast';cast.type='button';cast.innerHTML=art(page)+'<span>'+label+'</span>';gallery.append(cast);
const num={event:1,museum:1,slytherin:1,cafe:3,kvest:1};
function play(zone){
 if(still())return;
 zone.querySelector('.spell-stage')?.remove();
 const stage=document.createElement('div');stage.className='spell-stage';stage.setAttribute('aria-hidden','true');
 for(let i=0;i<num[page];i++){
  const shape=document.createElement('div');shape.className='sp-object';
  shape.style.cssText='--i:'+i+';--y:'+[0,36,-32][i]+'px;--scale:'+[1,.78,.62][i];
  shape.innerHTML=art(page);
  stage.append(shape);
 }
 const dustPath=page==='slytherin'?'M40 160Q225 8 360 118T673 103T960 134':'M10 158Q225 18 372 122C545 240 637 -2 838 76L990 130';
 const runes=Array.from({length:14},(_,i)=>'<path transform="translate('+(48+69*i)+' '+(54+(i*43)%109)+') scale(.93)" style="--j:'+i+'" d="'+lines[icons[i%3]]+'"/>').join('');
 stage.insertAdjacentHTML('beforeend','<svg class="sp-ribbon" viewBox="0 0 1000 220" preserveAspectRatio="none"><path pathLength="1" d="'+dustPath+'"/><path pathLength="1" transform="translate(0 6)" d="'+dustPath+'"/></svg><svg class="sp-stars" viewBox="0 0 1000 220">'+runes+'</svg>');
 zone.append(stage);
 setTimeout(()=>stage.remove(),4400);
}
cast.onclick=()=>play(gallery);
if('IntersectionObserver' in window){
 const enter=new IntersectionObserver(rows=>{
  if(rows.some(r=>r.isIntersecting)){
   enter.disconnect();
   if(!still())play(gallery);
  }
 },{threshold:.34});
 enter.observe(gallery);
}
if(page==='cafe'){
 const zone=q('.mg-hero');
 const fly=()=>{if(!zone.classList.contains('mg-away'))play(zone)};
 setTimeout(fly,1050);
 q('.w-rerun').addEventListener('click',()=>setTimeout(fly,650));
 const tea=document.createElement('div');tea.className='sp-drinks';
 const pot='<g class="sp-pot"><path fill="url(#sp-copper)" d="M37 50Q39 34 68 34Q99 35 103 61Q102 85 77 86H58Q34 85 37 50ZM102 63Q118 54 125 36L138 37Q120 68 98 77M45 41Q7 17 19 56Q25 70 40 65L40 58Q18 57 25 42Q30 38 41 50"/><path d="M40 46L98 48M41 69Q63 77 101 69M47 36Q68 18 88 36M43 40H93"/><circle cx="68" cy="25" r="4"/><path d="M47 55Q66 42 93 55Q78 69 70 54Q72 44 82 56"/></g>';
 const coffee='<g class="sp-pot"><path fill="url(#sp-copper)" d="M52 30H119L103 51L108 85H50L60 51ZM52 32L43 22H30L26 61L35 60L39 32L59 48"/><path d="M60 50L60 31L80 26L91 32L90 49M60 52H102M65 55L60 82M91 55L97 83M47 28L78 16L110 28Z"/><circle cx="78" cy="14" r="4"/></g>';
 const steam='<g class="sp-wisps"><path pathLength="1" d="M168 92C189 76 147 65 173 45"/><path pathLength="1" d="M182 90C202 66 161 61 189 32"/></g>';
 const cup='<g><path fill="#35202a" d="M132 100Q135 143 160 145H192Q217 142 218 100ZM218 106Q247 96 233 116Q224 124 211 125"/><ellipse cx="175" cy="100" rx="43" ry="6" fill="#21131a"/><ellipse class="sp-pool" cx="175" cy="100" rx="37" ry="4" fill="currentColor"/><path d="M119 145Q177 161 235 145M113 145H243M144 120Q176 131 206 120M149 130Q178 142 200 130"/><path d="M175 110L179 120L187 124L178 128L175 138L172 128L163 124L172 120Z"/></g>';
 tea.innerHTML='<div class="sp-sip"><h3>Кофе или чай?</h3><div role="group" aria-label="Выберите напиток для анимации"><button type="button" aria-pressed="true">Кофе</button><button type="button" aria-pressed="false">Чай</button></div></div><svg aria-hidden="true" viewBox="0 0 300 170" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="sp-copper"><stop stop-color="#542e20"/><stop offset=".4" stop-color="#bc7942"/><stop offset=".7" stop-color="#74402a"/><stop offset="1" stop-color="#261c23"/></linearGradient></defs>'+cup+steam+'<g class="sp-pouring"></g></svg>';
 const buttons=many('button',tea);
 function many(sel,el){return Array.from(el.querySelectorAll(sel))}
 const brew=i=>{
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  tea.dataset.brew=i?'tea':'coffee';
  q('.sp-drinks .sp-pouring').innerHTML=(i?pot:coffee)+'<path class="sp-stream" pathLength="1" d="'+(i?'M139 60Q155 70 170 100':'M121 49Q149 63 170 100')+'"/>';
 };
 q('.mg-taste').after(tea);buttons.forEach((b,i)=>b.onclick=()=>brew(i));brew(0);
}
})();

(()=>{
 const page=document.querySelector('#mg5');if(!page)return;
 const q=s=>page.querySelector(s),all=s=>[...page.querySelectorAll(s)];
 function calendar(){
  const stamp=Date.now();
  if(stamp>=Date.parse('2027-01-11T00:00:00+03:00'))all('[data-holidays]').forEach(e=>e.hidden=true);
  if(stamp>=Date.parse('2027-07-01T00:00:00+03:00'))all('.v-occasions a[href*="graduation"]').forEach(e=>e.hidden=true);
 }
 calendar();document.addEventListener('visibilitychange',calendar);
 const buttons=all('[data-pastry]');
 let last=0;
 buttons.forEach((b,i)=>b.onclick=async()=>{
  const n=++last,pic=q('.r5-feature .r5-view img');
  const img=new Image();img.src=b.dataset.pastry;img.alt=b.textContent;
  try{await img.decode()}catch{return}
  if(n!==last)return;
  buttons.forEach(e=>e.setAttribute('aria-pressed',String(e===b)));
  pic.replaceWith(img);
  if(!page.classList.contains('mg-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&img.animate)img.animate([{transform:'scale(1.055)'},{transform:'scale(1)'}],{duration:480,easing:'ease-out'});
 });
})();

;(()=>{
 'use strict';
 const r=document.getElementById('mg5');
 if(!r||r.dataset.atlas)return;
 r.dataset.atlas='6';
 const q=(s,p=r)=>p.querySelector(s),qa=(s,p=r)=>Array.from(p.querySelectorAll(s));
 const assets=new URL('.',document.currentScript.src),k=r.dataset.page;
 const quiet=()=>r.classList.contains('mg-still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scroll=el=>el.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'});
 function focus(el){el.focus({preventScroll:true});scroll(el)}
 const animate=(e,f,ms=380)=>{if(!quiet()&&e?.animate)e.animate(f,{duration:ms,easing:'cubic-bezier(.15,.83,.26,1)'})};
 const hero=q('.mg-hero');
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(rows=>rows.forEach(x=>{
   x.target.classList.toggle('r-still',!x.isIntersecting);
   if(x.isIntersecting&&!x.target.dataset.entered){
    x.target.dataset.entered='1';
    if(x.target!==hero)animate(q('h2',x.target),[{transform:'translateY(12px)',opacity:.68},{transform:'translateY(0)',opacity:1}],650);
   }
  }),{rootMargin:'35px'});
  qa('section').forEach(x=>observer.observe(x));
 }
 qa('[data-hero-spot]').forEach(a=>a.addEventListener('click',event=>{
  const el=q('[data-spot="'+a.dataset.heroSpot+'"]');if(!el)return;
  event.preventDefault();
  q('[data-occasion=birthday]')?.click();q('[data-day=weekday]')?.click();
  q('[data-p6=""]')?.click();el.click();
  const mini=q('[data-pkg=mini]:not([hidden])');
  if(mini&&!mini.disabled)mini.click();
  el.focus({preventScroll:true});scroll(q('#mg-pick'));
 }));
 if(k==='museum'){
  const scenes=[['r5-museum-stairs','Лестница портретов'],['r5-museum-portal','За рамой портрета'],['r5-museum-cauldron','Котёл с зельем'],['disk-18-048','Платформа 9¾']];
  let index=0,token=0;
  qa('[data-room]').forEach(a=>a.onclick=async()=>{
   index=(index+Number(a.dataset.room)+scenes.length)%scenes.length;
   const [file,name]=scenes[index],id=++token;
   const img=new Image();img.src=new URL(file+'.webp',assets).href;img.alt=name;
   const box=q('.mg-scene'),label=q('.r-exhibit span');
   try{await img.decode()}catch{if(id===token)label.textContent='Выберите другой зал';return}
   if(id!==token)return;
   qa('.r-under',box).forEach(n=>n.remove());const prev=q('img',box);img.className='r-revealed';prev.replaceWith(img);
   label.textContent=name;
   if(!quiet()&&img.animate){
    const under=prev.cloneNode(false);under.alt='';under.style.cssText='position:absolute;inset:0;animation:none';box.prepend(under);
    img.animate([{clipPath:'circle(0% at 50% 40%)',transform:'scale(1.05)'},{clipPath:'circle(102% at 50% 40%)',transform:'scale(1)'}],{duration:760,easing:'cubic-bezier(.17,.8,.2,1)'}).finished.then(()=>under.remove(),()=>under.remove());
    under.classList.add('r-under');
   }
  });
 }
 if(k==='kvest'){
  const input=q('#r-kids'),label=q('.r-class-price output'),down=q('[data-pupils="-1"]'),up=q('[data-pupils="1"]');
  function price(final){
   let n=input.valueAsNumber;
   if(!final&&!input.validity.valid)return;
   if(!final&&!input.value)return;
   n=Math.max(20,Math.min(30,Math.round(n||20)));
   input.value=n;
   down.disabled=n===20;up.disabled=n===30;
   label.textContent=(17900+(n-20)*800).toLocaleString('ru-RU')+' ₽';
   animate(label,[{transform:'translateY(3px)',opacity:.7},{transform:'translateY(0)',opacity:1}],190);
  }
  input.addEventListener('input',()=>price(false));
  input.addEventListener('blur',()=>price(true));
  input.addEventListener('keydown',e=>{if(e.key==='Enter')price(true)});
  qa('[data-pupils]').forEach(b=>b.onclick=()=>{input.value=Number(input.value)+Number(b.dataset.pupils);price(true)});
  price(true);
  q('#r-class [data-request]').addEventListener('click',()=>price(true),true);
  const el=q('#mg-results');
  new MutationObserver(()=>{animate(el,[{opacity:.55},{opacity:1}],180)}).observe(el,{childList:true});
 }
 if(k==='cafe'){
  const entries=[[0,0],[3,2],[2,1],[1,3]],groups=qa('.tm-group details'),output=q('.r-result'),flavors=qa('[data-flavor]');
  let current;
  function show(i){
   const [group,num]=entries[i];
   current=qa('li',groups[group])[num];
   const name=q('strong',current).textContent,amount=(q('b',current)||q('.tm-vol',groups[group])).textContent;
   output.replaceChildren();
   [group===0?'Классическое сливочное пиво':name,q('span',current)?.textContent||'',amount].forEach((text,j)=>{
    const part=document.createElement(['strong','p','span'][j]);part.textContent=text;output.append(part);
   });
   flavors.forEach((f,j)=>f.setAttribute('aria-pressed',j===i));
   animate(output,[{transform:'translateY(7px)',opacity:.5},{transform:'translateY(0)',opacity:1}]);
  }
  flavors.forEach((f,i)=>f.onclick=()=>show(i));
  q('.r-see').onclick=()=>{
   const details=current.closest('details');details.open=true;
   qa('.r-choice').forEach(x=>x.classList.remove('r-choice'));
   current.classList.add('r-choice');current.tabIndex=-1;
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    current.focus({preventScroll:true});current.scrollIntoView({block:'center',behavior:quiet()?'instant':'smooth'});
    animate(current,[{transform:'translateX(6px)'},{transform:'translateX(0)'}],500);
   }));
  };
  show(0);
  q('.r-mini').onclick=e=>{e.preventDefault();focus(q('#r-taste [aria-pressed=true]'));scroll(q('#r-taste'))};
 }
})();

;;(() => {
  const root = document.getElementById('mg5');
  if (!root || root.dataset.page !== 'event') return;
  const q = sel => root.querySelector(sel);
  const compare = q('.p6-compare');
  if (!compare || compare.dataset.ready) return;
  compare.dataset.ready = '1';
  const fees = JSON.parse(q('#mg-fees').textContent);
  const spots = [...root.querySelectorAll('[data-spot]')];
  const choices = [...compare.querySelectorAll('button')];
  const field = q('#mg-count');
  const amounts = spots.map(spot => {
    const b = document.createElement('b');
    b.className = 'p6-price';
    b.hidden = true;
    spot.querySelector('span').append(b);
    return b;
  });
  const rates = new Intl.NumberFormat('ru-RU');
  const selected = key => q('[data-' + key + '][aria-pressed=true]').dataset[key];
  let mode = '';
  function draw() {
    const grad = selected('occasion') === 'graduation';
    const day = selected('day');
    const count = +field.value;
    const current = selected('spot');
    if (grad) mode = '';
    compare.hidden = grad;
    choices.forEach(b => b.setAttribute('aria-pressed', b.dataset.p6 === mode));
    const venues = q('.mg-venues');
    venues.style.setProperty('--p6-index', spots.findIndex(b => b.dataset.spot === current));
    q('.p6-heading').textContent = 'Программы · ' + spots.find(b => b.dataset.spot === current).querySelector('small').textContent;
    spots.forEach((spot,i) => {
      const base = spot.querySelector('.w-estimate');
      if (!base) return;
      base.hidden = !!mode;
      amounts[i].hidden = !mode;
      if (!mode) return;
      const item = fees[spot.dataset.spot].find(f => f.id === mode);
      const extra = Math.max(0, count - item.base) * item.extra;
      amounts[i].textContent = (extra || item.from ? 'от ' : '') + rates.format(item[day] + extra) + '\u00a0₽';
    });
  }
  // Let the original calculator handle selection, prices, capacity and request text.
  function activate() {
    if (!mode || selected('occasion') !== 'birthday') return;
    const target = q('[data-pkg="' + mode + '"]:not([hidden])');
    if (target && !target.disabled && target.getAttribute('aria-pressed') !== 'true') target.click();
  }
  compare.addEventListener('click', e => {
    const option = e.target.closest('button');
    if (!option) return;
    mode = option.dataset.p6;
    activate();
    draw();
  });
  root.addEventListener('click', e => {
    if (e.target.closest('[data-spot]')) activate();
    const pkg = e.target.closest('[data-pkg]');
    if (pkg && mode && pkg.dataset.pkg !== mode) {
      mode = '';
      draw();
    }
  });
  new MutationObserver(draw).observe(q('.mg-recap'), {childList:true});
  draw();
})();

;;(() => {
  const root = document.getElementById('mg5');
  const scene = root?.querySelector('[data-vn]');
  if (!scene || scene.dataset.ready) return;
  scene.dataset.ready = '1';
  const tabs = [...scene.querySelectorAll('[data-vn-pick]')];
  const items = [...scene.querySelector('[aria-live]').children];
  const lens = scene.querySelector('.vn-zoom');
  const request = scene.querySelector('[data-request]');
  function zoom(active) {
    scene.classList.toggle('vn-near',active);
    lens.setAttribute('aria-pressed',String(active));
    lens.querySelector('span').textContent = active ? 'Показать целиком' : 'Рассмотреть ближе';
  }
  lens?.addEventListener('click',() => zoom(!scene.classList.contains('vn-near')));
  tabs.forEach((tab,i) => tab.addEventListener('click',() => {
    tabs.forEach((button,j) => {
      button.setAttribute('aria-pressed',String(i===j));
      items[j].hidden = i!==j;
    });
    if (lens) zoom(false);
    if (request) request.dataset.request = 'Мастер-класс «'+items[i].querySelector('h3').textContent+'»';
  }));
  root.querySelectorAll('[data-vn-preview]').forEach(button => {
    const ticket = root.querySelector('#'+button.getAttribute('aria-controls'));
    const [option,day] = ticket.querySelectorAll('select');
    const render = () => {
      ticket.querySelector('output').textContent = option.selectedOptions[0].dataset[day.value];
    };
    ticket.addEventListener('change',render);
    button.addEventListener('click',() => {
      ticket.hidden = !ticket.hidden;
      button.setAttribute('aria-expanded',String(!ticket.hidden));
      button.textContent = ticket.hidden ? 'Купить билет на сайте' : 'Скрыть образец';
      if (!ticket.hidden) {
        render();
        ticket.scrollIntoView({block:'nearest'});
      }
    });
  });
})();

;(()=>{
 const root=document.getElementById('mg5');
 if(!root||root.dataset.folio)return;
 root.dataset.folio='1';
 const hero=root.querySelector('.mg-hero'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 const calm=()=>root.classList.contains('mg-still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 const set=(x,y)=>{
  hero.style.setProperty('--pan-x',x+'px');hero.style.setProperty('--pan-y',y+'px');
 };
 let pending=0;
 hero.addEventListener('pointermove',ev=>{
  if(pending||!fine.matches||calm())return;
  pending=requestAnimationFrame(()=>{
   const {x,y,width,height}=hero.getBoundingClientRect();
   set((((ev.clientX-x)/width)-.5)*-10,(((ev.clientY-y)/height)-.5)*-7);
   pending=0;
  });
 },{passive:true});
 hero.addEventListener('pointerleave',()=>set(0,0));
 root.querySelectorAll('[data-motion]').forEach(b=>b.addEventListener('click',()=>set(0,0)));
 const summary=root.querySelector('.mg-recap');
 if(summary){
  summary.setAttribute('aria-live','polite');
  root.querySelectorAll('[data-pkg], [data-p6], [data-day], [data-occasion], [data-spot]').forEach(btn=>btn.addEventListener('click',()=>{
   if(!calm())summary.animate([{clipPath:'inset(0 0 42% 0)'},{clipPath:'inset(0)'}],{duration:420,easing:'cubic-bezier(.15,.83,.26,1)'});
  }));
 }
 root.querySelectorAll('[data-game]').forEach(game=>game.addEventListener('toggle',()=>{
  if(game.open&&!calm()){
   root.querySelector('.r-north')?.animate([{rotate:'-65deg'},{rotate:'14deg'},{rotate:'0deg'}],{duration:750,easing:'ease-out'});
  }
 }));
})();
