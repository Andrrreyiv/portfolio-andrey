'use strict';
const $=s=>document.querySelector(s), root=$('#root'), sheet=$('#sheet');
const esc=x=>String(x??'').replace(/[<>&"']/g,s=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[s]));
const rub=n=>Number(n).toLocaleString('ru-RU')+' ₽';
const params=new URLSearchParams(location.search);
const icons={heart:'M20 5c-2-2-6-2-8 1C9 2 3 3 2 8c-1 5 5 9 10 13 6-5 14-11 8-16Z',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zm-2 6 5 5',bag:'M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 1 1 8 0v3',orders:'M5 3h14v19l-3.5-2-3.5 2-3.5-2L5 22zm4 5h6m-6 5h6',grid:'M3 3h7v7H3Zm11 0h7v7h-7ZM3 14h7v7H3Zm11 0h7v7h-7Z',down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',back:'M20 12H4m7-7-7 7 7 7',arrow:'M3 12h17m-7-7 7 7-7 7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',close:'M5 5l14 14m0-14L5 19',ok:'m4 12 5 5L20 6',sort:'M4 8h16M4 16h16M8 5v6m8 2v6',trash:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3m-5 4v7m4-7v7',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l4 2',lock:'M5 10h14v11H5Zm3 0V6a4 4 0 0 1 8 0v4m-4 4v3'};
const icon=(key,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`;
const statusText={pending:'Ждёт оплаты',paid:'Оплачен',ready:'Готов',done:'Завершён',canceled:'Отменён',refunded:'Деньги возвращены'};
const nameStatus=o=>o.refund_pending?'Возврат обрабатывается':(statusText[o.status]||o.status);
const deliveryText={pickup:'Самовывоз',courier:'Доставка',visit:'Визит'};
let timer, tg;
const toast=msg=>{let node=$('#toast');node.textContent=msg;node.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>node.classList.remove('visible'),3600)};
function pop(content){
 sheet.innerHTML='<button data-x="close" class="round dismiss" aria-label="Закрыть">'+icon('close')+'</button>'+content;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;document.body.classList.add('modal');
 if(tg)tg.BackButton.show()
}
sheet.addEventListener('click',e=>{if(e.target===sheet){let r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close()} if(e.target.closest('[data-x=close]'))sheet.close()});
sheet.onclose=()=>{if(sheet.open)return;sheet.replaceChildren();document.body.classList.remove('modal');if(tg&&!adminMode&&view==='catalog')tg.BackButton.hide()};
function failure(msg){root.innerHTML='<section class="empty"><h1>Не удалось загрузить данные</h1><p>'+esc(msg)+'</p><button class="primary" data-x="refresh">Повторить</button></section>'}
function showError(e){const line=sheet.open?sheet.querySelector('[role=alert]'):root.querySelector('[role=alert]');if(line){line.textContent=e.message;line.scrollIntoView({block:'nearest'})}else if(sheet.open){const node=document.createElement('p');node.className='err pad';node.role='alert';node.textContent=e.message;sheet.append(node);node.scrollIntoView({block:'nearest'})}else toast(e.message)}
'use strict';
const demoBot = 'AtlasMiniShowcaseBot';
const adminMode = location.pathname.endsWith('/admin.html');
const shopUrl = (shop,manager=false) => (manager?'admin.html':'./')+'?shop='+encodeURIComponent(shop);
const demoHref = shop => 'https://t.me/'+demoBot+'?startapp='+encodeURIComponent(shop);
function managerLink(id, label) {
  return window.atlasDemo.storage.volatile ? '' : `<a class="manageDemo" href="${shopUrl(id,true)}">${label} ${icon('arrow',18)}</a>`;
}
function demoPicker(shop,themes){
 pop(`<section class="pad picker demoPicker"><h2>Витрины</h2><p>Выберите магазин или запишитесь в салон. Всё можно попробовать без оплаты.</p>
 <div class="demoGallery">${Object.entries(themes).map(([id,t])=>`<a href="${shopUrl(id)}" class="shopRow" ${shop===id?'aria-current="page"':''}><img src="${esc(window.ATLAS_SEED[id][0].image)}" alt=""><span>${esc(t[1])}</span>${shop===id?icon('ok',17):''}</a>`).join('')}</div>
 ${managerLink(shop,'Панель менеджера')}
 <div class="demoActions"><button type="button" data-demo="share">Скопировать ссылку</button><button type="button" data-demo="reset">Сбросить демо</button></div><p role="status" id="shareStatus"></p></section>`)
}
function confirmReset(){
 pop(`<div class="pad"><h2 id="dialogTitle">Сбросить витрину?</h2><p>Вернутся исходные цены и остатки. Корзина, избранное и заказы этой витрины в текущей вкладке будут очищены.</p><div class="demoActions"><button data-x="close">Назад</button><button data-demo="clear">Сбросить</button></div></div>`)
}
document.addEventListener('click',async e=>{
 const act=e.target.closest('[data-demo]')?.dataset.demo;
 if(act==='reset')confirmReset();
 if(act==='clear'){window.atlasDemo.reset(shop);location.reload()}
 if(act==='share'){
   const label=$('#shareStatus'); const url=demoHref(shop);
   try{await navigator.clipboard.writeText(url);label.textContent='Ссылка на эту витрину в Telegram скопирована.'}
   catch{label.innerHTML='Ссылка для Telegram<input aria-label="Ссылка на витрину" readonly value="'+esc(url)+'">';label.querySelector('input').select()}
 }
});
const api = (path, body) => window.atlasDemo.api(path,body);
const connection = async()=>{
 const storage=window.atlasDemo.storage;
 if(!/tgWebAppData|tgWebAppVersion|tgWebAppPlatform/.test(location.hash)&&!window.Telegram?.WebApp&&!storage.getItem('atlas-demo-tg'))return;
 if(!window.Telegram?.WebApp)await new Promise(ok=>{
   const script=document.createElement('script');
   script.onload=script.onerror=ok;
   script.src='https://telegram.org/js/telegram-web-app.js?65';
   document.head.append(script);
   setTimeout(ok,2500);
 });
 const webapp=window.Telegram?.WebApp;
 if(!webapp)return;
 storage.setItem('atlas-demo-tg','1');
 webapp.ready?.();webapp.expand?.();
 if(webapp.isVersionAtLeast?.('6.1')===false)return;
 tg=webapp;
 if(tg.isVersionAtLeast?.('6.9'))tg.setHeaderColor?.('#ffffff');
 if(adminMode){
    tg.BackButton?.show();
    tg.BackButton?.onClick(()=>sheet.open?sheet.close():location.assign(shopUrl(shop)));
 }
};
