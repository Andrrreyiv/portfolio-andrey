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
on('[data-open]',el=>$('#'+el.dataset.open).showModal());
on('[data-close],#mg-menu a',el=>el.closest('dialog').close());
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 if(e.target!==d)return;
 const b=d.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
}));
const film=$('#mg-film');
if(film){
const video=$('video',film);
const filmStatus=$('[role=status]',film);
let playback=0,awaiting;
function playerNote(note){
 clearTimeout(awaiting);
 if(film.open)filmStatus.textContent=note;
}
video.addEventListener('error',()=>{if(video.hasAttribute('src'))playerNote('Видео не загрузилось. Откройте видео в отдельной вкладке.')});
video.addEventListener('playing',()=>{
 const ready=()=>{if(video.videoWidth&&video.videoHeight)playerNote('')};
 if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(ready);else ready();
});
all('[data-film]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const run=++playback;
 film.showModal();playerNote('Загружаем видео…');
 const still=a.querySelector('img')||a.closest('figure')?.querySelector('img')||$('.mg-scene img');
 video.poster=still.currentSrc||still.src;
 video.setAttribute('playsinline','');video.src=a.href;
 awaiting=setTimeout(()=>{if(run===playback)playerNote('Загрузка затянулась. Откройте видео в отдельной вкладке.')},10000);
 video.play().catch(e=>{if(run===playback)playerNote(e.name==='NotAllowedError'?'Нажмите кнопку воспроизведения.':'Не удалось запустить видео. Откройте видео в отдельной вкладке.')});
}));
film.addEventListener('close',()=>{++playback;clearTimeout(awaiting);video.pause();video.removeAttribute('src');video.removeAttribute('poster');video.load();});
}
function pressed(key,value){all('[data-'+key+']').forEach(el=>el.setAttribute('aria-pressed',el.dataset[key]===value));}
function loadPlace(el){
 if(el)mount($('template',el));
}
function city(k,userSelection=false){
 pressed('pin',k);pressed('station',k);
 all('[data-address]').forEach(el=>{
  el.hidden=el.dataset.address!==k;
  if(userSelection&&!el.hidden)loadPlace(el);
 });
}
on('[data-pin],[data-station]',el=>city(el.dataset.pin||el.dataset.station,true));
let generation=0;
root.addEventListener('nx:flavor',e=>{
 const pictures=[['r11-cup','Под шапкой сливок'],['cafe-05-144','Ягодный напиток с мятой'],['disk-14-005','Напиток и десерт в кофейне'],['cafe-27-020','Чай и пряности']];
 const picture=pictures[e.detail]; if(picture)change(...picture)
});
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
 if(!t)return;
 const fragment=t.content.cloneNode(true),host=t.parentElement;
 const photo=fragment.querySelector('img');
 if(photo)photo.loading='eager';
 t.replaceWith(fragment);
 if(photo&&host.matches('.mg-slide')){
  // The navigation uses this same small file. Keep it behind the large image
  // while async decoding completes, including when jumping from the header.
  const mini=photo.src.replace(/[^/]+$/,name=>'mini-'+name);
  host.style.backgroundImage='url("'+mini+'")';
  host.style.backgroundSize='cover';
  host.style.backgroundPosition=getComputedStyle(photo).objectPosition;
 }
}
function near(el,load){
 if(!('IntersectionObserver' in window)){load();return;}
 const observer=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();}
 },{rootMargin:'320px'});
 observer.observe(el);
}
const slides=all('.mg-slide');
near($('.mg-gallery'),()=>{mount($('template',slides[0]));root.dataset.nxNear=1;root.dispatchEvent(new Event('nx:near'))});
near($('.mg-map'),()=>{
 mount($('.mg-city template'));
 all('.mg-map [data-address]').forEach(loadPlace);
});
let index=0,spin=0;
if(page==='event'){
 const responsiveShot=(img,file)=>{
  if(!file.startsWith('g15-'))return;
  img.sizes='(max-width:680px) 100vw, 1180px';
  img.srcset=new URL(file.replace('.webp','-sm.webp'),assets).href+' 960w, '+new URL(file,assets).href+' 1800w';
 };
 const sets={"dynamo": [["room-17-000.webp", "Камин и красные кресла в гостиной Гриффиндора в Доме Гарри", "firebox", "Зажечь камин", "Гостиная Гриффиндора", "У камина каждый пройдёт распределение по факультетам."], ["r5-event-wands.webp", "Первые чары. Соберите друзей за одним столом и попробуйте заклинание вместе.", "wands", "Взмахнуть палочками", "Первые чары", "Занятие за общим столом входит в программы с мастер-классом."], ["disk-hall3738.webp", "Тайное послание. В синей гостиной команда ищет ответ в записке.", "letter", "Проявить строчки", "Тайное послание", "В синей гостиной Дома Гарри команда разбирает записку."], ["g15-17-044.webp", "Длинный стол и подвесные свечи в гостиной Пуффендуя", "floatlights", "Зажечь свечи", "Гостиная Пуффендуя", "За длинным столом хватит места для друзей и праздничного торта."]], "museum": [["m22-hall.webp", "Резной шахматный стол в зале с колоннами", "chesslight", "Подсветить шахматы", "За шахматной доской", "С какой фигуры начнёте партию?"], ["m22-portraits.webp", "Сундук под галереей портретов", "redchest", "Найти сундук", "Секрет под портретами", "За сундуком следит целая стена портретов."], ["m22-botany.webp", "Растения и свечи у камина", "botanics", "Зажечь свечи", "У камина", "Среди горшков на столе прячутся мандрагоры."], ["m22-shelf.webp", "Фонарь и растения на полке траволога", "plantlamp", "Зажечь фонарь", "На полке траволога", "Зажгите фонарь и найдите горшочек с надписью Moly."]], "slytherin": [["r11-greens.webp", "Зелёные диваны под гобеленом в Подземелье", "green", "Зажечь огни", "У гобелена", "Присмотритесь к гобелену над диваном. Видите единорога?"], ["r11-vault.webp", "Каменный кабинет с полками и столом для опытов", "stone", "Зажечь огни", "За каменной аркой", "Отыщите знамя со змеёй над столом для опытов."], ["r11-study.webp", "Круглый стол с письменными принадлежностями у стены писем", "wish", "Загадать желание", "За круглым столом", "Решите, кому вы отправите первое волшебное письмо."], ["r11-wall.webp", "Рисунки рам и зеркала на стене Подземелья", "mirror", "Поймать отражение", "Секрет зеркала", "Присмотритесь к рисункам на стене. Какой из них похож на зеркало?"]]}, panels=all('button[data-album]'),album=$('.mg-gallery');
 let active='dynamo',desired=active,token=0;
 function preview(key){
  desired=key;
  const id=++token;
  if(!root.dataset.nxNear||active===desired)return;
  const records=sets[key],main=new Image();
  responsiveShot(main,records[0][0]);main.src=new URL(records[0][0],assets).href;
  main.decode().then(()=>{
   if(id!==token)return;
   spin++; active=key;
   slides.forEach((s,i)=>{
    const [file,alt,fx,action,label,copy]=records[i];
    const t=$('template',s),old=$('img',s);
    const fresh=document.createElement('template');
    const pic=document.createElement('img');pic.alt=alt;pic.decoding='async';pic.loading='lazy';
    fresh.content.append(pic);responsiveShot(pic,file);pic.setAttribute('src',new URL(file,assets).href);
    if(t||old)(t||old).replaceWith(fresh);else s.prepend(fresh);
    s.dataset.fx=fx;s.dataset.action=action;
    $('h3',s).textContent=label;$('p',s).textContent=copy;
   });

   panels.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.album===key)));
   album.dataset.venue=key;
   frame.dispatchEvent(new Event('nx:images'));
   turn(-index);
  }).catch(()=>{if(id===token){const info=$('.v-status');info.hidden=false;$('span',info).textContent='Не удалось загрузить фото. Выберите площадку ещё раз.'}});
 }
 const sync=()=>preview($('[data-spot][aria-pressed=true]').dataset.spot);
 root.addEventListener('nx:near',sync);
 panels.forEach(b=>b.onclick=()=>{preview(b.dataset.album)});
 new MutationObserver(sync).observe($('.mg-venues'),{attributes:true,subtree:true,attributeFilter:['aria-pressed']});
 album.dataset.venue=active;
}

