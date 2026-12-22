/* house.js */
(()=>{
'use strict';
const q=s=>document.querySelector(s), modal=q('#dialog'), content=q('#body'), close=q('.close');
const arrow='<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>';
const mark='<img class="sheet-mark" src="tower.svg" alt="">';
const home='https://xn--80afcsrlra.xn--p1ai/', booking=home+'#bron', tour='https://qtickets.ru/event/215202?base_color=1481a8';
const programs=[
 ['Экскурсия со старостой факультета','1 час · от 1 390 ₽ за гостя','Первые полчаса староста факультета проведёт вас по залам четырёх факультетов. Следующие полчаса оставьте на фотографии в мантии и чай с печеньем.','По будням 1 390 ₽, по выходным 1 490 ₽. Дети от 4 до 14 лет приходят со взрослым.','Выбрать сеанс',tour,'Продажа билетов на Qtickets'],
 ['Квесты','от 7 900 ₽ по акции в 12:20','Соберите команду и ищите подсказки среди волшебных вещей. В одном из квестов юным волшебникам предстоит разгадать тайну четырёх факультетов.','У каждого сюжета свои площадка, возраст и размер команды. Сравните их перед записью.','Выбрать квест',home+'kvest'],
 ['Мастер-классы','45 минут · от 1 890 ₽ за гостя','Что вам ближе? Создать свою первую волшебную палочку, сварить зелье или разобраться в древних рунах?','По будням 1 890 ₽, по выходным 2 090 ₽. Можно объединить занятие с экскурсией.','Записаться',booking,'Предварительная запись на сайте Дома Гарри'],
 ['Праздники','от 24 900 ₽ в будни','«Алохомора» с аниматором для компании до 5 детей проходит в будни, кроме праздников, и заканчивается до 18:00.','Для компании побольше есть «Акцио» с квестом и актёром. Два часа стоят от 34 900 ₽ в будни и от 49 900 ₽ в выходные.','Собрать праздник','#party','Выберите день и укажите число гостей.']
];
const option=(text,note,to)=>'<a target="_blank" rel="noopener noreferrer" href="'+to+'"><span>'+text+'<small>'+note+'</small></span>'+arrow+'</a>';
const page=(title,body,cta='',url='',sub='')=>{
 let link=url.startsWith('#')?'<a class="cardlink" href="'+url+'">'+cta+arrow+'</a>':url?'<a class="cardlink" target="_blank" rel="noopener noreferrer" href="'+url+'">'+cta+arrow+'</a>':'';
 return '<h2 id="dialog-name">'+title+'</h2>'+body+link+(sub?'<small class="out">'+sub+'</small>':'')
};
function view(kind){
if(kind==='letter')return mark+page('Вам письмо!','<p>Дорогой гость,</p><p>За красной дверью на Верхней Масловке вас ждут четыре гостиные. Мы уже приготовили для вас мантию. С чего начнём?</p><div class="options wishes"><button data-open="3">Собрать друзей'+arrow+'</button><button data-open="1">Найти тайник'+arrow+'</button><button data-open="2">Сварить зелье'+arrow+'</button></div><p class="signed">Ваш Дом Гарри</p>');
 if(kind==='menu')return page('Меню','<div class="menu-tools"><button type="button" data-effects="motion"></button><button type="button" data-effects="replay">Повторить полёт совы</button></div><div class="options"><a href="#party">Собрать праздник'+arrow+'</a><a href="#programs">Программы'+arrow+'</a><a href="#halls">Залы факультетов'+arrow+'</a><a href="#visit">Билеты и цены'+arrow+'</a><a href="#occasions">События и аренда'+arrow+'</a><div class="dg-venues"><button type="button" class="dg-venue-toggle" aria-expanded="false" aria-controls="dg-venue-dialog">Наши локации</button><div class="dg-venue-panel" id="dg-venue-dialog" hidden><a href="#spot-0"><i aria-hidden="true">1</i><span>Дом Гарри<small>Динамо</small></span><b aria-hidden="true">↓</b></a><a href="https://xn--80afcsrlra.xn--p1ai/museum" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">2</i><span>Музей Гарри Поттера<small>ВДНХ</small></span><b aria-hidden="true">↗</b></a><a href="https://xn--80afcsrlra.xn--p1ai/slytherin" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">3</i><span>Подземелье Слизерин<small>Проспект Мира</small></span><b aria-hidden="true">↗</b></a><a href="https://xn--80afcsrlra.xn--p1ai/cafe" target="_blank" rel="noopener noreferrer"><i aria-hidden="true">4</i><span>Кофейня «Три метлы»<small>ЗИЛ</small></span><b aria-hidden="true">↗</b></a><a class="dg-venue-map" href="#places">Все локации на карте<b aria-hidden="true">↓</b></a></div></div><a href="#answers">Вопросы и ответы'+arrow+'</a><a href="#guests">Фото гостей'+arrow+'</a><a href="#reviews">Отзывы'+arrow+'</a><a href="#where">Как добраться'+arrow+'</a></div>');
 if(kind==='about')return mark+page('Дом Гарри','<p>Недалеко от метро «Динамо» спрятался дом с четырьмя залами по мотивам факультетов Хогвартса.</p><p>Примерьте мантию, выберите волшебную палочку и отправляйтесь на экскурсию. А если хотите исследовать комнаты в своём темпе, запишитесь на самостоятельное посещение.</p>','Посмотреть программы','#programs');
 if(kind==='where')return mark+page('Как добраться','<p>Москва, ул. Верхняя Масловка, 21</p><p>От метро «Петровский парк» около 5 минут пешком, выход № 4. От «Динамо» около 8 минут, выход № 1.</p><p>Ищите красную дверь и флаги.</p><img class="door-small" src="assets/entrance.jpg" width="960" height="1280" alt="Вход под навесом с четырьмя флагами">','Открыть на карте','https://yandex.ru/maps/org/dom_garri/217734579381/');
 if(kind==='tickets')return mark+page('Билеты и запись','<div class="options">'+option('Экскурсия со старостой факультета','Купить на Qtickets · от 1 390 ₽',tour)+option('Самостоятельный визит','Заявка на сайте · от 890 ₽',booking)+option('Мастер-класс','Заявка на сайте · от 1 890 ₽',booking)+'<a href="#visit">Сравнить цены'+arrow+'</a><a href="#party">Праздники и группы'+arrow+'</a></div>','','','Предварительную запись подтверждает администратор.');
 const [name,price,first,last,label,link,sub]=programs[Number(kind)];
 return '<div class="art door-'+kind+'" aria-hidden="true"><div class="picture"><img src="'+['assets/redroom.webp','assets/game.webp','assets/por.webp','assets/cake.webp'][Number(kind)]+'" alt=""></div></div>'+page(name,'<strong>'+price+'</strong><p>'+first+'</p><p>'+last+'</p>',label,link,sub||'На официальном сайте Дома Гарри');
}
function motion(){return !document.documentElement.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches}
let choice='';
function syncTools(){
 const m=q('[data-effects="motion"]'), r=q('[data-effects="replay"]'), ctrl=q('#motion');
 if(!m||!r)return;
 m.textContent=ctrl.title;
 m.disabled=ctrl.getAttribute('aria-disabled')==='true';
 r.hidden=q('#replay').hidden || m.disabled;
 r.disabled=document.documentElement.classList.contains('still');
}
function show(kind,returning=false){
 const before=q('#letter').getBoundingClientRect();
 const wasOpen=modal.open;
 const fromLetter=wasOpen && modal.dataset.page==='letter' && /^[1-3]$/.test(kind);
 if(fromLetter)choice=kind;
 modal.dataset.page=kind;content.innerHTML=view(kind);
 if(fromLetter)content.insertAdjacentHTML('afterbegin','<button type="button" class="letter-back" data-back-letter>← К письму</button>');
 if(kind==='menu')syncTools();
 if(!wasOpen)modal.showModal();close.focus({preventScroll:true});q('.sheet').scrollTop=0;
 modal.getAnimations({subtree:true}).forEach(a=>a.cancel());
 if(returning){
  content.querySelector('[data-open="'+choice+'"]')?.focus({preventScroll:true});
  if(motion())content.animate([{opacity:.55},{opacity:1}],{duration:160});
  return
 }
 if(fromLetter)q('[data-back-letter]').focus({preventScroll:true});
 if(!motion()||kind==='souvenir')return;
 const sheet=q('.sheet'),ease='cubic-bezier(.18,.8,.25,1)';
 if(kind==='letter'){
  const dest=sheet.getBoundingClientRect(),dx=before.x+before.width/2-dest.x-dest.width/2,dy=before.y+before.height/2-dest.y-dest.height/2;
  sheet.animate([{transform:'perspective(1200px) translate('+dx+'px,'+dy+'px) rotateZ(-11deg) rotateX(47deg) scale(.27)',clipPath:'inset(34% 0)',opacity:.3},{transform:'perspective(1200px) translate(0,0) rotateZ(2deg) rotateX(9deg) scale(.94)',clipPath:'inset(24% 0)',opacity:1,offset:.46},{transform:'perspective(1200px) rotateX(0deg)',clipPath:'inset(0% 0)',opacity:1}],{duration:450,easing:'cubic-bezier(.3,.02,.1,1)'});
  [...content.children].forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:400,delay:345+i*70,easing:ease,fill:'backwards'}));
  bells([554.37,830.61,1108.73]);
 }else{sheet.animate([{opacity:.18,transform:'translateY(30px)'},{opacity:1,transform:'none'}],{duration:400,easing:ease});bells([554.37,830.61])}
}
function hide(){modal.close()}
q('.faq-more').addEventListener('click',ev=>{
 const btn=ev.currentTarget, extra=q('#extra-faq');
 extra.hidden=!extra.hidden;
 btn.setAttribute('aria-expanded',String(!extra.hidden));
 btn.textContent=extra.hidden?'Ещё 5 вопросов':'Свернуть вопросы';
});
close.addEventListener('click',hide);
modal.addEventListener('click',ev=>{if(ev.target===modal)hide()});
document.addEventListener('click',ev=>{
 if(ev.target.closest('[data-back-letter]')){show('letter',true);return}
 const tool=ev.target.closest('[data-effects]');
 if(tool){
   if(tool.dataset.effects==='motion'){q('#motion').click();syncTools()}
   else{hide();q('#home').scrollIntoView({behavior:'instant'});requestAnimationFrame(()=>q('#replay').click())}
   return
 }
 const trigger=ev.target.closest('[data-open]');
 if(trigger){show(trigger.dataset.open);return}
 const link=ev.target.closest('a[href^="#"]');
 if(!link)return;
 let target=q(link.hash);if(!target)return;
 if(target.id==='visit' && !ev.ctrlKey && !ev.metaKey && !ev.shiftKey && !ev.altKey && !ev.button){
  const key=link.dataset.format ?? (link.classList.contains('from')?'1':'');
  for(const row of target.querySelectorAll('[data-ticket]')){
    const active=row.dataset.ticket===key;
    row.classList.toggle('is-chosen',active);
    if(active)target=row
  }
  if(target.dataset.ticket)document.dispatchEvent(new Event('magic-chime'))
 }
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
 let index=0,from=0,hallsMode=false;
 const theatre=document.querySelector('.theatre'), rooms=Array.from(theatre.querySelectorAll('.room'));
 const names=Array.from(document.querySelectorAll('[data-hall]'),tab=>tab.textContent.trim());
 document.querySelector('#enlarge-room').addEventListener('click',()=>{
   hallsMode=true;flip(Number(theatre.dataset.room));book.showModal()
 });
 book.addEventListener('close',()=>{hallsMode=false});
 const stage=book.querySelector('.dg-focus'), caption=book.querySelector('#dg-caption');
 function flip(n) {
  stage.dataset.dir=n<index?'prev':'next';
  if(hallsMode){
   index=(n+rooms.length)%rooms.length;
   const populated=theatre.classList.contains('populated') && index===Number(theatre.dataset.room);
   const img=rooms[index].querySelector(populated?'.with-guests':'img')||rooms[index].querySelector('img');
   const full=document.createElement('img');full.alt='Гостиная факультета '+names[index];
   full.src=img.dataset.src||img.currentSrc||img.src;stage.replaceChildren(full);
   caption.textContent=names[index]+' · '+(index+1)+' / '+rooms.length;return
  }
  index=(n+photos.length)%photos.length;
  const src=photos[index], image=src.querySelector('img').cloneNode();
  image.loading='eager';image.removeAttribute('data-src');if(image.dataset.full)image.src=image.dataset.full;
  stage.replaceChildren(image);
  caption.textContent=(src.dataset.photo==='0'?'Встреча с совой по предварительному заказу':src.querySelector('span').textContent)+' · '+(index+1)+' / '+photos.length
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
 'Рассмотрите портреты на зелёных стенах и найдите герб со змеёй.',
 'Соберитесь с друзьями в синей гостиной и найдите герб Когтеврана.',
 'За длинным столом под парящими свечами собираются на день рождения.'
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
 q('#counter').textContent='Зал '+(next+1)+' из '+tabs.length;
 changes=[
  play(before,[{opacity:1},{opacity:1,offset:.46},{opacity:0}],520),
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
    play(node,[{opacity:.24,clipPath:'inset(5% 13% round 28%)'},{opacity:1,clipPath:'inset(0 0 round 0%)'}],670)
   }else if(node.matches('.admit-row')){
    play(node,[{transform:'perspective(850px) rotateY(-12deg)',transformOrigin:'left center',opacity:.9},{transform:'none',transformOrigin:'left center',opacity:1}],220,0)
   }else{
    play(node,[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],360)
   }
  }
 },{threshold:.12});
 all('.chapter h2,.theatre,.admit-row,.volume,.questions details,.door-scene,.directions p').forEach(node=>once.observe(node));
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
  [q('.event-copy p').textContent,q('.event-copy .event-cost').textContent,'Собрать праздник','#party'],
  ['Квест для двоих, полчаса с фотографом и подарок для пары. Встреча длится час.','14 900 ₽ за двоих в будни','Записаться вдвоём','#bron'],
  ['','','Обсудить аренду','tel:+79309374704'],
  ['Отдельный сеанс для класса. До 15 человек вместе с сопровождающими.','1 290 ₽ в будни, 1 390 ₽ в выходные за гостя','Оставить заявку','#bron']
 ];
 const running=new Map();
 function reveal(el){
  running.get(el)?.cancel();
  if(reduced()||!el.animate)return;
  running.set(el,el.animate([{opacity:.34,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'}))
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
    copy.querySelector('p').hidden=index===2;copy.querySelector('p').textContent=desc;copy.querySelector('.event-cost').textContent=cost;
    link.querySelector('span').textContent=label;link.href=slug.startsWith('tel:')||slug==='#party'?slug:home+slug;
    if(index===2||index===0)link.removeAttribute('target');else link.target='_blank';
    section.querySelector('.event-contact').hidden=index===2;
    copy.querySelector('.event-cost').hidden=index===2;
    copy.querySelector('.hire-prices').hidden=index!==2;
    if(section===panel)reveal(copy)
   })
  })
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
 const wanted=img=>!img.closest('.spot[hidden]') && (!img.closest('.room') || img.closest('.room0')&&!img.classList.contains('with-guests'));
 let lazy;
 function watch(margin){
   lazy?.disconnect();
   lazy=new IntersectionObserver((entries,observer)=>{
     for(const e of entries)if(e.isIntersecting){
       paint(e.target);observer.unobserve(e.target)
     }
   },{rootMargin:margin});
   all('img[data-src]').filter(wanted).forEach(img=>lazy.observe(img))
 }
 watch('0px 0px 64px 0px');
 window.addEventListener('scroll',()=>watch('340px 0px 490px 0px'),{passive:true,once:true});
 // Start the destination's photos on the same input frame as an anchor jump.
 document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');
   if(a && a.hash && /^#[a-z-]+$/.test(a.hash)){
     const section=q(a.hash);
     section?.querySelectorAll('img[data-src]').forEach(img=>{if(wanted(img))paint(img)});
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
   paint(hall.querySelector('.room'+hall.dataset.room+(yes?' .with-guests':' img')));
   hall.classList.toggle('populated',yes);
   company.setAttribute('aria-pressed',String(yes));
   company.querySelector('span').textContent=yes?'Показать с гостями':'Показать интерьер';
 }
 new MutationObserver(()=>{
   company.hidden=hall.dataset.room==='3';
   occupancy(false);
 }).observe(hall,{attributes:true,attributeFilter:['data-room']});
 company.addEventListener('click',()=>{
   occupancy(!hall.classList.contains('populated'));
   document.dispatchEvent(new Event('magic-chime'));
 });

 const occasion=q('#occasions'), banquet=occasion.querySelector('.banquet');
 const stills=['assets/birthday.webp','assets/red-medium.webp','assets/banquet-may.webp','assets/blue.webp'];
 const titles=['День рождения','Вечер вдвоём','Аренда площадки','Всем классом'];
 let request=0, shown=0, selected=0;
 // Keep the displayed frame in place until the requested file has decoded.
 async function changePhoto(i){
   if(i===selected)return;
   selected=i;
   const token=++request;
   occasion.dataset.event=i;
   q('#oc-title').textContent=titles[i];
   if(i===shown)return;
   const frame=new Image();
   frame.alt='';frame.decoding='async';
   try{
     if(frame.decode){
       frame.src=stills[i];await frame.decode()
     }else{
       await new Promise((ok,fail)=>{frame.onload=ok;frame.onerror=fail;frame.src=stills[i]})
     }
   }catch{
     if(token===request)selected=-1;
     return
   }
   if(token!==request||!frame.naturalWidth)return;
   const previous=banquet.querySelector('img');
   lazy?.unobserve(previous);
   previous.replaceWith(frame);
   shown=i
 }
 occasion.querySelectorAll('[data-occasion]').forEach(btn=>{
   btn.addEventListener('click',()=>changePhoto(Number(btn.dataset.occasion)))
 });
 const entrance=new IntersectionObserver(events=>events.forEach(e=>{
   if(!e.isIntersecting)return;
   const el=e.target;
   entrance.unobserve(el);
   if(el.classList.contains('dg-album')){
     all('.dg-print img').forEach((frame,i)=>shine(frame,[{opacity:.35,transform:'translateY(25px) rotate(-5deg)'},{opacity:1,transform:'none'}],425,i*38));
   }else if(el.matches('.banquet')){
     shine(el,[{clipPath:'inset(5% 10% round 44% 44% 0 0)'},{clipPath:'inset(0 round 0 0 0 0)'}],625)
   }else shine(el,[{opacity:.42,transform:'translateY(18px)'},{opacity:1,transform:'none'}],740);
 }),{threshold:.12});
 all('.dg-album,.banquet').forEach(el=>entrance.observe(el));
 const lightbox=q('#dg-viewer');
 new MutationObserver(()=>{
   const image=lightbox.querySelector('.dg-focus img');
   if(image)shine(image,[{opacity:.5,transform:image.parentElement.dataset.dir==='prev'?'translateX(-22px) scale(.99)':'translateX(22px) scale(.99)'},{opacity:1,transform:'none'}],360)
 }).observe(lightbox.querySelector('.dg-focus'),{childList:true});
})();
/* Leave the first paint to the photograph and controls. */
(() => {
 let started = false;
 function lightTheScene(){
   if(started)return;
   started=true;
   document.removeEventListener('click',onInput,true);
const sceneDialogs=[...document.querySelectorAll('dialog')];
const onCoverChange=[];
const isCovered=()=>document.hidden||sceneDialogs.some(dialog=>dialog.open);
let sceneCovered=isCovered();
function updateCover(){
 const covered=isCovered();
 if(covered===sceneCovered)return;
 sceneCovered=covered;
 for(const update of onCoverChange)update()
}
const modalObserver=new MutationObserver(updateCover);
for(const el of sceneDialogs)modalObserver.observe(el,{attributeFilter:['open']});
document.addEventListener('visibilitychange',updateCover);
const ambient=[...document.querySelectorAll('.hero,.flight,.theatre,.door-scene,.volume,.banquet,.town')];
const inView=new Set();
function updateAmbient(){
 for(const el of ambient)el.classList.toggle('dormant',sceneCovered||!inView.has(el))
}
const ambientObserver=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)inView.add(e.target);else inView.delete(e.target)
 }
 updateAmbient()
});
for(const el of ambient)ambientObserver.observe(el);
onCoverChange.push(updateAmbient);
/* mail.js */
/* The wind carries sealed letters behind the courier. All motion uses scene time. */
(()=>{
'use strict';
const hero=document.querySelector('.hero');
const {PI,sin,cos,min,max}=Math;
// Period, phase, scale and four control points, ordered from distant to near.
const wide=[
[16,.43,.42,1.07,.59,.97,.62,.94,.46,1.07,.36],
[18,.64,.58,.41,1.08,.49,.82,.59,.88,.53,.69],
[14,.54,.63,.127,.91,.068,.84,.01,.68,-.05,.44],
[14,.7,.39,.69,.31,.59,.18,.55,.21,.46,.21]
];
const narrow=[
[14,.44,.47,1.08,.16,.92,.19,.91,.26,1.06,.28],
[12,.69,.57,-.06,.22,-.01,.32,.05,.41,.24,.38]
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
 const guard=small?1:fade((x-w*.44)/(w*.075))+fade((w*.07-x)/(w*.055));
 if(!guard)continue;
  g.save();g.globalCompositeOperation='source-over';g.globalAlpha=opacity*guard;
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
let manualPause=root.classList.contains('still');
let still=manualPause||reduce.matches, visible=false, w,h,iw,ih,ix,iy,ex,ey,small,dpr;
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
 const width=Math.round(w*dpr),height=Math.round(h*dpr);
 if(sky.width!==width)sky.width=width;
 if(sky.height!==height)sky.height=height;
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const hearth=hero.querySelector('.hearth');
 if(hearth&&img.naturalWidth){
  const [ox,oy]=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  const scale=max(img.offsetWidth/img.naturalWidth,img.offsetHeight/img.naturalHeight);
  iw=img.naturalWidth*scale;ih=img.naturalHeight*scale;
  ix=img.offsetLeft+(img.offsetWidth-iw)*ox;iy=img.offsetTop+(img.offsetHeight-ih)*oy;
  hearth.style.left=(ix+iw*.516)+'px';hearth.style.top=(iy+ih*.678)+'px';
  hearth.style.width=iw*.125+'px';
 }
 ex=b.left+b.width*.50-rect.left;ey=b.top+b.height*.50-rect.top;small=matchMedia('(max-width:680px),(max-aspect-ratio:4/5)').matches&&!(w/h>1.3&&h<=520);
 if(still&&visible&&!sceneCovered)render()
}
function render(){
 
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
  hero.courier({ctx,t:t-departure,still,w,h,small,ex,ey,letterWidth,pointer:p,point,star});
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
 if(still||!visible||sceneCovered)return;
 const delta=last?min(.095,(now-last)/1000):0;
 last=now;t+=delta;p.x+=(p.dx-p.x)*delta*4;p.y+=(p.dy-p.y)*delta*4;
 trail=trail.filter(pt=>pt.b>t-.8);burst=burst.filter(pt=>pt.b>t-1.21);
 render();frameId=requestAnimationFrame(tick)
}
function sync(){
 last=0;
 if(still||sceneCovered||!visible){
  cancelAnimationFrame(frameId);frameId=0;
  if(still&&visible&&!sceneCovered)render()
 }
 else if(!frameId)frameId=requestAnimationFrame(tick);
}
function setStill(v){
 still=v;root.classList.toggle('still',v);pause.setAttribute('aria-pressed',String(v));
 pause.setAttribute('aria-disabled',String(reduce.matches));
 pause.title=reduce.matches?'Анимация отключена в настройках устройства':v?'Включить анимацию':'Остановить анимацию';
 pause.setAttribute('aria-label',pause.title);
 if(v){
  for(const area of document.querySelectorAll('.hero,.programs,#dialog')){
   for(const a of area.getAnimations({subtree:true}))if(!('animationName' in a))a.cancel()
  }
  trail=[];burst=[]
 }
 sync();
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
pause.addEventListener('click',()=>{
 if(!reduce.matches){manualPause=!still;setStill(manualPause)}
});
reduce.addEventListener('change',()=>setStill(manualPause||reduce.matches));
new MutationObserver(()=>{
 const requested=root.classList.contains('still');
 if(requested!==still){manualPause=requested;setStill(manualPause||reduce.matches)}
}).observe(root,{attributeFilter:['class']});
const sceneSize=new ResizeObserver(measure);[hero,img,post].forEach(el=>sceneSize.observe(el));img.addEventListener('load',measure);
window.addEventListener('resize',measure);
new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;sync()}).observe(hero);
onCoverChange.push(sync);
hero.addEventListener('postflight',()=>{departure=t;measure();if(!still)sync()});
measure();setStill(still);
if(!still){
 const ease='cubic-bezier(.18,.8,.24,1)';
 if(performance.now()<900)q('.cover h1').animate([{opacity:.84,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:ease});
 post.animate([{opacity:.55},{opacity:1}],{duration:450,easing:ease})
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
const {sin,PI,max,min,exp}=Math;
const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t)),mix=(a,b,t)=>a+(b-a)*t;
const ramp=(t,a,b)=>ease((t-a)/(b-a)),bell=(t,c,r)=>exp(-(((t-c)/r)**2));
const W=704,H=448,root=document.documentElement;
const video=document.createElement('video');
video.muted=video.defaultMuted=video.playsInline=video.disablePictureInPicture=true;
video.setAttribute('muted','');video.setAttribute('playsinline','');
video.setAttribute('aria-hidden','true'); video.tabIndex=-1;
video.style.cssText='position:absolute;width:2px;height:2px;top:50%;left:50%;pointer-events:none;opacity:.001';
video.preload='none';
hero.prepend(video);
const strip=document.createElement('canvas');
let ctx,frame=-1,decoded=-1,started=false,finished=false,failed=false,visible=false,pending=false,timeout;
const manualData=navigator.connection?.saveData===true;
let poster=manualData,serial=0;
function readFrame(){
 const k=video.requestVideoFrameCallback?decoded:Math.floor(video.currentTime*30);
 if(k===frame&&ctx)return;
 if(!ctx){
   strip.width=W;strip.height=H*2;
   ctx=strip.getContext('2d',{alpha:true,willReadFrequently:true})
 }
 ctx.drawImage(video,0,0,W,H*2);
 // Single H.264 stream keeps colour and matte in sync in Safari and Chromium.
 const f=ctx.getImageData(0,0,W,H*2),pixels=f.data,offset=W*H*4;
 for(let i=0;i<offset;i+=4){
   const a=pixels[i+offset+1];
   if(a<=7)pixels[i+3]=0;
   else if(a<248){
     const f=255/a;
     pixels[i]=(pixels[i]-160)*f+160;
     pixels[i+1]=(pixels[i+1]-160)*f+160;
     pixels[i+2]=(pixels[i+2]-160)*f+160;
     pixels[i+3]=a
   }else pixels[i+3]=255
 }
 ctx.putImageData(f,0,0,0,0,W,H);frame=k
}
function onVideoFrame(now,meta){
 decoded=meta.mediaTime;
 if(!failed)video.requestVideoFrameCallback(onVideoFrame)
}
if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(onVideoFrame);
function redraw(){hero.dispatchEvent(new Event('postflight'))}
const still=()=>root.classList.contains('still')||matchMedia('(prefers-reduced-motion: reduce)').matches;
function fallback(){
 video.pause();clearTimeout(timeout);poster=true;pending=false;serial++;redraw()
}
function run(){
 const blocked=still()||!visible||document.hidden||!!q('dialog[open]');
 if(blocked){serial++;pending=false;clearTimeout(timeout);video.pause();return}
 if(failed||poster||finished||pending||!video.paused)return;
 if(!video.hasAttribute('src')){
   video.crossOrigin='anonymous';video.src='assets/flight.mp4'
 }
 pending=true;const id=++serial;
 // A delayed play() promise can lose the race on a busy mobile main thread.
 const overdue=()=>{
   if(id!==serial||started)return;
   if(video.readyState>=2&&!video.paused&&video.currentTime>0){started=true;pending=false;return}
   fallback()
 };
 timeout=setTimeout(()=>{
   if(id!==serial||started)return;
   if(video.readyState>=2&&!video.paused)timeout=setTimeout(overdue,3600);
   else overdue()
 },3000);
 video.play().then(()=>{
   if(id!==serial)return;
   pending=false;started=true;clearTimeout(timeout)
 }).catch(()=>{if(id===serial)fallback()})
}
video.addEventListener('ended',()=>{finished=true});
video.addEventListener('error',()=>{failed=true;replay.hidden=true;fallback()});
function restart(){
 if(still()||failed)return;
 serial++;video.pause();clearTimeout(timeout);pending=poster=finished=started=false;
 if(video.readyState)video.currentTime=0;
 frame=decoded=-1;redraw();run()
}
function flight({ctx:g,still,w,h,small,ex,ey,letterWidth:width,point,star}){
 const rest=min(width*.92,h*(small?.125:.185));
 const xEnd=ex-.015*width,yEnd=ey-.185*width,perch=yEnd-rest*.612;
 function atRest(){
  if(owl.naturalWidth)g.drawImage(owl,374,452,482,795,xEnd-.303*rest,yEnd-.967*rest,.604*rest,.995*rest)
 }
 if(poster||failed||still){atRest();return}
 if(!started||video.seeking)return;
 if(video.readyState<2){if(!ctx)return}
 else{try{readFrame()}catch{failed=true;replay.hidden=true;fallback();atRest();return}}
 const u=video.currentTime,land=3.10;
 const path=t=>{
  const s=clamp(t/land);
  const x=mix(w*(small?.116:.47),xEnd,1-(1-s)**1.37)-rest*(small?.40:.145)*sin(PI*s)*s;
  const size=rest*(.188+.812*ramp(t,.18,land)**1.44);
  const arc=mix(h*(small?.172:.213),perch,1-(1-s)**1.52)
    +min(rest*.38,h*.077)*sin(PI*s)*sin(3.75*s+.52)
    -rest*(.29*bell(t,2.75,.34)+.079);
  return [x,mix(arc,perch,ramp(t,2.82,land)),size]
 };
 const [x,y,size]=path(u);
 if(u<3.86){
  g.save();g.globalCompositeOperation='lighter';
  for(let i=0;i<54;i++){
   const t=i*.051,age=(u-t)/1.12;if(age<=0||age>=1)continue;
   const [px,py,r]=path(t),v=sin(9.27*i),a=sin(PI*age)*.61*(1-ramp(t,2.14,2.71));
   (i%7===1?star:point)(px+r*v*.82,py+r*(.03+.09*sin(i))+(26+11*v)*age*age,(i%7===1?3.9:2.4)*(.95+.22*v),a);
  }
  g.restore()
 }
 g.save();g.globalAlpha=ramp(u,0,.24);
 g.imageSmoothingQuality='high';
 const k=size/210;
 g.drawImage(strip,0,0,W,H,x-352*k,y-242*k,W*k,H*k);
 g.restore()
}
hero.courier=flight;post.classList.add('postal');
replay.hidden=false;replay.addEventListener('click',restart);
if(!owl.complete)owl.addEventListener('load',redraw,{once:true});
document.addEventListener('visibilitychange',run);
new MutationObserver(run).observe(root,{attributeFilter:['class']});
for(const dlg of document.querySelectorAll('dialog'))new MutationObserver(run).observe(dlg,{attributeFilter:['open']});
new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;run()}).observe(hero);
redraw()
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
 const h=innerHeight,quiet=calm();
 if(sceneCovered||quiet||bounds.top>=h||bounds.bottom<=0){
  if(request)cancelAnimationFrame(request);
  request=0;entered=false;
  if(quiet&&point!==.5){point=.5;drawKey(point)}
  return
 }
 goal=.065+.875*limit((h-bounds.top-bounds.height*.46)/h);
 if(!entered){point=goal;entered=true;drawKey(point);return}
 if(!request&&Math.abs(goal-point)>.0005){previous=performance.now();request=requestAnimationFrame(tick)}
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
onCoverChange.push(move);
reduce.addEventListener('change',move);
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
 if(calm()||!visible||sceneCovered)return;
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
    if(effect?.getKeyframes().some(f=>f.opacity==='0'))effect.updateTiming({delay:135,duration:575,easing:'linear'});
    continue
   }
   const center=(cx/w*100)+'% '+(cy/h*100)+'%';
   effect.setKeyframes([0,105].map(r=>({clipPath:'circle('+r+'% at '+center+')',zIndex:2})));
   effect.updateTiming({delay:135,duration:575,easing:'cubic-bezier(.49,.03,.19,1)'})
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
  if(t>2.42||!visible||calm()||sceneCovered){stop();return}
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
 if(sceneCovered||calm())stop();
 else if(visible&&!entered)cast(false)
}
new MutationObserver(check).observe(root,{attributes:true,attributeFilter:['class']});
reduce.addEventListener?.('change',check);
onCoverChange.push(check);
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{
  const e=entries[entries.length-1];visible=e.isIntersecting;
  if(!visible)stop();else if(e.intersectionRatio>=.38)check()
 },{threshold:[0,.38]});
 io.observe(stage)
}else{visible=true;check()}
})();
/* effects.js */
(() => {
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const silent=()=>reduce.matches||root.classList.contains('still');
 // A single visibility-controlled scheduler for small local effects.
 const {PI,sin,cos,min,max,exp,abs}=Math,turn=PI*2;
 const clip=t=>max(0,min(1,t)),ease=t=>clip(t)**2*(3-2*clip(t)),frac=v=>v-Math.floor(v);
 const scenes=new Map();
 const active=s=>s.show&&s.t<s.until;
 let timer=0,previous=0;
 function schedule(){
  if(sceneCovered||silent()||![...scenes.values()].some(active)){
   cancelAnimationFrame(timer);timer=previous=0;return;
  }
  if(!timer)timer=requestAnimationFrame(loop)
 }
 function loop(now){
  const dt=previous?min(.065,(now-previous)/1000):0;
  previous=now;
  let more=false;
  for(const s of scenes.values()){
   if(!active(s))continue;
   s.t+=dt;
   if(s.t>=s.until){
    s.canvas.width=s.canvas.height=1;
    continue
   }
   more=true;
   if(s.t-s.last<1/46)continue;
   s.last=s.t;paint(s)
  }
  if(more)timer=requestAnimationFrame(loop);
  else timer=previous=0
 }
 function paint(s){
  if(!s.w||!s.h)return;
  s.g.clearRect(0,0,s.w,s.h);s.g.save();s.draw(s.g,s.t,s.w,s.h,s);s.g.restore()
 }
 function fit(s){
  if(sceneCovered||silent()||!active(s))return;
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
 });
 const sizing=new ResizeObserver(entries=>entries.forEach(e=>{const s=scenes.get(e.target);if(s.show)fit(s)}));
 function scene(el,draw,canvas,until=Infinity){
  if(!canvas){
   canvas=document.createElement('canvas');canvas.className='scene-ink';
   canvas.setAttribute('aria-hidden','true');el.appendChild(canvas)
  }
  const s={el,draw,canvas,until,g:canvas.getContext('2d'),t:0,last:-1,flash:-8,id:0};
  scenes.set(el,s);observer.observe(el);sizing.observe(el);return s
 }
 function reset(){
  for(const s of scenes.values())if(active(s))fit(s);
  schedule()
 }
 onCoverChange.push(reset);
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
 },null,k*.15+.18+1.58*1.17));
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
 all('.hero,.theatre,.guests,footer .end').forEach(el=>accents.observe(el));
 // The watch stamps the selected ticket when it enters the viewport.
 for(const row of all('#visit .admit-row')){
  const watch=row.querySelector('.pocket');
  let flash;
  const cancelStamp=()=>flash?.cancel();
  const stamp=()=>{
   cancelStamp();
   if(silent()||!row.classList.contains('in-light')||!row.classList.contains('is-chosen'))return;
   flash=watch.animate?.([{transform:'scale(1.18) rotate(-8deg)',opacity:.5},{transform:'scale(.94) rotate(2deg)',offset:.52},{transform:'none',opacity:1}],235)
  };
  new MutationObserver(stamp).observe(row,{attributes:true,attributeFilter:['class']});
  new MutationObserver(cancelStamp).observe(root,{attributes:true,attributeFilter:['class']});
  reduce.addEventListener('change',cancelStamp);
  accents.observe(row)
 }

})();
 }
 function onInput(e){
   if(e.target.closest('#motion,#replay'))lightTheScene();
 }
 document.addEventListener('click',onInput,true);
 requestAnimationFrame(()=>requestAnimationFrame(lightTheScene));
})();
/* Local enhancements, scoped by the T123 shell. */
(()=>{
 'use strict';
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const quiet=()=>reduce.matches||root.classList.contains('still');
 const active=new Map();
 function stop(){if(quiet()){active.forEach(a=>a.cancel());active.clear()}}
 new MutationObserver(stop).observe(root,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',stop);
 function play(node,frames,ms,delay=0,ease='cubic-bezier(.19,.89,.26,1)'){
   if(!node?.animate||quiet())return;
   active.get(node)?.cancel();
   const a=node.animate(frames,{duration:ms,delay,fill:'backwards',easing:ease});
   active.set(node,a);
   a.oncancel=a.onfinish=()=>{if(active.get(node)===a)active.delete(node)}
 }
 const arrive=(node,i=0)=>play(node,[{transform:'translateY(17px)',opacity:.18},{transform:'translateY(0)',opacity:1}],375,35*i);
 const list=all('[data-place]'),pins=all('[data-pin]'),spots=all('.spot'),locations=q('.locations');
 function paint(img){
   if(!img?.dataset.src)return;
   img.loading='eager';img.src=img.dataset.src;img.removeAttribute('data-src');
 }
 const sky=q('.sky-route'),arc=sky.querySelector('.arc'),star=sky.querySelector('.traveller');
 function flight(from,to){
   if(quiet()||from===to||!star.animate)return;
   const point=n=>[parseFloat(pins[n].style.left)*10,parseFloat(pins[n].style.top)*10];
   const [x,y]=point(from),[a,b]=point(to);
   const cx=Math.max(100,Math.min(900,(x+a)/2+(b-y)*.34)),cy=Math.max(75,Math.min(920,(y+b)/2-(a-x)*.34));
   arc.setAttribute('d','M'+x+' '+y+' Q'+cx+' '+cy+' '+a+' '+b);
   const frames=[];
   for(let i=0;i<=26;i++){
     const t=i/26,u=1-t,tx=u*u*x+2*u*t*cx+t*t*a,ty=u*u*y+2*u*t*cy+t*t*b;
     frames.push({transform:'translate('+tx+'px,'+ty+'px) rotate('+Math.round(155*t)+'deg)',opacity:Math.min(1,t*9,u*9)})
   }
   play(star,frames,890,0,'cubic-bezier(.36,0,.26,1)');
   play(arc,[{opacity:.1,strokeDashoffset:1},{opacity:.95,strokeDashoffset:.28,offset:.46},{opacity:.65,strokeDashoffset:0,offset:.73},{opacity:0,strokeDashoffset:0}],1190,0,'linear');
   play(pins[to],[{boxShadow:'0 0 0 0 #f4c778c2'},{boxShadow:'0 0 0 16px #f4c77800'}],670,690)
 }
 let revision=0;
 function choose(i,source){
   const next=spots[i],img=next.querySelector('img'),token=++revision;
   const prev=Number(locations.dataset.active);
   paint(img);
   locations.dataset.active=i;
   [list,pins].forEach(set=>set.forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k))));
   spots.forEach((node,k)=>node.hidden=i!==k);
   play(pins[i].querySelector('span'),[{transform:'scale(.83)'},{transform:'scale(1.13)',offset:.46},{transform:'scale(1)'}],490);
   if(i!==prev){
     flight(prev,i);
     arrive(next.querySelector('.spot-text'));
     const display=()=>{if(token===revision)play(img,[{opacity:.42,transform:'scale(1.038)'},{opacity:1,transform:'scale(1)'}],760)};
     if(img.decode)img.decode().then(display,()=>{});else display()
   }
   if(source&&innerWidth<=760){
     const box=q('.map-box'),y=box.getBoundingClientRect(),bottom=next.getBoundingClientRect().bottom;
     if(y.top<56||bottom>innerHeight+6)box.scrollIntoView({block:'start',behavior:quiet()?'instant':'smooth'})
   }
 }
 [list,pins].forEach(set=>set.forEach((btn,i)=>{
   btn.addEventListener('click',e=>choose(i,e.detail?btn:null));
   btn.addEventListener('keydown',e=>{
     const dx={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
     if(!dx)return;
     e.preventDefault();const n=(i+dx+set.length)%set.length;
     choose(n,null);set[n].focus()
   })
 }));

 // The navigation and map share the same active card. The dialog recreates
 // its markup each time, so resolve its controls when the user opens it.
 function toggleVenues(wrap,open){
   wrap.querySelector('.dg-venue-toggle').setAttribute('aria-expanded',String(open));
   wrap.querySelector('.dg-venue-panel').hidden=!open;
 }
 function closeVenues(restore=false){
   const toggle=q('.dg-venue-toggle[aria-expanded=true]');
   if(!toggle)return;
   toggleVenues(toggle.parentElement,false);
   if(restore)toggle.focus({preventScroll:true});
 }
 function outsideVenues(event){
   const toggle=q('.dg-venue-toggle[aria-expanded=true]');
   if(toggle&&!event.composedPath().includes(toggle.parentElement))closeVenues();
 }
 // Use composedPath so a click on adjacent Tilda blocks also dismisses the disclosure.
 window.addEventListener('click',outsideVenues,true);
 // A focus change inside one shadow tree does not bubble past its host.
 function venueFocus(event){
   if(event.composedPath()[0]?.matches?.(':focus-visible'))outsideVenues(event)
 }
 document.addEventListener('focusin',venueFocus,true);
 if(locations.getRootNode()!==window.document)window.addEventListener('focusin',venueFocus,true);
 document.addEventListener('click',event=>{
   const wrap=event.target.closest('.dg-venues');
   if(!wrap)return;
   if(event.target.closest('.dg-venue-toggle')){
     const panel=wrap.querySelector('.dg-venue-panel'),open=panel.hidden;
     toggleVenues(wrap,open);
     if(open&&wrap.closest('dialog'))wrap.scrollIntoView({block:'nearest',behavior:'instant'});
     return
   }
   const link=event.target.closest('a');
   if(!link||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   if(link.hash==='#spot-0')choose(0,null);
   closeVenues(!!link.target);
   if(link.target)wrap.closest('dialog')?.close()
 },true);
 document.addEventListener('keydown',event=>{
   if(event.key!=='Escape'||!q('.dg-venue-toggle[aria-expanded=true]'))return;
   event.preventDefault();
   closeVenues(true)
 });
 q('#dialog').addEventListener('close',()=>closeVenues());
 window.addEventListener('hashchange',()=>{
   if(location.hash==='#spot-0'&&spots[0].hidden)choose(0,null)
 });
 const more=q('.more-reviews'),holder=q('#ya-holder');
 more.addEventListener('click',()=>{
   const open=holder.hidden;
   holder.hidden=!open;more.setAttribute('aria-expanded',String(open));
   more.textContent=open?'Скрыть отзывы':'Читать здесь';
   if(open){
     if(!holder.firstChild){
       const frame=document.createElement('iframe');
       frame.title='Отзывы о Доме Гарри на Яндекс Картах';
       frame.referrerPolicy='no-referrer';
       frame.src='https://yandex.ru/maps-reviews-widget/217734579381?comments';
       holder.appendChild(frame)
     }
     arrive(holder)
   }
 });
 const targets=new Map();
 const onview=(selector,fn)=>{const el=q(selector);if(el)targets.set(el,fn)};

 onview('.map-box',()=>{if(!revision)flight(3,0);pins.forEach((pin,i)=>play(pin.querySelector('span'),[{transform:'scale(.55)',opacity:.2},{transform:'scale(1.09)',opacity:1,offset:.55},{transform:'scale(1)'}],580,i*105))});
 onview('.quotes',el=>[...el.children].forEach((node,i)=>arrive(node,i)));
 onview('.friends ul',el=>[...el.children].forEach((node,i)=>arrive(node,i)));
 onview('footer',el=>arrive(el.querySelector('.brand')));
 onview('#where',el=>play(el.querySelector('.gold .icon'),[{transform:'translateY(-9px)'},{transform:'translateY(1px)',offset:.65},{transform:'none'}],640,250));
 const entries=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
   if(isIntersecting){entries.unobserve(target);targets.get(target)(target)}
 }),{threshold:.08});
 targets.forEach((fn,el)=>entries.observe(el));
 all('.questions details').forEach(el=>el.addEventListener('toggle',()=>{
   if(el.open)play(el.querySelector('p'),[{opacity:.35,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],320)
 }));
 
})();

