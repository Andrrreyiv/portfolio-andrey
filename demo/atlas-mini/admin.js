'use strict';
const shops={tech:'Электроника',fashion:'Одежда',beauty:'Косметика',salon:'Салон красоты',food:'Еда',flowers:'Цветы'};
const shop=Object.hasOwn(shops,params.get('shop'))?params.get('shop'):'tech';
const tabs={orders:'Заказы',products:shop==='salon'?'Услуги':'Товары',analytics:'Аналитика'};
const single=shop==='salon'?'услугу':'товар';
const choices=(obj,val)=>Object.entries(obj).map(([k,v])=>`<option value="${esc(k)}" ${val===k?'selected':''}>${esc(v)}</option>`).join('');
$('#shop').innerHTML=choices(shops,shop);
$('#shop').onchange=e=>location.assign('admin.html?shop='+e.target.value);
$('#store').href='./?shop='+shop;
let tab='orders', state, filter='', period='0', working=false;
const moscow=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Europe/Moscow'});
const dateLabel=t=>new Date(t).toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short',timeZone:'Europe/Moscow'});
const paid=o=>['paid','ready','done'].includes(o.status);
const empty=(title,text)=>`<div class="empty">${icon('orders',34)}<h2>${title}</h2><p class="muted">${text}</p></div>`;

function orders(){
 const rows=state.orders.filter(o=>!filter||o.status===filter);
 return `<div class="head"><h2>Заказы · ${rows.length}</h2><select id="filter" aria-label="Статус заказа">${choices({'':'Все статусы',...statusText},filter)}</select></div>`+
 (rows.map(o=>{
  const action=(key,title,style='primary')=>`<button class="${style}" data-action="${key}">${title}</button>`;
  let buttons='';
  if(o.mode===state.mode){
   if(o.refund_pending)buttons=action('check','Проверить возврат');
   else if(o.status==='pending')buttons=(o.mode==='demo'?action('pay','Оплатить в демо'):action('check','Проверить оплату'))+action('cancel','Отменить заказ','danger');
   else if(paid(o)){
    if(o.status==='paid')buttons+=action('ready',shop==='salon'?'Подтвердить визит':'Готов к выдаче');
    if(o.status==='ready')buttons+=action('done','Завершить');
    buttons+=action('refund','Пробный возврат','danger');
   }
  }
  return `<article data-order="${esc(o.id)}">
   <div><b>№ ${esc(o.id)}</b><small>${dateLabel(o.created)} МСК</small><span class="badge ${esc(o.status)}">${esc(nameStatus(o))}</span></div>
   <div><b>${esc(o.name)} · ${esc(o.phone)}</b>
    <small>${[deliveryText[o.delivery],o.slot,o.address,o.comment].filter(Boolean).map(esc).join(' · ')}</small>
    ${o.items.map(i=>`<p>${esc(i.name)} ${esc(i.option)} × ${i.qty} · ${rub(i.qty*i.price)}</p>`).join('')}
   </div><div><h2>${rub(o.total)}</h2>${o.shipping?`<small>Доставка ${rub(o.shipping)}</small>`:''}${o.discount?`<small>Скидка ${rub(o.discount)}</small>`:''}</div>
   ${buttons?`<div class="actions">${buttons}</div>`:''}</article>`
 }).join('')||empty(state.orders.length?'Нет совпадений':'Заказов пока нет',state.orders.length?'Выберите другой статус.':'Оформленные заказы появятся здесь.'))
}

function products(){
 return `<div class="head"><h2>${tabs.products} · ${state.products.length}</h2>
 <button id="add" class="primary">${icon('plus',17)}Добавить ${single}</button></div>
 <div class="panel">${state.products.map(p=>`<button class="product" data-edit="${esc(p.id)}">
 <img src="${esc(p.image||'mark.svg')}" width="64" height="64" alt="">
 <span>${esc(p.name)}<small>${esc(p.category)} · ${p.active?'На витрине':'Скрыто'}</small></span>
 <span class="stock ${p.stock<5?'danger':''}">Остаток · ${p.stock}</span>
 <span class="price">${rub(p.price)}</span>${icon('right',18)}</button>`).join('')}</div>`
}

function editor(p={}){
 pop(`<h2 id="dialogTitle">${p.id?'Редактировать':'Добавить'} ${single}</h2>
 <form id="editor">
 <input type="hidden" name="id" value="${esc(p.id)}">
 <label>Название<input required maxlength="150" name="name" value="${esc(p.name)}" autofocus></label>
 <div class="columns"><label>Цена, ₽<input type="number" max="100000000" min="1" required name="price" value="${esc(p.price)}"></label>
 <label>Доступно, шт.<input type="number" min="0" max="1000000" required name="stock" value="${p.stock??0}"></label></div>
 <label>Категория<input maxlength="80" name="category" value="${esc(p.category)}"></label>
 <label>Варианты через запятую<input name="options" value="${esc((p.options||[]).join(', '))}"></label>
 <label>Фото из каталога<select name="image"><option value="">Без фото</option>${window.ATLAS_SEED[shop].map(a=>'<option value="'+esc(a.image)+'" '+(p.image===a.image?'selected':'')+'>'+esc(a.name)+'</option>').join('')}</select></label>
 <label>Описание<textarea name="description" rows="3" maxlength="3000">${esc(p.description)}</textarea></label>
 <label class="check"><input type="checkbox" name="active" ${p.active===false?'':'checked'}>Показывать на витрине</label>
 <p role="alert"></p><button class="primary" type="submit">Сохранить</button></form>`)
}