async function turn(dir){
 const next=(index+dir+slides.length)%slides.length, token=++spin;
 mount($('template',slides[next]));const img=$('img',slides[next]);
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
const sorting=$('[data-sorting]');
if(sorting)sorting.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const shot=slides.findIndex(s=>s.dataset.fx==='throne');
 if(shot>=0)turn(shot-index);
});
const frame=$('.mg-frame');let x,y;
frame.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY;},{passive:true});
frame.addEventListener('touchend',e=>{let dx=x-e.changedTouches[0].clientX,dy=y-e.changedTouches[0].clientY;if(Math.abs(dx)>55&&Math.abs(dy)<Math.abs(dx)*.65)turn(Math.sign(dx));},{passive:true});
frame.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();turn(e.key==='ArrowRight'?1:-1);}});
let message='';
const rub=n=>n.toLocaleString('ru-RU').replace(/\s/g,'\u00a0')+'\u00a0₽';
const field=$('#mg-count');
function rangeHint(element,area,caption){
 const hint=document.createElement('p');
 hint.className='r12-range';hint.hidden=true;hint.id=element.id+'-hint';
 hint.setAttribute('role','status');
 area.after(hint);
 element.setAttribute('aria-describedby',hint.id);
 return function(){
  const valid=!!element.value&&element.validity.valid;
  hint.hidden=valid;
  hint.textContent=valid?'':caption;
  if(valid)element.removeAttribute('aria-invalid');else element.setAttribute('aria-invalid','true');
  return valid;
 };
}
function counter(refresh){
 if(page==='kvest'){
  const group=$('.q10-games'), minus=$('[data-step="-1"]'), plus=$('[data-step="1"]');
  const valid=rangeHint(field,field.closest('.mg-row'),'Укажите от 2 до 12 игроков. Для класса есть отдельная программа.');
  const sync=()=>{
   const ok=valid();
   group.hidden=!ok;
   minus.disabled=ok&&+field.value===+field.min;
   plus.disabled=ok&&+field.value===+field.max;
   if(ok)refresh();
  };
  field.addEventListener('input',sync);
  field.addEventListener('change',sync);
  on('[data-step]',b=>{
   const n=field.valueAsNumber;
   field.value=!Number.isFinite(n)||n<+field.min?+field.min:n>+field.max?+field.max:Math.round(n)+Number(b.dataset.step);
   sync();
  });
  sync();
  return;
 }
 const patch=v=>{field.value=Math.min(+field.max,Math.max(+field.min,Math.round(v||0)));refresh()};
 on('[data-step]',b=>patch(+field.value+Number(b.dataset.step)));
 field.addEventListener('input',()=>{if(field.value&&field.validity.valid)refresh()});
 field.addEventListener('change',()=>patch(+field.value));
 field.addEventListener('blur',()=>patch(+field.value));
}
const allowed=['dynamo','museum','slytherin'],venue=query.get('venue');
if(page==='event'){
 const prices=JSON.parse($('#mg-fees').textContent);
 const places={dynamo:['Дом Гарри','disk-banquet','Праздничный стол в Доме Гарри'],museum:['Музей Гарри Поттера','m22-throne','Золотой трон и гербы факультетов в музее'],slytherin:['Подземелье Слизерин','slytherin-1','Подземелье Слизерин']};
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
   el.dataset.amount=total(a)??'';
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
  box.innerHTML='<b><span class="v-picked">'+title+'</span> <span class="p16-total">'+text+'</span></b><p>'+a.includes+'</p><p>'+terms+a.note+'</p>'+(!grad&&n>a.base?'<p class="c7-limit">Предварительная сумма с доплатой. Менеджер подтвердит, поместятся ли все гости, и проверит дату.</p>':'')+(showPick?'<label>Шоу на выбор <select id="mg-show"><option>Фокусы</option><option>Тесла</option><option>Крио</option></select></label>':'');
  if(showPick){
   $('#mg-show').value=show;
   $('#mg-show').onchange=e=>{show=e.target.value;message=summary();};
  }
  function summary(){return title+'. '+(grad?'Выпускной, участников с сопровождающими: ':'День рождения, детей: ')+n+'. '+(grad?'':date+'. ')+text+'.'+(!grad&&n>a.base?' Подтвердите, пожалуйста, вместимость площадки.':'')+(showPick?' Шоу «'+show+'».':'');}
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
  const small=place==='dynamo'?'disk-banquet-sm':place==='museum'?file+'-sm':file+'-tile';
  change(matchMedia('(max-width:760px)').matches?small:file,places[place][2]);
 }
 matchMedia('(max-width:760px)').addEventListener('change',partyPhoto);
}
if(page==='kvest'){
 let where=venue==='dynamo'||venue==='slytherin'?venue:'all';
 const list=all('[data-game]');
 function reveal(el){
  const k=el.dataset.loc;
  city(k);all('.mg-quests>.mg-sheet>.mg-more,.mg-faq>.mg-more').forEach(a=>a.href=partyRoute(k));
 }
 function filter(){
  pressed('where',where);
  $('.q10-filters .r-link').hidden=$('#mg-age').value==='0';
  if(!field.value||!field.validity.valid)return;
  const n=+field.value;
  const matches=list.filter(el=>{
   const d=el.dataset;
   el.hidden=(where!=='all'&&d.loc!==where)||(+$('#mg-age').value!==99&&+d.age>+$('#mg-age').value)||+d.limit<n;
   const sums=d.sums.split(',');
   const extraPlayers = Math.max(0, n - Number(d.base));
   const explanation = $('.mg-fine',el);
   if(explanation) explanation.textContent=extraPlayers
     ? 'В сумму уже входит доплата за дополнительных игроков ('+extraPlayers+' × '+rub(800)+').'
     : 'В цену входят до '+d.base+' игроков. Каждый следующий участник стоит '+rub(800)+'.';
   let min=$('.w-min',el);if(!min){min=document.createElement('span');min.className='w-min';$('summary',el).append(min);}
   const slot=+$('#r8-slot').value;
   min.textContent=rub(+sums[slot]+Math.max(n-d.base,0)*800);
   all('.mg-cost b',el).forEach((b,i)=>[b,b.previousElementSibling].forEach(t=>t.classList.toggle('r8-hot',i===slot)));
   all('.mg-cost b',el).forEach((b,i)=>b.textContent=rub(+sums[i]+Math.max(n-d.base,0)*800));
   return !el.hidden;
  });
  list.forEach(x=>{if(x.hidden)$('details',x).open=false});
  const active=matches.find(x=>$('details',x).open)||matches[0];
  
  const endings=['игр','игра','игры','игры','игры','игр'];
  $('#mg-results').textContent=active?matches.length+' '+endings[matches.length]+' · до 60 минут':($('#mg-age').value==='0'?'Наши квесты имеют возрастное ограничение 6+.':n>10?'Для такой команды проверьте игры в Доме Гарри или программу для класса.':'Попробуйте другую площадку или измените число игроков.');
  $('.mg-quests').classList.toggle('v-empty',!active);
  $('[data-recover]').hidden=!!active||where==='all'||$('#mg-age').value==='0';$('#r8-young').hidden=$('#mg-age').value!=='0';
  if(active)reveal(active);
  else {
   all('.mg-quests>.mg-sheet>.mg-more,.mg-faq>.mg-more').forEach(a=>a.href=where==='all'?root.dataset.event+'#mg-pick':partyRoute(where));
   if(where!=='all')city(where);
  }
 }
 on('[data-where]',b=>{where=b.dataset.where;filter()});
 on('[data-recover]',()=>{where='all';filter();$('[data-where=all]').focus({preventScroll:true})});
 $('#r8-slot').onchange=filter; $('#mg-age').onchange=filter;counter(filter);filter();
 list.forEach(el=>{
  const more=$('details',el);
  $('button[data-request]',el).addEventListener('click',()=>reveal(el));
  more.addEventListener('toggle',()=>{
   if(more.open&&!el.hidden){
    list.forEach(x=>{if(x!==el)$('details',x).open=false});
    reveal(el);
   }
  });
 });
}
all('.mg-rates details,.mg-taste details').forEach(el=>el.addEventListener('toggle',()=>{
 if(!el.open)return;
 all('details',el.parentElement).forEach(x=>{if(x!==el)x.open=false;});
 if(el.closest('.mg-rates') && !matchMedia('(max-width:760px)').matches){
  const options=page==='museum'?[['m22-hall','Шахматы в зале с колоннами'],['m22-hat','Шляпа на спинке трона'],['m22-workshop','Резной кубок и шахматы']]:[['loc-19-076','Кабинет зельеварения'],['loc-19-061','Зелёная гостиная'],['disk-19-090','На столе мастера']];
  change(...options[all('details',el.parentElement).indexOf(el)]);
 }
 if(el.dataset.taste==='cafe-05-008'&&!$('.nx-dessert',el)){
  const plate=document.createElement('figure');plate.className='mg-arch nx-dessert';
  const picture=new Image();picture.decoding='async';picture.loading='lazy';
  picture.alt='Кекс с золотыми крыльями из кофейни';picture.src=new URL('cafe-05-008.webp',assets).href;
  plate.append(picture);$('summary',el).after(plate);
 }
}));
on('[data-request]',b=>{
 let value=message;
 if(b.dataset.request){
  const game=b.closest('[data-game]');
  value=b.dataset.request==='Тайна домика эльфов'?'Квест для класса «Тайна домика эльфов». Дом Гарри. От 6 лет. Участников: '+$('#r-kids').value+'. Предварительная сумма: '+$('.r-class-price output').textContent+'. Хочу уточнить дату и условия для группы.':game?'Квест «'+b.dataset.request+'». '+(game.dataset.loc==='dynamo'?'Дом Гарри':'Подземелье')+'. Игроков: '+field.value+'.':(page==='museum'?'Музей Гарри Поттера':'Подземелье Слизерин')+'. '+b.dataset.request+'.';
 }
 $('.mg-summary').textContent='Здравствуйте! Подскажите, пожалуйста, свободные даты и итоговую стоимость.\n\n'+value;
 $('#mg-request [role=status]').textContent='';
 $('#mg-request').showModal();
});
on('[data-copy]',async()=>{
 if(page==='event' && root.hasAttribute('data-contact-ready'))return;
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
  const img=media[i].cloneNode();img.removeAttribute('srcset');img.src=media[i].src.replace(/[^/]+$/,n=>'mini-'+n);img.alt='';img.loading='eager';img.decoding='async';img.draggable=false;
  const span=document.createElement('span');span.textContent=title(i);
  b.replaceChildren(img,span);
 });
 if('IntersectionObserver' in window){
  const watcher=new IntersectionObserver(rows=>{
   if(rows.some(r=>r.isIntersecting)){watcher.disconnect();mountTiles()}
  },{rootMargin:'320px'});
  watcher.observe(frame);
 }else mountTiles();
 frame.addEventListener('nx:images',()=>{
   tiles.forEach((b,i)=>{media[i]=q('img',slides[i])||q('img',q('template',slides[i]).content);const label=title(i);b.setAttribute('aria-label',label);q('span',b).textContent=label;
    const t=q('img',b);if(t)t.src=media[i].src.replace(/[^/]+$/,n=>'mini-'+n)
   })
 });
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
 // Keep the animated inlay parallel to the responsive gallery outline.
 const ns='http://www.w3.org/2000/svg';
 const trim=document.createElementNS(ns,'svg'), wire=document.createElementNS(ns,'path');
 trim.setAttribute('class','v-filigree');
 trim.setAttribute('aria-hidden','true');
 wire.setAttribute('pathLength','1');
 trim.append(wire);
 frame.append(trim);
 function traceFrame(){
  const w=frame.clientWidth,h=frame.clientHeight;
  if(!w||!h)return;
  const css=getComputedStyle(frame);
  const gap=Math.min(11,Math.max(7,Math.round(w*.02)));
  const right=w-gap,bottom=h-gap;
  function inset(value,size){
   const radius=parseFloat(value)*(value.endsWith('%')?size/100:1);
   return radius>0?Math.max(2,radius-gap):0;
  }
  function corner(name){
   const [x,y=x]=css[name].split(' ');
   return [inset(x,w),inset(y,h)];
  }
  const [a,b]=corner('borderTopLeftRadius'), [c,d]=corner('borderTopRightRadius');
  const [e,f]=corner('borderBottomRightRadius'), [g,j]=corner('borderBottomLeftRadius');
  const cut=parseFloat(css.getPropertyValue('--gallery-cut'));
  let path;
  if(cut){
   // The two bevels are at 45 degrees. Offset them by the same normal distance.
   const edge=cut+(Math.SQRT2-1)*gap;
   path='M'+w/2+' '+gap+' H'+edge+' L'+gap+' '+edge+' V'+bottom+' H'+w/2+
        ' M'+w/2+' '+gap+' H'+right+' V'+(h-edge)+' L'+(w-edge)+' '+bottom+' H'+w/2;
  }else{
   const arc=(rx,ry,dir,x,y)=>rx&&ry?' A'+rx+' '+ry+' 0 0 '+dir+' '+x+' '+y:' L'+x+' '+y;
   path='M'+w/2+' '+gap+' H'+(gap+a)+arc(a,b,0,gap,gap+b)+
        ' V'+(bottom-j)+arc(g,j,0,gap+g,bottom)+' H'+w/2+
        ' M'+w/2+' '+gap+' H'+(right-c)+arc(c,d,1,right,gap+d)+
        ' V'+(bottom-f)+arc(e,f,1,right-e,bottom)+' H'+w/2;
  }
  trim.setAttribute('viewBox','0 0 '+w+' '+h);
  wire.setAttribute('d',path);
 }
 traceFrame();
 if('ResizeObserver' in window)new ResizeObserver(traceFrame).observe(frame);
 else window.addEventListener('resize',traceFrame);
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
 const hit=q('.mg-arch')||q('.q10-photo');
 const seal= document.createElement('span');seal.className='v-seal';seal.setAttribute('aria-hidden','true');
 seal.innerHTML='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="39" stroke-dasharray="1 5"/><path d="M50 3Q53 47 97 50Q53 53 50 97Q47 53 3 50Q47 47 50 3ZM22 22L78 78M22 78L78 22"/></svg>';
 hit?.append(seal);
 let cycle=0;
 const flash=()=>{
  seal.classList.remove('v-lit');cancelAnimationFrame(cycle);
  cycle=requestAnimationFrame(()=>{cycle=requestAnimationFrame(()=>seal.classList.add('v-lit'))});
 };
 root.addEventListener('click',e=>{
  if(e.target.closest('[data-game] summary'))e.target.closest('[data-game]').querySelector('.q10-photo')?.append(seal);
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
  const glyph=(burst?j%5===0:!j&&glide>=82)&&y>innerHeight*.28;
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
 if(!target.closest('.mg-hero,.mg-frame,.mg-arch,.v-view,.x-still,.vn-photo,.r5-view,.q10-photo')||target.closest('.mg-intro,.mg-rim,figcaption,.mg-head,button,a')){
  if(pending)reset();
  return null;
 }
 // Keep the wand on photos, off the price list, menu, map and calculator.
 if(target.closest('.mg-sheet,.mg-rates,.mg-venues,.p6-controls,.mg-map,.mg-faq,#r-class,.r8-paper,.r8-find,.tm-group')){
  if(pending)reset();
  return null;
 }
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
window.addEventListener('scroll',()=>{if(pending)reset()},{passive:true});
window.addEventListener('resize',reset,{passive:true});
document.addEventListener('visibilitychange',reset);

if(page==='cafe'){
 const tea=document.createElement('div');tea.className='sp-drinks';
 const pot='<g class="sp-pot"><path fill="url(#sp-copper)" d="M37 50Q39 34 68 34Q99 35 103 61Q102 85 77 86H58Q34 85 37 50ZM102 63Q118 54 125 36L138 37Q120 68 98 77M45 41Q7 17 19 56Q25 70 40 65L40 58Q18 57 25 42Q30 38 41 50"/><path d="M40 46L98 48M41 69Q63 77 101 69M47 36Q68 18 88 36M43 40H93"/><circle cx="68" cy="25" r="4"/><path d="M47 55Q66 42 93 55Q78 69 70 54Q72 44 82 56"/></g>';
 const coffee='<g class="sp-pot"><path fill="url(#sp-copper)" d="M52 30H119L103 51L108 85H50L60 51ZM52 32L43 22H30L26 61L35 60L39 32L59 48"/><path d="M60 50L60 31L80 26L91 32L90 49M60 52H102M65 55L60 82M91 55L97 83M47 28L78 16L110 28Z"/><circle cx="78" cy="14" r="4"/></g>';
 const steam='<g class="sp-wisps"><path pathLength="1" d="M168 92C189 76 147 65 173 45"/><path pathLength="1" d="M182 90C202 66 161 61 189 32"/></g>';
 const cup='<g><path fill="#35202a" d="M132 100Q135 143 160 145H192Q217 142 218 100ZM218 106Q247 96 233 116Q224 124 211 125"/><ellipse cx="175" cy="100" rx="43" ry="6" fill="#21131a"/><ellipse class="sp-pool" cx="175" cy="100" rx="37" ry="4" fill="currentColor"/><path d="M119 145Q177 161 235 145M113 145H243M144 120Q176 131 206 120M149 130Q178 142 200 130"/><path d="M175 110L179 120L187 124L178 128L175 138L172 128L163 124L172 120Z"/></g>';
 tea.innerHTML='<svg aria-hidden="true" viewBox="0 0 300 170" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="sp-copper"><stop stop-color="#542e20"/><stop offset=".4" stop-color="#bc7942"/><stop offset=".7" stop-color="#74402a"/><stop offset="1" stop-color="#261c23"/></linearGradient></defs>'+cup+steam+'<g class="sp-pouring"></g></svg>';
 const finder=q('.r8-find');
 const label=q('label',finder);
 const heading=document.createElement('header');
 heading.className='dg-drink-heading';
 finder.prepend(heading);heading.append(label,tea);
 tea.setAttribute('aria-hidden','true');
 const brew=i=>{
  tea.dataset.brew=i?'tea':'coffee';
  q('.sp-drinks .sp-pouring').innerHTML=(i?pot:coffee)+'<path class="sp-stream" pathLength="1" d="'+(i?'M139 60Q155 70 170 100':'M121 49Q149 63 170 100')+'"/>';
 };
 brew(0);
 finder.addEventListener('dg:drink',event=>{
  const term=event.detail;
  if(term==='кофе'||term==='чай')brew(term==='чай');
 });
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
  const scenes=[["m22-throne", "Золотой трон"], ["m22-potions", "У котла с зельем"], ["m22-divination", "Хрустальный шар"], ["disk-18-048", "Платформа 9¾"]];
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
  const send=q('#r-class [data-request]');
  const checkKids=rangeHintLocal(input,q('.r-class-price'));
  function rangeHintLocal(el,area){
   const hint=document.createElement('p');
   hint.className='r12-range';hint.hidden=true;hint.id=el.id+'-hint';hint.setAttribute('role','status');
   area.after(hint);el.setAttribute('aria-describedby',hint.id);
   return ()=>{
    const valid=!!el.value&&el.validity.valid;
    hint.hidden=valid;hint.textContent=valid?'':'Для этого квеста нужно от 20 до 30 участников.';
    if(valid)el.removeAttribute('aria-invalid');else el.setAttribute('aria-invalid','true');
    return valid;
   };
  }
  function price(){
   const n=input.valueAsNumber;
   send.disabled=!checkKids();
   if(send.disabled){down.disabled=up.disabled=false;label.textContent='';return;}
   down.disabled=n===20;up.disabled=n===30;
   label.textContent=(17900+(n-20)*800).toLocaleString('ru-RU')+' ₽';
   animate(label,[{transform:'translateY(3px)',opacity:.7},{transform:'translateY(0)',opacity:1}],190);
  }
  input.addEventListener('input',()=>price(false));
  input.addEventListener('blur',()=>price(true));
  input.addEventListener('keydown',e=>{if(e.key==='Enter')price(true)});
  qa('[data-pupils]').forEach(b=>b.onclick=()=>{const n=input.valueAsNumber; input.value=!Number.isFinite(n)||n<20?20:n>30?30:Math.round(n)+Number(b.dataset.pupils);price()});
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
   r.dispatchEvent(new CustomEvent('nx:flavor',{detail:i}));
   current=qa('li',groups[group])[num];
   const name=q('strong',current).textContent;
   const price=q('b',current)||q('.tm-vol',groups[group]);
   const amount=price.children.length ? [...price.children].map(el=>el.textContent.trim()).join(' / ') : price.textContent;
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
    q('.p6-heading').textContent = 'Программы · ' + spots.find(b => b.dataset.spot === current).dataset.placeName;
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
 root.querySelectorAll('[data-game] details').forEach(game=>game.addEventListener('toggle',()=>{
  if(game.open&&!calm()){
   root.querySelector('.r-north')?.animate([{rotate:'-65deg'},{rotate:'14deg'},{rotate:'0deg'}],{duration:750,easing:'ease-out'});
  }
 }));
})();

;
(() => {
 'use strict';
 const root = document.getElementById('mg5');
 if (!root || root.dataset.choice7) return;
 root.dataset.choice7 = '1';
 const header = root.querySelector('.mg-head');
 function anchorOffset() {
   const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
   root.style.setProperty('--c7-offset', Math.max(0, Math.ceil(header?.getBoundingClientRect().height || 70) + 6 - offset) + 'px');
 }
 anchorOffset();
 if (header && 'ResizeObserver' in window) new ResizeObserver(anchorOffset).observe(header);
 else window.addEventListener('resize',anchorOffset,{passive:true});
 const request = root.querySelector('#mg-request .mg-summary');
 if (!request) return;
 root.querySelectorAll('#mg-pick [data-request]').forEach(button => {
   button.addEventListener('click', () => {
     if (!request.closest('dialog[open]')) return;
     const game = button.closest('[data-game]');
     if (game) {
       const age = root.querySelector('#mg-age');
       if (age && age.value !== '99') request.textContent += ' Младшему игроку '+age.selectedOptions[0].textContent.trim().toLowerCase()+'.';
     }
   });
 });
})();

;
/* A short, one-shot choreography, measured on the source photographs. */
;(()=>{
const app=document.querySelector('#mg5');
if(!app||app.dataset.fxo)return;
app.dataset.fxo='1';
const page=app.dataset.page,reduce=matchMedia('(prefers-reduced-motion: reduce)');
const captions={event:'Загадать желание',museum:'Зажечь гербы',slytherin:'Создать зелье',cafe:'Наколдовать сливочное пиво',kvest:'Найти подсказку',portal:'Заглянуть в шар',platform:'Зажечь фонарь',potion:'Сварить зелье'};
app.querySelector('.fx-grad')?.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();app.querySelector('[data-occasion=graduation]').click();
 const pick=app.querySelector('#mg-pick');pick.focus({preventScroll:true});pick.scrollIntoView({block:'start',behavior:app.classList.contains('mg-still')?'instant':'smooth'})
});
const {sin,cos,PI,exp,sqrt,min,max,pow}=Math,tau=2*PI;
const clamp=n=>min(1,max(0,n)),ease=n=>n*n*(3-2*n),hash=n=>((sin(n*347.41+4)*20059.113)%1+1)%1;
const amber='#ffac44',ice='#6ee2ff',jade='#39ffc2',pearl='#fffbd6',gold='#ffdc87',pink='#ff936a';
const sprites={};
function bulb(hue){
 if(!sprites[hue]){
  const el=document.createElement('canvas');el.width=el.height=120;
  const c=el.getContext('2d'),g=c.createRadialGradient(60,60,0,60,60,60);
  for(const [x,a] of [[0,'ff'],[.11,'c0'],[.28,'64'],[.55,'22'],[1,'00']])g.addColorStop(x,hue+a);
  c.fillStyle=g;c.fillRect(0,0,120,120);sprites[hue]=el;
 }
 return sprites[hue];
}
function draw(c,box,scene,t){
 const {w,h,x,y,iw,ih}=box,U=max(.7,min(1.42,min(w,h)/460)),p=(u,v)=>[x+iw*u,y+ih*v],
 lin=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],
 plus=([a,b],u,v)=>[a+u*U,b+v*U],progress=(s,d)=>clamp((t-s)/d),life=clamp(t*3)*clamp((6.3-t)*1.25);
 c.clearRect(0,0,w,h);c.lineCap='round';c.lineJoin='round';c.globalCompositeOperation='lighter';
 function glow([a,b],r,color=amber,opacity=.8,sy=1){
  r*=U;if(r<.1)return;c.globalAlpha=clamp(opacity)*life;c.drawImage(bulb(color),a-r,b-r*sy,2*r,2*r*sy)
 }
 function line(points,color,alpha,size=1,fill=false){
  if(points.length<2||alpha<=0)return;
  c.globalAlpha=life*clamp(alpha);c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);
  if(fill){c.fillStyle=color;c.fill()}else{c.lineWidth=size*U;c.strokeStyle=color;c.stroke()}
 }
 function arc(pt,r,color=pearl,alpha=.7,begin=0,end=tau,ratio=1,angle=0){
  if(r<=0||end<=begin)return;
  c.globalAlpha=clamp(alpha)*life;c.strokeStyle=color;c.lineWidth=.85*U;
  c.beginPath();c.ellipse(...pt,r*U,r*U*ratio,angle,begin,end);c.stroke()
 }
 function star(a,r,hue=gold,alpha=1,rot=0){
  if(alpha<=0||r<.2)return;
  glow(a,r*2.7,hue,alpha*.6);let v=[];
  for(let i=0;i<8;i++){const f=i*PI/4+rot,l=r*(i%2?.13:i%4?.7:1);v.push(plus(a,cos(f)*l,sin(f)*l))}
  line(v,pearl,alpha,1,true)
 }
 function curl(a,b,h1,h2){
  return u=>lin(lin(lin(a,h1,u),lin(h1,h2,u),u),lin(lin(h1,h2,u),lin(h2,b,u),u),u)
 }
 function path(fn,a,b,n=48){
  const vertices=[];for(let i=0;i<=n;i++)vertices.push(fn(a+(b-a)*i/n));return vertices
 }
 function trail(fn,f,hue=gold,len=.3,scale=1){
  if(f<=0||f>1+len)return;
  for(let k=0;k<8;k++){
   let l=f-len*(k+1)/8,r=f-len*k/8;if(r<0||l>=1)continue;
   const seg=path(fn,max(0,l),min(1,r),7),a=1-k/8;
   line(seg,hue,.105*a,8*scale);line(seg,hue,.8*a,1.9*a*scale);line(seg,pearl,.92*a,.65*scale)
  }
  for(let j=0;j<38;j++){
   const k=hash(j),z=f-len*k;if(z<0||z>=1)continue;
   const pt=plus(fn(z),sin(j*3.1)*12*k,cos(j*7.6)*k*16+k*k*7);
   glow(pt,(1.6+hash(j+1)*3.1)*scale,hue,1.4-k)
  }
  if(f<1){star(fn(f),11*scale,hue,1,1.7*t);glow(fn(f),34*scale,hue,.75)}
 }
 function cascade(list,hue=amber,delay=.3){
  list.forEach(([u,v],i)=>{
   const age=t-.25-i*delay,a=p(u,v),r=clamp(age*4)*(1-.32*clamp(age-1));
   if(!r)return;
   glow(a,49+5*sin(age*4),hue,r*.83);glow(a,88,hue,r*.22);
   star(a,6+10*exp(-age*1.6)+2*sin(t*4+i),hue,r,t*.28+i);
  })
 }
 function particles(a,count,hue,height,radius,start=0){
  for(let j=0;j<count;j++){
   const age=((t-start)/(2+hash(j)) + hash(j+9))%1;
   if(t<start||age<0)continue;
   const s=sin(age*PI),pt=plus(a,(hash(j+10)-.5)*radius+sin(age*5+j)*8,-height*age);
   if(j%6)glow(pt,1.6+hash(j)*3,hue,s);else star(pt,(2+hash(j)*4)*s,hue,s,t*.65+j)
  }
 }
 function smoke(a,hue,scale=1){
  for(let j=0;j<6;j++){
   const f=(t*.36+j/6)%1;
   const fn=z=>plus(a,(sin(8*z-t+j*.82)*z*32+7*cos(j))*scale,-142*scale*z);
   for(let l=0;l<11;l++){
    const u=f-l*.033;if(u<=0)continue;
    glow(fn(u),(14+22*u)*scale,hue,.09*sin(PI*u),1.25);
   }
   line(path(fn,max(0,f-.24),f,20),pearl,.22*sin(f*PI),scale)
  }
 }
 function boil(a,hue){
  glow(a,116,hue,.66+.17*sin(5*t),.4);smoke(a,hue,1.22);
  for(let i=0;i<20;i++){
   const z=(hash(i)+t*(.24+hash(i+1)*.19))%1;
   const r=(2+hash(i)*6)*sin(PI*z),b=plus(a,75*(hash(i+3)-.5)+sin(z*7+i)*16,-z*116);
   arc(b,r,hue,.63*sin(PI*z));glow(b,r*2,hue,.3);arc(b,r*.68,pearl,.84,3.8,5.1)
  }
  for(let j=0;j<3;j++)arc(a,50+j*8,hue,.77,t*2+j*2,t*2+2+j*2,.21,-.055)
 }
 function catherine(a,start,radius,color){
  let z=(t-start)/1.8;if(z<0||z>=1)return;
  glow(a,radius,color,.74*exp(-7*z));
  for(let n=0;n<34;n++){
   const angle=n*2.4,r=radius*(.54+.46*hash(n)),f=u=>plus(a,cos(angle)*r*(1-exp(-4*u)),sin(angle)*r*(1-exp(-4*u))+39*u*u);
   line(path(f,max(0,z-.17),z,6),n%3?color:pearl,.7*(1-z),.92);glow(f(z),4.4,color,1-z)
  }
 }
 function dial(a,z){
  const r=min(55,w*.092)*ease(clamp(z*1.8));
  if(!r)return;
  glow(a,r*1.84,amber,.44);
  for(let j=0;j<3;j++)arc(a,r*(1-.09*j),j===1?amber:gold,j===1?.4:.8,-1.7+j,-1.7+j+tau*clamp(z));
  for(let i=0;i<32;i++){
   const d=i*PI/16-1.11+.42*exp(-z*3),pt=k=>plus(a,cos(d)*r*k,sin(d)*r*k);
   if(i%4===0){
    const l=i%8?.51:.82;
    for(const s of [-1,1])line([a,pt(l),plus(a,cos(d+s*.8)*r*.19,sin(d+s*.8)*r*.19)],s===1?gold:pearl,s===1?.8:.26,1,true)
   }else line([pt(.84),pt(i%2?.91:.94)],gold,.68,1)
  }
  star(a,7,pearl,1,t)
 }
 function broom(a,angle,scale){
  c.save();c.translate(...a);c.scale(scale,scale);c.rotate(angle);
  const local=(u,v)=>[u*U,v*U];
  c.globalCompositeOperation='source-over';
  const handle=path(curl(local(-13,0),local(41,-6),local(7,-8),local(29,0)),0,1,18);
  line(handle,'#362117',1,5);line(handle,'#b87832',1,3);line(handle.map(([i,j])=>[i,j-U]),'#ffe5a0',1,1);
  line([local(-46,-7),local(-19,-8),local(-8,-2),local(-18,8),local(-45,11),local(-38,1)],'#6a3419',1,1,true);
  for(let j=-5;j<=5;j++){
   const u=local(-44-hash(j)*6,j*2.18+3);
   line(path(curl(u,local(-10,j*.48),local(-34,j*1.2+1),local(-21,j*2.2)),0,1,14),j%3?'#ffc365':'#ffebc4',.85,1.25)
  }
  for(let i=0;i<3;i++)line([local(-17+i*2,-6+i),local(-16+i*2,5-i)],gold,1,1.6);
  c.restore();star(plus(a,cos(angle)*38*scale,sin(angle)*38*scale),5,gold,.9,t)
 }
 function flight(){
  for(let i=0;i<3;i++){
   const n=(t-.15-i*.48)/4.38;
   const fn=v=>[w*(1.15-1.38*v),h*(.34+sin(v*tau+.3)*.116+i*.061-.115*v)];
   trail(fn,n,gold,.32,.72);
   if(n<0||n>1)continue;
   const a=fn(n),b=fn(n+.008);
   broom(a,Math.atan2(b[1]-a[1],b[0]-a[0]),(.82+.53*sin(n*PI))*min(1,w/470))
  }
 }

 // A final gesture tied to the photograph. Reuses the capped scene loop.
 if(t>2.42){
  if(scene==='event'){
   // Foil curls fall either side of the cake, below the faces.
   for(let j=0;j<21;j++){
    const u=(t-2.85-hash(j+6)*.86)/2.75;
    if(u<0||u>1)continue;
    const spin=j+u*12,side=j%2?1:-1,z=sin(PI*u);
    const a=plus(p(.60,.50),side*(50+hash(j+3)*87+48*u)+17*sin(spin*.55),-33+114*u*u-64*sin(PI*u));
    const dx=4*cos(spin),dy=5*sin(spin*.76);
    line([plus(a,-dx,-dy),plus(a,dy*.4,-dx*.5),plus(a,dx,dy)],j%3===0?pink:gold,z*.88,1.3+hash(j));
   }
  }else if(scene==='kvest'){
   // A miniature key turns in the dial, then the teeth fold into a beam.
   const u=progress(3.65,2.25),a=sin(PI*u);
   if(a>0){
    const center=plus(p(.523,.762),0,-38),ang=-1.05+ease(u)*1.6;
    const at=(x,y)=>plus(center,x*cos(ang)-y*sin(ang),x*sin(ang)+y*cos(ang));
    const key=[[-13,0],[44,0],[44,11],[39,11],[39,5],[34,5],[34,11],[30,11],[30,0]];
    const ring=at(-22,0);
    arc(ring,9,gold,a);arc(ring,6,pearl,a*.7);line(key.map(d=>at(...d)),gold,a,2.1);
    star(at(44,0),7,pearl,a,ang);glow(center,24,ice,.55*a);
   }
  }else if(scene==='slytherin'||scene==='bubbles'){
   const center=scene==='slytherin'?p(.42,.84):p(.482,.61);
   for(let j=0;j<4;j++){
    const f=progress(2.62+j*.51,1.64);
    if(f>0&&f<1){
     const r=7+ease(f)*62;
     arc(center,r,j%2?ice:jade,.68*sin(f*PI),0,tau,.21,-.06);
     const a=f*tau+j;
     glow(plus(center,r*cos(a),r*.21*sin(a)),7,jade,.85*sin(f*PI));
    }
   }
  }else if(scene==='cafe'||scene==='tea'){
   const origin=scene==='cafe'?p(.431,.73):p(.473,.69),f=(t-3.18)/2.17;
   if(f>0&&f<1.38){
    for(let i of [-1,1]){
     const fn=u=>plus(origin,i*24*Math.pow(sin(PI*u),3)+sin(u*6+t)*3,-62+1.48*(13*cos(PI*u)+5*cos(2*PI*u)-2*cos(3*PI*u)+cos(4*PI*u))-10*f);
     line(path(fn,max(0,f-.74),min(1,f)),pearl,.53*clamp((1.38-f)*2.1),1.25);
     if(f<1)glow(fn(f),7,amber,.76);
    }
   }
  }else if(scene==='books'){
   const ramp=scene==='museum';
   for(let j=0;j<3;j++){
    const f=progress(2.72+j*.42,2.33);
    if(f<=0||f>=1)continue;
    const a=lin(ramp?p(.34,.78):p(.29,.64),ramp?p(.88,.31):p(.74,.26),ease(f));
    const mid=plus(a,-12*j,16*j-23*sin(PI*f)),angle=.46*sin(2*t+j)-.38;
    const at=(x,y)=>plus(mid,x*cos(angle)-y*sin(angle),x*sin(angle)+y*cos(angle));
    const tip=5*sin(9*t+j),fade=sin(PI*f);
    for(let side of [-1,1]){
      const corner=at(13*side,tip);
      line([at(0,0),at(side*6,-3),corner,at(13*side,tip-12),at(6*side,-15),at(0,-12),at(0,0)],gold,fade*.9,1.25);
      glow(corner,7,gold,fade*.64);
    }
   }
  }
 }

 switch(scene){
 case 'souvenir':{
  const cue=box.cue;
  if(cue==='comet'){
   const a=p(.434,.581),b=p(.71,.456);
   const sweep=curl(p(.025,.93),a,p(.28,.65),p(.08,.81));
   const phase=(t-.18)/2.8;
   trail(sweep,phase,ice,.65,.71);
   trail(u=>plus(sweep(u),4*sin(5*u),-9*sin(PI*u)),phase-.07,gold,.4,.46);
   const f=sin(PI*progress(2.93,2.77));
   glow(b,32,amber,.76*f);star(b,11*f,pearl,.98*f,t*.65);
   glow(a,20,ice,.72*f);particles(a,9,ice,35,22,2.84);
  }else if(cue==='elf'){
   const lock=p(.626,.835),light=p(.891,.085);
   trail(curl(light,lock,p(.562,.07),p(.46,.79)),(t-.23)/2.6,amber,.34,.81);
   const f=progress(2.48,1.14);
   glow(lock,55,gold,.76*f);star(lock,13*f,pearl,.91,t*.72);
   const rim=u=>p(.518+.178*cos(-PI*u),.419+.343*sin(-PI*u));
   trail(rim,(t-2.85)/2.21,gold,.41,.62);
   particles(lock,12,amber,68,31,2.75);
  }else if(cue==='scope'){
   const a=p(.403,.321);
   const f=sin(PI*progress(.13,5.4));
   glow(a,35,ice,.67*f);star(a,15*f,pearl,.9,t*.47);
   for(let i=0;i<5;i++){
    const u=(t*.265+i/5)%1;
    const pos=lin(a,p(.27,.018),u);
    star(plus(pos,sin(6*u+i)*9*u,0),4,ice,sin(PI*u),i+t*.45)
   }
  }else{
   const cool=box.name.startsWith('loc-19');
   const hue=cool?jade:gold,sz=min(1,min(w,h)/146);
   const points=cue.map(([a,b])=>p(a,b)).filter(([a,b])=>a>=1&&a<=w-1&&b>=1&&b<=h-1);
   points.forEach((v,i)=>{
    const step=3.63/max(1,points.length-1),age=t-i*step,f=sin(PI*clamp(age/2.57));
    if(i>0){
     const u=clamp((age+step-.22)/step),prev=points[i-1];
     const trace=q=>plus(lin(prev,v,q),0,-sz*13*sin(q*PI));
     if(u>0&&u<1)line(path(trace,max(0,u-.41),u,15),hue,.69*sin(u*PI),1.1);
    }
    if(f>0){glow(v,39*sz,hue,f*.76);star(v,11*sz*f,pearl,f,t*.51+i)}
   })
  }
  break
 }
 case 'portal':{
  const ball=p(.496,.55),radius=.052*ih/U;
  const orb=u=>plus(ball,radius*cos(tau*u-.32),radius*sin(tau*u-.32));
  const shine=sin(PI*progress(.08,5.94));
  glow(ball,radius*2.35,ice,.63*shine);
  trail(orb,(t-.28)/3.31,ice,.31,.52);
  arc(ball,radius,pearl,.48*shine,0,tau);
  for(let i=0;i<12;i++){
   const angle=i*2.4+t*.6,rad=radius*.79*sqrt(hash(i));
   const a=plus(ball,rad*cos(angle),rad*sin(angle));
   star(a,(1.6+hash(i)*3.2)*shine,ice,.45+.37*sin(t*4+i),t*.72);
  }
  star(plus(ball,-radius*.49,-radius*.53),9*shine,pearl,.88,t*.62);
  break
 }

 case 'kvest':{
  const a=p(.475,.648),b=p(.523,.762),f=progress(.46,2.38);
  const fn=u=>{
   const g=ease(u),turn=sin(PI*g);
   return plus(lin(a,b,g),turn*(86*sin(g*tau-.75)+36),-turn*(65+58*cos(tau*g-.65)))
  };
  glow(a,58,amber,.44+sin(f*PI)*.5);star(a,11+4*sin(5*t),gold,.86,t);
  trail(fn,(t-.46)/2.38,gold,.42,1.14);
  trail(u=>plus(fn(u),sin(19*u)*9,sin(23*u)*9),(t-.64)/2.38,ice,.24,.63);
  const z=progress(2.64,.86);glow(b,94,amber,z*.72,.4);dial(plus(b,0,-38*z),z);
  if(z>.4)particles(b,21,gold,87,108,3);break
 }
 case 'event':{
  const pts=[[.523,.412],[.542,.404],[.564,.374],[.602,.391],[.65,.404],[.686,.408],[.71,.395]];
  pts.forEach(([u,v],i)=>{
    const a=p(u,v),age=t-1.42-.104*i,f=1-clamp(age*2.7),d=plus(a,sin(11*t+i)*2+8*(1-f),-3);
    glow(a,43,amber,.68*f+.14,1.4);glow(d,9,pearl,.92*f,1.65+.25*sin(8*t+i));
    if(age>0)trail(curl(a,p(.605,.258),p(u+.043,.33),p(.59+sin(i)*.07,.19)),age/1.26,i%2?amber:gold,.3,.56);
  });
  const a=p(.606,.25);
  particles(p(.6,.432),31,gold,166,108,.3);
  catherine(a,2.87,77,gold);catherine(plus(a,42,-25),3.7,51,pink);catherine(plus(a,-44,7),4.21,36,pearl);
  break
 }
 case 'museum':{
  const hat=p(.581,.213);
  const crests=[[.174,.354],[.274,.227],[.359,.383],[.274,.505]];
  crests.forEach(([x,y],i)=>{
    const start=p(x,y),delay=.24+.54*i,dt=t-delay;
    if(dt<0)return;
    const power=clamp(dt*4)*clamp((1.9-dt)*2);
    glow(start,30,gold,power*.85);
    star(start,10,pearl,power*.92,t*.5+i);
    trail(curl(start,hat,plus(start,12,-65),plus(hat,-60,18)),dt/1.53,gold,.4);
  });
  const a=progress(1.55,1.67);
  glow(hat,52,amber,a*.86);star(hat,12,pearl,a*.9,t*.5);
  particles(hat,15,gold,81,91,3.35);
  break
 }
 case 'chesslight':case 'redchest':case 'botanics':case 'gallerylight':case 'plantlamp':{
  const points={
   chesslight:[[.305,.581],[.335,.57],[.36,.591],[.399,.574],[.416,.584]],
   redchest:[[.255,.32],[.372,.33],[.587,.229],[.624,.473],[.508,.815]],
   botanics:[[.364,.213],[.630,.204],[.476,.579],[.518,.579],[.502,.641]],
   gallerylight:[[.374,.105],[.481,.115],[.637,.091],[.719,.145],[.382,.453],[.364,.458]],
   plantlamp:[[.643,.37],[.48,.378],[.385,.49],[.35,.58]]
  }[scene];
  const places=points.map(([x,y])=>p(x,y));
  places.forEach((v,i)=>{
   const dt=t-.16-.65*i;
   if(dt<=0)return;
   const alpha=clamp(dt*3)*(.32+.68*exp(-dt*.86));
   glow(v,32,amber,alpha);star(v,9,gold,alpha,t*.7+i);
   if(i+1<places.length)trail(u=>plus(lin(v,places[i+1],u),0,-sin(PI*u)*26),dt/.88,gold,.28);
  });
  particles(places.at(-1),10,gold,50,54,points.length*.65);
  break
 }
 case 'slytherin':{
  const a=p(.262,.253),b=p(.417,.841);
  glow(a,90,ice,.68);star(a,20,jade,.93,t*.6);
  for(let i=0;i<2;i++){
   const fn=z=>plus(lin(a,b,z),sin(z*12-1.4*t+i*PI)*51*sin(PI*z),sin(z*6+i)*18*sin(PI*z));
   const f=(t-.36-i*.48)/2.32;
   trail(fn,f,i?jade:ice,.62,1.3);if(f>.9)line(path(fn,0,1,80),i?jade:ice,.53*clamp((1.79-f)*2),1.3)
  }
  particles(a,19,ice,62,70);if(t>2.42)boil(b,jade);break
 }
 case 'cafe':case 'luggage':{
  flight();cascade(scene==='cafe'?[[.68,.37],[.85,.33],[.412,.63]]:[[.5,.09],[.67,.33],[.29,.56]],amber,.76);
  if(scene==='cafe')smoke(p(.431,.73),gold,.72);break
 }
 case 'tea':smoke(p(.473,.69),pearl);cascade([[.45,.688],[.55,.66],[.67,.558]],amber,.8);break;
 case 'green':case 'stone':case 'platform':case 'town':case 'fire':{
  const row=({green:[[.676,.105],[.802,.324],[.716,.434],[.166,.484]],stone:[[.272,.433],[.343,.392],[.676,.429],[.76,.348]],platform:[[.665,.485],[.502,.242],[.38,.127],[.703,.128]],town:[[.138,.614],[.228,.55],[.323,.427],[.434,.563],[.525,.443],[.587,.4],[.657,.54],[.765,.38],[.91,.236]],fire:[[.26,.43],[.452,.34],[.616,.393],[.683,.367],[.77,.36]]})[scene];
  const hue=scene==='green'||scene==='stone'?jade:amber;
  cascade(row,hue,.48);
  for(let i=1;i<row.length;i++){
   const a=p(...row[i-1]),b=p(...row[i]);trail(curl(a,b,plus(a,0,-40),plus(b,-10,-9)),(t-.38-.48*(i-1))/.53,hue,.42,.6)
  }
  particles(p(...row[0]),23,hue,82,85);break
 }
 case 'wands':case 'wish':{
  const a=scene==='wands'?[[.243,.545],[.298,.564],[.393,.543]]:[[.604,.665],[.656,.702],[.732,.83]];
  const b=scene==='wands'?p(.5,.36):p(.639,.255);
  a.forEach(([u,v],i)=>{const start=p(u,v);glow(start,46,gold,.8);trail(curl(start,b,plus(start,46,-82),plus(b,-103+i*80,-26)),(t-.41-.59*i)/1.69,[gold,ice,pink][i],.48)});
  catherine(b,2.22,54,ice);catherine(b,3.34,84,gold);particles(b,19,gold,84,86);break
 }
 case 'letter':case 'wall':case 'mail':{
  const a=scene==='mail'?p(.484,.16):scene==='wall'?p(.76,.521):p(.542,.756);
  if(scene==='letter'){
   for(let j=0;j<4;j++)trail(z=>plus(a,(z-.5)*53,(z-.5)*25+7*j-12+sin(28*z)*2),(t-.4-j*.85)/1.02,gold,.81,.76);
   glow(a,48,amber,.57)
  }else{
   const fn=curl(a,p(.546,.67),p(.8,.18),p(.79,.66)),z=ease(progress(.3,3.7)),pt=fn(z);
   trail(fn,(t-.3)/3.7,amber,.34);star(a,9,gold,.83,t);
   const pts=[[-14,-9],[14,-9],[14,9],[-14,9],[-14,-9],[0,2],[14,-9]].map(([i,j])=>plus(pt,i,j+sin(t*3)*i*.25));
   line(pts,pearl,1,1.6);glow(pt,36,gold,.7);particles(p(.522,.685),28,gold,117,166,2.3)
  }break
 }
 case 'potion':boil(p(.356,.498),pink);break;
 case 'bubbles':boil(p(.482,.61),jade);cascade([[.479,.225],[.499,.41],[.56,.589]],ice,.55);break;
 /* Light cues measured in source coordinates, before cover cropping. */
 case 'firebox':{
  const hearth=p(.787,.543), power=ease(progress(.18,.72));
  const pulse=.90+.064*sin(7*t)+.042*sin(13*t+.77);
  glow(hearth,iw*.067/U,'#fc5a1d',.54*power*pulse,.63);
  glow(p(.785,.531),iw*.026/U,'#ffb439',.66*power*pulse,.39);
  for(let i=0;i<11;i++){
   const k=i*.723, age=t*(.84+.60*hash(i+6))+k;
   const f=age%1, fade=sin(PI*f)*power;
   const x0=.766+.038*hash(7+i*2);
   const y0=.542+.004*sin(k);
   const height=(.031+hash(i+23)*.050)*(.46+.54*sin(PI*f));
   const width=.006*(1-f*.70), sway=.006*sin(6*t+k*5);
   const tip=p(x0+sway,y0-height);
   c.beginPath();c.moveTo(...p(x0-width,y0));
   c.bezierCurveTo(...p(x0-width*1.6,y0-height*.40),...p(x0+sway*1.75,y0-height*.50),...tip);
   c.bezierCurveTo(...p(x0+sway*.6,y0-height*.52),...p(x0+width*1.55,y0-height*.32),...p(x0+width,y0));
   c.closePath();
   const flame=c.createLinearGradient(0,hearth[1],0,tip[1]);
   flame.addColorStop(0,'#ffda78');flame.addColorStop(.4,'#ff9023');flame.addColorStop(1,'#fb420600');
   c.fillStyle=flame;c.globalAlpha=.48*fade*life;c.fill();
  }
  for(let i=0;i<18;i++){
   const u=(t*(.33+.36*hash(i+46))+hash(i+68))%1;
   const ember=p(.768+.032*hash(i+32)+.009*u*sin(i*3+u*5),.54-u*(.061+.069*hash(i+12)));
   glow(ember,1.3+hash(i)*1.8,gold,power*sin(u*PI)*.92);
  }
  break;
 }
 case 'floatlights':{
  const wicks=[[.353,.192],[.391,.136],[.421,.187],[.549,.256],[.575,.233],[.591,.237],[.608,.237],[.690,.275],[.712,.285],[.731,.268]];
  const start=p(.335,.555);
  trail(curl(start,p(...wicks[0]),p(.46,.51),p(.30,.325)),(t-.06)/.83,gold,.42,.8);
  const pts=wicks.map(pair=>p(...pair));
  pts.forEach((pt,i)=>{
   const age=t-.89-i*.265;
   if(age>-.265&&i)trail(curl(pts[i-1],pt,plus(pts[i-1],9,-14),plus(pt,-10,-12)),1+age/.265,amber,.8,.58);
   if(age<0)return;
   const wave=.84+.1*sin(age*12+i)+.05*cos(age*17);
   glow(pt,(18+12*exp(-age*3))*wave,amber,.94,1.3);
   const tip=plus(pt,1.2*sin(8*t+i),-10*wave);
   line([plus(pt,-2,2),tip,plus(pt,2,2),plus(pt,0,4)],gold,.95,1,true);
   star(pt,9*exp(-age*2.7),pearl,.92,t*.54);
  });
  const lamps=[[.395,.034],[.58,.143],[.706,.218]];
  lamps.forEach(([u,v],i)=>{
    const a=progress(.95+i*.94,.46);
    glow(p(u,v),65+sin(4*t+i)*3,amber,a*.56);
    glow(p(u,.534),61,gold,a*.45,.18)
  });
  particles(p(.515,.523),22,gold,87,180,1.3);break
 }
 case 'bowlkey':{
  const rim=p(.544,.735),rise=ease(progress(.23,1.85)),drift=ease(progress(4.35,1.64)),a=rise*(1-drift);
  glow(rim,47,gold,.86,.27);
  for(let i=0;i<3;i++){const f=(.58*t+i/3)%1;arc(rim,9+25*f,pearl,(1-f)*.7,0,tau,.16)}
  const center=lin(rim,p(.52,.397),a);
  const middle=plus(center,13*sin(t*2.8)*(1-a)*a*4,-4*a*cos(t*3));
  const angle=-.8+.23*sin(2*t)+.43*(1-a),cs=cos(angle),sn=sin(angle);
  const key=(x,y)=>plus(middle,(x*cs-y*sn)*a,(x*sn+y*cs)*a);
  glow(middle,51,amber,.45*a);arc(key(-19,0),10*a,gold,a);arc(key(-19,0),7*a,pearl,.98*a);
  for(const s of [-1,1])arc(key(-22,8*s),4.6*a,pearl,a);
  const shaft=[[-9,-1.7],[23,-1.7],[23,9],[19,9],[19,4],[15,4],[15,7],[11,7],[11,1.7],[-9,1.7],[-9,-1.7]].map(v=>key(...v));
  line(shaft,amber,a*.44,1,true);line(shaft,pearl,a,1.45);
  star(key(-26,-6),5+sin(t*5)*3,gold,a,t*.8);star(key(22,0),3.7,pearl,a);
  particles(rim,16,amber,100,63,.18);
  trail(curl(key(21,0),p(.257,.53),p(.443,.18),p(.345,.565)),(t-2.38)/1.44,amber,.29,.8);
  if(t>3.78)cascade([[.254,.526],[.219,.398],[.203,.258]],gold,.23);
  break
 }
 case 'giltframes':{
  const frames=[
   [[.32,.314],[.39,.33],[.388,.39],[.318,.383]],
   [[.26,.28],[.323,.266],[.321,.337],[.26,.343]],
   [[.346,.197],[.38,.2],[.38,.268],[.345,.264]],
   [[.272,.173],[.333,.16],[.331,.22],[.268,.232]],
   [[.354,.118],[.381,.114],[.373,.18],[.346,.18]]
  ];
  const owl=p(.324,.562);
  glow(owl,38,gold,.57);trail(curl(owl,p(.32,.314),p(.223,.514),p(.442,.422)),(t-.03)/.98,amber,.47,.77);
  frames.forEach((points,i)=>{
   const dt=t-.97-i*.49;if(dt<0)return;
   const pts=points.map(v=>p(...v));pts.push(pts[0]);
   const edge=u=>{const z=u*4,k=min(3,Math.floor(z));return lin(pts[k],pts[k+1],z-k)};
   const opacity=1-.77*clamp((dt-.62)/.7);
   line(path(edge,0,clamp(dt/.58)),gold,.77*opacity,1.35);
   trail(edge,dt/.58,gold,.46,.58);glow(lin(pts[0],pts[2],.5),39,amber,.29*opacity);
   star(pts[2],6,gold,exp(-2*Math.abs(dt-.35)),t*.45)
  });
  trail(curl(p(.353,.119),p(.498,.469),p(.54,.025),p(.439,.53)),(t-3.54)/1.65,gold,.36,.83);
  particles(p(.355,.442),17,gold,100,100,.37);break
 }
 case 'coldlantern':{
  const lamp=p(.484,.106),eye=p(.545,.451),finish=p(.413,.375);
  glow(lamp,68,ice,.61+.17*sin(5*t),1.25);
  for(let i=0;i<2;i++){
    const f=(t-.36-i*.15)/1.65;
    trail(z=>{const v=lin(lamp,eye,z);return plus(v,(i?1:-1)*36*sin(PI*z)*sin(z*tau+.6),0)},f,i?ice:jade,.35,.72)
  }
  const a=progress(1.69,.55);
  glow(eye,57,jade,.65*a);star(eye,8+sin(t*4)*3,jade,a,.65*t);
  trail(curl(eye,finish,p(.58,.258),p(.375,.594)),(t-2.15)/1.23,jade,.45,.78);
  const k=progress(3.21,.85);
  arc(finish,27,ice,.64,0,tau*k);arc(finish,23,pearl,.57,-tau*k,0);
  const runes=[[-11,0],[0,-17],[11,0],[0,17],[-11,0],[11,0]].map(o=>plus(finish,...o));
  const f=k*5,j=min(4,Math.floor(f));line([...runes.slice(0,j+1),lin(runes[j],runes[j+1],f-j)],jade,.94,1.4);
  star(finish,9*k,pearl,k,.32*t);glow(finish,51,jade,k*.34);particles(eye,20,ice,86,120,1.55);break
 }
 case 'redbooth':{
  const bell=p(.761,.388),dst=p(.639,.728);
  const ring=sin(t*7.4),on=.76+.24*ring;
  glow(bell,44,gold,.7*on);
  for(let i=0;i<4;i++){
   const age=(t*.84+i*.25)%1,rad=22+age*45;
   for(const side of [0,PI])arc(bell,rad,pearl,(1-age)*.92,side-.56,side+.56,1,ring*.07);
  }
  const fn=curl(bell,dst,p(.618,.3),p(.495,.592));
  const phase=ease(progress(1.45,3.38)),fly=fn(phase);
  trail(fn,(t-1.42)/3.38,amber,.23,.69);
  const env=(x,y)=>{const a=.25*sin(phase*tau)-.13,l=sin(PI*phase)**.5;return plus(fly,l*(x*cos(a)-y*sin(a)),l*(y*cos(a)+x*sin(a)))};
  if(phase>0&&phase<1){
   const edges=[[-17,-10],[17,-10],[17,10],[-17,10],[-17,-10]].map(v=>env(...v));
   glow(fly,36,amber,.6);c.save();c.globalCompositeOperation="source-over";line(edges,"#fff0c8",.98,1,true);line(edges,"#784724",.98,1.2);
   line([edges[0],env(0,3),edges[1]],"#7d4524",1,1.15);line(path(z=>env(3*cos(z*tau),2+3*sin(z*tau)),0,1,16),"#9f301f",1,1,true);c.restore();
  }
  star(dst,10,gold,progress(4.62,.35),t*.5);particles(dst,13,amber,54,76,4.7);break
 }


 case 'throne':{
  const a=p(.497,.345);
  const contour=[[-55,8],[-31,1],[-20,-21],[-11,-45],[2,-61],[35,-64],[15,-52],[21,-34],[18,-22],[33,0],[56,7],[30,14],[-4,16],[-36,13],[-55,8]];
  const points=contour.map(([x,y])=>plus(a,x,y));
  const trace=z=>{const s=z*(points.length-1),j=min(points.length-2,Math.floor(s));return lin(points[j],points[j+1],s-j)};
  trail(trace,(t-.15)/2.1,gold,.3);line(path(trace,0,progress(.15,2.1),110),gold,.93,1.6);
  if(t>1.8)line([plus(a,-31,1),plus(a,-4,5),plus(a,33,0)],gold,progress(1.8,.4),1.25);
  for(const [j,color] of [gold,ice,jade,pink].entries()){
   const at=plus(a,[-68,-41,47,69][j],[-21,-63,-65,-20][j]),v=progress(1.65+j*.17,.7);
   star(at,9*v,color,v,t*.43);glow(at,14,color,v*.62);
  }
  particles(p(.5,.53),20,gold,134,85,.43);break
 }
 case 'glass':{
  cascade([[.233,.264],[.441,.248],[.58,.22],[.611,.438],[.502,.54],[.322,.65]],amber,.53);
  for(let i=0;i<3;i++){
   const z=progress(.55+i*.72,1.76),a=p(.28+.14*i,.62-.37*z),b=plus(a,24,-84);
   line([plus(a,-26,73),a,b],pearl,.69*sin(z*PI),1.6);glow(a,25,gold,.65*sin(z*PI),2.6)
  }break
 }
 case 'books':{
  const a=p(.739,.366);glow(a,104,ice,.87);
  for(let j=0;j<4;j++){
   const b=p(.516,.473+j*.055),z=progress(.42+j*.81,.82);
   const fn=u=>plus(b,(u-.5)*68,3*cos(32*u+j)+sin(u*9)*6);
   trail(fn,(t-.42-j*.81)/.82,ice,.66,.79);line(path(fn,0,z),jade,.48,1);
  }
  particles(p(.55,.53),20,ice,116,81);break
 }
 case 'leaves':{
   const a=p(.482,.478);particles(a,44,ice,166,171);
   for(let i=0;i<6;i++){
    const fn=curl(a,p(.24+.094*i,.18+.07*cos(i)),plus(a,-15,0),plus(a,13,-85));
    const z=ease(progress(.35+.29*i,1.61));line(path(fn,0,z),jade,.55,1.05);
    for(let j=1;j<=4;j++){const v=j*.2,pt=fn(v),q=clamp((z-v)*8);if(q)line([pt,plus(pt,11*q,-4*q),plus(pt,16*q,-16*q),plus(pt,2*q,-11*q)],jade,.67,1,true)}
   }break
 }
 case 'passage':case 'mirror':{
  const a=scene==='mirror'?p(.454,.343):p(.71,.467);
  const hue=scene==='mirror'?jade:gold;
  const fn=z=>plus(a,cos(z*tau)*50,sin(z*tau)*86);
  trail(fn,(t-.5)/2.75,hue,.57);trail(fn,(t-1.3)/2.75,pearl,.3,.7);
  glow(a,125,hue,.62*sin(PI*progress(.1,6)),1.64);particles(plus(a,0,85),28,hue,146,101);
  if(scene==='mirror')cascade([[.61,.56],[.443,.382]]);
  break
 }
 case 'box':case 'window':{
  const a=scene==='box'?p(.506,.421):p(.659,.255),b=scene==='box'?p(.5,.465):p(.477,.69);
  star(a,15,gold,.93,t*.6);trail(curl(a,b,plus(a,118,-136),plus(b,-115,-43)),(t-.27)/2.7,gold,.49);
  dial(b,progress(2.48,1.27));particles(b,24,amber,118,123,2.6);break
 }
 case 'maze':{
  const points=[[.57,.79],[.54,.72],[.51,.64],[.47,.66],[.42,.74],[.36,.708],[.31,.61],[.349,.565],[.45,.55],[.54,.47],[.53,.39],[.57,.32],[.604,.358],[.63,.468],[.681,.465],[.699,.52],[.668,.59],[.64,.684]].map(q=>p(...q));
  const fn=z=>{let f=z*(points.length-1),i=min(points.length-2,Math.floor(f));return lin(points[i],points[i+1],f-i)};
  trail(fn,(t-.25)/4.3,jade,.45,1.22);line(path(fn,0,progress(.25,4.3),128),gold,.6);
  catherine(points.at(-1),4.58,49,jade);break
 }
 }
}