/* One open programme and direct ticket links, inside the same T123 root. */
(()=>{
 const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const root=document.documentElement,buttons=all('.offer'),panels=all('.offer-detail');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:760px)');
 const animations=new Set();
 const canPlay=()=>!reduced.matches&&!root.classList.contains('still')&&!document.hidden;
 const pause=()=>{if(!canPlay()||q('dialog[open]'))for(const a of animations)a.cancel()};
 new MutationObserver(pause).observe(root,{attributes:true,attributeFilter:['class']});
 for(const dialog of all('dialog'))new MutationObserver(pause).observe(dialog,{attributes:true,attributeFilter:['open']});
 reduced.addEventListener('change',pause);
 document.addEventListener('visibilitychange',pause);
 function motion(el,keyframes,ms,delay=0){
  if(!el?.animate||!canPlay()||q('dialog[open]'))return;
  const a=el.animate(keyframes,{duration:ms,delay,fill:'backwards',easing:'cubic-bezier(.2,.82,.22,1)'});
  animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a)
 }
 let version=0,restore=null;
 let shown=panels.find(panel=>!panel.hidden).querySelector('.arch-photo');
 function choose(i){
  if(!panels[i].hidden)return;
  const serial=++version;
   restore?.();
  const target=buttons[i],body=panels[i],img=body.querySelector('img');
  img.loading='eager';if(!img.hasAttribute('src'))img.src=img.dataset.shot;
  img.removeAttribute('data-src');
   // Move the existing frame, including its crop, until the new one has decoded.
   // The open panel, copy, links and keyboard controls change immediately.
   const next=img.parentElement,old=shown.querySelector('img'),owner=shown.parentElement;
   if(shown!==next && old.complete && old.naturalWidth){
     shown.setAttribute('aria-hidden','true');
     next.replaceWith(shown);
     restore=()=>{
       shown.replaceWith(next);owner.prepend(shown);
       shown.removeAttribute('aria-hidden');restore=null;
     }
   }
  buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',String(j===i));panels[j].hidden=j!==i});
  if(mobile.matches){
   const b=target.getBoundingClientRect();
   if(b.top<66||b.bottom+Math.min(420,innerHeight*.63)>innerHeight)target.scrollIntoView({block:'start',behavior:'instant'})
  }
  motion(body.querySelector('.offer-copy'),[{opacity:.48,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],220);
  const reveal=()=>{
     if(version!==serial)return;
     restore?.();
     shown=next;
   };
   if(img.decode)img.decode().then(reveal,reveal);
   else if(img.complete)reveal();
   else{
     img.addEventListener('load',reveal,{once:true});
     img.addEventListener('error',reveal,{once:true});
   }
 }
 buttons.forEach((btn,i)=>{
   btn.addEventListener('click',()=>choose(i));
   btn.addEventListener('keydown',e=>{
    const n=({Home:0,End:buttons.length-1,ArrowDown:(i+1)%buttons.length,ArrowUp:(i+buttons.length-1)%buttons.length})[e.key];
    if(n===undefined)return;e.preventDefault();buttons[n].focus();
   })
 });
 const plain=e=>!(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||e.button);
 for(const a of all('[data-party-kind]'))a.addEventListener('click',e=>{
  if(plain(e)&&a.hash==='#party')q('#party').dispatchEvent(new CustomEvent('partytype',{detail:a.dataset.partyKind}))
 });
 for(const a of all('[data-goto-feast]'))a.addEventListener('click',e=>{
   if(plain(e)&&!q('[data-occasion="0"][aria-pressed="true"]'))q('[data-occasion="0"]').click()
 });
 for(const a of all('[data-rental]'))a.addEventListener('click',e=>{
    if(plain(e))q('[data-occasion="2"]').click()
  });
  const bill=q('.playbill');
 const appear=new IntersectionObserver(items=>{
  if(!items.some(e=>e.isIntersecting))return;
  appear.disconnect();
  
  motion(q('.arch-photo img'),[{transform:'scale(1.06)'},{transform:'scale(1)'}],670);
  buttons.forEach((b,i)=>motion(b.querySelector('span'),[{opacity:.55,transform:'translateX(-10px)'},{opacity:1,transform:'translateX(0)'}],320,i*32));
 },{threshold:.12});
 appear.observe(bill);
})();