function analytics(){
 const from=period==='0'?'':moscow(Date.now()-(Number(period)-1)*86400000);
 const rows=state.orders.filter(o=>moscow(o.created)>=from);
 const sales=rows.filter(paid), returns=rows.filter(o=>o.status==='refunded');
 const sum=list=>list.reduce((s,o)=>s+o.total,0);
 const converted=sales.length+returns.length;
 const rate=rows.length?(100*converted/rows.length).toLocaleString('ru-RU',{maximumFractionDigits:1})+'%':'Нет данных';
 const days=new Map(), units=new Map();
 for(const o of rows){
  const day=moscow(o.created);
  days.set(day,(days.get(day)||0)+(paid(o)?o.total:0));
  if(!paid(o))continue;
  for(const item of o.items){
   const line=units.get(item.id)||{name:item.name,count:0};
   line.count+=item.qty;
   units.set(item.id,line);
  }
 }
 function chart(title,list,format){
  const max=list.reduce((m,[,n])=>Math.max(m,n),1);
  return `<section class="panel"><h2>${title}</h2>${list.map(([name,value])=>`<div class="rank">
  <div>${esc(name)}<div class="track"><span style="width:${100*value/max}%"></span></div></div>
  <b>${format(value)}</b></div>`).join('')||'<p class="muted">За выбранный период данных нет.</p>'}</section>`
 }
 return `<div class="head"><h2>Продажи</h2><select id="period" aria-label="Период">${choices({'0':'Всё время','1':'Сегодня','7':'7 дней','30':'30 дней'},period)}</select></div>
 <div class="panel"><div class="metrics">
 <div>Чистая выручка<b id="revenue">${rub(sum(sales))}</b></div>
 <div>Средний чек<b>${sales.length?rub(Math.round(sum(sales)/sales.length)):'Нет данных'}</b></div>
 <div>Оплатили<b>${converted} из ${rows.length}</b></div>
 <div>Конверсия в оплату<b id="conversion">${rate}</b></div></div>
 <p>Возвраты · ${returns.length} на сумму ${rub(sum(returns))}</p>
 <small>Период по дате заказа, МСК. В конверсию входят все оплаченные заказы, включая возвращённые. Выручка учитывает скидки и доставку. Завершённые возвраты исключены из выручки, среднего чека и продаж по позициям.</small></div>
 <div class="columns">
 ${chart('Выручка по дням',[...days].sort(([a],[b])=>b.localeCompare(a)).map(([d,n])=>[d.split('-').reverse().join('.'),n]),rub)}
 ${chart('Популярные позиции',[...units.values()].sort((a,b)=>b.count-a.count).map(i=>[i.name,i.count]),n=>n+' шт.')}</div>`
}

function render(){
 root.innerHTML=`<div class="head"><div><h1>Управление магазином</h1><p class="muted">${state.mode==='demo'?'Демо':'Тест ЮKassa'} · ${shops[shop]}</p></div>
 <div class="actions"><button data-x="refresh">Обновить</button></div></div>
 <div class="demoInfo">Изменения видны только в этой вкладке.<button data-demo="reset">Сбросить демо</button></div><nav>${Object.entries(tabs).map(([key,title])=>`<button data-tab="${key}" aria-pressed="${key===tab}">${title}</button>`).join('')}</nav>
 ${{orders,products,analytics}[tab]()}`;
 root.querySelectorAll('img').forEach(img=>img.onerror=()=>{img.onerror=null;img.src='mark.svg'});
}
async function load(){
 try{state=await api('admin?shop='+shop);render()}
 catch(e){
  return failure(e.message);
 }
}
async function save(path,data){
 if(working)return;
 working=true;
 const container=sheet.open?sheet:root;
 container.inert=true;
 try{
  const result=await api(path,data);
  if(sheet.open)sheet.close();
  await load();
  toast(result.order?nameStatus(result.order):'Изменения сохранены');
 }catch(e){showError(e)}finally{container.inert=false;working=false}
}
document.addEventListener('submit',e=>{
 e.preventDefault();
 const form=e.target, data=Object.fromEntries(new FormData(form));
 if(form.matches('#editor'))save('admin/product',{...data,shop,price:Number(data.price),stock:Number(data.stock),
  active:form.elements.active.checked,options:data.options.split(',').map(s=>s.trim()).filter(Boolean)});
});
root.onchange=e=>{
 if(e.target.id==='filter')filter=e.target.value;
 else if(e.target.id==='period')period=e.target.value;
 else return;
 render();
};
root.onclick=e=>{
 const b=e.target.closest('button');
 if(!b||working)return;
 const d=b.dataset;
 if(d.tab){tab=d.tab;render();$('[data-tab='+tab+']').focus({preventScroll:true})}
 if(d.x==='refresh')load();
 if(b.id==='add')editor();
 if(d.edit)editor(state.products.find(p=>p.id===d.edit));
 if(d.action){
  const o=state.orders.find(o=>o.id===b.closest('article').dataset.order);
  const run=()=>save('orders/'+encodeURIComponent(o.id)+'/action',{action:d.action,shop});
  if(['refund','cancel'].includes(d.action)){
   const refund=d.action==='refund';
   pop(`<h2 id="dialogTitle">${refund?'Подтвердите возврат':'Отменить заказ?'}</h2>
   <p>Заказ № ${esc(o.id)} · ${esc(o.name)}<br>${refund?'Полная сумма возврата':'Сумма заказа'} · <b>${rub(o.total)}</b></p>
   <p role="alert"></p><div class="actions"><button data-x="close" autofocus>Назад</button>
   <button id="confirm" class="primary danger">${refund?'Вернуть '+rub(o.total):'Отменить заказ'}</button></div>`);
   $('#confirm').onclick=run;
  }else run();
 }
};
load();

connection().catch(()=>{});
