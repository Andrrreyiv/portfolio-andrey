/* house.js */
(()=>{
'use strict';
const q=s=>document.querySelector(s), modal=q('#dialog'), content=q('#body'), close=q('.close');
const arrow='<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
const mark='<img class="sheet-mark" src="tower.svg" alt="">';
const home='https://xn--80afcsrlra.xn--p1ai/', booking=home+'#bron', tour='https://qtickets.ru/event/215202?base_color=1481a8';
const programs=[
 ['Экскурсия по дому','1 час · от 1 390 ₽ за гостя','Первые полчаса гид проведёт вас по залам четырёх факультетов. Следующие полчаса оставьте на фотографии в мантии и чай с печеньем.','По будням 1 390 ₽, по выходным 1 490 ₽. Дети от 4 до 14 лет приходят со взрослым.','Выбрать сеанс',tour,'Продажа билетов на Qtickets'],
 ['Квесты','от 5 900 ₽ за команду','Соберите команду и ищите подсказки среди волшебных вещей. В одном из квестов юным волшебникам предстоит разгадать тайну четырёх факультетов.','У каждого сюжета свои площадка, возраст и размер команды. Сравните их перед записью.','Выбрать квест',home+'kvest'],
 ['Мастер-классы','45 минут · от 1 890 ₽ за гостя','Что вам ближе? Создать свою первую волшебную палочку, сварить зелье или разобраться в древних рунах?','По будням 1 890 ₽, по выходным 2 090 ₽. Можно объединить занятие с экскурсией.','Записаться',booking,'Предварительная запись на сайте Дома Гарри'],
 ['Праздники','от 19 900 ₽ за праздник','Соберите друзей за праздничным столом. Выберите площадку, добавьте волшебный урок или квест для всей компании.','Стоимость зависит от площадки, программы и числа гостей. На сайте можно сравнить варианты и согласовать дату.','Подобрать праздник',home+'event']
];
const option=(text,note,to)=>'<a target="_blank" rel="noopener noreferrer" href="'+to+'"><span>'+text+'<small>'+note+'</small></span>'+arrow+'</a>';
const page=(title,body,cta='',url='',sub='')=>{
 let link=url.startsWith('#')?'<a class="cardlink" href="'+url+'">'+cta+arrow+'</a>':url?'<a class="cardlink" target="_blank" rel="noopener noreferrer" href="'+url+'">'+cta+arrow+'</a>':'';
 return '<h2 id="dialog-name">'+title+'</h2>'+body+link+(sub?'<small class="out">'+sub+'</small>':'')
};
function view(kind){
if(kind==='letter')return mark+page('Вам письмо!','<p>Дорогой гость,</p><p>За красной дверью на Верхней Масловке вас ждут четыре гостиные. Мы уже приготовили для вас мантию. С чего начнём?</p><div class="options wishes"><button data-open="1">Найти тайник'+arrow+'</button><button data-open="2">Сварить зелье'+arrow+'</button><button data-open="3">Собрать друзей'+arrow+'</button></div><p class="signed">Ваш Дом Гарри</p>');
 if(kind==='menu')return page('Дом Гарри','<div class="options"><a href="#programs">Программы'+arrow+'</a><a href="#halls">Залы факультетов'+arrow+'</a><a href="#visit">Билеты и цены'+arrow+'</a><a href="#occasions">Праздники и свидания'+arrow+'</a><a href="#places">Все площадки'+arrow+'</a><a href="#answers">Вопросы и ответы'+arrow+'</a><a href="#guests">Отзывы и фото'+arrow+'</a><a href="#where">Как добраться'+arrow+'</a><button data-open="tickets">Запись онлайн'+arrow+'</button></div>');
 if(kind==='about')return mark+page('Дом Гарри','<p>Недалеко от метро «Динамо» спрятался дом с четырьмя залами по мотивам факультетов Хогвартса.</p><p>Примерьте мантию, выберите волшебную палочку и отправляйтесь на экскурсию. А если хотите исследовать комнаты в своём темпе, запишитесь на самостоятельное посещение.</p>','Посмотреть программы','#programs');
 if(kind==='where')return mark+page('Как добраться','<p>Москва, ул. Верхняя Масловка, 21</p><p>От метро «Петровский парк» около 5 минут пешком, выход № 4. От «Динамо» около 8 минут, выход № 1.</p><p>Войдите во двор и найдите красную дверь с метлой между вторым и третьим подъездами.</p>','Открыть на карте','https://yandex.ru/maps/org/dom_garri/217734579381/');
 if(kind==='tickets')return mark+page('Билеты и запись','<div class="options">'+option('Экскурсия с гидом','Купить на Qtickets · от 1 390 ₽',tour)+option('Самостоятельный визит','Заявка на сайте · от 890 ₽',booking)+option('Мастер-класс','Заявка на сайте · от 1 890 ₽',booking)+'<a href="#visit">Рассчитать стоимость'+arrow+'</a><a href="#occasions">Праздники и группы'+arrow+'</a></div>','','','Предварительную запись подтверждает администратор.');
 const [name,price,first,last,label,link,sub]=programs[Number(kind)];
 return '<div class="art door-'+kind+'" aria-hidden="true"><div class="picture"><img src="'+['assets/redroom.webp','assets/game.webp','assets/por.webp','assets/cake.webp'][Number(kind)]+'" alt=""></div></div>'+page(name,'<strong>'+price+'</strong><p>'+first+'</p><p>'+last+'</p>',label,link,sub||'На официальном сайте Дома Гарри');
}
function motion(){return !document.documentElement.classList.contains('still')}
function show(kind){
 const before=q('#letter').getBoundingClientRect();
 const wasOpen=modal.open;modal.dataset.page=kind;content.innerHTML=view(kind);
 if(!wasOpen)modal.showModal();close.focus({preventScroll:true});q('.sheet').scrollTop=0;
 modal.getAnimations({subtree:true}).forEach(a=>a.cancel());
 if(!motion()||kind==='souvenir')return;
 const sheet=q('.sheet'),ease='cubic-bezier(.18,.8,.25,1)';
 if(kind==='letter'){
  const dest=sheet.getBoundingClientRect(),dx=before.x+before.width/2-dest.x-dest.width/2,dy=before.y+before.height/2-dest.y-dest.height/2;
  sheet.animate([{transform:'perspective(1200px) translate('+dx+'px,'+dy+'px) rotateZ(-11deg) rotateX(47deg) scale(.27)',clipPath:'inset(34% 0)',opacity:.3},{transform:'perspective(1200px) translate(0,0) rotateZ(2deg) rotateX(9deg) scale(.94)',clipPath:'inset(24% 0)',opacity:1,offset:.46},{transform:'perspective(1200px) rotateX(0deg)',clipPath:'inset(0% 0)',opacity:1}],{duration:860,easing:'cubic-bezier(.3,.02,.1,1)'});
  [...content.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:400,delay:345+i*70,easing:ease,fill:'backwards'}));
  bells([554.37,830.61,1108.73]);
 }else{sheet.animate([{opacity:.18,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:400,easing:ease});bells([554.37,830.61])}
}
function hide(){modal.close()}
close.addEventListener('click',hide);
modal.addEventListener('click',ev=>{if(ev.target===modal)hide()});
document.addEventListener('click',ev=>{
 const trigger=ev.target.closest('[data-open]');
 if(trigger){show(trigger.dataset.open);return}
 const link=ev.target.closest('a[href^="#"]');
 if(!link)return;
 const target=q(link.hash);if(!target)return;
 if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
 if(modal.open)hide();
 ev.preventDefault();
 if(location.hash!==link.hash){try{history.pushState(null,'',link.hash)}catch{}}
 target.focus({preventScroll:true});target.scrollIntoView({behavior:motion()?'smooth':'instant'});
 if(target.id==='programs')bells([440,659.26,880])
});
const sound=q('#sound'), track=q('#score'), word=q('.word'),status=q('#status');
let on=false,ac,fadeId,seq=0;
function bells(notes){
 if(!ac||!on||ac.state!=='running')return;
 notes.forEach((f,i)=>{
  const osc=ac.createOscillator(),gain=ac.createGain(),now=ac.currentTime+i*.12;
  osc.frequency.value=f;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.011/(1+i*.35),now+.023);gain.gain.exponentialRampToValueAtTime(.0001,now+1.6);
  osc.connect(gain);gain.connect(ac.destination);osc.start(now);osc.stop(now+1.65)
 })
}
function state(v){
 on=v;sound.setAttribute('aria-pressed',String(v));sound.setAttribute('aria-label',v?'Выключить музыку':'Включить музыку');word.textContent=v?'Выключить музыку':'Включить музыку'
}
sound.addEventListener('click',async()=>{
 const id=++seq;cancelAnimationFrame(fadeId);
 if(on){state(false);track.pause();return}
 state(true);track.volume=.01;
 try{
  if(window.AudioContext){ac=ac||new AudioContext();ac.resume().catch(()=>{})}
  await track.play();if(seq!==id)return;
  const now=performance.now();
  function fade(stamp){if(id!==seq)return;const u=Math.max(0,Math.min(1,(stamp-now)/50));track.volume=.01+u*.61;if(u<1)fadeId=requestAnimationFrame(fade)}
  fadeId=requestAnimationFrame(fade)
 }catch(e){if(id===seq){state(false);status.textContent='Не удалось загрузить музыку. Попробуйте ещё раз.';setTimeout(()=>status.textContent='',4000)}}
});
document.querySelectorAll('[data-call]').forEach(b=>b.onclick=()=>show(b.dataset.call));
document.addEventListener('magic-chime',()=>bells([440,659.26,880]));
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&on)track.pause();
 else if(on)track.play().catch(()=>state(false))
});
})();


/* album.js */
(() => {
 'use strict';
 const book=document.querySelector('#dg-viewer'),photos=Array.from(document.querySelectorAll('.dg-print'));
 if(!book||!photos.length)return;
 let index=0,from=0;
 const stage=book.querySelector('.dg-focus'), caption=book.querySelector('#dg-caption');
 function flip(n) {
  index=(n+photos.length)%photos.length;
  const src=photos[index], image=src.querySelector('img').cloneNode();
  image.loading='eager';
  stage.replaceChildren(image);
  caption.textContent=src.querySelector('span').textContent+' · '+(index+1)+' / '+photos.length
 }
 photos.forEach((p,i)=>p.addEventListener('click',()=>{flip(i);book.showModal()}));
 book.querySelector('.dg-close').onclick=()=>book.close();
 book.querySelector('.dg-ribbon button').onclick=()=>flip(index-1);
 book.querySelector('.dg-ribbon button:last-child').onclick=()=>flip(index+1);
 book.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();flip(index+(e.key==='ArrowRight'?1:-1))}
 });
 book.addEventListener('click',e=>{if(e.target===book)book.close()});
 stage.addEventListener('touchstart',e=>{from=e.touches[0].clientX},{passive:true});
 stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-from;if(Math.abs(dx)>50)flip(index+(dx<0?1:-1))},{passive:true});
})();