const still=()=>app.classList.contains('mg-still')||(reduce.matches&&!app.classList.contains('mg-override'));
// Object-space accents. The canvas only exists while its photo is in view.
(()=>{
 if(!window.IntersectionObserver || !window.ResizeObserver)return;
 const items=new Map(), running=new Map(), played=new WeakSet();
 const idOf=img=>img.getAttribute('src')?.split('/').pop()?.split('.')[0];
 const cues={
  'loc-17-060':[[.281,.69],[.43,.56],[.63,.43],[.807,.29]],
  'loc-17-129':[[.269,.705],[.62,.76],[.5,.368]],
  'loc-19-057':[[.353,.618],[.54,.668],[.758,.74],[.944,.233]],
  'loc-19-083':[[.34,.529],[.467,.501],[.515,.603],[.665,.591]],
  'loc-19-076':[[.279,.394],[.216,.561],[.55,.406],[.579,.363]],
  'loc-19-061':[[.538,.438],[.597,.34],[.779,.335],[.669,.638]],
  'loc-19-097':[[.3,.568],[.557,.536],[.569,.406]],
  'loc-17-067':'elf',
  'loc-20-050':[[.539,.73],[.429,.374],[.744,.501]],
  'loc-20-051':'comet',
  'loc-20-037':[[.427,.812],[.611,.881],[.499,.298]],
  'm22-portraits':[[.418,.753],[.516,.743],[.61,.753]],'m22-hall':[[.305,.581],[.36,.591],[.416,.584]],'m22-throne':[[.285,.735],[.563,.702],[.499,.311]],
  'm22-hat':[[.285,.735],[.563,.702],[.499,.311]],
  'm22-workshop':[[.25,.618],[.55,.484],[.595,.258]],
  'm22-letters':[[.284,.657],[.38,.421],[.647,.395],[.667,.696]]
 };
 function halt(img){
  const job=running.get(img);
  if(!job)return;
  job.canvas.remove();cancelAnimationFrame(job.key);running.delete(img);
 }
 function show(img,replay=false){
  if(!items.get(img)||!img.naturalWidth||document.hidden||still()||app.querySelector('dialog[open]'))return;
  if(!replay&&played.has(img))return;
  const cue=cues[idOf(img)];if(!cue)return;
  halt(img);
  const el=img.parentElement;
  const w=img.offsetWidth,h=img.offsetHeight;
  if(!w||!h)return;
  if(getComputedStyle(el).position==='static')el.style.position='relative';
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');if(!ctx)return;
  const style=getComputedStyle(img),d=min(1.7,devicePixelRatio||1,sqrt(480000/(w*h)));
  const [u,v]=style.objectPosition.split(' ').map(m=>m.endsWith('%')?parseFloat(m)/100:.5);
  const s=max(w/img.naturalWidth,h/img.naturalHeight),iw=img.naturalWidth*s,ih=img.naturalHeight*s;
  canvas.className='dg-photo-cue';canvas.setAttribute('aria-hidden','true');
  Object.assign(canvas.style,{position:'absolute',pointerEvents:'none',zIndex:'2',left:img.offsetLeft+'px',top:img.offsetTop+'px',width:w+'px',height:h+'px',borderRadius:style.borderRadius,mixBlendMode:'screen'});
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);
  const box={w,h,x:(w-iw)*u,y:(h-ih)*v,iw,ih,cue,name:idOf(img)};
  el.append(canvas);played.add(img);
  const job={canvas,key:0};running.set(img,job);
  const duration=(cue==='elf'||cue==='comet')?3850:w<149?1740:2870;
  let start=0,last=0;
  function paint(now){
   if(!start)start=now;
   if(now-start>=duration||!img.isConnected||!items.get(img)){halt(img);return}
   if(now-last>32){
    last=now;draw(ctx,box,'souvenir',6.3*(now-start)/duration);
   }
   job.key=requestAnimationFrame(paint);
  }
  job.key=requestAnimationFrame(paint);
 }
 const observe=new IntersectionObserver(rows=>{
  for(const entry of rows){
   const img=entry.target,visible=entry.intersectionRatio>=.38;
   items.set(img,visible);
   if(visible)show(img);else halt(img);
  }
 },{threshold:[0,.38]});
 const layout=new ResizeObserver(rows=>{for(const r of rows)if(running.has(r.target))show(r.target,true)});
 function attach(img){
  if(!cues[idOf(img)]||items.has(img))return;
  items.set(img,false);observe.observe(img);layout.observe(img);
  img.addEventListener('load',()=>show(img),{once:true});
  const parent=img.closest('details');
  if(parent)parent.addEventListener('toggle',()=>{if(parent.open)show(img,true);else halt(img)});
  const surface=img.closest('summary')||img;
  surface.addEventListener('pointerenter',e=>{
   if(e.pointerType==='mouse'&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!running.has(img))show(img,true)
  });
  if(!parent)surface.addEventListener('click',()=>show(img,true));
 }
 app.querySelectorAll('.r22-photo,.mg-arch div img,.r22-strip img,.q10-photo img,#r-class .r5-view img,.vn-photo img').forEach(attach);
 app.querySelectorAll('.mg-arch>div').forEach(el=>new MutationObserver(records=>{
  for(const r of records){
   for(const node of r.addedNodes)if(node.tagName==='IMG')attach(node);
   for(const node of r.removedNodes)if(items.has(node)){
    halt(node);observe.unobserve(node);layout.unobserve(node);items.delete(node)
   }
  }
 }).observe(el,{childList:true}));
 const sync=()=>{
  if(still()||document.hidden||app.querySelector('dialog[open]'))running.forEach((v,img)=>halt(img));
  else items.forEach((seen,img)=>{if(seen)show(img)});
 };
 const options=new MutationObserver(sync);
 options.observe(app,{attributes:true,attributeFilter:['class']});
 app.querySelectorAll('dialog').forEach(el=>options.observe(el,{attributes:true,attributeFilter:['open']}));
 document.addEventListener('visibilitychange',sync);
})();

