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
 /* Individual floating tapers are composited in front of the feast. */
 const candles=q('.lanterns');
 [[48,17,.64,0],[54,25,.82,1],[58,8,.53,2],[63,16,.47,1.3],[72,10,.65,1.9],[95,24,.82,.4]].forEach(([x,y,s,t])=>{
  const c=document.createElement('i');
  c.style.cssText='left:'+x+'%;top:'+y+'%;--sz:'+s+';--d:-'+t+'s;--period:'+(4+t)+'s';candles.appendChild(c)
 });
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   for(const e of entries)e.target.classList.toggle('dormant',!e.isIntersecting)
  },{rootMargin:'60px'});
  all('.banquet,.town').forEach(el=>io.observe(el))
 }
})();
