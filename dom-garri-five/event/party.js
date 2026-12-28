/* Party enquiries stay on this device. No form submission or persistence. */
(()=>{
 'use strict';
 const root=document.querySelector('#mg5[data-page="event"]');
 if(!root || root.hasAttribute('data-contact-ready'))return;
 const find=s=>root.querySelector(s),list=s=>Array.from(root.querySelectorAll(s));
 const dialog=find('#mg-request'),status=find('#mg-request [role="status"]'),
       guest=find('[data-guest]'),phone=find('[data-phone]'),date=find('#mg-request input[type="date"]'),
       personal=find('.p16-person'),preview=find('.p16-text');
 const mode=direct=>{
   dialog.dataset.mode=direct?'dates':'offer';
   find('#mg-rt').textContent=direct?'Узнать свободные даты':'Получить предложение';
   find('.p16-intro').textContent=direct?'Позвоните менеджеру или подготовьте запрос на удобную дату.':'В запросе уже есть программа, число гостей и выбранные услуги.';
   find('#mg-request .mg-more').textContent=direct?'Вернуться на страницу':'Вернуться к выбору';
   const field=date.closest('label');
   if(direct)find('.p16-fields').append(field);else preview.querySelector('summary').after(field);
   preview.querySelector('summary').textContent=direct?'Текст для менеджера':'Текст запроса и дата';
   dialog.scrollTop=0;preview.open=false;
 };
 find('[data-dates]').addEventListener('click',()=>mode(true),true);
 find('#mg-pick [data-request]').addEventListener('click',()=>mode(false),true);
 function contact(){
   const value=[guest.value.trim(),phone.value.trim()].filter(Boolean).join(', ');
   personal.textContent=value?'Связаться со мной: '+value:'';
   personal.hidden=!value;
   status.textContent='';
 }
 for(const field of [phone,guest])field.addEventListener('input',contact);
 dialog.addEventListener('close',()=>{
   guest.value='';phone.value='';date.value='';contact();
 });
 find('[data-copy]').addEventListener('click',async()=>{
   if(!date.validity.valid){
     if(preview.contains(date))preview.open=true;
     date.reportValidity();return;
   }
   const candidate=phone.value.trim(),digits=candidate.replace(/\D/g,'');
   if(candidate&&(!/^\+?[\d ()-]+$/.test(candidate)||digits.length<7||digits.length>15)){
     status.textContent='Проверьте номер телефона или оставьте поле пустым.';phone.focus();return
   }
   contact();
   const text=[find('.mg-summary').textContent,personal.textContent].filter(Boolean).join('\n');
   try{
     await navigator.clipboard.writeText(text);
     status.textContent='Запрос скопирован. Передайте его менеджеру.';
   }catch{
     preview.open=true;
     const range=document.createRange(),selection=window.getSelection();
     range.setStartBefore(find('.mg-summary'));range.setEndAfter(personal);
     selection.removeAllRanges();selection.addRange(range);
     status.textContent='Выделили запрос. Выберите «Копировать».';
   }
 });
 const cake=find('[data-sponge]');
 find('.p16-cake-link').addEventListener('click',e=>{
   e.preventDefault();
   const group=cake.closest('details');group.open=true;
   const label=cake.closest('label')||group;
   cake.focus({preventScroll:true});
   label.scrollIntoView({block:'center',behavior:'instant'});
 });
 const venues=list('[data-spot]'),notes=list('[data-family]'),tabs=list('[data-family-tab]'),stories=list('[data-story]'),all=find('.p16-read');
 const current=()=>venues.find(v=>v.getAttribute('aria-pressed')==='true')?.dataset.spot||'dynamo';
 let selected,venue;
 function filter(key){
   const initial=selected==null;
   selected=key;
   find('.p16-list').dataset.filter=key||'all';
   tabs.forEach(b=>b.setAttribute('aria-pressed',String(key===b.dataset.familyTab)));
   all.setAttribute('aria-pressed',String(!key));
   all.textContent=key?'Все шесть отзывов':'Только выбранная площадка';
   stories.forEach(row=>row.hidden=!!key&&row.dataset.story!==key);
   if(!initial&&key&&!root.classList.contains('mg-still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     find('.p16-list').animate?.([{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'});
   }
 }
 function venueChange(){
   const place=current();
   venue=place;
   notes.forEach(el=>el.hidden=el.dataset.family!==place);
   filter(place);
 }
 tabs.forEach(b=>b.addEventListener('click',()=>filter(b.dataset.familyTab)));
 all.addEventListener('click',()=>{
   filter(selected?'':current());
   find('.p16-controls').scrollIntoView({block:'start',behavior:'instant'});
 });
 find('.p16-letter-link').addEventListener('click',venueChange);
 const watch=new MutationObserver(()=>{if(current()!==venue)venueChange()});
 venues.forEach(v=>watch.observe(v,{attributes:true,attributeFilter:['aria-pressed']}));
 venueChange();
 root.setAttribute('data-contact-ready','');
})();