function direct(el,isAlbum){
 if(!el)return;
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d');if(!c)return;
 canvas.setAttribute('aria-hidden','true');canvas.className='fx-light';el.append(canvas);
 const replay=document.createElement('button');replay.className=isAlbum?'fx-replay':'fx-replay fx-main';replay.type='button';
 replay.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 28 18 14m-9 9 2 2L5 30 3 28 15 16l2 2-6 7M22 1q0 9 8 9-8 0-8 9 0-9-8-9 8 0 8-9ZM8 6v6m-3-3h6m12 13v6m-3-3h6"/></svg><span></span>';
 if(isAlbum||page!=='event') (isAlbum?el:app.querySelector('.mg-hero')).append(replay);
 const photo=()=>el.querySelector(isAlbum?'.mg-slide[aria-hidden=false] img':'img:not(.r-under)');
 let seen=false,raf=0,stamp=0,clock=0,box,seq=0,scene='',img;
 function describe(){
  const source=photo()?.src||'';
  scene=isAlbum?el.querySelector('.mg-slide[aria-hidden=false]').dataset.fx:page==='museum'?source.includes('m22-potions')?'potion':source.includes('m22-divination')?'portal':source.includes('048')?'platform':'museum':page;
  const title=isAlbum?el.querySelector('.mg-slide[aria-hidden=false]').dataset.action:captions[scene];
  replay.lastChild.textContent=title;replay.title=title;replay.setAttribute('aria-label',title);
  replay.hidden=still()&&(isAlbum||page!=='cafe');canvas.dataset.scene=scene;
 }
 function end(reset){
  seq++;cancelAnimationFrame(raf);raf=0;
  if(reset){clock=0;canvas.width=1;canvas.height=1;box=null}
  canvas.dataset.active='0';if(isAlbum)delete el.dataset.unveil
 }
 function layout(){
  if(!img||!img.naturalWidth)return;
  const w=el.clientWidth,h=el.clientHeight;
  const scale=max(w/img.naturalWidth,h/img.naturalHeight);
  const iw=img.naturalWidth*scale,ih=img.naturalHeight*scale;
  const [u,v]=getComputedStyle(img).objectPosition.split(' ').map(m=>m.endsWith('%')?parseFloat(m)/100:.5);
  box={w,h,x:(w-iw)*u,y:(h-ih)*v,iw,ih};
  const d=min(1.7,devicePixelRatio||1,sqrt(1320000/(w*h||1)));
  canvas.width=max(1,Math.round(w*d));canvas.height=max(1,Math.round(h*d));
  c.setTransform(d,0,0,d,0,0)
 }
 function tick(now){
  if(now-stamp>=1000/32||!stamp){
   clock+=stamp?min(80,now-stamp)/1000:0;stamp=now;
   if(clock>=6.3){end(true);return}
   if(isAlbum&&clock>5.72&&el.dataset.unveil)delete el.dataset.unveil;draw(c,box,scene,clock)
  }
  raf=requestAnimationFrame(tick)
 }
 function run(){
  const eligible=seen&&!document.hidden&&!still()&&!app.querySelector('dialog[open]');
  if(!eligible){end(true);return}
  img=photo();if(!img||!img.naturalWidth||raf)return;
  describe();layout();stamp=0;canvas.dataset.active='1';raf=requestAnimationFrame(tick)
 }
 function again(){end(true);describe();run()}
 function update(){describe();if(still())end(true);else run()}
 replay.addEventListener('click',()=>{
  again();
  if(isAlbum&&raf&&!still()&&['giltframes','floatlights','bowlkey','coldlantern','redbooth','chesslight','botanics','gallerylight','plantlamp','redchest'].includes(scene))el.dataset.unveil=scene;
 });
 if(!isAlbum)app.querySelector('.w-rerun')?.addEventListener('click',again);
 if(isAlbum)el.addEventListener('albumchange',again);
 else new MutationObserver(()=>{if(img!==photo())again()}).observe(el,{childList:true});
 el.addEventListener('load',e=>{if(e.target===photo()&&!raf)run()},true);
 if('IntersectionObserver' in window)new IntersectionObserver(rs=>{seen=rs[0].isIntersecting&&rs[0].intersectionRatio>=.12;run()},{threshold:[0,.12]}).observe(el);
 else seen=true;
 if('ResizeObserver' in window)new ResizeObserver(()=>{if(raf)layout()}).observe(el);
 new MutationObserver(update).observe(app,{attributes:true,attributeFilter:['class']});
 const dialogs=new MutationObserver(run);
 app.querySelectorAll('dialog').forEach(d=>dialogs.observe(d,{attributes:true,attributeFilter:['open']}));
 document.addEventListener('visibilitychange',run);reduce.addEventListener?.('change',update);
 describe();run()
}
direct(app.querySelector('.mg-hero .mg-scene'),false);
direct(app.querySelector('.mg-frame'),true);
})();