/* chapters.js */
(() => {
'use strict';
const q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const moving=()=>!document.documentElement.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
const chime=()=>document.dispatchEvent(new Event('magic-chime'));
const animations=new Set();
function play(element,frames,duration=700,delay=0){
 if(!moving()||!element.animate)return;
 const a=element.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.18,.7,.21,1)'});
 animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a);
 return a
}
new MutationObserver(()=>{if(!moving())animations.forEach(a=>a.cancel())}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
const tabs=all('[data-hall]'),stage=q('.theatre'),rooms=all('.room'),copy=q('.scene-text');
const descriptions=[copy.querySelector('p').textContent,
 'Зелёные стены, старинные портреты и серебряная змея. Найдите её на гербе факультета.',
 'На синем диване вас ждут подушки с письмами. А на столике у кресла притаился глобус.',
 'За длинным столом при свечах хватит места для друзей. Здесь особенно уютно отмечать день рождения.'
];
let current=0,swipe=null,changes=[];
function openHall(index){
 const next=(index+rooms.length)%rooms.length;
 if(next===current)return;
 changes.forEach(a=>a?.cancel());
 const before=rooms[current],after=rooms[next];
 stage.dataset.room=String(next);
 tabs.forEach((tab,i)=>{tab.setAttribute('aria-pressed',String(i===next));rooms[i].classList.toggle('active',i===next)});
 copy.querySelector('h3').textContent=tabs[next].textContent;
 copy.querySelector('p').textContent=descriptions[next];
 q('#counter').textContent='0'+(next+1)+' / 04';
 changes=[
  play(before,[{opacity:1},{opacity:1,offset:.46},{opacity:0}],1040),
  play(after,[{clipPath:'circle(0% at 50% 46%)',zIndex:2},{clipPath:'circle(88% at 50% 46%)',zIndex:2}],1050),
  play(q('.lit'),[{opacity:0},{opacity:1,offset:.34},{opacity:.4}],1060),
  play(copy,[{opacity:0,transform:'translateY(17px)'},{opacity:1,transform:'none'}],620,105)
 ];
 current=next;chime()
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>openHall(i));
 tab.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();openHall(e.key==='Home'?0:e.key==='End'?3:i+(e.key==='ArrowRight'?1:-1));tabs[current].focus({preventScroll:true})
 })
});
q('#next').onclick=()=>openHall(current+1);
q('#prev').onclick=()=>openHall(current-1);
stage.addEventListener('pointerdown',e=>{if(e.isPrimary&&!e.target.closest('button'))swipe=[e.clientX,e.clientY]});
stage.addEventListener('pointercancel',()=>swipe=null);
stage.addEventListener('pointerup',e=>{
 if(!swipe||!e.isPrimary)return;
 const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null;
 if(Math.abs(dx)>Math.max(46,Math.abs(dy)*1.5))openHall(current+(dx<0?1:-1))
});
const rates=[['Экскурсия','1 час',1390,1490],['Без гида','30 минут',890,990],['Мастер-класс','45 минут',1890,2090]];
const minus=q('#minus'),plus=q('#plus'),less=q('#less'),more=q('#more'),cta=q('#visit-cta'),tickets=cta.href,quick=q('#quick-order');
const money=n=>new Intl.NumberFormat('ru-RU').format(n)+' ₽';
let count=1,adults=0,flip;
function calc(){
 const type=Number(q('[name="format"]:checked').value),day=Number(q('[name="day"]:checked').value),rate=rates[type];
 const hadFocus=document.activeElement,unit=rate[2+day];
 if(type===1)adults=0;
 const total=count*unit+adults*500,group=type===0&&count>=10;
 q('#count').value=count;
 q('#adults').hidden=type===1;q('#chaperones').value=adults;
 minus.disabled=count<=1;less.disabled=adults===0;plus.disabled=more.disabled=count+adults>=15;
 if(hadFocus?.disabled){
  const next=hadFocus===minus?plus:hadFocus===plus?minus:hadFocus===more?less:more;
  if(!next.disabled)next.focus({preventScroll:true});else (minus.disabled?less:minus).focus({preventScroll:true})
 }
 q('#visit-name').textContent=rate[0];
 q('#duration').textContent=rate[1]+' · '+(day?'Выходные':'Будни');
 q('#sum').textContent=money(total);
 q('#math').textContent=count+' × '+money(unit)+(adults?' + '+adults+' × 500 ₽':'');
 q('#rules').textContent=type===1?'Цена за 30 минут. До 3 лет со взрослым бесплатно. С 4 до 14 лет нужен взрослый.':type===2?'Взрослому участнику нужен полный билет. До 3 лет со взрослым бесплатно.':group?'Здесь показана цена без скидки. От 10 участников есть групповой тариф от 1 190 ₽ на человека.':'До 3 лет со взрослым бесплатно. До 15 мест, от 10 человек есть групповой тариф.';
 const book=type!==0||group;
 cta.href=book?'https://xn--80afcsrlra.xn--p1ai/#bron':tickets;
 cta.firstChild.nodeValue=group?'Уточнить тариф ':book?'Перейти к записи ':'Купить на Qtickets ';
 q('#visit-info').textContent=book?'Укажите формат и дату на сайте Дома Гарри. Дождитесь подтверждения администратора.':'Расчёт предварительный. Дату и билеты выберите на Qtickets.';
 quick.href=cta.href;
 quick.textContent=(group?'Запросить тариф':(book?'Запись':'Билеты')+' · '+money(total));
 quick.setAttribute('aria-label',quick.textContent+'. '+rate[0]+'. '+cta.textContent.trim()+'. Откроется в новой вкладке');
 flip?.cancel();flip=play(q('#sum'),[{transform:'translateY(3px)',opacity:.8},{transform:'none',opacity:1}],190)
}
minus.onclick=()=>{count=Math.max(1,count-1);calc()};
plus.onclick=()=>{count=Math.min(15-adults,count+1);calc()};
less.onclick=()=>{adults=Math.max(0,adults-1);calc()};
more.onclick=()=>{adults=Math.min(15-count,adults+1);calc()};
q('.preferences').addEventListener('change',()=>{calc();chime()});calc();
addEventListener('pageshow',calc);
// The three pocket watches reuse the real fare table and preserve the chosen day.
all('.time-route a[data-minutes]').forEach(link=>link.addEventListener('click',ev=>{
 if(ev.button||ev.altKey||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;
 const option=q('input[name="format"][value="'+link.dataset.minutes+'"]');
 if(!option)return;
 option.checked=true;
 option.dispatchEvent(new Event('change',{bubbles:true}))
}));
const regular=q('[data-call="tickets"]');
function showTotal(){
 const bounds=q('.ticket-sheet').getBoundingClientRect();
 const inView=bounds.top<=innerHeight*.63&&bounds.bottom>104;
 if(quick.hidden===!inView)return;
 quick.hidden=!inView;regular.hidden=inView
}
addEventListener('scroll',showTotal,{passive:true});
addEventListener('resize',showTotal);showTotal();
all('details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open)play(el.querySelector('p'),[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],450)}));
for(const area of all('.embers')){
 const n=area.closest('.theatre')?45:24;
 for(let j=0;j<n;j++){
  const light=document.createElement('i');
  light.style.cssText='--x:'+Math.random()*100+'%;--size:'+(1+Math.random()*2.2)+'px;--time:'+(4+Math.random()*8)+'s;--delay:-'+Math.random()*12+'s;--drift:'+(Math.random()-.5)*140+'px';
  area.appendChild(light)
 }
}
if('IntersectionObserver' in window){
 const once=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const node=entry.target;
   once.unobserve(node);
   if(node.matches('.theatre,.door-scene')){
    play(node,[{opacity:.24,clipPath:'inset(5% 13% round 28%)'},{opacity:1,clipPath:'inset(0 0 round 0%)'}],1450)
   }else if(node.matches('.stub')){
    play(node,[{transform:'perspective(850px) rotateY(-70deg)',transformOrigin:'left center',opacity:.1},{transform:'none',transformOrigin:'left center',opacity:1}],1040,80)
   }else{
    play(node,[{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],850)
   }
  }
 },{threshold:.12});
 all('.chapter h2,.theatre,.preferences,.stub,.volume,.questions details,.door-scene,.directions p').forEach(node=>once.observe(node));
 const nearby=new IntersectionObserver(entries=>entries.forEach(e=>{e.target.querySelectorAll('.embers i').forEach(i=>i.style.animationPlayState=e.isIntersecting?'':'paused')}),{rootMargin:'140px'});
 all('.theatre,.door-scene,.volume').forEach(node=>nearby.observe(node))
}
})();


/* wonder.js */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement;
 const reduced=()=>root.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const home='https://xn--80afcsrlra.xn--p1ai/';
 const occasions=[
  [q('.event-copy p').textContent,'от 19 900 ₽ за праздник','Подобрать праздник','event'],
  ['Квест для двоих, полчаса с фотографом и подарок для пары. Вся встреча занимает один час.','14 900 ₽ за двоих','Записаться вдвоём','#bron'],
  ['Соберите друзей в отдельной гостиной или устройте фотосессию. Зал для торжества лучше выбрать за три или четыре недели.','Стоимость зависит от зала','Посмотреть залы','halls'],
  ['Соберите от 10 участников на групповую экскурсию. На одном сеансе до 15 мест. Время и состав группы согласуйте с администратором.','от 1 190 ₽ с участника','Оставить заявку','#bron']
 ];
 const places=[
  ['ул. Верхняя Масловка, 21',q('.place-info p').textContent,'Найти вход','#where','49%','40%'],
  ['проспект Мира, 119, стр. 519','Загляните в кабинеты профессоров и большой зал. После прогулки можно попробовать сливочное пиво.','Зайти в музей',home+'museum','31%','28%'],
  ['ул. Каланчёвская, 32','Спуститесь в подземелье и разыщите кабинет зельеварения.','Исследовать подземелье',home+'slytherin','22%','55%'],
  ['ул. Автозаводская, 23Б, корпус 2','Попробуйте волшебные десерты и сливочное пиво. Для фотографий в кофейне есть реквизит.','Заглянуть в кофейню',home+'cafe','79%','48%']
 ];
 const running=new Map();
 function reveal(el){
  running.get(el)?.cancel();
  if(reduced()||!el.animate)return;
  running.set(el,el.animate([{opacity:.34,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'ease-out'}))
 }
 new MutationObserver(()=>{if(reduced())running.forEach(a=>a.cancel())}).observe(root,{attributes:true,attributeFilter:['class']});
 function switcher(selector,arr,update){
  const buttons=all(selector);
  buttons.forEach((b,i)=>{
   b.onclick=()=>{
    if(b.getAttribute('aria-pressed')==='true')return;
    buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
    update(arr[i],i);document.dispatchEvent(new Event('magic-chime'))
   };
   b.onkeydown=e=>{
    const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
    if(!d)return;e.preventDefault();
    const next=buttons[(i+d+buttons.length)%buttons.length];next.focus({preventScroll:true});next.click()
   }
  })
 }
 // The two versions always compare the same occasion. Only the active one announces it.
 const feasts=all('.feast');
 feasts.forEach(panel=>{
  switcher('#'+panel.id+' [data-occasion]',occasions,([desc,cost,label,slug],index)=>{
   feasts.forEach(section=>{
    const copy=section.querySelector('.event-copy'),link=section.querySelector('a.gold');
    copy.setAttribute('aria-live',section===panel?'polite':'off');
    section.querySelectorAll('[data-occasion]').forEach((button,j)=>{
     button.setAttribute('aria-pressed',String(j===index))
    });
    copy.querySelector('p').textContent=desc;copy.querySelector('strong').textContent=cost;
    link.querySelector('span').textContent=label;link.href=home+slug;
    if(section===panel)reveal(copy)
   })
  })
 });
 switcher('[data-place]',places,([addr,desc,label,href,x,y])=>{
  q('.place-info strong').textContent=addr;q('.place-info p').textContent=desc;
  const link=q('#place-go');link.querySelector('span').textContent=label;
  link.setAttribute('href',href);
  if(href.startsWith('#')){link.removeAttribute('target');link.removeAttribute('rel')}
  else{link.target='_blank';link.rel='noopener noreferrer'}
  const lantern=q('.town-light');lantern.style.left=x;lantern.style.top=y;
  reveal(q('.place-info'))
 });
 /* Small alternating footprints follow the curved ink line on the miniature. */
 const line=q('.magic-ink path'),total=line.getTotalLength(),track=q('.track');
 for(let i=0;i<34;i++){
  const t=(i+1)*total/35,pt=line.getPointAtLength(t),next=line.getPointAtLength(t+3);
  const a=Math.atan2(next.y-pt.y,next.x-pt.x)*180/Math.PI;
  const foot=document.createElementNS('http://www.w3.org/2000/svg','path');
  foot.setAttribute('d','M-5-3Q-7 0-5 3L-9 3Q-11 0-9-3ZM-3-3C2-3 3-6 8-4Q13 1 8 4Q4 6-3 3Z');
  foot.setAttribute('transform','translate('+pt.x+' '+pt.y+') rotate('+a+') translate(0 '+(i%2?7:-7)+')');
  foot.style.animationDelay=(i*.185)+'s';track.appendChild(foot)
 }
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   for(const e of entries)e.target.classList.toggle('dormant',!e.isIntersecting)
  },{rootMargin:'60px'});
  all('.banquet,.town').forEach(el=>io.observe(el))
 }
})();