/* A short travelling highlight follows the brass moulding, once per selection. */
(()=>{
 const root=document.documentElement,bill=document.querySelector('.playbill');
 const paths=[...bill.querySelectorAll('.tracery path')],gem=bill.querySelector('.arc-frame .icon');
 const quiet=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-width:760px)');
 let effects=[];
 const clear=()=>{effects.forEach(a=>a.cancel());effects=[]};
 function ignite(){
   clear();
   if(root.classList.contains('still')||quiet.matches||narrow.matches||document.hidden||document.querySelector('dialog[open]')||!gem.animate)return;
   for(const p of paths)effects.push(p.animate([{strokeDashoffset:'.2',opacity:0},{opacity:1,offset:.29},{opacity:.95,offset:.77},{strokeDashoffset:'-1',opacity:0}],{duration:740,easing:'cubic-bezier(.27,.65,.32,.99)'}));
   effects.push(gem.animate([{scale:'1',filter:'brightness(1)'},{scale:'1.22',filter:'brightness(1.7)',offset:.3},{scale:'1',filter:'brightness(1)'}],{duration:360,delay:340,easing:'ease-out'}))
 }
 const first=new IntersectionObserver(events=>{if(events.some(e=>e.isIntersecting)){ignite();first.disconnect()}},{threshold:.28});
 first.observe(bill);
 const controls=bill.querySelectorAll('button.offer');
 const change=new MutationObserver(ignite);
 controls.forEach(b=>change.observe(b,{attributeFilter:['aria-expanded']}));
 quiet.addEventListener('change',clear);document.addEventListener('visibilitychange',clear);
 new MutationObserver(clear).observe(root,{attributeFilter:['class']});
 for(const dialog of document.querySelectorAll('dialog'))new MutationObserver(clear).observe(dialog,{attributeFilter:['open']});
})();