;
;(() => {
  'use strict';
  const root = document.getElementById('mg5');
  if (root?.dataset.page !== 'event') return;
  const q = selector => root.querySelector(selector);
  const bill = q('.f8-bill');
  if (!bill || bill.dataset.ready) return;
  const fees = JSON.parse(q('#mg-fees').textContent);
  const selected = key => q('[data-' + key + '][aria-pressed="true"]')?.dataset[key];
  const format = new Intl.NumberFormat('ru-RU');
  const rub = amount => format.format(amount) + ' ₽';
  const days = q('.f8-days');
  const change = q('.f8-alternative');
  const summary = q('.mg-recap');
  const caption = q('.f8-caption');
  const maths = q('.f8-math');
  const seal = q('.f8-seal');
  const count = q('#mg-count');
  const guide = q('.f8-guide');
  const birthdayGuide = guide?.textContent;
  const numberOf = (n, one, few, many) => n + ' ' + (n%100 >= 11 && n%100 <= 14 ? many : n%10 === 1 ? one : n%10 >= 2 && n%10 <= 4 ? few : many);
  const children = n => numberOf(n, 'ребёнок', 'ребёнка', 'детей');
  let action = null;
  let previous = '';
  let stamp;
  function paint() {
    const grad = selected('occasion') === 'graduation';
    const place = selected('spot');
    const day = selected('day');
    const n = Number(count.value);
    const list = fees[place];
    if (!list || !n || !count.validity.valid) return;
    if (guide) guide.textContent = grad ? 'Выпускные проходят до 30 июня 2027 года. Считайте всех гостей, включая сопровождающих.' : birthdayGuide;
    const item = list.find(x => x.id === selected('pkg'));
    bill.hidden = false;
    days.hidden = true;
    change.hidden = true;
    action = null;
    caption.textContent = grad ? numberOf(n, 'участник', 'участника', 'участников') : children(n);
    const alternative = (label, target) => {
      if (!target || target.disabled) return;
      change.textContent = label;
      change.hidden = false;
      action = target;
    };
    if (!item) {
      // R7 requires a deliberate new selection when the mini package is unavailable.
      const next = q('.mg-choice:not([hidden]):not(:disabled)');
      maths.textContent = 'Для вашей компании есть другие варианты.';
      if (next) alternative('Выбрать «' + next.querySelector('strong').textContent + '» · ' + next.querySelector('b').textContent, next);
    } else if (grad) {
      if (n > item.base) {
        maths.textContent = 'В базовую цену входит до ' + item.base + ' человек. Для вашей группы нужен отдельный расчёт.';
        const eligible = Object.entries(fees).find(([key, rows]) => key !== place && rows.some(x => x.occasion === 'graduation' && n <= x.base));
        if (eligible) {
          const venue = q('[data-spot="' + eligible[0] + '"]');
          alternative('Вся группа входит в цену · ' + venue.dataset.placeName, venue);
        }
      } else {
        maths.textContent = 'Цена за всю группу, до ' + item.base + ' человек вместе с сопровождающими.';
      }
    } else {
      const extra = Math.max(0, n - item.base);
      const add = extra * (item.extra || 0);
      if (item.weekend != null) {
        days.hidden = false;
        days.querySelectorAll('button').forEach(button => {
          const key = button.dataset.f8Day;
          button.setAttribute('aria-pressed', String(day === key));
          button.querySelector('b').textContent = (item.from || add ? 'от ' : '') + rub(item[key] + add);
        });
      }
      maths.textContent = add ? 'Пакет на ' + item.base + ' детей стоит ' + (item.from ? 'от ' : '') + rub(item[day]) + '. Доплата за остальных ' + extra + ' × ' + rub(item.extra) + ' = ' + rub(add) + '.' :
        'В цену входит до ' + item.base + ' детей.';
      const title = summary.querySelector('b .p16-total');
      if (title && item.id === 'leviosa-plus') title.textContent = title.textContent.replace('Левиоса +', 'Левиоса +');
      if (item.id.startsWith('leviosa')) maths.textContent += ' Взрослые бесплатно. Их число согласуйте с менеджером.';
      if (item.id === 'mini') {
        const other = list.find(x => x.occasion === 'birthday' && x.weekend != null);
        if (other) alternative('В выходные «' + other.title + '» · ' + rub(other.weekend), q('[data-pkg="' + other.id + '"]:not([hidden])'));
      }
    }
    const key = [place, day, n, item?.id, grad].join('.');
    if (previous && previous !== key && !root.classList.contains('mg-still') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      stamp?.cancel();
      stamp = seal.animate?.([{transform:'rotate(-24deg) scale(1.34)',opacity:.2},{transform:'rotate(-10deg) scale(.93)',offset:.62},{transform:'rotate(-12deg) scale(1)',opacity:1}], {duration:410,easing:'ease-out'});
    }
    previous = key;
  }
  // Delegate changes to R7 so its summary, prices, dialog and venue routing agree.
  days.addEventListener('click', event => {
    const key = event.target.closest('button')?.dataset.f8Day;
    if (key && key !== selected('day')) q('[data-day="' + key + '"]').click();
  });
  change.addEventListener('click', () => {
    if (!action) return;
    const weekend = selected('pkg') === 'mini';
    action.click();
    if (weekend) q('[data-day="weekend"]').click();
    summary.tabIndex = -1;
    summary.focus({preventScroll:true});
  });
  q('.f8-letter [data-request]').addEventListener('click', () => {
    const request = q('#mg-request[open] .mg-summary');
    const item = fees[selected('spot')]?.find(x => x.id === selected('pkg'));
    if (!request || !item) return;
    if (item.id === 'mini' && !request.textContent.includes('до 18:00')) {
      request.textContent += ' В будний день, кроме праздников, с окончанием до 18:00.';
    } else if (item.minutes) {
      request.textContent += ' Продолжительность ' + item.minutes / 60 + ' ч.';
    }
  });
  new MutationObserver(paint).observe(summary, {childList:true});
  bill.dataset.ready = '1';
  paint();
})();

