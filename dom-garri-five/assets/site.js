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
 all('[data-motion]').forEach(x=>x.textContent=value?'Включить анимацию':'Остановить анимацию');
}
motion(still);
on('[data-motion]',()=>motion(!still));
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
}
on('[data-pin],[data-station]',el=>city(el.dataset.pin||el.dataset.station));
let generation=0;
async function change(filename,alt){
 const id=++generation,box=$('.mg-arch div'),old=$('img',box);
 const src=new URL(filename+'.webp',assets).href;
 if(src===old.src){$('.mg-arch figcaption').textContent=alt;return;}
 const img=new Image();
 img.alt=alt;img.src=src;img.style.opacity='0';
 try{await img.decode()}catch{return}
 if(generation!==id)return;
 box.prepend(img);
 $('.mg-arch figcaption').textContent=alt;
 img.getBoundingClientRect();img.style.opacity='1';
 setTimeout(()=>{if(img===box.firstElementChild)[...box.children].slice(1).forEach(x=>x.remove());},still?0:600);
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
near($('.mg-map'),()=>all('.mg-map template').forEach(mount));
let index=0,spin=0;
async function turn(dir){
 const next=(index+dir+slides.length)%slides.length, token=++spin;
 mount($('template',slides[next]));const img=$('img',slides[next]);img.loading='eager';
 try{await img.decode()}catch{return}
 if(token!==spin)return;
 index=next;slides.forEach((s,i)=>s.setAttribute('aria-hidden',i!==index));
 $('.mg-turn span').textContent='0'+(index+1)+' / 0'+slides.length;
}
on('[data-dir]',b=>turn(+b.dataset.dir));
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
  box.innerHTML='<b>'+text+'</b><p>'+a.includes+'</p><p>'+a.note+'</p>'+(showPick?'<label>Шоу на выбор <select id="mg-show"><option>Фокусы</option><option>Тесла</option><option>Крио</option></select></label>':'');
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
  change(places[place][1],places[place][2]);city(place);update();
 }
 on('[data-spot]',b=>{if(place!==b.dataset.spot){place=b.dataset.spot;choose();}});
 on('[data-day]',b=>{day=b.dataset.day;update();});
 on('[data-occasion]',b=>{if(kind!==b.dataset.occasion){kind=b.dataset.occasion;choose();}});
 on('[data-pkg]',b=>{selected=b.dataset.pkg;update();});
 choose();counter(update);
}
if(page==='kvest'){
 let where=venue==='dynamo'||venue==='slytherin'?venue:'all';
 const list=all('[data-game]');
 function reveal(el){
  const k=el.dataset.loc;
  change(el.dataset.photo,'Игра · '+(k==='dynamo'?'Динамо':'Проспект Мира'));
  city(k);$('.mg-quests>.mg-sheet>.mg-more').href=partyRoute(k);
 }
 function filter(){
  pressed('where',where);const n=+field.value;
  const matches=list.filter(el=>{
   const d=el.dataset;
   el.hidden=(where!=='all'&&d.loc!==where)||+d.age>+$('#mg-age').value||+d.limit<n;
   const sums=d.sums.split(',');
   all('.mg-cost b',el).forEach((b,i)=>b.textContent=rub(+sums[i]+Math.max(n-d.base,0)*800));
   return !el.hidden;
  });
  const active=matches.find(x=>x.open)||matches[0];
  list.forEach(x=>x.open=x===active);
  const endings=['игр','игра','игры','игры','игры','игр'];
  $('#mg-results').textContent=active?matches.length+' '+endings[matches.length]+' · Стоимость за всю команду':'Для такой команды здесь нет игры. Выберите другую площадку или программу для группы.';
  if(active)reveal(active);
  else {
   $('.mg-quests>.mg-sheet>.mg-more').href=where==='all'?root.dataset.event+'#mg-pick':partyRoute(where);
   if(where!=='all')city(where);
  }
 }
 on('[data-where]',b=>{where=b.dataset.where;filter()});
 $('#mg-age').onchange=filter;counter(filter);filter();
 list.forEach(el=>el.addEventListener('toggle',()=>{
  if(el.open&&!el.hidden){list.forEach(x=>{if(x!==el)x.open=false;});reveal(el);}
 }));
}
all('.mg-rates details,.mg-taste details').forEach(el=>el.addEventListener('toggle',()=>{
 if(!el.open)return;
 all('details',el.parentElement).forEach(x=>{if(x!==el)x.open=false;});
 if(el.dataset.taste)change(el.dataset.taste,el.dataset.taste==='disk-14-005'?'Пирог к чаю':'В кофейне «Три метлы»');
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