(()=>{const q=s=>document.querySelector(s);
// Follow the price link to the exact weekday offer. Ordinary navigation preserves choices.
 q('a.from').addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  q('[name="day"][value="0"]').checked=true;
  const unguided=q('[name="format"][value="1"]');unguided.checked=true;
  unguided.dispatchEvent(new Event('change',{bubbles:true}))
 });
 
})();
/* live.js */
/* Real photographs stay legible without motion. Never gate ticket links behind effects. */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement;
 // Keep the first view independent of the album and the four halls.
 function paint(img){
   if(!img?.dataset.src)return;
   img.loading='eager';
   img.src=img.dataset.src;
   img.removeAttribute('data-src');
 }
 const lazy=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){
     paint(e.target);lazy.unobserve(e.target);
   }
 },{rootMargin:'0px 0px 96px 0px'});
 all('img[data-src]').forEach(img=>lazy.observe(img));
 // Start the destination's photos on the same input frame as an anchor jump.
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(a && a.hash && /^#[a-z-]+$/.test(a.hash)){
     const section=q(a.hash);
     section?.querySelectorAll('img[data-src]').forEach(paint);
   }
   const photo=e.target.closest('.dg-print,.program')?.querySelector('img');
   if(photo)paint(photo);
 },true);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduced.matches || root.classList.contains('still');
 const running=new Set();
 const shine=(el,frames,ms,delay=0)=>{
   if(quiet()||!el.animate)return;
   const anim=el.animate(frames,{duration:ms,delay,easing:'cubic-bezier(.16,.76,.24,1)',fill:'backwards'});
   running.add(anim);
   anim.onfinish=anim.oncancel=()=>running.delete(anim);
 };
 const stop=()=>{if(quiet())running.forEach(a=>a.cancel())};
 new MutationObserver(stop).observe(root,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',stop);
 const hall=q('.theatre'), company=q('#company');
 function occupancy(yes){
   hall.classList.toggle('populated',yes);
   company.setAttribute('aria-pressed',String(yes));
   company.querySelector('span').textContent=yes?'Показать интерьер':'Показать с гостями';
 }
 new MutationObserver(()=>{
   company.hidden=!['0','2'].includes(hall.dataset.room);
   occupancy(false);
 }).observe(hall,{attributes:true,attributeFilter:['data-room']});
 company.addEventListener('click',()=>{
   occupancy(!hall.classList.contains('populated'));
   document.dispatchEvent(new Event('magic-chime'));
 });
 const occasion=q('#occasions'), wish=q('#wish'), photo=q('.banquet img');
 const stills=['assets/birthday.webp','assets/red.webp','assets/table.webp','assets/blue.webp'];
 const titles=['День рождения','Вечер вдвоём','Зал для друзей','Всем классом'];
 let serial=0;
 all('[data-occasion]').forEach((btn,i)=>btn.addEventListener('click',async ()=>{
   let current=++serial;
   wish.hidden=i!==0;
   occasion.dataset.event=i;
   q('#oc-title').textContent=titles[i];
   photo.removeAttribute("data-src");photo.src=stills[i];
   try{await photo.decode()}catch{}
   if(current===serial)shine(photo,[{opacity:.42,transform:'scale(1.055)'},{opacity:1,transform:'scale(1)'}],790)
 }));
 let reset;
 wish.addEventListener('click',()=>{
   const words=wish.querySelector('span');
   words.textContent='Пусть сбудется!';
   clearTimeout(reset);reset=setTimeout(()=>words.textContent='Загадать желание',3400);
   document.dispatchEvent(new Event('magic-chime'));
   if(quiet())return;
   const box=wish.getBoundingClientRect(), zone=occasion.getBoundingClientRect();
   const ox=box.left+box.width/2-zone.left, oy=box.top+box.height/2-zone.top;
   const radius=Math.min(zone.width*.5,zone.height*.63);
   const count=zone.width<700?26:48;
   for(let j=0;j<count;j++){
     const spark=document.createElement('i');
     spark.className='wish-star';
     spark.setAttribute('aria-hidden','true');
     const angle=(j+.21*Math.random())*Math.PI*2/count;
     const r=radius*(.37+.63*Math.random());
     const x=Math.cos(angle)*r,y=Math.sin(angle)*r;
     spark.style.cssText='left:'+ox+'px;top:'+oy+'px;--z:'+(5+16*Math.random())+'px';
     occasion.append(spark);
     const anim=spark.animate([{transform:'scale(0)',opacity:0},{offset:.2,opacity:1},{offset:.7,transform:'translate('+x+'px,'+(y-80)+'px) rotate(155deg)',opacity:.94},{transform:'translate('+x*1.12+'px,'+(y+8)+'px) rotate(240deg) scale(.1)',opacity:0}],{duration:1250+Math.random()*800,easing:'cubic-bezier(.19,.62,.44,1)'});
     running.add(anim);anim.oncancel=anim.onfinish=()=>{running.delete(anim);spark.remove()};
   }
 });
 const entrance=new IntersectionObserver(events=>events.forEach(e=>{
   if(!e.isIntersecting)return;
   const el=e.target;
   entrance.unobserve(el);
   if(el.classList.contains('dg-album')){
     all('.dg-print img').forEach((frame,i)=>shine(frame,[{opacity:.35,transform:'translateY(25px) rotate(-5deg)'},{opacity:1,transform:'none'}],730,i*74));
   }else if(el.matches('.banquet,.theatre')){
     shine(el,[{clipPath:'inset(5% 10% round 44% 44% 0 0)'},{clipPath:'inset(0 round 0 0 0 0)'}],1120)
   }else shine(el,[{opacity:.42,transform:'translateY(18px)'},{opacity:1,transform:'none'}],740);
 }),{threshold:.12});
 all('.dg-album,.chapter h2,.banquet,.theatre,.ticket-sheet,.directions').forEach(el=>entrance.observe(el));
 const lightbox=q('#dg-viewer');
 new MutationObserver(()=>{
   const image=lightbox.querySelector('.dg-focus img');
   if(image)shine(image,[{opacity:.5,transform:'translateX(12px) scale(.985)'},{opacity:1,transform:'none'}],360)
 }).observe(lightbox.querySelector('.dg-focus'),{childList:true});
})();