;
/* R8. All prices are read from the adjacent tariff table. No network or storage. */
;(()=>{
 const app=document.getElementById('mg5');
 if(!app||app.dataset.atlas8)return;
 app.dataset.atlas8=1;
 const page=app.dataset.page,q=(s,r=app)=>r.querySelector(s),all=(s,r=app)=>[...r.querySelectorAll(s)];
 const rub=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0₽';
 const motion=()=>!app.classList.contains('mg-still')&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 const lift=(el)=>{if(el&&motion())el.animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0px)'}],{duration:280,easing:'ease-out'})};
 const ink={
 event:'M15 66h70v7H15zM21 66V42h58v24M21 46q7 13 14 0q7 13 15 0q7 13 15 0q7 13 14 0M23 60h54M32 41V26h5v15m10 0V22h6v19m10 0V26h5v15M34 22Q27 19 35 12Q41 21 34 22M50 18Q44 16 50 7Q56 16 50 18M66 22Q60 20 66 12Q73 20 66 22M41 74l-7 9h32l-7-9',
 museum:'M10 73h80v4H10zm6-4h68M24 68V35h-5l31-18l31 18h-5v33M28 66V38h44v28M32 66v-4h9v-4h9v-4h9v-4h9V38M35 35l15-10l15 10zM51 18V6l12 4l-10 3M14 66V29l-4-1l7-16l7 16h-5v38M81 66V28h-5l7-16l7 16h-4v38M35 48v-3a4 4 0 018 0v3Z',
 slytherin:'M39 21h22v6H39zM43 28v13C11 55 27 84 50 84S89 55 57 41V28M32 58q9-6 18 0t18 0C71 81 29 84 32 58ZM38 62q0 7 6 10M47 48v-4M23 47l-7-15l7-14l7 14ZM70 33l6-12l6 12l-6 12ZM45 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0M59 8a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 cafe:'M14 70q36 8 72 0q-10 12-36 12T14 70M24 43q21-8 48 0q0 28-24 28T24 43q25 8 48 0M72 46q22-7 10 10q-5 5-13 4M23 47l8 3m35 0l6-3M31 53q3 10 10 12M36 34C50 26 24 22 40 14M49 32C65 23 37 17 56 5M61 35C75 27 51 24 67 15',
 kvest:'M47 27a17 17 0 1 1-12-12a17 17 0 0 1 12 12M39 27a9 9 0 1 1-18 0a9 9 0 1 1 18 0M45 37l40 39l-6 6l-7-7l-6 6l-8-7l6-6l-5-5l-5 5l-7-7l5-5l-13-13M80 27l-6 3l-2 8l-3-8l-6-3l6-3l3-9l2 9ZM23 65l9 9l-9 9l-9-9Z'
 };
 function mark(){
   const d=document.createElement('span');d.className='r8-mark';d.setAttribute('aria-hidden','true');
   d.innerHTML='<svg viewBox="0 0 100 90" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="'+ink[page]+'"/></svg>';
   return d;
 }
 const gallery=q('.mg-gallery'),deco=q('.mg-title .mg-deco',gallery);
 deco?.replaceChildren(mark());
 const intro=q('#mg-pick .mg-title .mg-deco');
 intro?.replaceChildren(mark());
 const callout=q('#mg-request .mg-summary');
 all('.r8-bill').forEach(box=>{
  const details=box.closest('details'),museum=page==='museum',i=Number(box.dataset.bill);
  const family=museum&&i===0, tour=!museum&&i===0;
  const rows=all('tbody tr',details).map(tr=>({name:q('th',tr).textContent,day:all('td',tr).map(td=>Number(td.textContent.replace(/\D/g,'')))}));
  const options=family?[]:rows;
  const several=options.length>1;
  const title=family?'Билеты для семьи':tour?'Экскурсия для семьи':'Стоимость визита';
  const step=(title,num)=>'<div class="r8-step"><span>'+title+'</span><button type="button" aria-label="'+title+', уменьшить">−</button><output>'+num+'</output><button type="button" aria-label="'+title+', увеличить">+</button></div>';
  box.innerHTML='<button class="r8-calc" type="button" aria-expanded="false" aria-controls="r8-t'+i+'">'+title+'</button><div class="r8-paper" id="r8-t'+i+'" hidden><div class="r8-sw"><button type="button" aria-pressed="true">Будни</button><button type="button" aria-pressed="false">Выходные</button></div>'+
    (several?'<label>Вариант<select>'+options.map(r=>'<option>'+r.name+'</option>').join('')+'</select></label>':'')+
    step(family?'Взрослые':tour?'Участники':'Гости',1)+(family||tour?step(family?'Детские билеты':'Сопровождающие',1):'')+
    '<div class="r8-sum" aria-live="polite"><span></span><output></output></div><p></p></div>';
  const opener=q('.r8-calc',box),paper=q('.r8-paper',box),steps=all('.r8-step',box),days=all('.r8-sw button',box),choice=q('select',box);
  const stamp=mark();q('.r8-sum',box).append(stamp);
  let day=0;
  function calc(){
    const idx=choice?.selectedIndex||0,extra=tour&&idx===0;
    if(tour){
      steps[1].hidden=!extra;
      const companions=q('output',steps[1]);
      const participants=Number(q('output',steps[0]).textContent);
      if(Number(companions.textContent)>participants)companions.textContent=participants;
    }
    const units=steps.map(s=>s.hidden?0:+q('output',s).textContent);
    const [a,b=0]=units,rate=rows[idx].day[day],supp=family?rows[1].day[day]:extra?500:0;
    const sum=a*rate+b*supp;
    const note=(tour&&!extra?'В расчёте только участники. Уточните тариф сопровождающего для программы с занятием. ':tour&&a>=5?'От пяти участников уточните групповой тариф. ':family&&b?'До 14 лет нужен взрослый с билетом. ':'');
    q('.r8-sum span',box).textContent=(a?a+' × '+rub(rate):'')+(b?' + '+b+' × '+rub(supp):'');
    q('.r8-sum output',box).textContent=rub(sum);
    q('p',box).textContent=(extra?'Не более одного сопровождающего на ребёнка. ':'')+note;
    const members=family?'Взрослых: '+a+', детских билетов: '+b:tour?'Участников: '+a+(extra?', сопровождающих: '+b:''):'Гостей: '+a;
    box.dataset.selection=days[day].textContent+'. '+(several?rows[idx].name+'. ':'')+members+'. Расчёт '+rub(sum)+'.'+(tour&&!extra?' Сколько стоит сопровождение?':'');
    days.forEach((b,j)=>b.setAttribute('aria-pressed',String(day===j)));
    steps.forEach((s,j)=>{
     const btns=all('button',s);
     btns[0].disabled=units[j]<=(j===0?1:0);
     btns[1].disabled=units[j]>=(tour&&j===1?a:99);
    });
    lift(q('.r8-sum output',box));
    if(motion())stamp.animate([{opacity:0,transform:'scale(1.35) rotate(-23deg)'},{opacity:1,transform:'scale(1) rotate(-8deg)'}],{duration:380,easing:'ease-out'});
  }
  opener.onclick=()=>{
   paper.hidden=!paper.hidden;opener.setAttribute('aria-expanded',String(!paper.hidden));
   if(!paper.hidden){calc();lift(paper)}
   opener.textContent=title;
  };
  steps.forEach(s=>all('button',s).forEach((b,j)=>b.onclick=()=>{
   const count=q('output',s);count.textContent=Number(count.textContent)+(j?1:-1);calc();
  }));
  days.forEach((b,j)=>b.onclick=()=>{day=j;calc()});
  if(choice)choice.onchange=calc;
 });
 if(page==='cafe'){
  const input=q('#r8-query'),groups=all('.tm-group'),status=q('#r8-hits'),initial=status.textContent;
  const normal=str=>str.toLowerCase().replace(/(^|[\s,])мят(?:а|у|ой|ы|е|ою)(?=$|[\s,.\u00a0])/g,'$1мята').replace(/ё/g,'е').replace(/\s+/g,' ').trim();
  const original=groups.map(g=>q('details',g).open);
  // Keep the search and tab order in sync. Restore the published menu when leaving Coffee.
  const afterMenu=groups.at(-1).nextSibling;
  const listParent=groups[0].parentNode;
  let coffeeFirst=false;
  const rank=g=>({'Магловский кофе':0,'Авторский кофе':1,'Зимнее меню':2}[q('summary',g).textContent.trim()]??3);
  function search(){
   const keyword=normal(input.value);
   input.dispatchEvent(new CustomEvent('dg:drink',{bubbles:true,detail:keyword}));
   if(coffeeFirst!==(keyword==='кофе')){
    coffeeFirst=keyword==='кофе';
    const order=coffeeFirst?[...groups].sort((a,b)=>rank(a)-rank(b)):groups;
    order.forEach(el=>listParent.insertBefore(el,afterMenu));
   }
   let count=0;
   groups.forEach((g,i)=>{
    const detail=q('details',g),cat=normal(q('summary',g).textContent);
    let shown=0;
    all('li',g).forEach(row=>{
     const text=normal([cat,...all('strong,span',row).map(x=>x.textContent)].join(' '));
     const coffee=row.hasAttribute('data-coffee');
     row.hidden=!!keyword&&!keyword.split(' ').every(w=>w==='кофе'?coffee:text.includes(w));
     if(!row.hidden)shown++;
    });
    count+=shown;g.hidden=!shown;detail.open=!!keyword?shown>0:original[i];
   });
   status.textContent=!keyword?initial:count?'Найдено позиций: '+count+'. Состав уточните у бариста.':'Совпадений нет. Попробуйте другое слово или сбросьте поиск.';
   all('.r8-hints button').forEach(b=>b.setAttribute('aria-pressed',String(!!keyword&&keyword===normal(b.textContent))));
  }
  input.addEventListener('input',search);
  function reset(){input.value='';search()}
  q('[data-clear]').onclick=()=>{reset();input.focus({preventScroll:true})};
  all('.r8-hints button').forEach(b=>b.onclick=()=>{input.value=b.getAttribute('aria-pressed')==='true'?'':b.textContent;search()});
  all('.r-see,[data-flavor]').forEach(b=>b.addEventListener('click',()=>{if(input.value)reset()},true));
  function sweets(){reset();q('#r8-sweet details').open=true}
  all('[href="#r8-sweet"]').forEach(a=>a.addEventListener('click',sweets));
  if(location.hash==='#r8-sweet')sweets();
 }
 if(callout){
  const date=q('.r8-date input'),pad=n=>String(n).padStart(2,'0'),today=new Date();
  date.min=today.getFullYear()+'-'+pad(today.getMonth()+1)+'-'+pad(today.getDate());
  let memo='';
  function update(){
    const v=date.validity.valid&&date.value;
    if(callout.closest('dialog').dataset.mode==='dates'&&v)callout.textContent='Здравствуйте! Можно ли провести праздник в Мире Гарри '+v.split('-').reverse().join('.')+'? Подскажите, пожалуйста, свободное время.';
    else callout.textContent=memo+(v?'\nЖелаемая дата '+v.split('-').reverse().join('.')+'. Прошу проверить тариф на эту дату.':'');
    q('#mg-request [role=status]').textContent=date.validity.valid?'':'Проверьте дату. Она не добавлена в текст.';
  }
  all('[data-request]').forEach(b=>b.addEventListener('click',()=>{
    if(!callout.closest('dialog[open]'))return;
    const box=b.closest('details')?.querySelector('.r8-bill'),game=b.closest('[data-game]');
    memo=callout.textContent;
    const wants=Array.from(document.querySelectorAll('#mg5 [data-extra11]:checked'),x=>x.value);
    if(window.MGExtras) memo+=window.MGExtras.request();
    else if(wants.length) memo+=' Уточните, пожалуйста, условия и доплату за выбранные услуги ('+wants.join(', ')+').';
    if(box?.dataset.selection)memo+=' '+box.dataset.selection;
    if(game)memo+=' '+q('#r8-slot').selectedOptions[0].textContent+'. За команду '+q('.w-min',game).textContent+'.';
    update();
  }));
  date.addEventListener('input',update);
  if(page==='event') all('[data-dates]').forEach(b=>b.addEventListener('click',()=>{
    memo='Здравствуйте! Подскажите, пожалуйста, свободные даты для праздника в Мире Гарри.';
    update();callout.closest('dialog').showModal()
  }));
 }
 // Track view changes, including touch and arrow navigation, without a scroll handler.
 const strip=q('.w-gallery-nav');
 if(strip){
  const tiles=all('button',strip);
  tiles.forEach((b,i)=>b.dataset.seq='0'+(i+1));
  const turn=()=>{
   const j=tiles.findIndex(b=>b.getAttribute('aria-pressed')==='true');
   if(j<0)return;
   gallery.style.setProperty('--shot',j);
   const p=q('.mg-slide[aria-hidden="false"] figcaption');
   if(p&&motion())p.animate([{opacity:.25,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:440,easing:'ease-out'});
  };
  turn();new MutationObserver(turn).observe(strip,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 }
 // A single editorial flourish as the section comes into view.
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(!e.isIntersecting)return;
   io.unobserve(e.target);e.target.classList.add('r8-drawn');
  }),{threshold:.12});
  all('.mg-title .r8-mark,.r8-rail').forEach(x=>io.observe(x));
 }
 const video=q('#mg-film video');
 if(video){
  const wrap=video.closest('dialog');
  video.addEventListener('loadedmetadata',()=>{wrap.style.setProperty('--film-ratio',video.videoWidth+'/'+video.videoHeight);wrap.classList.toggle('r8-wide',video.videoWidth>video.videoHeight)});
  wrap.addEventListener('close',()=>wrap.classList.remove('r8-wide'));
 }
 if(window.parent!==window&&location.protocol==='file:')window.parent.postMessage({atlas8:page},'*');
})();

