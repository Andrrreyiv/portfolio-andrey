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