/* Leave the first paint to the photograph and controls. */
(() => {
 let started = false;
 function lightTheScene(){
   if(started)return;
   started=true;
   document.removeEventListener('click',onInput,true);
/* mail.js */
/* The wind carries sealed letters behind the courier. All motion uses scene time. */
(()=>{
'use strict';
const hero=document.querySelector('.hero');
const {PI,sin,cos,min,max}=Math;
// Period, phase, scale and four control points, ordered from distant to near.
const wide=[
[16,.43,.42,1.07,.59,.97,.62,.94,.46,1.07,.36],
[18,.64,.58,.23,1.03,.41,.86,.54,.92,.49,.69],
[14,.54,.63,.127,.91,.068,.84,.01,.68,-.05,.44],
[14,.7,.39,.45,.28,.36,.19,.25,.13,.16,.17]
];
const narrow=[
[14,.44,.47,1.08,.54,.98,.46,.94,.37,1.06,.28],
[12,.69,.57,-.06,.25,-.01,.41,.05,.52,.24,.50]
];
const fade=x=>{x=max(0,min(1,x));return x*x*(3-2*x)};
// Each corner and fold is projected independently. Raised wax catches the moonlight.
function envelope(g,size,roll,yaw,pitch){
 const cy=cos(yaw),sy=sin(yaw),cx=cos(pitch),sx=sin(pitch);
 function project(x,y,z=0){
  const d=y*sx+z*cx,k=size/(1+(d*cy-x*sy)*.44);
  return [(x*cy+d*sy)*k,(y*cx-z*sx)*k]
 }
 const a=project(-.5,-.295),b=project(.5,-.295),c=project(.5,.295),d=project(-.5,.295);
 g.rotate(roll);
 function panel(points,colors,edge){
  const fill=g.createLinearGradient(...points[0],...points[2]);
  colors.forEach((v,i)=>fill.addColorStop(i/(colors.length-1),v));
  g.beginPath();for(const p of points)g.lineTo(...p);g.closePath();
  g.fillStyle=fill;g.fill();g.strokeStyle=edge;g.stroke()
 }
 g.lineJoin='round';g.lineWidth=max(.5,size*.013);
 panel([a,b,c,d],['#dbaf71','#fff0c7','#c28c54'],'#7c5235');
 panel([d,project(0,-.038,-.012),c],['#ffebc1','#ffe1a1','#c78f50'],'#95643a');
 panel([a,b,project(.035,.12,-.03),project(-.035,.12,-.03)],['#f5cb88','#fff1c8','#e0a961'],'#764323');
 g.strokeStyle='#fff4d5';g.lineWidth=max(.48,size*.01);
 g.beginPath();g.moveTo(...d);g.lineTo(...a);g.lineTo(...b);g.stroke();
 const [x,y]=project(0,.067,-.043),u=project(.105,.067,-.043),v=project(0,.172,-.043);
 g.transform(u[0]-x,u[1]-y,v[0]-x,v[1]-y,x,y);
 const wax=g.createRadialGradient(-.36,-.45,.05,0,0,1.07);
 ['#ffb368','#c83215','#8c0f12','#460912'].forEach((col,i)=>wax.addColorStop(i/3,col));
 g.beginPath();g.arc(0,0,1,0,2*PI);g.fillStyle=wax;g.fill();
 if(size>31){
  g.lineWidth=.09;g.beginPath();g.arc(0,0,.71,0,2*PI);g.strokeStyle='#e77839';g.stroke();
  g.beginPath();
  for(let i=0;i<8;i++){const r=i%2?.15:.52;g.lineTo(r*sin(i*PI/4),r*cos(i*PI/4))}
  g.fillStyle='#ffcb70';g.fill()
 }
}
hero.mail=({ctx:g,t,w,h,small,pointer})=>{
 const routes=small?narrow:wide;
 const width=small?min(66,w*.124,h*.067):min(100,w*.062,h*.098);
 for(let i=0;i<routes.length;i++){
  const [period,phase,z,ax,ay,bx,by,cx,cy,dx,dy]=routes[i];
  const u=(t/period+phase)%1,v=1-u;
  const arc=(a,b,c,d)=>v*v*v*a+3*v*v*u*b+3*v*u*u*c+u*u*u*d;
  const wind=2*PI*u+i*1.97,flutter=t*1.65+i*3.71;
  const x=w*arc(ax,bx,cx,dx)+width*(.23*sin(2*wind)+.21*pointer.x*z);
  const y=h*arc(ay,by,cy,dy)+width*(.31*cos(wind*2.7)+.13*sin(flutter)+.18*pointer.y*z);
  const size=width*z*(.86+.25*sin(PI*u)+.08*cos(2*wind));
  const roll=.45*sin(wind*1.77)+.25*sin(flutter*.74);
  const yaw=.73*sin(wind*1.3)+.27*sin(flutter);
  const pitch=.69*cos(wind*2.2)+.32*sin(flutter*1.39);
  const opacity=fade(u*7)*fade(v*7)*(.32+.65*z)*(.79+.21*cos(yaw-pitch));
  if(opacity<.012)continue;
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=opacity;
  g.translate(x,y);
  envelope(g,size,roll,yaw,pitch);
  g.restore()
 }
};
})();


/* scene.js */
/* One canvas for atmospheric light. All coordinates refer to the uncut landscape. */
(()=>{
'use strict';
const q=s=>document.querySelector(s), hero=q('.hero'),sky=q('#sky'), ctx=sky.getContext('2d'),
      img=q('#castle'), post=q('#letter'), pause=q('#motion'), root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let still=reduce.matches, visible=true, suspended=false, w,h,iw,ih,ix,iy,ex,ey,small,dpr;
let letterWidth=0,t=0,last=0,departure=0,frameId=0,p={x:0,y:0,dx:0,dy:0}, trail=[], burst=[];
const {PI,sin,cos,pow,min,max,random:r}=Math, range=(a,b)=>a+r()*(b-a),clamp=x=>max(0,min(1,x));
function bloom(stops) {
 const c=document.createElement('canvas');c.width=c.height=128;
 const b=c.getContext('2d'),g=b.createRadialGradient(64,64,0,64,64,64);
 stops.forEach(([s,v])=>g.addColorStop(s,v));b.fillStyle=g;b.fillRect(0,0,128,128);return c;
}
const light=bloom([[0,'#fffae7'],[.065,'#fff7c0'],[.15,'#ffce5cbd'],[.37,'#ff922f45'],[1,'#ff700000']]);
const dust=Array.from({length:96},()=>[r(),r(),r(),r(),r()]);
function point(x,y,s,a,b=light) {
 if(a<=0||x < -s || x>w+s || y< -s||y>h+s)return;
 ctx.globalAlpha=min(1,a);ctx.drawImage(b,x-s,y-s,2*s,2*s)
}
function star(x,y,z,a){
 point(x,y,z*1.6,a);
 ctx.globalAlpha=clamp(a);ctx.fillStyle='#ffefb6';ctx.beginPath();
 ctx.moveTo(x,y-z);ctx.lineTo(x+.11*z,y-.1*z);ctx.lineTo(x+.68*z,y);
 ctx.lineTo(x+.11*z,y+.1*z);ctx.lineTo(x,y+z);ctx.lineTo(x-.11*z,y+.1*z);
 ctx.lineTo(x-.68*z,y);ctx.lineTo(x-.11*z,y-.1*z);ctx.fill();
}
function measure(){
 let rect=hero.getBoundingClientRect(),ar=img.getBoundingClientRect(),b=post.getBoundingClientRect();
 letterWidth=post.offsetWidth;w=rect.width;h=rect.height;dpr=min(devicePixelRatio||1,w>1500?1.25:1.55);
 sky.width=Math.round(w*dpr);sky.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
 const scale=max(ar.width/1672,ar.height/941),hold=parseFloat(getComputedStyle(img).objectPosition)/100;
 iw=1672*scale;ih=941*scale;iy=ar.top-rect.top;ix=ar.left-rect.left+(ar.width-iw)*hold;
 ex=b.left+b.width*.50-rect.left;ey=b.top+b.height*.50-rect.top;small=w<=680||w/h<=.8;
 if(still) render()
}
// Use the decoded lettering as the alpha mask. CSS mask URLs would download it a second time on cold visits.
const title=q('.cover h1 img'),surface=q('.cover .glint'),brush=surface.getContext('2d');
let lit=false,shone=-1,firstShine=-1;
function sheen(){
 if(!title.complete||!title.naturalWidth)return;
 if(firstShine<0)firstShine=t;
 const u=((t-firstShine)%12.8-1.05)/2.34;
 if(still||u<0||u>=1){
  if(lit){brush.clearRect(0,0,surface.width,surface.height);lit=false}
  return
 }
 if(t-shone<.024)return;
 shone=t;
 const width=min(960,title.naturalWidth),height=Math.round(width*title.naturalHeight/title.naturalWidth);
 if(surface.width!==width){surface.width=width;surface.height=height}
 const x=width*(-.41+1.82*(.5-.5*cos(PI*u)));
 brush.clearRect(0,0,width,height);
 brush.globalCompositeOperation='source-over';brush.drawImage(title,0,0,width,height);
 const g=brush.createLinearGradient(x-.15*width,0,x+.15*width,.09*width);
 for(const [k,v] of [[0,'#ffecac00'],[.28,'#ffda8544'],[.43,'#fffde5df'],[.5,'#fff2b577'],[.62,'#fff2b500'],[.75,'#fff2b54d'],[1,'#ffebb000']])g.addColorStop(k,v);
 brush.globalCompositeOperation='source-in';brush.fillStyle=g;brush.fillRect(0,0,width,height);
 lit=true;
}
function render(){
 sheen();
ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='lighter';
if(!still)for(const [a,b,z,f,v] of dust){
 const u=(b+t*(.015+.009*z))%1,x=w*a+sin(t*.72+v*12)*10+p.x*19*z,y=h*(1-u)+p.y*10*z;
 if(small?y<h*.4&&x>w*.1&&x<w*.89:x>w*.46&&x<w*.94&&y<h*.78)continue;
 const opacity=sin(u*PI)*(.24+.19*sin(2*t+f*10))*(.44+z);
 point(x,y,3+6*v,opacity);
 if(f>.92)star(x,y,2+6*z,opacity)
}
 if(hero.mail)hero.mail({ctx,t,still,w,h,small,ex,ey,pointer:p});
 if(hero.courier){
  ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  hero.courier({ctx,t:t-departure,still,w,h,small,ex,ey,lunar:[w*.96,h*(small?.19:.36)],pointer:p,point,star});
  ctx.restore()
 }
 for(const pt of trail){
  const a=(t-pt.b)/.77;
  if(a<1)point(pt.x+pt.vx*a,pt.y+pt.vy*a+28*a*a,pt.s*(1-a*.68),clamp(1-a))
 }
 for(const pt of burst){
   let a=(t-pt.b)/1.2;
   if(a<=1)star(pt.x+pt.vx*(1-pow(1-a,3)),pt.y+pt.vy*(1-pow(1-a,3))+a*a*46,pt.s*(1-a),.9*(1-a))
 }
 ctx.globalAlpha=1;
}
function tick(now){
 frameId=0;
 if(still||!visible||document.hidden||suspended)return;
 const delta=last?min(.06,(now-last)/1000):0;
 last=now;t+=delta;p.x+=(p.dx-p.x)*delta*4;p.y+=(p.dy-p.y)*delta*4;
 trail=trail.filter(pt=>pt.b>t-.8);burst=burst.filter(pt=>pt.b>t-1.21);
 render();frameId=requestAnimationFrame(tick)
}
function sync(){
 last=0;
 if(still||suspended||!visible||document.hidden){cancelAnimationFrame(frameId);frameId=0}
 else if(!frameId)frameId=requestAnimationFrame(tick);
}
function setStill(v){
 still=v;root.classList.toggle('still',v);pause.setAttribute('aria-pressed',String(v));
 pause.title=v?'Включить анимацию':'Остановить анимацию';pause.setAttribute('aria-label',pause.title);
 document.querySelectorAll('.hero *, .programs *, #dialog *').forEach(el=>el.getAnimations().forEach(a=>{if(a instanceof Animation && !('animationName' in a))a.cancel()}));
 if(v){trail=[];burst=[];render()}sync();
}
hero.addEventListener('pointermove',ev=>{
 if(still||ev.pointerType==='touch')return;
 const y=ev.clientY-hero.getBoundingClientRect().top,x=ev.clientX;
 p.dx=x/w-.5;p.dy=y/h-.5;
 if(trail.length<90)trail.push({x,y,vx:range(-21,21),vy:range(-32,14),s:range(3,10),b:t})
});
function flash(){
 if(still)return;
 burst=Array.from({length:46},()=>({x:ex,y:ey,vx:range(-120,120),vy:range(-106,52),b:t,s:range(4,13)}))
}
post.addEventListener('pointerenter',flash);post.addEventListener('focus',flash);
pause.addEventListener('click',()=>setStill(!still));reduce.addEventListener('change',ev=>setStill(ev.matches));
new ResizeObserver(measure).observe(hero);img.addEventListener('load',measure);
window.addEventListener('resize',measure);
new IntersectionObserver(es=>{visible=es[0].isIntersecting;sync()}).observe(hero);
document.addEventListener('visibilitychange',sync);
new MutationObserver(()=>{suspended=q('dialog').open;sync()}).observe(q('dialog'),{attributes:true,attributeFilter:['open']});
hero.addEventListener('postflight',()=>{departure=t;measure();if(!still)sync()});
measure();setStill(still);
if(!still){
 const ease='cubic-bezier(.18,.8,.24,1)';
 if(q('.cover h1 img').complete&&performance.now()<900)q('.cover h1').animate([{opacity:.84,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:ease});
 post.animate([{opacity:.55},{opacity:1}],{duration:860,easing:ease})
}
const cards=new IntersectionObserver(entries=>{
 entries.forEach(e=>{
  if(!e.isIntersecting)return;
  cards.unobserve(e.target);
  if(!still)e.target.animate([{transform:'translateY(31px)',opacity:.23},{transform:'none',opacity:1}],{duration:720,delay:Number(e.target.dataset.open)*95,easing:'cubic-bezier(.17,.8,.24,1)',fill:'backwards'})
 })
},{threshold:.08});
document.querySelectorAll('.program').forEach(el=>cards.observe(el));
})();


/* courier.js */
(()=>{
'use strict';
const q=s=>document.querySelector(s), hero=q('.hero'),owl=q('#courier'),post=q('#letter'),replay=q('#replay');
const {sin,cos,PI,max,min,exp,abs,pow}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
// Two photographic exposures of one bird. The flight rig uses hinged humerus,
// forearm and primary groups with perspective, delayed tips and wrist recovery.
const rand=Math.random;let sparkles=[],prior=0,wasFlying=false;
const ramp=(t,a,b)=>ease((t-a)/(b-a)),bell=(t,c,r)=>exp(-(((t-c)/r)**2));
let sitting,torso,mask,parts;
function cut(path,x,y,w,h){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const b=c.getContext('2d');b.translate(-x,-y);
 if(path)b.clip(new Path2D(path));
 b.drawImage(owl,0,0,1254,1254);
 return c
}
function rig(){
 sitting=cut(null,374,452,482,795);
 torso=cut('M518 144 Q536 143 553 91 L695 86 Q711 123 736 147 Q710 214 732 259 L784 309 728 361 563 365 458 313 522 253 Q546 191 518 144Z',450,78,340,300);
 mask=cut('M432 645 L434 458 752 452 770 656 Q632 791 467 703Z',420,452,356,317);
 // Separate shoulder coverts from primary feathers. Local origins are the
 // centre line of the shoulder joint. Spans are signed along the skeleton.
 parts=[-1,1].map(side=>{
  const c=document.createElement('canvas');c.width=545;c.height=323;
  const b=c.getContext('2d');b.scale(side,1);b.translate(-(side<0?541:713),0);
  b.drawImage(owl,0,0,1254,1254);
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='destination-in';
  b.fill(new Path2D('M0 151 L85 112 372 0 545 0 545 300 135 300 83 293 71 282 37 268 0 240Z'));
  return c
 });
}
function wing(g,tex,side,phase,beat,bank,yaw,brake,fold,small){
 g.save();g.scale(side,1);
 const omega=phase+side*.086, rise=(1-cos(omega-.42))*.5;
 const near=side*yaw,back=rise*rise*beat;
 // A partial sweep hides primaries behind the shoulders at touchdown.
 let X=77,Y=190,Z=0;
 const stroke=(lag)=>beat*sin(omega-lag)*(1+.17*side*bank);
 const N=small?20:30;
 for(let i=0;i<N;i++){
  const t=(i+.5)/N;
  const ulna=ramp(t,.19,.44),hand=ramp(t,.52,.73);
  const ang=mix(stroke(.12+.46*ulna+.79*hand)*(.49+.17*ulna+.26*hand)-brake*(.28+.18*hand),.93,fold);
  const sweep=mix(.16+back*(.29+hand*.48)-ulna*.29+hand*.25+near,1.49,fold);
  const twist=1-.28*back-.22*fold+.13*brake;
  const step=543/N;
  const k=1/(1+Z/1510), rise0=190-t*81;
  const dx=step*cos(ang)*cos(sweep),dy=step*(sin(ang)+.075*sin(sweep)),dz=step*cos(ang)*sin(sweep);
  const k2=1/(1+(Z+dz)/1510);
  const nx=(X+dx)*k2,ny=(Y+dy-190)*k2+190;
  const vx=X*k,vy=(Y-190)*k+190;
  const s=i*step;
  const roll=(ang*.47)*(1-.8*fold);
  const tx=-sin(roll)*twist*k,ty=cos(roll)*twist*k;
  const xx=(nx-vx)/step+.15*tx,xy=(ny-vy)/step+.15*(ty-1);
  // Overlap seams in the covert row while preserving individual tips.
  g.save();
  g.transform(xx,xy,tx,ty,vx-tx*rise0,vy-ty*rise0-(190-rise0));
  g.drawImage(tex,s,0,step+3.1,323,0,0,step+3.1,323);
  g.restore();X+=dx;Y+=dy;Z+=dz
 }
 g.restore()
}
function bird(g,u,bank,yaw,brake,fold,reach,impact,live,pointer,phase,beat,small){
 const perch=ramp(u,3.98,4.52), t=u-4.45;
 const breathe=live*.006*sin(t*2.72);
 const look=live*(.16*bell(u,5.51,.44)+.055*sin(t*1.41)-.108*pointer.x+.23*bell((u-5)%13,7.44,.86));
 const tilt=live*.022*sin(t*1.2);
 g.save();g.translate(0,impact);
 if(fold<1){
  g.save();g.scale(1/382,1/382);g.translate(0,-195);
  g.globalAlpha*=1-ramp(fold,.66,.99);
  wing(g,parts[0],-1,phase,beat,bank,yaw,brake,fold,small);
  wing(g,parts[1],1,phase,beat,bank,yaw,brake,fold,small);
  g.restore()
 }
 if(perch<1){
  g.save();g.globalAlpha*=1-ramp(perch,.48,1);
  g.translate(.06*yaw,.03*brake);g.rotate(-bank*.72-.02*yaw);g.scale(1/382,1/382);
  g.drawImage(torso,-177,-117);g.restore()
 }
 if(perch>0){
  g.save();g.globalAlpha*=ramp(perch,0,.62);
  // The head stays at a consistent height as the feet reach down.
  g.translate(0,.388-impact);g.scale((1.14-.14*perch)/798,(1+breathe+.7*impact)/798);g.rotate(tilt*.3);
  g.drawImage(sitting,-244,-748);
  if(live){
   g.save();g.translate(-27,-622);g.rotate(look);g.drawImage(mask,-171,-126);g.restore()
  }
  g.restore()
 }
 g.restore()
}
function flight({ctx:g,t,still,w,h,small,ex,ey,lunar,pointer,point,star}){
 const u=still?8:t,land=4.44;
 if(u<.015)return;
 const width=post.offsetWidth;
 const rest=min(width*.92,h*(small?.125:.185));
 const xEnd=ex-.015*width,yEnd=ey-.243*width;
 const glide=ramp(u,1.26,1.81)*(1-ramp(u,2.88,3.54));
 const brake=ramp(u,3.31,4.27),reach=ramp(u,3.73,4.29);
 const contact=ramp(u,4.14,land),fold=ramp(u,4.38,5.19);
 const live=still?0:ramp(u,4.84,5.27);
 const since=max(u-land,0);
 const impact=.114*sin(since*12.7)*exp(-since*6.38);
 const s=ramp(u,.05,land);
 const turn=bell(u,1.49,.89)-.42*bell(u,3.46,.65);
 const bank=(-.27*turn+.038*sin(4*u))*(1-contact);
 const yaw=(.069-.28*bell(u,2.26,1.08))*(1-brake)+(small?.28*brake*(1-fold):0);
 const peak=sin(PI*s);
const startX=w*.976;
const x=mix(startX,xEnd,s)+w*peak*(small?-.027+.023*sin(1.7*u):-.036+.042*sin(1.75*u));
const maxSize=small?min(w*.17,h*.092):min(w*.092,h*.175);
 const size=mix(rest*.14,rest,ramp(u,0,3.3))+(maxSize-rest)*ramp(u,.8,2.56)*(1-ramp(u,3,4.4));
 const phase=(u<3.12?u*12.53+.47*sin(u*3.86)+.05:38.91+(u-3.12)*9.44-2.65*max(0,u-3.63)**2);
 const beat=(.95-.9*glide)*(1-ramp(u,4.4,4.85));
 const height=mix(lunar[1],yEnd-size*.382,s)+peak*h*(small?-.016:.028)*sin(2.48*u)
   -rest*(.31*bell(u,4.06,.33)+.093)*(1-contact);
 const center=height+.049*size*beat*(-sin(phase-.83))*(1-contact);
 const dt=min(.055,max(0,t-prior));prior=t;
 if(still)sparkles=[];
 if(!still&&u<land){
   const n=Math.floor(dt*58+rand());
   for(let j=0;j<n;j++){
    const side=rand()<.5?1:-1,l=rand(),v=rand();
    sparkles.push({x:x+size*side*l,y:center+size*(.018+v*.17+side*l*bank),vx:(rand()-.5)*size*.6,vy:(rand()-.56)*size*.39,b:t,d:.42+.98*rand(),z:1.4+rand()*size*.029})
   }
 }
 if(!still&&u>=land&&wasFlying){
  for(let j=0;j<36;j++){
   const k=2*PI*rand(),v=width*(.32+rand()*.77);
   sparkles.push({x:x+3*cos(k),y:yEnd,vx:v*cos(k),vy:v*sin(k)*.57,b:t,d:.5+rand()*.91,z:1.8+rand()*4})
  }
 }
 wasFlying=u<land;
 if(sparkles.length){
  g.save();g.globalCompositeOperation='lighter';
  sparkles=sparkles.filter(m=>t-m.b<m.d&&t>=m.b);
  for(const m of sparkles){
   const b=(t-m.b)/m.d,l=1-exp(-b*1.4);
   const X=m.x+m.vx*l,Y=m.y+m.vy*l+b*b*34;
   const A=(1-b)*(.75+.23*sin(b*14+m.vx));
   if(m.z>4.1)star(X,Y,m.z*(1.3-b),A);
   else point(X,Y,m.z*1.5,A)
  }
  g.restore()
 }
 g.save();g.globalCompositeOperation='lighter';point(x,center-size*.11,size*.76,.12*ease(u*2)*(1-.43*contact));g.restore();
 g.save();g.globalAlpha=ease(u*2.3);g.translate(x,center);g.scale(size,size);g.rotate(bank);
 bird(g,u,bank,yaw,brake,fold,reach,impact,live,pointer,phase,beat,small);
 g.restore()
}
function restart(){
 prior=0;sparkles=[];wasFlying=false;
 hero.dispatchEvent(new Event('postflight'))
}
function ready(){
 if(!owl.naturalWidth||hero.courier)return;
 rig();
 post.classList.add('postal');hero.courier=flight;
 replay.hidden=false;replay.addEventListener('click',restart);
 restart()
}
if(owl.complete)ready();else owl.addEventListener('load',ready,{once:true})
})();


/* journey.js */
/* The route is measured in CSS pixels. Its path, key and highlight share one curve. */
(()=>{
'use strict';
const q=selector=>document.querySelector(selector);
const root=document.documentElement, curtain=q('.passage'), hero=q('#home'), flight=q('.flight');
const dotted=q('.dotted'),trace=q('.trace'),key=q('.flying');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>root.classList.contains('still')||reduce.matches;
const limit=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
let trigger=75,length=0,request=0,point=.52,goal=.52,entered=false,previous=0;
function drawKey(p){
 const pos=dotted.getPointAtLength(p*length);
 key.style.transform='translate3d('+pos.x+'px,'+pos.y+'px,0) translate(-50%,-46%)';
 trace.style.strokeDashoffset=String(.055-p)
}
function tick(t){
 request=0;const dt=Math.min(50,t-previous);previous=t;
 point+= (goal-point)*(1-Math.exp(-dt/120));drawKey(point);
 if(Math.abs(goal-point)>.0005)request=requestAnimationFrame(tick)
}
function move(){
 const bounds=flight.getBoundingClientRect();
 const sticky=hero.getBoundingClientRect().bottom<=trigger;
 if(sticky===curtain.hidden){
  if(!sticky&&curtain.contains(document.activeElement))hero.focus({preventScroll:true});
  curtain.hidden=!sticky
 }
 if(calm()){
  cancelAnimationFrame(request);request=0;point=.5;drawKey(point);return
 }
 const h=innerHeight;
 if(bounds.top>h||bounds.bottom<0){entered=false;return}
 goal=.065+.875*limit((h-bounds.top-bounds.height*.46)/h);
 if(!entered){point=goal;entered=true;drawKey(point)}
 if(!request){previous=performance.now();request=requestAnimationFrame(tick)}
}
function size(){
 trigger=parseFloat(getComputedStyle(q('#programs')).scrollMarginTop)+1;
 const w=flight.clientWidth,h=flight.clientHeight;
 const path='M0 '+h*.68+' C'+w*.21+' '+h*.98+' '+w*.2+' '+(-h*.2)+' '+w*.35+' '+h*.33+
  ' S'+w*.58+' '+h*.86+' '+w*.72+' '+h*.44+' S'+w*.88+' '+h*.17+' '+w+' '+h*.52;
 [dotted,trace].forEach(el=>el.setAttribute('d',path));
 length=dotted.getTotalLength();drawKey(point);move()
}
addEventListener('scroll',move,{passive:true});
addEventListener('resize',size);new ResizeObserver(size).observe(flight);size();
addEventListener('pageshow',move);
addEventListener('popstate',()=>{
 if(q('#dialog').open)q('#dialog').close();
 const to=document.getElementById(location.hash.slice(1));
 if(to)to.focus({preventScroll:true})
});
new MutationObserver(move).observe(root,{attributes:true,attributeFilter:['class']});
})();


/* spell.js */
(()=>{
'use strict';
const stage=document.querySelector('.theatre');
if(!stage||stage.querySelector('.spell'))return;
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
const calm=()=>root.classList.contains('still')||reduce.matches;
const canvas=document.createElement('canvas'),c=canvas.getContext('2d');
if(!c)return;
canvas.className='spell';canvas.setAttribute('aria-hidden','true');
canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
canvas.hidden=true;stage.appendChild(canvas);
const clamp=x=>Math.max(0,Math.min(x,1));
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
const palettes=['#ff5831','#2cfdc4','#52acff','#ffa727'];
// A flame, a wave, a feather and a shoot. Coordinates are relative to the seal.
const runes=[
 'M-42 54 Q-72 26 -41 -23 Q-39 -2 -24 4 Q10 -24 -2 -84 C60 -30 11 -26 39 -4 Q54 -15 53 -31 C84 30 33 69 -8 68 C-52 60 -11 17 2 7 Q3 43 20 45',
 'M-69 27 C-18 25 -17 -87 47 -52 C87 -26 21 28 -10 -4 S-61 -17 -45 25 C-28 68 23 73 45 38 Q60 17 74 28',
 'M-69 63 Q-7 12 51 -46 M-37 33 Q-60 -37 15 -53 L8 -37 Q30 -64 68 -70 Q69 -33 42 -5 L53 -10 Q38 26 -18 31 L-3 19 Q-11 20 -37 33',
 'M-5 72 Q-22 -13 40 -59 M-12 40 Q-67 31 -67 -16 Q-11 -7 -12 40 M-6 10 Q-34 -58 62 -73 Q58 -15 -6 10 M-10 54 Q3 11 67 6 Q48 57 -10 54'
];
function surface(w,h){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el.getContext('2d')
}
// Cache a turned walnut shaft with hairline grain, spiralling flutes and chased brass.
function carve(){
 const g=surface(1260,108);g.scale(2,2);g.translate(5,27);
 function gradient(a,b,...stops){
  const color=g.createLinearGradient(0,a,0,b);
  stops.forEach((v,i)=>color.addColorStop(i/(stops.length-1),v));return color
 }
 const brass=gradient(-13,15,'#744222','#fff6bc','#d59a50','#4d220e','#dca763','#432110');
 const cut=new Path2D('M0 0 Q0 -3 8 -3 L278 -10 Q310 -10 324 -16 L365 -14 Q410 -22 495 -14 L620 -19 V19 L495 14 Q410 22 365 14 L324 16 Q310 10 278 10 L8 3 Q0 3 0 0');
 g.save();g.clip(cut);
 g.fillStyle=gradient(-17,17,'#af7141','#472417','#1e0e0b','#8b5636','#32170f','#11090a','#080509','#75442a');
 g.fillRect(0,-24,620,48);
 for(let i=0;i<560;i++){
  const x=Math.random()*600,y=Math.random()*40-20;
  g.strokeStyle=i%3?'#1a06083d':'#edb97455';
  g.lineWidth=.2+Math.random()*.7;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+45,y+Math.sin(x)*4,x+118,y+Math.sin(y)*2);g.stroke()
 }
 for(let x=108;x<628;x+=x<310?38:27){
  g.beginPath();g.moveTo(x-25,-22);g.bezierCurveTo(x+16,-12,x+11,12,x+40,19);
  g.strokeStyle='#160b07';g.lineWidth=x<310?2:6;g.stroke();
  g.lineWidth=x<310?.8:3;g.strokeStyle=brass;g.stroke()
 }
 g.restore();
 for(const [x,r,b] of [[15,3.8,2],[97,6,2],[103,6,1],[271,11,3],[280,12,5],[320,17,7],[331,18,3],[337,18,3],[360,16,6],[490,16,7]]){
  g.fillStyle=brass;g.beginPath();g.roundRect(x,-r,b,r*2,b/2);g.fill()
 }
 return g.canvas
}
function aura(color){
 const g=surface(192,192),gradient=g.createRadialGradient(96,96,0,96,96,96);
 for(const [f,a] of [[0,'ff'],[.08,'c2'],[.23,'67'],[.59,'18'],[1,'00']])gradient.addColorStop(f,color+a);
 g.fillStyle=gradient;g.fillRect(0,0,192,192);return g.canvas
}
let wand,gold,visible=false,entered=false,frame=0;
function stop(){
 cancelAnimationFrame(frame);frame=0;canvas.hidden=true;
 if(canvas.width>1)canvas.width=canvas.height=1
}
function cast(change){
 stop();
 if(calm()||!visible||document.hidden)return;
 entered=true;
 const w=stage.clientWidth,h=stage.clientHeight,small=w<=680;
 const key=Number(stage.dataset.room),color=palettes[key];
 const cap=stage.querySelector('.scene-text'),button=stage.querySelector('.controls');
 const floor=(small?cap:button).offsetTop-8;
 const cx=w*(small?.49:w<=1050?.61:.54),cy=Math.min(h*.37,floor*.54);
 const scale=Math.min(w*(small?.00265:.00147),floor*.004,1.35);
 if(scale<=0)return;
 // Keep the gallery's original animation and anchor its iris on the first spark.
 if(change)for(const room of stage.querySelectorAll('.room')){
  for(const a of room.getAnimations?.()||[]){
   const effect=a.effect;
   if(!effect?.getKeyframes().some(f=>f.clipPath)){
    if(effect?.getKeyframes().some(f=>f.opacity==='0'))effect.updateTiming({delay:320,duration:960,easing:'linear'});
    continue
   }
   const center=(cx/w*100)+'% '+(cy/h*100)+'%';
   effect.setKeyframes([0,105].map(r=>({clipPath:'circle('+r+'% at '+center+')',zIndex:2})));
   effect.updateTiming({delay:320,duration:960,easing:'cubic-bezier(.49,.03,.19,1)'})
  }
 }
 const dpr=Math.min(devicePixelRatio,1.75,1500/w);
 canvas.width=w*dpr;canvas.height=h*dpr;canvas.hidden=false;
 c.scale(dpr,dpr);c.lineJoin=c.lineCap='round';
 wand=wand||carve();gold=gold||aura('#ffae34');
 const tint=aura(color),glyph=new Path2D(runes[key]);
 const mask=c.createLinearGradient(0,floor-Math.min(60,floor*.23),0,floor);
 mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000');
 const captionY=cap.offsetTop,captionRight=cap.offsetLeft+cap.offsetWidth+20;
 const caption=c.createLinearGradient(0,captionY-50,0,captionY);
 caption.addColorStop(0,'#0000');caption.addColorStop(1,'#000');
 // A single continuous stroke, measured once so the bright head never slips off the tip.
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 path.setAttribute('d','M176 -35 C120 -145 -139 -95 -104 18 S150 119 100 -13 C57 -106 -83 -107 -145 56 C-67 -12 42 17 170 40');
 const length=path.getTotalLength(),line=Array.from({length:181},(_,i)=>{
  const p=path.getPointAtLength(i*length/180);return [cx+p.x*scale,cy+p.y*scale]
 });
 const sparks=Array.from({length:small?112:206},(_,i)=>{
  const a=Math.random()*6.28,dist=(.25+Math.random()**2)*scale;
  const n=Math.floor(Math.random()*180),burst=i%3===0;
  return {x:burst?cx:line[n][0],y:burst?cy:line[n][1],start:burst?1.06+Math.random()*.14:.42+n/180*.8,
   vx:Math.cos(a)*dist*(burst?440:130),vy:Math.sin(a)*dist*(burst?300:115),
   life:.4+Math.random()*.78,size:.65+Math.random()**4*2.15}
 });
 function glow(img,x,y,r,alpha,ry=r){
  c.globalAlpha=clamp(alpha);c.drawImage(img,x-r,y-ry,r*2,ry*2)
 }
 const start=performance.now();
 function paint(ts){
  const t=(ts-start)/1000;
  if(t>2.42||!visible||calm()||document.hidden){stop();return}
  c.clearRect(0,0,w,h);
  const approach=smooth(t/.42),leave=smooth((t-1.22)/.69);
  const n=Math.round(clamp((t-.42)/.8)*180),[px,py]=line[n];
  const x=px+(w*1.1-px)*(1-approach+leave),y=py+(floor-py)*(1-approach+leave)-scale*68*Math.sin(Math.PI*approach)+scale*18*Math.sin(Math.PI*leave);
  const pulse=Math.exp(-((t-1.1)**2)/.024),ink=smooth((t-.46)/.6)*(1-smooth((t-1.25)/.77));
  c.globalCompositeOperation='lighter';
  glow(tint,cx,cy,310*scale,.45*ink+.38*pulse);
  if(n){
   c.beginPath();c.moveTo(...line[0]);
   for(let j=1;j<=n;j++)c.lineTo(...line[j]);
   const fade=1-smooth((t-1.04)/.68);
   for(const [size,paint,opacity] of [[22,color,.067],[10,color,.16],[4,'#ffb039',.5],[1.45,'#fff6b8',.97]]){
    c.globalAlpha=opacity*fade;c.strokeStyle=paint;c.lineWidth=size*scale;c.stroke()
   }
  }
  c.save();c.translate(cx,cy);c.scale(scale,scale);c.rotate(-.16*(1-ink));
  c.setLineDash([900,900]);c.lineDashOffset=900*(1-smooth((t-.57)/.58));
  for(const [width,col,opacity] of [[14,color,.19],[5,'#ff9b2b',.5],[2,'#fff8cd',1]]){
   c.strokeStyle=col;c.lineWidth=width;c.globalAlpha=ink*opacity;c.stroke(glyph)
  }
  c.restore();
  for(const s of sparks){
   const f=t-s.start;if(f<0||f>s.life)continue;
   const u=1-Math.exp(-f*3.1),a=s.x+s.vx*u,b=s.y+s.vy*u+82*f*f;
   const alpha=(1-f/s.life)*(.8+.2*Math.cos(f*23+s.x)),r=s.size;
   if(r>1.3)glow(r>2?tint:gold,a,b,r*7,alpha);
   c.globalAlpha=alpha;c.lineWidth=r;c.strokeStyle=r>1?'#fff5b4':color;
   c.beginPath();c.moveTo(a,b);c.lineTo(a-s.vx*(1-u)*.044,b-s.vy*(1-u)*.044-4*f);c.stroke()
  }
  if(leave<1){
   c.save();c.globalAlpha=1;c.globalCompositeOperation='source-over';c.translate(x,y);
   const dx=Math.max(1,w*1.02-x),dy=floor-y;
   c.rotate(Math.atan2(dy,dx));c.scale(Math.hypot(dx,dy)/460,Math.max(.58,scale));
   c.drawImage(wand,-5,-27,630,54);c.restore();
   const light=approach*(1-leave);
   glow(tint,x,y,117*scale,.86*light);glow(gold,x,y,53*scale,light);
   glow(gold,x,y,93*scale,light,4);glow(gold,x,y,4,light,46*scale)
  }
  c.globalCompositeOperation='destination-in';c.globalAlpha=1;c.fillStyle=mask;c.fillRect(0,0,w,h);
  if(!small){
   c.globalCompositeOperation='destination-out';c.fillStyle=caption;c.fillRect(0,0,captionRight,h)
  }
  frame=requestAnimationFrame(paint)
 }
 frame=requestAnimationFrame(paint)
}
new MutationObserver(()=>cast(true)).observe(stage,{attributes:true,attributeFilter:['data-room']});
function check(){
 if(document.hidden||calm())stop();
 else if(visible&&!entered)cast(false)
}
new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['class']});
reduce.addEventListener?.('change',check);
document.addEventListener('visibilitychange',check);
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  const e=entries[entries.length-1];visible=e.isIntersecting;
  if(!visible)stop();else if(e.intersectionRatio>=.38)check()
 },{threshold:[0,.38]});
 io.observe(stage)
}else{visible=true;check()}
})();