;
// R9. Extend the existing local request after R8 has refreshed its text.
;(() => {
  'use strict';
  const root = document.getElementById('mg5');
  const dialog = root?.querySelector('#mg-request');
  if (!dialog || dialog.dataset.rates9) return;
  const q = (selector, scope = root) => scope.querySelector(selector);
  const page = root.dataset.page;
  const summary = q('.mg-summary', dialog);
  const date = q('.r8-date input', dialog);
  if (!summary || !date) return;
  dialog.dataset.rates9 = '1';

  // The workshop scene and its standalone ticket share the same tariff.
  // An untouched first tab is a preview, not the visitor's choice.
  const lesson = page === 'slytherin' && q('#vn-workshop [data-request]');
  const workshop = lesson && q('.r8-bill[data-bill="2"]');
  let topicPicked = false;
  if (lesson) {
    root.querySelectorAll('[data-vn-pick]').forEach(tab =>
      tab.addEventListener('click', () => { topicPicked = true; }));
  }
  root.querySelectorAll('.r8-bill').forEach(box => {
    const toggle = q('.r8-calc', box);
    toggle?.addEventListener('click', () => {
      if (toggle.getAttribute('aria-expanded') === 'false' && box.dataset.selection) {
        toggle.append(' · ' + q('.r8-sum output', box).textContent);
      }
    });
  });

  let source;
  const dayName = new Intl.DateTimeFormat('ru-RU', {weekday:'long', timeZone:'UTC'});
  function extend() {
    if (!source || !dialog.open) return;
    const direct = source.closest('#vn-workshop');
    const box = direct ? workshop : source.closest('details')?.querySelector('.r8-bill');
    const game = source.closest('[data-game]');
    const details = [];
    let weekend = null;
    let mini = false;
    let graduation = false;
    if (box?.dataset.selection) {
      weekend = q('.r8-sw button:last-child', box).getAttribute('aria-pressed') === 'true';
      if (direct) details.push(box.dataset.selection);
      if (page === 'slytherin' && box.dataset.bill === '0') {
        const n = Number(q('.r8-step output', box).textContent);
        if (n >= 5) details.push('Уточните, пожалуйста, групповой тариф.');
      }
    }
    if (lesson && box === workshop && !direct && topicPicked) {
      summary.textContent = summary.textContent.replace(source.dataset.request + '.', lesson.dataset.request + '.');
    }
    if (game) {
      weekend = q('#r8-slot').value === '2';
      if (Number(q('#mg-count').value) > Number(game.dataset.base)) {
        const extra = q('.mg-fine', game);
        if (extra) details.push(extra.textContent);
      }
    }
    if (page === 'event') {
      if(dialog.dataset.mode==='dates')return;
      graduation = !!q('[data-occasion="graduation"][aria-pressed="true"]');
      mini = !!q('[data-pkg="mini"][aria-pressed="true"]');
      if (!graduation) weekend = !!q('[data-day="weekend"][aria-pressed="true"]');
    }

    // Calendar weekday is a cue only. Holidays and transferred days off
    // are decided by the venue. Never switch prices or reject the request.
    const day = date.validity.valid && date.valueAsDate;
    let note = '', reference = '';
    if (day) {
      const off = [0,6].includes(day.getUTCDay());
      if (graduation && date.value > '2027-06-30') {
        note = 'Дата позже 30 июня 2027 года. Какие условия доступны после окончания программы выпускных?';
        reference = 'До 30 июня 2027 года, для справки';
      } else if (weekend !== null && off !== weekend) {
        const rate = weekend ? 'выходного' : 'буднего';
        reference = 'Для справки по тарифу ' + rate + ' дня';
        note = 'По календарю это ' + dayName.format(day) + '. ' +
          (mini ? '«Алохомора» доступна только в будни. Какая программа подойдёт на эту дату?' :
           'Какой тариф действует на эту дату?');
      }
      if (page === 'museum' && box?.dataset.bill === '2' && !off &&
          day.getTime() - Date.parse(date.min) < 2 * 86400000) {
        note += (note ? ' ' : '') + 'В будни на занятие записываются минимум за два дня. Можно ли ещё записаться?';
      }
    }
    if (!details.length && !note) return;
    let text = summary.textContent;
    if (note) text = text.replace(/ Прошу проверить тариф на эту дату\.$/, '');
    if (details.length || reference) {
      const lines = text.split('\n');
      const pos = day ? lines.length - 2 : lines.length - 1;
      if (details.length) lines[pos] += ' ' + details.join(' ');
      if (reference) {
        lines[pos] = lines[pos].replace(/(?:от )?\d[\d\s]*₽/, price => price + ' (' + reference.toLowerCase() + ')');
      }
      text = lines.join('\n');
    }
    summary.textContent = text;
    if (note) {
      const notice = document.createElement('strong');
      notice.textContent = note;
      summary.append('\n', notice);
    }
  }
  // R8 resets its original memo on every open and date input. Apply additions
  // after that reset so changing the date never duplicates a line.
  root.querySelectorAll('[data-request]').forEach(button =>
    button.addEventListener('click', () => { source = button; extend(); }));
  date.addEventListener('input', extend);
})();

;
/* R9. Visible paths back to the relevant choice, in the same visit. */
;(()=>{
 const app=document.getElementById('mg5');
 if(!app||app.dataset.folio9)return;
 const page=app.dataset.page,q=(s,el=app)=>el.querySelector(s),all=(s,el=app)=>Array.from(el.querySelectorAll(s));
 app.dataset.folio9='9';
 const still=()=>app.classList.contains('mg-still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scroll=el=>{
   if(!el)return;
   if(!el.matches('button,a,input,select,summary'))el.tabIndex=-1;
   el.focus({preventScroll:true});
   const top=el.getBoundingClientRect().top+scrollY-q('.mg-head').offsetHeight-18;
   scrollTo({top:Math.max(0,top),behavior:still()?'instant':'smooth'});
 };
 const go=(el,fn)=>el&&el.addEventListener('click',e=>{e.preventDefault();fn()});
 const card=(i,expand=false)=>{
  const d=all('.mg-rates details')[i];if(!d)return;
  all('.mg-rates details').forEach(item=>{item.open=item===d});
  const btn=q('.r8-calc',d);
  if(expand && btn?.getAttribute('aria-expanded')==='false')btn.click();
  requestAnimationFrame(()=>requestAnimationFrame(()=>scroll(expand?btn:q('summary',d))));
 };
 go(q('[data-family]'),()=>card(0,true));go(q('[data-visit]'),()=>card(1));
 // The calculator is still authoritative. The gallery is a preview until explicitly applied.
 const gallery=q('.mg-gallery'),frame=q('.mg-frame'),tail=q('.nx-tail a');
 const stop=(label,fn,href='#mg-pick')=>{tail.textContent=label;tail.href=href;tail.onclick=e=>{e.preventDefault();fn()}};
 const jump=(n)=>()=>scroll(q(n));
 function sync(){
  const k=all('.mg-slide').findIndex(e=>e.getAttribute('aria-hidden')==='false');
  if(page==='event'){
   const v=gallery.dataset.venue||'dynamo';
   const label={dynamo:'в Доме Гарри',museum:'в Музее',slytherin:'в Подземелье'}[v];
   stop('Сравнить программы '+label,()=>{q('[data-spot="'+v+'"]').click();scroll(q('.mg-venues'))});
  }
  if(page==='museum'){
   if(k===1)stop('Рассмотреть экспонаты',jump('#r8-art'),'#r8-art');
   else if(k===3)stop('Выбрать мастер-класс',()=>card(2));
   else stop(k===2?'Рассчитать семейный визит':'Посмотреть билеты',()=>card(0,k===2));
  }
  if(page==='slytherin'){
   if(k===1)stop('Как проходит зельеварение',()=>{q('[data-vn-pick]')?.click();scroll(q('#vn-workshop'))},'#vn-workshop');
   else stop(k===0?'Погулять самостоятельно':'Выбрать экскурсию',()=>card(k===0?1:0));
  }
  if(page==='cafe'){
   const at=['#r-taste','#mg-map','#r8-sweet','#mg-pick'][k];
   stop(['Подобрать напиток','Как найти кофейню','Посмотреть десерты','Открыть меню'][k],()=>{
    if(k===2){q('[data-clear]').click();q('#r8-sweet details').open=true}
    scroll(q(at))
   },at);
  }
  if(page==='kvest'){
   const place=k<2?'dynamo':'slytherin';
   stop(k<2?'Квесты в Доме Гарри':'Квесты в Подземелье',()=>{q('[data-where="'+place+'"]').click();scroll(q('.mg-quests .mg-sheet'))});
  }
 }
 if(page==='cafe'){
  const flavorMap=['Сливочное пиво','Ягодный чай','Горячий шоколад','Пряный раф'];
  all('[data-flavor]').forEach((b,i)=>b.setAttribute('aria-label',b.textContent.trim()+'. '+flavorMap[i]));
 }
 frame.addEventListener('albumchange',sync);frame.addEventListener('nx:images',sync);sync();
 if(page==='kvest'){
   const result=q('#mg-results');
   const help=document.createElement('p'); help.className='nx-game-note';result.after(help);
   const detail=()=>{
     const el=q('[data-game]:not([hidden]) details[open]')?.closest('[data-game]');
     const n=+q('#mg-count').value;
     help.hidden=!el||n<2;
     if(!help.hidden){
      const price=Number(q('.w-min',el).textContent.replace(/\D/g,''));
      
      const text='Если разделить поровну, '+(price%n?'около ':'')+Math.round(price/n).toLocaleString('ru-RU')+' ₽ на человека.';
      help.textContent=text;
      const panel=q('.mg-cost',el);
      if(panel)panel.after(help);
     }
   };
   new MutationObserver(detail).observe(result,{childList:true});
   all('[data-game] details').forEach(e=>e.addEventListener('toggle',detail));detail();
 }
 if(page==='museum'){
  const group=q('.mg-rates details'),btn=q('[data-family]');
  
  const lines=all('tbody tr',group);
  const totals=[0,1].map(i=>lines.reduce((acc,row)=>acc+ Number(all('td',row)[i].textContent.replace(/\D/g,'')),0));
  const price=q('b',btn);
  if(totals[0])price.textContent=totals[0].toLocaleString('ru-RU')+' ₽';
 }
 // Show actual location on each clue without disclosing its answer.
 if(page==='kvest')all('.mg-slide').forEach((s,i)=>{
   const p=q('p',s);
   p.textContent=['Дом Гарри. Что появится над чашей на столе?','Дом Гарри. Сравните предметы на столе с узором на стекле.','Подземелье. Поищите знаки среди конвертов.','Подземелье. Успейте пройти до того, как погаснет свет.'][i]
 });
 const meter=q('.nx-reading i');
 let tick;
 function update(){tick=0;meter.style.transform='scaleX('+Math.min(1,Math.max(0,(-app.getBoundingClientRect().top)/(app.offsetHeight-innerHeight||1)))+')'}
 const refresh=()=>{if(!tick)tick=requestAnimationFrame(update)};
 addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);update();
 // Preserve the familiar gallery buttons. Give mobile readers a destination as well as a photo.
 const links=all('.w-gallery-nav button');
 function nameSlides(){
  links.forEach((b,i)=>{
   const k=q('span',b);
   if(k)k.textContent=q('h3',all('.mg-slide')[i]).textContent
  });
 }
 frame.addEventListener('nx:images',nameSlides);
})();