;
(() => {
  'use strict';
  const book = document.querySelector('#party');
  if (!book || book.dataset.ready) return;
  book.dataset.ready = 'true';
  const find = sel => book.querySelector(sel);
  const letter = find('.party-letter'), status = find('.party-status');
  const copy = find('[data-party-copy]'), note = find('[data-party-rate]');
  const initial = status.textContent;
  const kinds = [...book.querySelectorAll('[name="dg-party-kind"]')];
  const steps = [...book.querySelectorAll('.party-step')];
  const occasion = {
    birthday: 'отметить день рождения',
    graduation: 'провести выпускной',
    group: 'устроить групповой праздник'
  };

  const tariffs = {
    mini: { title:'Алохомора', weekday:24900, weekend:null, base:5, add:0, from:true, description:'До 5 детей с аниматором. Праздник заканчивается до 18:00. Только в будни, кроме праздничных дней.' },
    accio: { title:'Акцио', weekday:34900, weekend:49900, base:10, add:800, description:'2 часа, квест с актёром. До 10 детей, далее 800 ₽ за ребёнка.' },
    lumus: { title:'Люмус', weekday:49900, weekend:59900, base:10, add:1800, description:'3 часа, квест и мастер-класс. До 10 детей, далее 1 800 ₽ за ребёнка.' },
    max: { title:'Люмос Максимум', weekday:99900, weekend:129900, base:12, add:1800, from:true, description:'4 часа с тремя актёрами. До 12 детей, далее 1 800 ₽ за ребёнка.' }
  };

  function numberWithNoun(n, forms) {
    const last = n % 10, teens = n % 100 >= 11 && n % 100 <= 14;
    return n + ' ' + forms[teens ? 2 : last === 1 ? 0 : last >= 2 && last <= 4 ? 1 : 2];
  }
  const join = values => values.length > 1
    ? values.slice(0, -1).join(', ') + ' и ' + values[values.length - 1]
    : values.join('');
  function update() {
    const kind = find('[name="dg-party-kind"]:checked').value;
    const day = find('[name="dg-party-day"]:checked').value;
    const guests = [];
    steps.forEach((step,i) => {
      const field = step.querySelector('input');
      const count = field.value;
      step.firstElementChild.disabled = Number(count) === 0;
      step.lastElementChild.disabled = count === '999';
      if (Number(count)) guests.push(numberWithNoun(count, i
        ? ['взрослый', 'взрослых', 'взрослых']
        : ['ребёнок', 'ребёнка', 'детей']));
    });
    const birthday = kind === 'birthday', graduation = kind === 'graduation';
    const seasonal = find('.dg-graduation');
    find('.dg-plans').hidden = !birthday;
    seasonal.hidden = !graduation;
    find('.party-wishes').closest('fieldset').hidden = kind !== 'group';
    const kids = Number(find('#party-kids').value), adults = Number(find('#party-adults').value);
    const weekend = day === 'В выходные';
    const currency = n => n.toLocaleString('ru-RU') + '\u00a0₽';
    const amount = find('[data-party-amount]'), formula = find('[data-party-formula]');
    const quote = find('.party-estimate');
    let remark = '';
    for (const opt of book.querySelectorAll('[name="dg-pack"]')) {
      const t = tariffs[opt.value];
      const v = weekend ? t.weekend : t.weekday;
      opt.disabled = v === null;
      if (opt.disabled) opt.checked = false;
      opt.nextElementSibling.querySelector('small').textContent = opt.disabled ? 'Только будни' : (t.from ? 'от ' : '') + currency(v);
    }
    // Never switch a visitor to a more expensive package automatically.
    if (!weekend && !find('[name="dg-pack"]:checked')) find('[name="dg-pack"][value="mini"]').checked = true;
    const selected = find('[name="dg-pack"]:checked')?.value;
    const p = tariffs[selected];
    const unavailable = !p || (selected === 'mini' && kids > p.base);
    amount.classList.toggle('dg-question', birthday && unavailable);
    const set = (el, text) => {
      if(el.textContent === text)return;
      if(el===amount && el.textContent && !document.documentElement.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches){
        find('.party-stamp').animate?.([{transform:'scale(1)'},{transform:'scale(1.09) rotate(-8deg)'},{transform:'scale(1)'}],{duration:380,easing:'ease-out'});
      }
      el.textContent = text;
    };
    set(quote.querySelector('b'), birthday ? 'День рождения на Динамо' : kind === 'group' ? 'Праздник для группы' : 'Выпускной на Динамо');
    if (graduation) {
      // The seasonal offer specifies a team size, not a per-child fee.
      const limit = Number(seasonal.dataset.limit);
      const review = kids + adults > limit;
      const show = find('[name="dg-show"]:checked').value;
      set(amount, review ? 'По запросу' : 'от ' + currency(Number(seasonal.dataset.start)));
      set(formula, review
        ? 'Программа рассчитана на команду до ' + limit + ' человек. Уточните условия для вашей группы.'
        : 'За команду до ' + limit + ' человек. Три часа в Доме Гарри, одно шоу на выбор.');
      set(note, 'Менеджер подтвердит дату, число сопровождающих и стоимость выпускного.');
      remark = show ? 'Хотим ' + show + '.' : 'Шоу выберем позже.';
    } else if (kind === 'group') {
      set(amount, 'По запросу');
      set(formula, 'Администратор предложит программу и рассчитает стоимость для вашей группы.');
      set(note, 'Укажите число гостей и выберите, что вам интересно.');
    } else {
      set(note, 'Взрослые бесплатно. Сколько их может прийти, менеджер подскажет по числу детей.');
      if (unavailable) {
        set(amount, 'Выберите программу');
        set(formula, !p ? '«Алохомора» проходит только в будни. Выберите один из трёх праздников на выходные.' : '«Алохомора» рассчитана на 5 детей. Для вашей компании подойдёт «Акцио» или «Люмус».');
        remark = 'Помогите подобрать программу.';
      } else {
        const rate = weekend ? p.weekend : p.weekday;
        const count = Math.max(0, kids - p.base);
        const extra = count * p.add;
        const calc = extra ? ' ' + currency(rate) + ' + ' + count + ' × ' + currency(p.add) + '.' : '';
        set(amount, (p.from || extra ? 'от ' : '') + currency(rate + extra));
        set(formula, p.description + calc);
        remark = 'Интересует «' + p.title + '».';
      }
    }
    find('.party-note a').hidden = !birthday;
    const interests = kind === 'group' ? [...book.querySelectorAll('.party-wishes input:checked')].map(el => el.value) : [];
    const lines = [
      'Здравствуйте! Хотим ' + occasion[kind] + ' в Доме Гарри на Динамо ' + day.toLowerCase() + '.',
      guests.length ? 'В группе ' + join(guests) + '.' : '',
      remark,
      interests.length ? 'Хотели бы ' + join(interests) + '.' : '',
      guests.length ? 'Подойдёт ли такой состав?' : '',
      'Какие даты свободны и сколько стоит праздник?'
    ];
    const next = lines.filter(Boolean).join(' ');
    if (letter.textContent !== next) {
      letter.textContent = next;
      status.textContent = initial;
    }
  }


  book.addEventListener('input', event => {
    const input = event.target;
    if (input.matches('.party-step input')) {
      input.value = input.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    }
    update();
  });
  book.addEventListener('click', event => {
    const button = event.target.closest('[data-delta]');
    if (!button) return;
    const input = button.parentElement.querySelector('input');
    input.value = String(Number(input.value) + Number(button.dataset.delta));
    update();
  });
  book.addEventListener('partytype', event => {
    const choice = kinds.find(el => el.value === event.detail);
    if (!choice) return;
    choice.checked = true;
    update();
  });
  copy.addEventListener('click', async () => {
    const text = letter.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (text === letter.textContent) status.textContent = 'Письмо скопировано. Вставьте его в чат.';
    } catch {
      if (text !== letter.textContent) return;
      const selection = window.getSelection();
      if (selection) selection.selectAllChildren(letter);
      status.textContent = 'Скопируйте текст письма вручную и вставьте в чат.';
    }
  });
  update();
})();