/* race.js */
(() => {
  'use strict';
  const canvas = document.querySelector('#race');
  if (!canvas) return;
  const g = canvas.getContext('2d');
  if (!g) return;
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI,min,max,exp,abs} = Math;
  const tau = 2*PI, period = 13.2;
  const phase = t => t - Math.floor(t/period)*period;
  const clamp = x => min(1,max(0,x));
  let seed=6082;
  const random = () => (seed=seed*16807%2147483647)/2147483647;
  const samples = n => Array.from({length:n},()=>[random(),random(),random(),random()]);
  const dust=samples(116), crowd=samples(240), twigs=samples(116);
  const lamp=document.createElement('canvas');
  lamp.width=lamp.height=96;
  const l=lamp.getContext('2d');
  const stops=(grad,colors)=>{
    colors.forEach((v,i)=>grad.addColorStop(i/(colors.length-1),v));
    return grad;
  };
  l.fillStyle=stops(l.createRadialGradient(48,48,0,48,48,48),
    ['#fff8c7','#ffc55280','#ff902430','#fa69100e','#f9480800']);
  l.fillRect(0,0,96,96);
  const shine=(x,y,r,s=r)=>g.drawImage(lamp,x-r,y-s,2*r,2*s);
  function spark(x,y,r) {
    shine(x,y,r*5);
    g.fillStyle='#fff7cc';
    g.fillRect(x-r*.5,y-r,r,2*r);
    g.fillRect(x-r,y-r*.35,2*r,.7*r);
  }
  function line(color,width,...pts) {
    g.beginPath();
    g.moveTo(...pts[0]);
    if(pts.length===4) g.bezierCurveTo(...pts[1],...pts[2],...pts[3]);
    else if(pts.length===3) g.quadraticCurveTo(...pts[1],...pts[2]);
    else g.lineTo(...pts[1]);
    g.strokeStyle=color;g.lineWidth=width;g.stroke();
  }
  let w,h,unit,rx,ry,radius,ball,flight,time=0,frame=0,last=0,visible=false;
  // Time-keyed Hermite curves. Off-screen breaks jump only while the props
  // and their trails are clear of the crop. Endpoints share a tangent.
  function curve(keys) {
    const n=keys.length-1;
    const slopes=keys.map((p,i)=>{
      const a=keys[i===0?n-1:i-1],b=keys[i===n?1:i+1];
      const dt=b[0]-a[0]+((i===0||i===n)?period:0);
      return p.map((v,k)=>(b[k]-a[k])/dt);
    });
    return t=>{
      t=phase(t);
      let i=0;
      while(i<n-1 && t>=keys[i+1][0]) i++;
      const a=keys[i],b=keys[i+1],dt=b[0]-a[0],u=(t-a[0])/dt,v=1-u;
      const at=k=>a[k]+(b[k]-a[k])*u*u*(3-2*u)+dt*u*v*(slopes[i][k]*v-slopes[i+1][k]*u);
      return {x:w*at(1),y:h*at(2),size:unit*at(3),yaw:a.length>4?at(4):0};
    };
  }
  function resize() {
    w=canvas.clientWidth;h=canvas.clientHeight;
    if(!w||!h) return;
    const d=min(devicePixelRatio,2,2880/w);
    canvas.width=w*d;canvas.height=h*d;
    g.setTransform(d,0,0,d,0,0);
    g.lineJoin=g.lineCap='round';
    const k=max(w/2172,h/724);
    rx=.7*w+(1651-2172*.7)*k;ry=.5*h-96*k;radius=47*k;
    unit=min(w*.79,h*1.52);
    const goal=rx/w;
    ball=curve([
      [0,.725,.34,.8],[.63,.812,.268,.51],[1.24,.937,.43,.32],
      [1.73,.94,.495,.21],[2.30,goal,ry/h,.19],[2.86,.579,.275,.25],
      [3.7,.32,.49,.33],[4.4,.103,.38,.43],[4.86,.12,.43,.51],
      [5.48,.336,.655,.67],[6.26,.627,.372,.85],[6.92,.78,.284,1.19],
      [7.56,1.121,.6,1.88],[8,1.58,.78,2],[8.65,1.6,.57,.4],
      [9.58,1.24,.35,.3],[10.26,.755,.45,.365],[11.28,.208,.25,.42],
      [11.77,.164,.39,.59],[12.35,.355,.57,.75],[period,.725,.34,.8]
    ]);
    // Radius of turn and timing differ from the ball. The handle aims into
    // the bend while the brush is still travelling along its old heading.
    flight=curve([
      [0,.372,.525,.815,.18],[.8,.634,.365,.54,.49],
      [1.42,.84,.443,.29,.88],[2.07,.913,.57,.212,1.62],
      [2.91,goal,ry/h,.192,2.95],[3.57,.515,.36,.243,3.2],
      [4.57,.234,.476,.353,3.49],[5.16,.135,.469,.448,4.14],
      [5.51,.138,.545,.56,4.93],[6.22,.334,.588,.702,5.97],
      [6.97,.497,.428,.924,6.17],[7.38,.614,.415,1.13,6.1],
      [8.14,1.54,.668,1.89,6.22],[8.76,2.58,.6,2.01,6.25],
      [9.4,2.62,.73,1.8,6.24],[10.17,-1.23,.77,.27,.1],
      [10.8,-1.13,.77,.28,-.35],[11.5,-.35,.47,.42,-.45],
      [12.13,.011,.526,.588,-.43],[12.65,.18,.62,.768,-.14],
      [period,.372,.525,.815,.18]
    ]);
    sync();
  }
  // Local camera basis for the handle, brass hoops and the willow bundle.
  // Normal and binormal exchange depth on a turn so the shaft never flips.
  function pose(t) {
    if(phase(t)>9.35 && phase(t)<10.3) return null;
    const p=flight(t);
    if(p.x<-.75*p.size||p.x>w+.75*p.size) return null;
    const a=flight(t-.14), b=flight(t+.24);
    const pitch=Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,.068*w))*.86;
    const sy=sin(p.yaw),cy=cos(p.yaw),cp=cos(pitch),sp=sin(pitch);
    const s=p.size/680*(.65+.08*clamp((720-w)/400));
    const project=(x,y=0,z=0)=>{
      const u=x*cp-y*sp;
      const k=s/(1+(sy*u+cy*z)*.00044);
      return [p.x+k*(cy*u-sy*z),p.y+k*(x*sp+y*cp)];
    };
    const lag=flight(t-.22), lead=flight(t+.22);
    const flex=(lead.y+lag.y-2*p.y)/h;
    const tip=project(-321,12+132*flex,51*sin(lag.yaw-p.yaw));
    return {...p,s,project,tip,flex,sy,cy,lag};
  }
  const gold=['#613612','#e4a247','#fff6bd','#b56925','#55301b','#f2bf6a','#632c0e'];
  const hide=['#291622','#9c4920','#c88341','#72301d','#37161b','#6d3021','#231419'];
  const bark=['#321721','#53241b','#73301e','#894024','#a75b2c','#c17b3d','#ebb566'];
  const blend=(a,b,f)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
  function broom(p,t) {
    const {s,project:P,flex,sy,yaw,lag}=p;
    const fine=s>.35;
    function brush() {
      const sway=51*sin(lag.yaw-yaw), bend=132*flex;
      // The dense inner bundle carries the shadow. Longer switch tips split
      // into separate sprays, lagging slightly behind the binding on a turn.
      const base=P(-110,1), top=P(-191,-54), foot=P(-191,42);
      g.fillStyle=stops(g.createLinearGradient(...top,...foot),
        ['#a45222','#62311e','#3d1c19','#220f18','#763820']);
      g.beginPath();g.moveTo(...base);
      g.bezierCurveTo(...P(-166,-41),...P(-206,-53+bend*.3,sway*.4),...P(-293,12+bend*.81,sway*.85));
      g.bezierCurveTo(...P(-223,44+bend*.5,sway*.5),...P(-178,32),...base);
      g.fill();
      for(let j=0;j<(fine?twigs.length:52);j++) {
        const [a,b,c,d]=twigs[j], u=2*a-1, z=(2*b-1)*Math.sqrt(1-u*u);
        const outer=j%7===0, r=outer?1.17:.96;
        const x=-267-76*c+18*abs(u)-(outer?13:0);
        const wind=sin(23*tau*t/period+10*d)*(outer?6:3);
        const y=16+u*(52-27*c)*r+wind+bend-15*c*c;
        const A=P(-107,1+u*11,z*10), B=P(-167,-20+u*49*r,z*39);
        const C=P(-205,-13+u*64*r+19*d+bend*.5,z*43+sway*.5), D=P(x,y,z*22+sway);
        const shade=min(6,max(0,Math.floor(2.5-u*1.95+d*2.7-1.6*b)));
        const width=s*(1.9+2.2*b)*(fine?1:1.55);
        line('#240f18b0',width+.38*s,A,B,C,D);
        line(bark[shade],width*.76,A,B,C,D);
        if(!fine && d>.68) line('#f8c07199',1.14*s,A,B,C,D);
        if(fine && (d>.43||outer)) {
          line(u<0?'#ffe5a986':'#e3995466',.79*s,A,B,C,D);
          const E=P(x-11-18*b,y+(d-.5)*16-3,z*26+sway);
          line(bark[shade],1.22*s,D,P(x-7,y+1,z*23+sway),E);
          if(outer) line('#d68e4e',.86*s,D,P(x-11,y+2,z*22+sway),P(x-17,y+wind+3,z*23+sway));
        }
      }
    }
    // Project the ferrules onto the local tangent. The exposed end of each
    // sleeve changes sides as the broom banks towards the viewer.
    function band(x,y,slope,r,len,palette=gold,engraved=false) {
      const [a,b]=P(x,y),[c,d]=P(x+1,y+slope);
      const half=len*.5*Math.hypot(c-a,d-b)/s;
      const cap=r*abs(sy)*.91;
      g.save();g.translate(a,b);g.rotate(Math.atan2(d-b,c-a));g.scale(s,p.cy<0?-s:s);
      const paint=stops(g.createLinearGradient(0,-r,0,r),palette);
      g.fillStyle=paint;
      g.beginPath();g.moveTo(-half,-r);g.lineTo(half,-r);
      g.bezierCurveTo(half+1.33*cap,-r,half+1.33*cap,r,half,r);
      g.lineTo(-half,r);
      g.bezierCurveTo(-half-1.33*cap,r,-half-1.33*cap,-r,-half,-r);
      g.closePath();g.lineWidth=1.65;g.strokeStyle='#24111a';g.stroke();g.fill();
      if(cap>.55){
        g.beginPath();g.ellipse(sy>0?-half:half,0,cap,r*.94,0,0,tau);
        g.fillStyle='#2c101a82';g.fill();
      }
      if(engraved && fine) {
        for(const side of [-1,1]) {
          const k=side*(half-2.8);
          line('#4f2116',1.8,[k,-r],[k+sy*r*.86,0],[k,r]);
          line('#ffe4a6',.82,[k+1,-r],[k+1+sy*r*.86,0],[k+1,r]);
        }
        for(let j=-1;j<=1;j++){
          const v=j*r*.52,h=sy*r*.37;
          g.beginPath();g.moveTo(h,v-4);g.lineTo(h+4,v);
          g.lineTo(h,v+4);g.lineTo(h-4,v);g.closePath();
          g.fillStyle='#173944';g.fill();g.lineWidth=.9;g.strokeStyle='#fff7c0';g.stroke();
        }
      }
      g.restore();
    }
    function shaft() {
      // Split walnut grain drifts around the crook, with a slender tip
      // and a reflected amber line along the shadow side.
      function grain(y,col,width,drift=0) {
        g.beginPath();g.moveTo(...P(-114,y));
        g.bezierCurveTo(...P(-49,y-2+drift),...P(-8,y+39),...P(92,y*.81+9));
        g.bezierCurveTo(...P(196,y*.8-22+drift),...P(281,y-5),...P(329,y*.62-32));
        g.lineWidth=width*s;g.strokeStyle=col;g.stroke();
      }
      grain(0,'#2c1218',20);
      grain(-.8,'#70321b',17);
      grain(-3,'#a85629',12);
      grain(-5,'#ce8341',7);
      grain(-7,'#ffd680',2.4);
      grain(6,'#a85629',1.6);
      if(fine) {
        for(let j=0;j<14;j++){
          const [a,b,c]=twigs[j];
          grain(-7+15*a,c>.48?'#ffcf8180':'#3f12157d',.5+.81*c,(b-.5)*9);
        }
        for(const side of [-1,1]) {
          line('#5c281c',1.3*s,P(-46,12),P(-7,17+side*7),P(6,23+side*2),P(48,18));
          line('#ffe197',.8*s,P(15,13),P(29,12+side*3),P(50,12+side*2),P(83,5));
        }
      }
      // Leather grip between milled brass stops.
      for(let j=0;j<9;j++) band(197+j*7.1,-9-j*.42,-.19,11,7.1,hide);
      band(188,-8,-.095,12.6,7);band(260,-13,-.09,12.6,7);
      band(179,-7,-.1,10.6,2.4);band(268,-14,-.12,10.6,2.4);
      band(316,-26,-.43,10.4,8);band(329,-32,-.51,9.3,9);
    }
    function ferrules(){
      band(-156,-3,.03,32,6);
      for(let i=0;i<5;i++) band(-149+i*5,-3+i*.55,-.075,30-i*2.1,5,hide);
      band(-123,0,.03,22,6);
      band(-109,0,.035,19,19,gold,true);
      band(-95,1,.05,14,5);
      band(-85,2,.07,11.4,3);
      const [x,y]=P(-112,-10,-14*p.cy);
      g.save();g.globalCompositeOperation='lighter';
      spark(x,y,s*(3.25+sin(15*tau*t/period)));
      g.restore();
    }
    if(sy>.83){shaft();ferrules();brush();}
    else{brush();shaft();ferrules();}
  }
  function orb(t,p) {
    const r=(3.45+p.size*.0136)*min(1,w/640+.29);
    const beat=52*tau*t/period, d=sin(beat), tilt=.27*sin(tau*t*6/period);
    g.save();g.translate(p.x,p.y);g.rotate(tilt);g.scale(r,r);
    g.save();g.globalCompositeOperation='lighter';shine(0,0,4.7);g.restore();
    // Primaries fan around a brass hinge. Flexible tips trail the downbeat.
    for(const side of [-1,1]) {
      g.save();g.scale(side,1);g.translate(.78,-.18);g.rotate(.39*d-.26);
      g.scale(.94+.06*cos(beat),.86+.14*d);
      const moon=stops(g.createLinearGradient(0,.35,1.3,-1.62),
        ['#ca8b45','#fff2c2','#a3ccdd','#efffff','#fff6c4']);
      const lag=.39*sin(beat-1);
      const n=r<7?5:7;
      for(let i=n-1;i>=0;i--) {
        const f=i/(n-1), x=3.36-f*1.94, y=-1.52+2.03*f+lag*(1-f);
        const mid=[x*.56,y*.45-.38+f*.23];
        g.beginPath();g.moveTo(0,0);
        g.bezierCurveTo(.47,-.54+f*.46,x*.59,y-.34,x,y);
        g.bezierCurveTo(x*.62,y+.54,.89,.26+f*.28,0,0);
        g.fillStyle=moon;g.fill();g.lineWidth=.043;g.strokeStyle='#ffeab9';g.stroke();
        line('#725325bf',.044,[0,0],mid,[x,y]);
        line('#fffde4',.025,[0,-.035],[mid[0],mid[1]-.045],[x,y]);
        if(r>9) {
          g.beginPath();
          for(let k=1;k<=5;k++){
            const q=.22+k*.105;
            const a=blend([0,0],mid,q), b=blend(mid,[x,y],q);
            const [u,v]=blend(a,b,q);
            g.moveTo(u,v);g.lineTo(u+.28,v+(b[1]-a[1])*.16+.116);
          }
          g.lineWidth=.022;g.strokeStyle='#69431d96';g.stroke();
        }
      }
      line('#713915',.22,[0,0],[.31,-.29],[.85,-.35]);
      line('#fff4ab',.11,[0,-.06],[.32,-.35],[.85,-.38]);
      g.restore();
    }
    g.fillStyle=stops(g.createRadialGradient(-.36,-.46,.04,0,0,1.02),
      ['#fffdf2','#ffe282','#df9121','#9d4c12','#54220b','#f7a930','#ffdf7b']);
    g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.lineWidth=.057;g.strokeStyle='#fff0bb';g.stroke();
    g.save();g.clip();
    for(const k of [-1,1]) {
      line('#804008',.058,[k*.91,-.5],[k*.41,-.73],[k*.18,-.5],[0,-.25]);
      line('#ffed9f',.034,[k*.91,-.46],[k*.41,-.69],[k*.18,-.46],[0,-.21]);
      line('#532009',.11,[k*1.02,-.26],[k*.61,-.3],[k*.33,-.03],[0,.44]);
      line('#fff6b8',.056,[k*1.02,-.19],[k*.61,-.23],[k*.33,.04],[0,.51]);
      line('#ffbc4c',.041,[k*1.01,.04],[k*.49,.04],[0,.77]);
      if(r>8) {
        for(let i=0;i<4;i++){
          g.fillStyle='#ffdc7f';g.beginPath();g.arc(k*(.3+i*.143),.49-.15*i+.018*i*i,.031,0,tau);g.fill();
        }
      }
    }
    g.restore();
    spark(-.38,-.47,.15+.06*cos(tau*9*t/period));
    g.restore();
  }
  // Three heights of shell. Each ember has an initial velocity, drag
  // and gravity. The field below catches only the warm light of the burst.
  const shells=[
    [2.30,0,0,.24],[3.32,.29,.315,.16],
    [7.74,.34,.326,.286],[8.26,.726,.36,.25],
    [8.83,.535,.316,.326],[9.13,.37,.45,.152],[9.63,.19,.425,.17],[10.19,.815,.29,.19],
    [12.69,.258,.304,.197]
  ];
  function stands(t) {
    const k=max(w/2172,h/724);
    for(const [a,b,c,d] of crowd) {
      const x=w*a;
      const y=h*.5+k*(203+50*b-79*Math.pow(abs((x-.7*w)/k+434)/1086,5));
      const wave=exp(-(((t-2.27-2*(1-a))/.32)**2))+exp(-(((t-8-2.6*a)/.63)**2));
      g.globalAlpha=clamp(.19+.26*cos(d*19+tau*t*9/period)+wave*.89);
      shine(x,y,(2+c*5)*min(1,w/700+.18)*(1+wave*.51));
    }
    for(const [start,x,y,size] of shells) {
      const age=phase(t-start+.72)-.72;
      if(age>2.05) continue;
      const cx=x?x*w:rx,cy=x?y*h:ry,r=h*size;
      if(age<0) {
        if(x) {
          const u=(age+.72)/.72;
          for(let j=0;j<12;j++) {
            const q=max(0,u-j*.012);
            g.globalAlpha=clamp(q*7)*(1-j/12);
            spark(cx+r*.35*(1-q),cy+(.79*h-cy)*(1-q)**1.39,1.8-j*.10);
          }
        }
        continue;
      }
      const flash=exp(-3.9*age);
      g.globalAlpha=.84*flash;shine(cx,cy,r*1.65);
      g.globalAlpha=.49*exp(-2.2*age);shine(cx,.79*h,r*2.35,.27*h);
      shine(cx,.865*h,r*1.5,.06*h);
      if(!x) {
        g.beginPath();g.arc(cx,cy,radius,0,tau);
        g.strokeStyle='#ffdc78';g.lineWidth=3.4;g.globalAlpha=exp(-2*age);g.stroke();
      }
      const speed=(1-exp(-1.85*age))*r*1.14,fall=age*age*r*.19;
      let j=0;
      for(const [a,b,c,d] of dust) {
        const f=clamp((1.11+c*.91-age)*1.13);
        if(!f) continue;
        const arc=(a+start)*tau, vx=cos(arc),vy=sin(arc);
        const dist=(x?0:radius)+speed*(.24+.79*b);
        const px=cx+vx*dist,py=cy+vy*dist+fall;
        g.globalAlpha=f*(.75+.23*sin(age*12+d*32));
        const trail=min(.81*dist,exp(-1.27*age)*r*(.15+.61*b));
        if(j++%3!==0) line(c>.72?'#b4eaffcf':'#ffb54bcc',.62+d*.88,
          [px,py],[px-vx*trail*.55,py-vy*trail*.55-age*r*.02],
          [px-vx*trail,py-vy*trail-age*r*.032]);
        spark(px,py,(.52+1.85*d)*(.52+.48*f)*min(1.17,w/950+.33));
      }
    }
  }
  function race(t) {
    t=phase(t);
    g.clearRect(0,0,w,h);
    const p=pose(t),orbital=ball(t);
    g.save();g.globalCompositeOperation='lighter';
    stands(t);
    // Stagger the emission times so the flecks drift after leaving the brush.
    const trails=Array.from({length:29},(_,i)=>pose(t-i*.029));
    const trailScale=.68+.32*clamp((w-320)/448);
    for(let i=0;i<dust.length;i++) {
      const [u,b,c,d]=dust[i],index=Math.floor(28*u);
      const q=trails[index],next=trails[index+1],f=28*u-index;
      g.globalAlpha=(1-u)**1.6*(.73+.26*cos(tau*t*27/period+d*32));
      if(q && next) {
        const x=q.tip[0]*(1-f)+next.tip[0]*f;
        const y=q.tip[1]*(1-f)+next.tip[1]*f;
        const spread=q.s*680*(.11+.23*u);
        spark(x+(b-.5)*spread*.61,y+(c-.5)*spread+u*u*37,(.85+2.71*d)*min(1.35,.4+q.s)*trailScale);
      }
      if(i<58) {
        const a=ball(t-u*.49);
        spark(a.x+(b-.5)*18*u,a.y+(c-.5)*(7+25*u),(.69+1.38*d)*trailScale);
      }
    }
    g.restore();
    if(p) broom(p,t);
    if(orbital.x>-.44*w && orbital.x<1.44*w) orb(t,orbital);
  }
  function tick(now) {
    if(last) time=phase(time+min(.055,(now-last)/1000));
    last=now;race(time);
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);last=0;
    if(!w||!h||document.hidden||!visible) return;
    if(motion.matches) time=0;
    race(time);
    if(!motion.matches && !root.classList.contains('still')) frame=requestAnimationFrame(tick);
  }
  canvas.closest('.arena').addEventListener('race-replay',()=>{time=0;sync();});
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['class']});
  motion.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
})();


