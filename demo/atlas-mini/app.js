const themes={
 tech:['ATLAS','Электроника','Слышать\nбольше','Выбрать наушники','#ffcb3d','#161713','Аудио'],
 fashion:['RUNWAY','Одежда и обувь','В своём\nритме','Выбрать пару','#a80026','#fff','Обувь'],
 beauty:['Nacre','Косметика','Время\nдля себя','Выбрать уход','#dfc8b7','#32231e','Уход'],
 flowers:['Fleur','Цветы','Сказать\nцветами','Выбрать букет','#ffd2df','#48212f','Все'],
 food:['TAVOLA','Еда и доставка','Пицца\nиз печи','Выбрать пиццу','#ffb657','#2f170c','Пицца'],
 salon:['Muse','Салон красоты','Новый\nсилуэт','Записаться','#ecd6db','#45202d','Волосы']
};
const chooseShop=key=>Object.hasOwn(themes,key)?key:null;
const requestedShop=chooseShop(params.get('shop'))||chooseShop(params.get('tgWebAppStartParam'))||chooseShop(new URLSearchParams(location.hash.slice(1)).get('tgWebAppStartParam'));
let shop=requestedShop||'tech';
let theme=themes[shop],salon=shop==='salon';
document.body.className=shop;
document.documentElement.style.setProperty('--tone',theme[4]);document.documentElement.style.setProperty('--ink',theme[5]);
document.title=theme[0]+' · '+theme[1];
let data,all=[],cat='Все',sort='default',term='',slide=0,view='catalog',lock=false,panels=[];
const prod=id=>all.find(p=>p.id===id);
const pic=(p,cl='',lazy=true)=>`<img class="${cl}" src="${esc(p.image||'mark.svg')}" alt="${esc(p.name)}" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
const demo=window.atlasDemo;
const getCartKey=()=>demo?demo.cartKey(shop):'atlas3-'+shop;
const getAttemptKey=()=>demo?demo.attemptKey(shop):'attempt';
const cartStore=demo.storage;
const getCart=()=>{try{const saved=JSON.parse(cartStore.getItem(getCartKey())||'[]');return Array.isArray(saved)?saved:[]}catch{return []}};
let cart=getCart();
const totalN=()=>cart.reduce((n,r)=>n+r.qty,0);
const amount=()=>cart.reduce((n,r)=>n+(prod(r.id)?.price||0)*r.qty,0);
const cartSum=()=>salon?'Запись':'Корзина';
const fav=id=>data.favorites.includes(id);
function nav(mob){
 return [['catalog','grid',salon?'Услуги':'Каталог'],['saved','heart','Избранное'],['cart','bag',cartSum()],['orders','orders',salon?'Мои визиты':'Заказы']].map(([id,i,label])=>`<button data-x="view" data-id="${id}" class="${view===id?'on':''}">${icon(i,mob?22:19)}${label}${id==='cart'&&totalN()?`<b>${totalN()}</b>`:''}</button>`).join('')
}
function head(){
 $('#head').innerHTML=`<div class="wrap top"><button data-x="shops" class="brand" title="Сменить витрину" aria-label="Сменить витрину. ${theme[0]}">${shop==='tech'?'<img src="mark.svg" alt="" width="34" height="34">':''}${theme[0]} ${icon('down',17)}</button><nav aria-label="Разделы">${nav(false)}</nav><div class="tools"><button data-x="search" class="round" aria-label="Поиск">${icon('search')}</button><button data-x="shops" class="switch">Витрины ${icon('grid',16)}</button></div></div>`;
 $('#mobile').innerHTML=nav(true);
 $('#foot').innerHTML=`<button data-x="shops">Все витрины ${icon('down',14)}</button><span>${data.mode==='test'?'Тестовый магазин':'Демо • без списаний'}</span>${demo.storage.volatile?'<span>Временный режим</span>':'<a href="admin.html?shop='+shop+'">Управление '+icon('arrow',15)+'</a>'}`;
}
const count=(n)=>n?`<span class="count">${n}</span>`:'';
const label=(s)=>`<h1 class="pageTitle">${s}</h1>`;
function hero(){
 if(!panels.length)return '';
 let p=panels[slide];let text=slide?p.name:theme[2];
 return `<section class="hero slide${slide}" aria-label="Подборка" style="--bg:${['var(--tone)','#e7e6df','#dfdfd9'][slide]}">
 <div class="heroImage">${pic(p,'',false)}</div><button class="hotspot" data-x="product" data-id="${esc(p.id)}" aria-label="Подробнее. ${esc(p.name)}">${icon('plus',18)}<span>${esc(p.name)}<b>${rub(p.price)}</b></span></button><div class="heroCopy" aria-live="polite">
 <h1>${esc(text).replace('\n','<br>')}</h1>
 <button class="heroLink" data-x="feature">${slide?rub(p.price):theme[3]} ${icon('arrow',18)}</button>
 </div>${panels.length>1?`<div class="dots">${panels.map((_,i)=>`<button data-x="slide" data-id="${i}" class="${slide===i?'sel':''}" aria-label="Слайд ${i+1}"></button>`).join('')}</div>
 <div class="arrows"><button class="round" data-x="prev" aria-label="Назад">${icon('back')}</button><button class="round" data-x="next" aria-label="Вперёд">${icon('arrow')}</button></div>`:''}</section>`
}
const empty=(i,title,note,cta='Смотреть каталог',x='home')=>`<section class="empty">${icon(i,39)}<h2>${title}</h2><p>${note}</p><button class="primary" data-x="${x}">${cta}</button></section>`;
function heart(p){
 return `<button class="round fav ${fav(p.id)?'liked':''}" aria-label="${fav(p.id)?'Убрать из избранного':'В избранное'}" data-x="fav" data-id="${esc(p.id)}">${icon('heart',19)}</button>`
}
function grid(list){
 return '<div class="grid">'+list.map(p=>`<article class="card">
 <button class="picture" data-x="product" data-id="${esc(p.id)}" aria-label="Подробнее. ${esc(p.name)}">${pic(p)}${p.stock===0?'<span>Нет в наличии</span>':''}</button>
 ${heart(p)}
 <div class="meta"><div><button data-x="product" data-id="${esc(p.id)}" class="itemName">${esc(p.name)}</button><strong>${rub(p.price)}</strong></div>
 <button class="round add" data-x="${p.options.length?'product':'add'}" data-id="${esc(p.id)}" ${p.stock?'':'disabled'} aria-label="${salon?'Записаться':'Добавить'} · ${esc(p.name)}">${icon(salon?'arrow':'plus',20)}</button></div></article>`).join('')+'</div>'
}
function listing(){
 let list=all.filter(p=>(view!=='saved'||fav(p.id))&&(cat==='Все'||cat===p.category)&&(!term||[p.name,p.category,p.description].join(' ').toLowerCase().includes(term.toLowerCase())));
 if(view==='catalog'&&cat==='Все'&&sort==='default'&&list.length>=4&&list[0]===panels[0])list.splice(3,0,list.shift());
 if(sort==='asc')list.sort((a,b)=>a.price-b.price);if(sort==='desc')list.sort((a,b)=>b.price-a.price);if(sort==='in')list=list.filter(p=>p.stock>0);
 return list.length?grid(list):empty('search','Ничего не нашли','Попробуйте другую категорию или название.','Сбросить фильтры','reset')
}
function catalogue(){
 const c=['Все',...new Set(all.map(p=>p.category))];
 return `${view==='saved'?label('Избранное'):hero()}
 <div class="bar" id="categories"><div class="cats">${c.map(s=>`<button data-x="cat" data-id="${esc(s)}" class="${cat===s?'sel':''}">${esc(s)}</button>`).join('')}</div><button data-x="sort" class="round ${sort==='default'?'':'active'}" aria-label="Сортировка">${icon('sort')}</button></div>
 ${term?`<button class="query" data-x="reset">Поиск «${esc(term)}» ${icon('close',17)}</button>`:''}<section id="items" aria-label="Товары">${listing()}</section>`
}
function openProduct(p){
 pop(`<div class="product">${pic(p,'detail',false)}<div class="pad">
 <h2>${esc(p.name)}</h2><p>${esc(p.description)}</p>
 ${p.options.length?`<div class="options">${p.options.map((o,i)=>`<label><input type="radio" name="opt" value="${esc(o)}" ${i?'':'checked'}><span>${esc(o)}</span></label>`).join('')}</div>`:''}
 <div class="flex buy">${heart(p)}<button class="primary" data-x="add" data-id="${esc(p.id)}" ${p.stock?'':'disabled'}>${p.stock?(salon?'Записаться':'В корзину'):'Нет в наличии'} · ${rub(p.price)}</button></div></div></div>`)
}
function save(){cartStore.setItem(getCartKey(),JSON.stringify(cart)); head()}
function add(p){
 const option=p.options.length&&sheet.open?($('input[name=opt]:checked')?.value||''):'';
 if(p.options.length&&!option)return openProduct(p);
 if(salon)cart=[];
 if(cart.filter(r=>r.id===p.id).reduce((n,i)=>n+i.qty,0)>=p.stock)throw Error('Больше нет в наличии.');
 let line=cart.find(r=>r.id===p.id&&r.option===option);
 if(line)line.qty++;else cart.push({id:p.id,option,qty:1});
 save();sheet.close();tg?.HapticFeedback?.impactOccurred('light');
 if(salon)return switchView('checkout');
 toast(p.name+' в корзине · '+rub(amount()));
}
const stack=(items,edit=false)=>items.map((r,i)=>{
 const p=prod(r.id)||{id:r.id,image:'mark.svg',name:r.name||'Недоступно',price:r.price||0,stock:0};
 return `<div class="line">${pic(p)}<div><b>${esc(r.name||p.name)}</b>${r.option?'<small>'+esc(r.option)+'</small>':''}
 ${edit&&!salon?`<div class="counter"><button data-x="dec" data-id="${i}" aria-label="Уменьшить">${icon('minus',15)}</button>${r.qty}<button data-x="inc" data-id="${i}" aria-label="Увеличить">${icon('plus',15)}</button></div>`:`<small>${r.qty} × ${rub(r.price??p.price)}</small>`}</div>
 <div class="end"><b>${rub((r.price??p.price)*r.qty)}</b>${edit?`<button data-x="remove" data-id="${i}" aria-label="Удалить">${icon('trash',18)}</button>`:''}</div></div>`
}).join('');
const basket=()=>`${label(cartSum())}<section class="slim">${stack(cart,true)}<div class="sum"><b>Итого</b><b>${rub(amount())}</b></div><button class="primary wide" data-x="view" data-id="checkout">Оформить ${salon?'запись':'заказ'} ${icon('arrow')}</button><button class="text" data-x="home">${salon?'Изменить услугу':'Продолжить покупки'}</button></section>`;

function day(delta){
 const d=new Date(Date.now()+delta*86400000+10800000);
 return d.toISOString().slice(0,10)
}
const niceDate=s=>new Date(s.replace(' ','T')).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const earliest=()=>new Date(Date.now()+4*3600000).getUTCHours();
const optionsDay=()=>Array.from({length:14},(_,i)=>{
 const offset=i+(salon||earliest()>19||new Date(Date.now()+10800000).getUTCHours()===23?1:0);
 return '<option value="'+day(offset)+'">'+(offset===0?'Сегодня, ':offset===1?'Завтра, ':'')+new Date(day(offset)+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',weekday:offset>1?'short':undefined})+'</option>'
}).join('');
function times(){
 const form=$('#checkout');if(!form)return;
 const available=Array.from({length:10},(_,i)=>(i+10)+':00').filter(t=>(form.elements.date.value!==day(0)||parseInt(t)>=earliest())&&(!salon||!(data.busy_slots||[]).includes(form.elements.date.value+' '+t)));
 form.elements.time.innerHTML=available.length?available.map(t=>`<option>${t}</option>`).join(''):'<option value="">Нет мест</option>';
 form.querySelector('button[type=submit]').disabled=!available.length;
}
function checkout(){
 return `${label(salon?'Запись в салон':'Оформление заказа')}<form id="checkout" class="slim">
 <button class="linkBack" type="button" data-x="view" data-id="cart">${icon('back',17)} Изменить ${salon?'услугу':'заказ'}</button>
 ${stack(cart)}
 <h2>${salon?'Контакты':'Получатель'}</h2>
 <p class="hint">${demo?'Пробный заказ. Контакты уже заполнены, списания не будет.':'Демонстрация. Используйте вымышленные данные. Деньги не списываются.'}</p>
 <div class="pair"><label>Имя<input name="name" autocomplete="off" required maxlength="100" value="Гость"></label>
 <label>Телефон<input type="tel" name="phone" autocomplete="off" required maxlength="30" value="+70000000000"></label></div>
 ${salon?'<input type="hidden" name="delivery" value="visit">':`<h2>Как получить заказ?</h2>
 <div class="options"><label><input type="radio" name="delivery" value="pickup" checked><span>Самовывоз · 0 ₽</span></label><label><input type="radio" name="delivery" value="courier"><span>Курьер · 350 ₽</span></label></div>
 <label hidden id="addr">Адрес доставки<input name="address" placeholder="Улица, дом, квартира" maxlength="350" autocomplete="off"></label>`}
 <h2>${salon?'Дата визита':'Дата получения'}</h2>
 <div class="pair"><label>Дата<select name="date">${optionsDay()}</select></label><label>Время (МСК)<select name="time" required></select></label></div>
 <label>${shop==='flowers'?'Текст открытки и пожелания':'Комментарий'}<textarea rows="2" name="comment" maxlength="1000" placeholder="По желанию"></textarea></label>
 <label>Промокод<input name="promo" placeholder="Попробуйте ATLAS10" maxlength="40"></label>
 ${demo?'<button type="button" class="promoDemo" data-x="promoDemo">Применить ATLAS10 · скидка 10%</button>':''}
 <div id="totals"></div><p role="alert"></p>
 <button type="submit" class="primary wide">${icon('lock',17)} Перейти к оплате</button></form>`
}
function totals(){
 const f=$('#checkout');if(!f)return;
 const courier=f.elements.delivery.value==='courier',ship=courier?350:0;
 if(!salon){$('#addr').hidden=!courier; f.elements.address.required=courier;f.elements.address.disabled=!courier}
 const promo=f.elements.promo.value.toUpperCase().trim(),d=promo==='ATLAS10'?Math.round(amount()/10):0;
 $('#totals').innerHTML=`${promo&&!d?'<p class="err">Проверьте промокод или очистите поле.</p>':''}
 ${d?`<div class="sum"><span>Скидка 10%</span><b>−${rub(d)}</b></div>`:''}
 ${ship?`<div class="sum"><span>Доставка</span><b>${rub(ship)}</b></div>`:''}
 <div class="sum final"><b>Итого</b><strong>${rub(amount()+ship-d)}</strong></div>`
}
async function place(f){
 const body={shop,...Object.fromEntries(new FormData(f)),items:cart};
 body.slot=body.date+' '+body.time;delete body.time;delete body.date;
 if(demo){delete body.name;delete body.phone;delete body.address;delete body.comment}
 const attemptStore=demo.storage;
 const sig=JSON.stringify(body),last=JSON.parse(attemptStore.getItem(getAttemptKey())||'{}');
 const key=sig===last.sig?last.key:crypto.randomUUID();
 attemptStore.setItem(getAttemptKey(),JSON.stringify({sig,key}));
 const {order}=await api('orders',{...body,key});
 attemptStore.removeItem(getAttemptKey());cart=[];save();
 data.orders.unshift(order);switchView('orders');payView(order)
}
function payView(o){
 if(o.status!=='pending')return orderPop(o);
 pop(`<div class="pad payment">${icon('lock',26)}
 <h2>${rub(o.total)}</h2><p>Заказ № ${esc(o.id)}</p>
 <div class="note"><b>Пробная оплата</b><p>Карта не нужна. Деньги не спишутся, заказ останется в этой вкладке.</p></div>
 <button class="primary wide" data-x="pay" data-id="${o.id}">Имитировать оплату ${icon('arrow')}</button>
 <button data-x="cancel" class="text" data-id="${o.id}">Отменить заказ</button><p role="alert"></p></div>`)
}
function orderPop(o){
 if(o.status==='pending')return payView(o);
 pop(`<div class="pad receipt">
 ${icon(['paid','done','ready'].includes(o.status)?'ok':'orders',34)}
 <h2>${esc(nameStatus(o))}</h2><p>№ ${esc(o.id)} · ${deliveryText[o.delivery]}</p>
 ${o.slot?`<b>${niceDate(o.slot)} МСК</b>`:''}
 ${o.address?`<p>${esc(o.address)}</p>`:''}
 ${stack(o.items)}
 ${o.discount?`<div class="sum"><span>Скидка по промокоду</span><b>−${rub(o.discount)}</b></div>`:''}
 ${o.shipping?`<div class="sum"><span>Доставка</span><b>${rub(o.shipping)}</b></div>`:''}
 <div class="sum final"><b>Итого</b><b>${rub(o.total)}</b></div>
 <p class="hint">Демо. Деньги не списывались.</p>${demo?managerLink(shop,'Открыть заказ как менеджер'):''}<button class="primary wide" data-x="close">Понятно</button></div>`)
}
function orders(){
 return `${label(salon?'Мои визиты':'Мои заказы')}<section class="slim"><button class="linkBack" data-x="refresh">${icon('clock',17)} Обновить статусы</button>
 ${data.orders.map(o=>`<button class="history" data-x="order" data-id="${o.id}">${pic(prod(o.items[0].id)||{name:'Товар'})}<div><small>№ ${o.id} · ${new Date(o.created).toLocaleDateString('ru-RU')}</small><b>${esc(o.items[0].name)}${o.items.length>1?' + '+(o.items.length-1):''}</b><span>${esc(nameStatus(o))} · ${rub(o.total)}</span></div>${icon('right',17)}</button>`).join('')}</section>`
}
function draw(){
 if(!data)return;
 if(tg&&!sheet.open){if(view!=='catalog')tg.BackButton.show();else tg.BackButton.hide()}
 head();
 root.innerHTML=view==='catalog'||view==='saved'?(view==='saved'&&!all.some(p=>fav(p.id))?empty('heart','Здесь будет избранное','Нажмите на сердце рядом с понравившейся позицией.'):catalogue()):view==='orders'?(data.orders.length?orders():empty('orders','Заказов пока нет','Здесь появятся заказы и их статусы.')):!cart.length?empty('bag',salon?'Выберите услугу':'Корзина пуста',salon?'В каталоге можно посмотреть цены и выбрать время визита.':'Добавьте товары из каталога, чтобы оформить заказ.'):view==='checkout'?checkout():basket();
 if(demo&&$('#checkout')){
   const f=$('#checkout');
   for(const name of ['name','phone','address'])if(f.elements[name])f.elements[name].readOnly=true;
   if(f.elements.address)f.elements.address.value='Демо-адрес, дом 1';
   f.elements.comment.closest('label').remove()
 }
 times();totals()
}
function switchView(next){
 view=next;term='';cat='Все';sort='default';
 if(sheet.open)sheet.close();

 draw();window.scrollTo(0,0)
}
async function load(){
 data=await api('state?shop='+shop);all=data.products.filter(p=>p.active);
 panels=all.filter(p=>p.stock>0).slice(0,3);if(slide>=panels.length)slide=0
}
function move(n){
 if(!panels.length)return;
 slide=(Number(n)+panels.length)%panels.length;$('.hero').outerHTML=hero()
}
function chooseCat(s){
 cat=s;const top=$('.cats')?.scrollLeft||0;
 draw();$('.cats').scrollLeft=top;$('.cats .sel')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function themePicker(){
 return demoPicker(shop,themes);
}
function search(){
 pop(`<section class="pad"><h2>Поиск</h2><input autofocus type="search" aria-label="Поиск по каталогу" id="searchBox" placeholder="Название или категория" value="${esc(term)}"><div id="matches"></div></section>`);
 const box=$('#searchBox');box.oninput=()=>{
 const q=box.value.trim().toLowerCase();$('#matches').innerHTML=all.filter(p=>(p.name+' '+p.category+' '+p.description).toLowerCase().includes(q)).map(p=>`<button class="shopRow" data-x="product" data-id="${esc(p.id)}">${pic(p)}<div><b>${esc(p.name)}</b><span>${rub(p.price)}</span></div>${icon('right')}</button>`).join('')||'<p>Ничего не найдено</p>'
 };box.oninput();box.focus()
}
async function action(x,id,b){
 const p=prod(id), o=data?.orders.find(r=>r.id===id);
 switch(x){
 case 'promoDemo':$('#checkout').elements.promo.value='ATLAS10';b.textContent='Скидка применена';totals();break;
 case 'refresh':await load();draw();break;
 case 'shops':themePicker();break;
 case 'search':search();break;
 case 'home':switchView('catalog');break;
 case 'view':if(id==='orders')await load();switchView(id);break;
 case 'product':openProduct(p);break;
 case 'add':add(p);break;
 case 'fav':data.favorites=(await api('favorite',{shop,id})).favorites;draw();if(sheet.open)b.outerHTML=heart(p);break;
 case 'cat':chooseCat(id);break;
 case 'feature':if(!slide&&!salon){chooseCat(all.some(p=>p.category===theme[6])?theme[6]:'Все');$('#categories').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}else openProduct(panels[slide]);break;
 case 'slide':move(id);break;
 case 'prev':move(slide-1);break;
 case 'next':move(slide+1);break;
 case 'sort':pop(`<div class="pad"><h2>Порядок товаров</h2>${Object.entries({default:'По умолчанию',asc:'Сначала дешевле',desc:'Сначала дороже',in:'Только в наличии'}).map(([key,title])=>`<button class="shopRow" data-x="sortBy" data-id="${key}">${title}${key===sort?icon('ok'):''}</button>`).join('')}</div>`);break;
 case 'sortBy':sort=id;sheet.close();draw();break;
 case 'reset':term='';cat='Все';sort='default';draw();break;
 case 'inc':case 'dec':case 'remove':{
 let row=cart[id];if(x==='inc'&&cart.filter(r=>r.id===row.id).reduce((n,r)=>n+r.qty,0)>=(prod(row.id)?.stock||0))throw Error('Больше нет в наличии.');
 row.qty+=x==='inc'?1:-1;if(x==='remove'||row.qty<=0)cart.splice(id,1);save();draw();break}
 case 'order':orderPop(o);break;
 case 'pay':case 'cancel':case 'check':{
 const {order}=await api('orders/'+id+'/action',{action:x,...(demo?{shop}:{})});await load();draw();orderPop(order);break}
 }
}
async function guard(fn,b){
 if(lock)return;lock=true;if(b)b.disabled=true;
 try{await fn()}catch(err){showError(err)}finally{lock=false;if(b)b.disabled=false}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(!b||b.dataset.x==='close')return;guard(()=>action(b.dataset.x,b.dataset.id,b),b)});
document.addEventListener('change',e=>{if(e.target.name==='date')times();if(e.target.name==='delivery')totals()});
document.addEventListener('input',e=>{if(e.target.name==='promo'){totals();const apply=$('[data-x=promoDemo]');if(apply)apply.textContent=e.target.value.trim().toUpperCase()==='ATLAS10'?'Скидка применена':'Применить ATLAS10 · скидка 10%'}});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='checkout')guard(()=>place(e.target),e.submitter)});
let start;
root.addEventListener('touchstart',e=>{start=e.target.closest('.hero')?e.touches[0]:null},{passive:true});
root.addEventListener('touchend',e=>{if(!start)return;let x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;if(Math.abs(x)>55&&Math.abs(x)>2*Math.abs(y))move(slide+(x>0?-1:1));start=null},{passive:true});
(async()=>{
 try{
 await connection();
 if(tg)tg.BackButton.onClick(tgBack)
 const launch=chooseShop(tg?.initDataUnsafe?.start_param);
 if(!requestedShop&&launch&&launch!==shop){
   shop=launch;theme=themes[shop];salon=shop==='salon';cart=getCart();
   document.body.className=shop;document.title=theme[0]+' · '+theme[1];
   document.documentElement.style.setProperty('--tone',theme[4]);document.documentElement.style.setProperty('--ink',theme[5]);
 }
 await load();
 if(params.has('order')){
   view='orders';
   const current=data.orders.find(o=>o.id===params.get('order'));
   if(current?.status==='pending'&&data.mode==='test'){await api('orders/'+current.id+'/action',{action:'check'});await load()}
   if(!current)toast('Вернитесь в магазин, где оформили заказ, и обновите статус.')
 }
 draw()
 }catch(err){failure(err.message)}
})();
function tgBack(){if(sheet.open)sheet.close();else switchView(view==='checkout'?'cart':'catalog')}
