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
 if(kind==='souvenir')return '<h2 id="dialog-name">Открытка на память</h2><img class="keepsake" width="1248" height="832" src="assets/souvenir.webp" alt="Юный волшебник с письмом и седобородый наставник у окна библиотеки"><a href="assets/souvenir.webp" class="gold-link" target="_blank" rel="noopener noreferrer">Открыть в полном размере'+arrow+'</a>';
 if(kind==='letter')return mark+page('Вам пришло письмо!','<p>Дорогой гость!</p><p>В Москве есть дверь, которую легко пропустить. Во дворе дома № 21 на Верхней Масловке ищите красную дверь с метлой.</p><p>За ней вас ждут четыре зала факультетов. Мантию мы приготовили. Осталось решить, с чего начнётся ваше приключение.</p>','Выбрать приключение','#programs')+'<button type="button" class="enclosure" data-open="souvenir">Открыть вложенную открытку</button>';
 if(kind==='menu')return page('Дом Гарри','<div class="options"><a href="#programs">Программы'+arrow+'</a><a href="#halls">Залы факультетов'+arrow+'</a><a href="#portraits">Живые портреты'+arrow+'</a><a href="#visit">Билеты и цены'+arrow+'</a><a href="#occasions">Праздники и свидания'+arrow+'</a><a href="#places">Все площадки'+arrow+'</a><a href="#answers">Вопросы и ответы'+arrow+'</a><a href="#guests">Отзывы и фото'+arrow+'</a><a href="#where">Как добраться'+arrow+'</a><button data-open="tickets">Запись онлайн'+arrow+'</button></div>');
 if(kind==='about')return mark+page('Дом Гарри','<p>Недалеко от метро «Динамо» спрятался дом с четырьмя залами по мотивам факультетов Хогвартса.</p><p>Примерьте мантию, выберите волшебную палочку и отправляйтесь на экскурсию. А если хотите исследовать комнаты в своём темпе, запишитесь на самостоятельное посещение.</p>','Посмотреть программы','#programs');
 if(kind==='where')return mark+page('Как добраться','<p>Москва, ул. Верхняя Масловка, 21</p><p>От метро «Петровский парк» около 5 минут пешком, выход № 4. От «Динамо» около 8 минут, выход № 1.</p><p>Войдите во двор и найдите красную дверь с метлой между вторым и третьим подъездами.</p>','Открыть на карте','https://yandex.ru/maps/org/dom_garri/217734579381/');
 if(kind==='tickets')return mark+page('Билеты и запись','<div class="options">'+option('Экскурсия с гидом','Купить на Qtickets · от 1 390 ₽',tour)+option('Самостоятельный визит','Заявка на сайте · от 890 ₽',booking)+option('Мастер-класс','Заявка на сайте · от 1 890 ₽',booking)+'<a href="#visit">Рассчитать стоимость'+arrow+'</a><a href="#occasions">Праздники и группы'+arrow+'</a></div>','','','Предварительную запись подтверждает администратор.');
 const [name,price,first,last,label,link,sub]=programs[Number(kind)];
 return '<div class="art door-'+kind+'" aria-hidden="true"><div class="picture"></div></div>'+page(name,'<strong>'+price+'</strong><p>'+first+'</p><p>'+last+'</p>',label,link,sub||'На официальном сайте Дома Гарри');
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
 on=v;sound.setAttribute('aria-pressed',String(v));sound.setAttribute('aria-label',v?'Выключить звук':'Включить звук');word.textContent=v?'Выключить звук':'Включить звук'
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