/* effects.js */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const arena=q('.arena'),hold=q('#race-hold'),again=q('#race-again'),toggle=q('#motion'),tools=q('.match-tools');
 const standing=()=>root.classList.contains('still');
 const silent=()=>reduce.matches||standing();
 function updateControls(){
  const paused=standing(),set=paused?'Включить анимацию':'Остановить анимацию';
  tools.hidden=reduce.matches;
  hold.title=set;hold.setAttribute('aria-label',set);hold.setAttribute('aria-pressed',String(paused));
 }
 hold.addEventListener('click',()=>toggle.click());
 again.addEventListener('click',()=>arena.dispatchEvent(new Event('race-replay')));
 new MutationObserver(updateControls).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',updateControls);updateControls();
 // Keep the decorative field ready for fast scrolling, without delaying the title.
 const field=q('.arena img');
 function preparePitch(){
  field.loading='eager';
  if(field.decode)field.decode().catch(()=>{});
 }
 if('IntersectionObserver' in window){
  const approach=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){approach.disconnect();preparePitch()}
  },{rootMargin:'2200px 0px'});
  approach.observe(arena)
 }else preparePitch();
 // A single visibility-controlled scheduler for small local effects.
 const {PI,sin,cos,min,max,exp,abs}=Math,turn=PI*2;
 const clip=t=>max(0,min(1,t)),ease=t=>clip(t)**2*(3-2*clip(t)),frac=v=>v-Math.floor(v);
 const scenes=new Map(),a11y=q('#dialog');
 let timer=0,previous=0;
 function schedule(){
  if(document.hidden||silent()||a11y.open||![...scenes.values()].some(e=>e.show)){
   cancelAnimationFrame(timer);timer=previous=0;return;
  }
  if(!timer)timer=requestAnimationFrame(loop)
 }
 function loop(now){
  const dt=previous?min(.065,(now-previous)/1000):0;
  previous=now;
  for(const s of scenes.values()){
   if(!s.show)continue;
   s.t+=dt;
   if(s.t-s.last<1/46)continue;
   s.last=s.t;paint(s)
  }
  timer=requestAnimationFrame(loop)
 }
 function paint(s){
  if(!s.w||!s.h)return;
  s.g.clearRect(0,0,s.w,s.h);s.g.save();s.draw(s.g,s.t,s.w,s.h,s);s.g.restore()
 }
 function fit(s){
  const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return;
  if(s.w!==w||s.h!==h){
   s.w=w;s.h=h;
   const d=min(devicePixelRatio,1.65,1520/w,910/h);
   s.canvas.width=Math.round(w*d);s.canvas.height=Math.round(h*d);
   s.g.setTransform(s.canvas.width/w,0,0,s.canvas.height/h,0,0);
   const img=s.el.querySelector('img'),style=getComputedStyle(img||s.el);
   s.pos=(img?style.objectPosition:style.backgroundPosition).split(' ').map(v=>parseFloat(v)/100);
   paint(s)
  }
 }
 const observer=new IntersectionObserver(events=>{
  for(const e of events){
   const s=scenes.get(e.target);s.show=e.isIntersecting;
   if(s.show)fit(s);
   s.el.closest('.chapter')?.classList.toggle('onscreen',s.show);
  }
  schedule()
 },{rootMargin:'35px'});
 const sizing=new ResizeObserver(entries=>entries.forEach(e=>{const s=scenes.get(e.target);if(s.show)fit(s)}));
 function scene(el,draw,canvas){
  if(!canvas){
   canvas=document.createElement('canvas');canvas.className='scene-ink';
   canvas.setAttribute('aria-hidden','true');el.appendChild(canvas)
  }
  const s={el,draw,canvas,g:canvas.getContext('2d'),t:0,last:-1,flash:-8,id:0};
  scenes.set(el,s);observer.observe(el);sizing.observe(el);return s
 }
 document.addEventListener('visibilitychange',schedule);
 new MutationObserver(schedule).observe(a11y,{attributes:true,attributeFilter:['open']});
 function reset(){schedule();for(const s of scenes.values())if(s.show)paint(s)}
 new MutationObserver(reset).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',reset);
 let seed=127;
 const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
 const motes=Array.from({length:100},()=>[rand(),rand(),rand(),rand()]);
 const gold='#ffd384',icy='#9eeaff',mint='#78ffcd';
 function tile(size){
  const c=document.createElement('canvas');c.width=c.height=size;return c
 }
 const lights=new Map();
 function glow(c,x,y,r,tint=gold,alpha=1){
  if(r<.2||alpha<.004)return;
  if(!lights.has(tint)){
   const canvas=tile(100),b=canvas.getContext('2d'),g=b.createRadialGradient(50,50,0,50,50,50);
   g.addColorStop(0,'#fffde4');g.addColorStop(.09,tint+'ed');g.addColorStop(.28,tint+'60');g.addColorStop(.62,tint+'13');g.addColorStop(1,tint+'00');
   b.fillStyle=g;b.fillRect(0,0,100,100);lights.set(tint,canvas)
  }
  c.save();c.globalAlpha*=clip(alpha);c.drawImage(lights.get(tint),x-r,y-r,2*r,2*r);c.restore()
 }
 function glint(c,x,y,r,tint=gold,alpha=1){
  if(r<.2||alpha<.005)return;
  glow(c,x,y,r*3.1,tint,alpha*.67);
  c.save();c.translate(x,y);c.globalAlpha*=clip(alpha);c.scale(r*.68,r);c.fillStyle='#fffee5';
  c.beginPath();c.moveTo(0,-1);
  for(let i=0;i<4;i++){c.quadraticCurveTo(.055,-.05,1,0);c.rotate(PI/2)}
  c.fill();c.restore()
 }
 function circle(c,x,y,r,col,lw){
  c.beginPath();c.arc(x,y,r,0,turn);
  if(lw){c.lineWidth=lw;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 function cover(c,w,h,sw,sh,px,py){
  const k=max(w/sw,h/sh);c.translate((w-sw*k)*px,(h-sh*k)*py);c.scale(k,k)
 }
 // The two lit edges of each arch meet at its keystone.
 function lightArch(c,t,w,h,index){
  const u=(t-index*.15-.18)/1.58;
  if(u<0||u>1.17)return;
  const d=w<190?5.5:7.5,rx=(w-2*d)*.48,ry=(h-2*d)*.39;
  const tint=[icy,gold,mint,gold][index];
  for(let i=0;i<18;i++){
   const p=u-i*.01;
   if(p<0||p>=1)continue;
   const arc=max(0,(p-.34)/.66)*PI/2;
   const y=d+ry*(1-sin(arc))+max(0,.34-p)*h;
   const alpha=(1-i/18)*ease(p*6)*ease((1-p)*9);
   for(const side of [1,-1]){
    const x=w*.5+side*(rx*cos(arc)+.02*(w-2*d)*(1-sin(arc)));
    if(!i)glint(c,x,y,w*.034,tint,alpha);
    else glow(c,x,y,w*.027,tint,.8*alpha)
   }
  }
 }
 // Four independent miniature effects, aligned to the artwork in each arch.
 all('.portal').forEach((el,k)=>scene(el,(c,t,w,h)=>{
  c.globalCompositeOperation='lighter';
  lightArch(c,t,w,h,k);
}));
 const lamp=q('.town-light');
 const atlas=scene(q('.town'),(c,t,w,h,s)=>{
  c.scale(w/1000,h/1000);
  const a=s.route||[490,400,490,400],since=t-s.flash;
  const [x,y,X,Y]=a,dx=X-x,dy=Y-y,u=silent()?1:ease(since/.92);
  const arc=min(99,Math.hypot(dx,dy)*.26),px=x+u*dx,py=y+u*dy-arc*sin(u*PI);
  s.point=[px,py];
  c.save();c.globalCompositeOperation='lighter';
  glow(c,px,py,90+9*sin(t*2),gold,.73);
  if(since<1.6){
   for(let j=0;j<33;j++){
    const v=max(0,u-j*.015);glow(c,x+dx*v,y+dy*v-arc*sin(v*PI),13-j*.21,gold,.65*(1-j/33)*clip(2-since))
   }
  }
  glint(c,px,py,22+5*sin(t*3));
  for(let i=0;i<4;i++){const f=i*PI/2+t*.62;glow(c,px+cos(f)*40,py+sin(f)*20,7,gold,.8)}
  c.restore();
  const r=31+4*sin(t*2);circle(c,px,py,r,'#ffe898',2.4);
  // Follow the bearing along the engraved rim, leaving the printed needle visible.
  const bearing=Math.atan2((py-688)/.74,px-816);
  c.save();c.translate(816,688);c.scale(1,.74);c.rotate(bearing);
  c.beginPath();c.arc(0,0,78,-.44,.44);c.strokeStyle='#ffde8a';c.lineWidth=3;c.stroke();
  glint(c,78,0,14,gold,.9);c.restore();
  if(since<2.6)circle(c,X,Y,31+80*ease((since-1)/1.4),'rgba(255,232,158,'+clip(2.42-since)*ease(since-1)+')',3)
 });
 all('[data-place]').forEach(btn=>btn.addEventListener('click',()=>{
  const prev=atlas.point||[490,400],target=[parseFloat(lamp.style.left||'49%')*10,parseFloat(lamp.style.top||'40%')*10];
  if(atlas.route?.[2]===target[0]&&atlas.route?.[3]===target[1])return;
  atlas.route=prev.concat(target);atlas.flash=silent()?-8:atlas.t;
  if(silent())atlas.point=target
 }));
 atlas.el.classList.add('atlas-lit');
 // A twisting trail rises from the crease of the open book, with each question.
 const volume=scene(q('.volume'),(c,t,w,h,s)=>{
  c.scale(w/500,h/500);c.globalCompositeOperation='lighter';
  const v=t-s.flash;
  // The quill traces the printed orbit in the open book on each answer.
  if(v<2.6){
   const p=ease(v/2.5);
   glow(c,225,168,45,gold,.78*(1-p));
   c.save();c.translate(315,230);c.rotate(-.63);
   for(let i=0;i<34;i++){
    const a=turn*p-.041*i-1.42;
    if(!i)glint(c,61*cos(a),37*sin(a),14,gold,1-p);
    else glow(c,61*cos(a),37*sin(a),7,gold,(1-p)*(1-i/34))
   }
   c.restore()
  }
  for(let j=0;j<3;j++){
   for(let k=0;k<52;k++){
    const u=frac(t*.22+j/3-k*.0039),angle=u*10+t*.81,amp=28+84*u;
    const x=236+sin(angle)*amp,y=219-u*214-9*cos(t*2+u*2);
    const z=sin(u*PI)*(1-k/52);
    if(k===0)glint(c,x,y,8+4*u,j===0?icy:gold,z);
    else glow(c,x,y,2.8+1.8*z,j===0?icy:gold,z*.46)
   }
  }
  if(v<2) for(const [a,b,d] of motes.slice(0,46)){
   const f=clip(v*.63),x=225+sin(a*9)*(42+128*d)*ease(f*2),y=235-f*(295+b*120)+155*f*f;
   glint(c,x,y,3.8+6*b,gold,clip(1.2-f*1.25))
  }
 });
 volume.flash=0;all('.questions details').forEach(el=>el.addEventListener('toggle',()=>{if(el.open&&!silent()&&volume.show)volume.flash=volume.t}));
 // CSS details share a single visibility observer. A paused page paints no sweeps.
 const accents=new IntersectionObserver(events=>events.forEach(e=>{
  e.target.classList.toggle('in-light',e.isIntersecting)
 }));
 all('.hero,.theatre,.stub,.guests,footer .end').forEach(el=>accents.observe(el));
 const stub=q('.stub'),seal=stub.querySelector('img');
 let flash;
 function cancelStamp(){flash?.cancel();stub.classList.remove('stamped')}
 function stopStamp(){if(silent())cancelStamp()}
 reduce.addEventListener('change',stopStamp);
 new MutationObserver(stopStamp).observe(root,{attributes:true,attributeFilter:['class']});
 new MutationObserver(()=>{
  if(silent()||!stub.classList.contains('in-light')||!seal.animate)return;
  cancelStamp();
  if(seal.clientWidth)flash=seal.animate([{transform:'scale(1.18) rotate(-8deg)',opacity:.5},{transform:'scale(.94) rotate(2deg)',offset:.52},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.23,1,.32,1)'});
  stub.classList.add('stamped')
 }).observe(q('#sum'),{childList:true});
})();


 }
 function onInput(e){
   if(e.target.closest('#motion,#replay'))lightTheScene();
 }
 document.addEventListener('click',onInput,true);
 requestAnimationFrame(()=>requestAnimationFrame(lightTheScene));
})();