;
/* A short illuminated engraving for each kind of visit. No external runtime. */
;(()=>{
 const app=document.getElementById('mg5');if(!app||app.dataset.etching)return;
 const type=app.dataset.page,q=s=>app.querySelector(s),host=q('#mg-pick .mg-title .mg-deco');
 if(!host)return;
 app.dataset.etching='1';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const allowed=()=>!reduce.matches&&!app.classList.contains('mg-still')&&!document.hidden;
 const tracks=new Set(),ease='cubic-bezier(.16,.76,.22,1)';
 function play(el,frames,duration,delay=0,curve=ease){
   if(!el?.animate||!allowed())return;
   const a=el.animate(frames,{duration,easing:curve,delay,fill:'backwards'});
   tracks.add(a);a.onfinish=a.oncancel=()=>tracks.delete(a);
 }
 function cancel(){[...tracks].forEach(a=>a.cancel());tracks.clear()}
 new MutationObserver(()=>{if(!allowed())cancel()}).observe(app,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',()=>{if(!allowed())cancel()});
 reduce.addEventListener?.('change',()=>{if(reduce.matches)cancel()});
 const P=(d,cl='')=>'<path class="'+cl+'" d="'+d+'"/>';
 const C=(x,y,r,cl='')=>'<circle class="'+cl+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
 const star=(x,y,a)=>'<g transform="translate('+x+' '+y+') scale('+a+')">'+P('M0 -9Q1 -1 7 0Q1 1 0 9Q-1 1 -7 0Q-1 -1 0 -9Z','etch-star')+'</g>';
 const mirror=paths=>paths+'<g transform="translate(360 0) scale(-1 1)">'+paths+'</g>';
 const field=mirror(P('M8 54C50 54 85 43 118 53Q148 66 137 42Q131 35 123 40Q116 48 129 47M58 54q44 17 61 5M98 51q-26-26-47-10q-5 5 4 6','etch-leaf')+
    star(33,47,.62)+star(105,33,.52)+C(15,54,1.3)+C(78,66,1.3)+C(117,28,1));
 const scroll=mirror(P('M146 47Q121 44 108 18Q106 46 128 55M108 29Q95 24 85 20Q89 40 122 51M93 35Q75 33 67 29Q76 48 111 49M77 42L59 42Q72 57 112 56M89 54Q104 68 139 63M116 54Q122 60 136 59M134 54L115 38M76 37L103 46M88 51l14 1','etch-wing'));
 const halo=mirror(star(130,24,.82)+star(146,69,.65)+star(113,64,.55));
 const motifs={
 event:scroll+'<g class="etch-main">'+P('M144 32H216V77H144Z','etch-solid')+P('M144 34L180 61L216 34M144 77L170 54M190 54L216 77M149 38H211M150 73H210')+C(180,57,9,'etch-wax')+C(180,57,6)+star(180,57,.48)+'</g>'+star(180,18,.8),
 museum:halo+P('M142 39Q162 34 180 47Q198 34 218 39V75Q196 70 180 81Q164 70 142 75Z','etch-solid')+mirror(P('M146 69V33Q163 34 180 46L180 78Q161 66 146 69ZM151 42Q166 43 174 49M151 49Q165 50 174 56M151 56Q162 56 174 63M151 63L162 64'))+
  '<g class="etch-page">'+P('M180 76L178 41Q174 26 162 19L163 54Q176 61 180 76Z','etch-solid')+P('M180 70L182 42L197 23L195 53Z','etch-solid')+'</g>'+star(180,16,1.05),
 slytherin:halo+P('M165 26H195L193 33H167ZM170 33V43C130 77 176 91 199 78Q222 65 190 43V33M161 22Q180 16 199 22','etch-main')+
  P('M155 60Q168 51 181 59Q194 67 205 57C213 85 145 87 155 60Z','etch-glass')+P('M160 62Q160 71 171 73M175 43V35M154 80H206')+C(180,13,5,'etch-bubble')+C(192,6,2.4,'etch-bubble')+C(169,6,2.8,'etch-bubble')+star(186,68,.6),
 cafe:halo+P('M146 46Q148 77 178 77T210 46ZM209 48C241 35 222 70 202 65M136 77H224L202 83H158ZM154 55Q177 60 202 55M157 61Q161 71 174 72','etch-main')+
  P('M181 40C211 20 169 6 178 24C159 5 144 25 181 40M170 40Q148 31 152 18M191 40Q207 29 199 15','etch-steam')+star(178,66,.66),
 kvest:halo+'<g transform="rotate(-27 180 50)"><g class="etch-key">'+C(151,50,13,'etch-solid')+C(151,50,9)+C(151,50,3)+P('M164 47H219V53H215V62H210V57H206V62H201V53H164M169 44V56M174 44V56M180 50H211M136 50H131','etch-main')+'</g></g>'+P('M166 24A30 30 0 0 1 205 36M198 74A30 30 0 0 1 158 70')+star(173,23,.9)+star(191,75,.7)
 };
 host.classList.add('nx-insignia');
 host.innerHTML='<svg aria-hidden="true" focusable="false" viewBox="0 0 360 94" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none">'+(type==='event'?halo:field)+motifs[type]+'</svg>';
 function etch(){
   if(!allowed())return;
   const components=s=>Array.from(host.querySelectorAll(s));
   components('path:not(.etch-star,.etch-wing,.etch-solid,.etch-glass,.etch-steam)').forEach((el,i)=>{
    const l=el.getTotalLength();
    play(el,[{strokeDasharray:l,strokeDashoffset:l,opacity:.08},{strokeDasharray:l,strokeDashoffset:0,opacity:1}],980,(i%7)*60);
   });
   components('.etch-star').forEach((el,i)=>play(el,[{transform:'scale(.1) rotate(-35deg)',opacity:0},{transform:'scale(1.38)',opacity:1,offset:.46},{transform:'scale(1)',opacity:1}],820,240+i*82));
   components('.etch-wing').forEach(el=>play(el,[{transform:'rotate(-24deg)'},{transform:'rotate(13deg)'},{transform:'rotate(-14deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}],1550,10,'ease-in-out'));
   play(q('.etch-key'),[{transform:'translate(-28px,14px) rotate(-32deg)',opacity:.1},{transform:'translate(2px,-3px) rotate(14deg)',opacity:1},{transform:'none'}],1340);
   play(q('.etch-page'),[{transform:'perspective(140px) rotateY(-117deg)'},{transform:'perspective(140px) rotateY(18deg)'},{transform:'none'}],1520);
   play(q('.etch-steam'),[{transform:'translateY(17px) scale(.5)',opacity:0},{transform:'translateY(-3px)',opacity:1},{transform:'none'}],1400,240);
   components('.etch-bubble').forEach((el,i)=>play(el,[{transform:'translateY(35px) scale(.18)',opacity:0},{opacity:1,offset:.3},{transform:'translateY(-3px)'},{transform:'none'}],1190,130*i));
   play(q('.etch-glass'),[{transform:'scaleY(.04)'},{transform:'scaleY(1.24)'},{transform:'none'}],1080,110);
 }
 const marked=new Set();
 const peek=el=>{
   if(marked.has(el)||!allowed())return;
   marked.add(el);
   if(el===host){etch();return}
   const motion=el.querySelector('img');
   if(!motion)return;
   play(el,[{clipPath:'inset(5% 0 8% 0 round 3px)',opacity:.62},{clipPath:'inset(0 0 0 0 round 0)',opacity:1}],820);
   play(motion,[{transform:'scale(1.07)'},{transform:'none'}],1230);
 };
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.18){peek(e.target);io.unobserve(e.target)}}),{threshold:[.2]});
  io.observe(host);
  app.querySelectorAll('.r5-feature .r5-view,.mg-preview .mg-arch>div,.r-class img,.vn-objects figure').forEach(x=>io.observe(x));
 }
 const stage=q('.mg-frame');
 stage.addEventListener('albumchange',()=>{
   const nx=q('.mg-slide[aria-hidden=false]');
   const shot=nx.querySelector('img');
   if(!allowed()||!shot)return;
   const heading=q('.mg-slide[aria-hidden=false] figcaption h3');
   play(heading,[{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'none'}],520,95);
   const iris=type==='museum'||type==='slytherin';
   // Keep the frame fixed, so the existing light animation still follows the photographed object.
   play(shot,iris?[{clipPath:'circle(19% at 50% 46%)'},{clipPath:'circle(85% at 50% 46%)'}]:
     [{clipPath:stage.dataset.reverse==='true'?'inset(0 0 0 45%)':'inset(0 45% 0 0)'},{clipPath:'inset(0)'}],390);
 });
 // Pause immediately even in the middle of initial animation.
 const crest=q('.mg-intro .mg-emblem');
 if(crest&&allowed())play(crest,[{opacity:.6,translate:'0 -8px'},{opacity:1,translate:'0 0'}],880);
 const film=q('.mg-hero .mg-film');
 if(film)film.addEventListener('pointerenter',()=>play(film.querySelector('span'),[{scale:1},{scale:1.13},{scale:1}],440));
})();

;
;(() => {
  const root = document.querySelector('#mg5[data-page="kvest"]');
  const picker = root?.querySelector('.q10-games');
  if (!picker || picker.dataset.ready) return;
  picker.dataset.ready = '1';
  const quiet = matchMedia('(prefers-reduced-motion: reduce)');
  const prices = [...picker.querySelectorAll('.w-min')];
  const previous = new Map(prices.map(el => [el, el.textContent]));
  const running = new Map();
  function stop() {
    for (const effect of running.values()) effect.cancel();
    running.clear();
  }
  // Keep the new total immediately available to assistive technology and the request dialog.
  function refresh() {
    const still = root.classList.contains('mg-still') || quiet.matches;
    for (const el of prices) {
      if (previous.get(el) === el.textContent) continue;
      previous.set(el, el.textContent);
      running.get(el)?.cancel();
      if (still || !el.animate || el.closest('[hidden]')) continue;
      const effect = el.animate([
        { opacity: .58, transform: 'translateY(3px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {duration: 255, easing: 'ease-out'});
      running.set(el, effect);
      effect.onfinish = () => running.delete(el);
    }
  }
  new MutationObserver(refresh).observe(picker.querySelector('#mg-results'), { childList: true });
  root.querySelectorAll('[data-motion]').forEach(button => button.addEventListener('click', stop));
  quiet.addEventListener?.('change', stop);
})();

;

;(() => {
  const cafe = document.querySelector('#mg5[data-page="cafe"]');
  if (!cafe) return;
  const scene = cafe.querySelector('.mg-hero .mg-scene');
  const cup = scene?.querySelector('.dg-cup');
  const photo = scene?.querySelector('img');
  const button = cafe.querySelector('.mg-hero button.fx-main');
  const status = cafe.querySelector('.dg-status');
  if (!cup || !button || !photo || cup.dataset.bound) return;
  cup.dataset.bound = '1';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => reduce.matches || cafe.classList.contains('mg-still');

  // The foot of the glass is on the free area beside the red menu.
  // Compute its coordinates in the photograph, accounting for object-fit: cover.
  function place() {
    const w = scene.clientWidth, h = scene.clientHeight;
    const iw = photo.naturalWidth || 1500, ih = photo.naturalHeight || 1000;
    const scale = Math.max(w / iw, h / ih);
    const [u,v] = getComputedStyle(photo).objectPosition.split(' ').map(
      x => x.endsWith('%') ? parseFloat(x) / 100 : .5
    );
    cup.style.left = (w - iw * scale) * u + iw * scale * .475 + 'px';
    cup.style.top = (h - ih * scale) * v + ih * scale * .719 + 'px';
    cup.style.width = ih * scale * .168 + 'px';
  }
  if ('ResizeObserver' in window) new ResizeObserver(place).observe(scene);
  else window.addEventListener('resize', place);
  photo.addEventListener('load', place);
  place();

  let announcement;
  button.addEventListener('click', () => {
    place();
    clearTimeout(announcement);
    status.textContent = '';
    cup.classList.remove('dg-served');
    const box = cup.getBoundingClientRect();
    const head = cafe.querySelector('.mg-head').offsetHeight;
    if (box.bottom > innerHeight || box.top + box.height * .2 < head) {
      cup.scrollIntoView({block:'center', behavior:still() ? 'instant' : 'smooth'});
    }
    cup.classList.add('dg-served');
    announcement = setTimeout(() => {
      status.textContent = 'Сливочное пиво появилось на столике у окна.';
    }, still() ? 30 : 850);
  });
})();


/* Venue stories. Scoped to one transferable T123 wrapper. */
;(()=>{
 const root=document.getElementById('mg5');
 if(!root || root.dataset.stories==='11')return;
 root.dataset.stories='11';
 const one=s=>root.querySelector(s), list=s=>Array.from(root.querySelectorAll(s));
 const motion=()=>!root.classList.contains('mg-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const scroll=el=>el.scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'});
 const enter=el=>{
   if(!el||!motion()||!el.animate)return;
   el.animate([{opacity:.18,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270,easing:'cubic-bezier(.2,.72,.28,1)'});
 };
 if(one('#extras')){
  const img=one('.x-still'), controls=list('.x-act'), ask=one('.x-ask'), submit=one('#mg-pick [data-request]');
  function draw(){
   if(!motion()||!img.animate)return;
   for(const a of img.getAnimations({subtree:true}))a.cancel();
   const [first,second,stars]=img.querySelectorAll('svg>*');
   [first,second].forEach((el,i)=>el.animate([{strokeDashoffset:1,opacity:.2},{strokeDashoffset:0,opacity:1,offset:.60},{strokeDashoffset:0,opacity:0}],{duration:1400,delay:i*130,easing:'cubic-bezier(.35,.15,.25,1)'}));
   stars.animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'scale(1)',offset:.38},{opacity:0,transform:'scale(1.02)'}],{duration:720,delay:510});
  }
  if('IntersectionObserver' in window){
   const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){draw();io.disconnect();}},{threshold:.44});io.observe(img);
  }
  root.addEventListener('click',ev=>{
   if(ev.target.closest('[data-motion],.nx-pause')&&root.classList.contains('mg-still')){
    for(const node of [img,...controls,...list('.x-group')])node.getAnimations?.({subtree:true}).forEach(a=>a.cancel());
   }
  });
  controls.forEach(e=>e.addEventListener('toggle',()=>{
   if(!e.open)return;
   controls.forEach(x=>{if(x!==e)x.open=false;});
   enter(e.querySelector('p'));
   if(!motion()||!e.animate)return;
   e.querySelector('.r22-photo')?.animate([{transform:'scale(.96)',opacity:.78},{transform:'scale(1)',opacity:1}],{duration:310,easing:'ease-out'});
   if(img.getBoundingClientRect().bottom>120)draw();
  }));
  list('.x-group').forEach(e=>e.addEventListener('toggle',()=>{if(e.open)enter(e.querySelector('div'))}));
  const tally=()=> {
   const n=list('[data-extra11]:checked').length;
   list('.x-group').forEach(e=>{const c=e.querySelectorAll('input:checked').length; e.querySelector('summary span').textContent=c?'('+c+')':'';});
   one('.x-reset').hidden=n===0;
   if(window.MGExtras)window.MGExtras.render();
   else one('.x-picked').textContent=n?'Выбрано услуг '+n+'. Стоимость уточнит менеджер.':'Дополнения считаются отдельно.';
   const link=one('.x-to-extras');
   link.textContent=n?'Изменить услуги ('+n+')':'Дополнительные услуги ↓';
  };
  list('[data-extra11]').forEach(x=>x.addEventListener('change',tally));
  one('.x-reset').addEventListener('click',()=>{list('[data-extra11]').forEach(x=>x.checked=false);tally();one('#extras summary').focus({preventScroll:true});});
  function sync(){
   ask.textContent=submit.disabled?'Выбрать пакет ↑':'Получить предложение';
   const label=one('.mg-choice[aria-pressed="true"] strong')?.textContent;
   const el=one('.x-base'); if(el)el.textContent=label&&!submit.disabled?[one('.mg-recap .v-picked')?.textContent,'«'+label+'»',one('.w-context')?.textContent].filter(Boolean).join(' · '):'';
   window.MGExtras?.render();
  }
  new MutationObserver(sync).observe(one('#mg-pick'),{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','aria-pressed']});
  ask.addEventListener('click',()=>{
   if(submit.disabled){scroll(one('#mg-pick'));return;}
   submit.click();
  });
  sync();tally();
 }

})();


(()=>{
 const diary=document.getElementById('mg5').querySelector('.dg-journal');
 if(!diary||!window.IntersectionObserver||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const io=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting)return;
   if(!diary.closest('.mg-still,.still')&&!document.documentElement.classList.contains('still'))diary.classList.add('dg-turned');
   io.disconnect()
 },{threshold:.28});
 io.observe(diary)
})();

;(()=>{const container=document.getElementById('mg5');if(!container)return;
 const more=container.querySelector('.r22-info button');
 container.querySelectorAll('.r22-review').forEach(item=>item.addEventListener('toggle',()=>{item.querySelector('summary b').textContent=item.open?'Свернуть':'Подробнее'}));
 if(more)more.onclick=()=>{const show=more.getAttribute('aria-expanded')!=='true';
 more.setAttribute('aria-expanded',String(show));more.querySelector('b').textContent=show?'−':'+';
 container.querySelector('#r22-extra').hidden=!show;};
 (function (container) {
  const doc = container.ownerDocument || document;
  const dialog = doc.createElement('dialog');
  if (!dialog.showModal) return;
  dialog.className = 'r22-enlarged';
  dialog.innerHTML = '<header><strong></strong><button type="button" aria-label="Закрыть">×</button></header><img alt=""><a target="_blank" rel="noopener">Открыть в полном размере ↗</a>';
  (container.querySelector('.dg-page') || container).append(dialog);
  const large = dialog.querySelector('img');
  let caller, oldOverflow;
  container.addEventListener('click', function(e) {
    const link = e.target.closest('a[data-r22-photo]');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
    e.preventDefault();
    caller = link;
    dialog.querySelector('strong').textContent = link.dataset.r22Photo;
    dialog.setAttribute('aria-label',link.dataset.r22Photo);
    large.alt = link.querySelector('img').alt;
    large.src = link.href;
    dialog.querySelector('a').href = link.href;
    oldOverflow = doc.documentElement.style.overflow;
    doc.documentElement.style.overflow = 'hidden';
    dialog.showModal();
  });
  dialog.addEventListener('click',function(e) {
    if (e.target.closest('button') || e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close',function(){
    doc.documentElement.style.overflow = oldOverflow;
    large.removeAttribute('src');
    if (caller?.isConnected) caller.focus({preventScroll:true});
  });
})(container);

})();
