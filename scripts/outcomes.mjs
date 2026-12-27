// Схемы воспроизводят условия проверок из content/cases.json.
// Каждое состояние подписано словами, рисунки не содержат уникальных данных.
const repeat = (count, draw) => Array.from({length: count}, (_, i) => draw(i)).join('');
const sketch = body => `<svg viewBox="0 0 360 128" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const text = (x, y, label) => `<text x="${x}" y="${y}" text-anchor="middle" fill="currentColor" stroke="none">${label}</text>`;
const line = path => `<path class="oc-trace" d="${path}" pathLength="1"/>`;

function shirt(stock) {
  return sketch(`
    <path d="M12 119H346M12 10h10m-5-5v10M336 10h10m-5-5v10" opacity=".3"/>
    <g class="${stock ? 'oc-lit' : ''}">
      <path d="M64 9 27 23 10 54 35 65 43 50v56q38 8 76 0V50l8 15 25-11-17-31L98 9Q81 18 64 9Z" fill="currentColor" fill-opacity=".09"/>
      <path d="M59 12q22 21 44 0M27 23l16 27m76 0 16-27M13 49l24 11m88 0 24-11M43 100q38 8 76 0"/>
      <path d="M60 38q21-5 42 0" stroke-width="6"/>
      <path d="M66 54l15 28 15-28M71 54l10 18 10-18" stroke-width="3"/>
      <path d="M165 62h26m-6-6 6 6-6 6"/>
    </g>
    ${['S','M','L'].map((size,i) => `<g transform="translate(${203+i*50} 42)" class="${stock ? 'oc-lit' : ''}">
      <rect width="41" height="41" rx="8"/>${stock ? text(20,27,size) : line('M14 14l13 13m0-13L14 27')}
    </g>`).join('')}`);
}

function pages(n) {
  return sketch(repeat(20, i => `<g class="${i<n ? 'oc-lit' : ''}" transform="translate(${3+36*(i%10)} ${12+57*Math.floor(i/10)})">
    <path d="M1 0h19l9 9v32H1ZM20 0v9h9" fill="currentColor" fill-opacity="${i<n ? '.09' : '0'}"/>
    ${i<n ? line('M7 16h16M7 23h16M7 30h10') : '<path d="M10 23h10" stroke-dasharray="2 3"/>'}
  </g>`));
}

function request(selected) {
  const branch = i => `M14 ${20+i*44}H68C118 ${20+i*44} 97 64 144 64`;
  return sketch(`
    <g opacity=".32">${repeat(3,i=>`<path d="${branch(i)}"/>`)}</g>
    <g class="oc-lit">${line(branch(selected))}<circle cx="14" cy="${20+44*selected}" r="6" fill="currentColor"/></g>
    <g transform="translate(180 64)">
      ${repeat(12,i=>`<path d="M-5-27v-8H5v8" transform="rotate(${i*30})"/>`)}
      <circle r="27"/><circle r="17"/><circle r="8" class="oc-lit"/>
    </g>
    <g class="oc-lit">${line('M216 64h51m-7-7 7 7-7 7')}</g>
    <rect x="278" y="21" width="72" height="86" rx="7"/>
    <path d="M290 36h36M290 47h48M290 58h31"/>
    <g class="oc-lit">${line(selected===0?'M290 86h15m8-6v10m9-10v10m8-10v10':'M290 77h48m-48 12h26')}</g>`);
}

function lock(allowed) {
  return sketch(`
    <g transform="translate(63 64)"><circle r="15"/><path d="M15 0H63l8 8-7 7H54v-5H44v5H32v-5H12"/><circle cx="-5" r="4"/></g>
    <g class="oc-lit">${line('M141 65h56m-6-6 6 6-6 6')}
      <path d="M244 55V35a20 20 0 0 1 40 0v${allowed?'3':'20'}"/>
      <rect x="226" y="55" width="76" height="55" rx="9" fill="currentColor" fill-opacity=".08"/>
      ${line(allowed?'M249 82l11 11 20-23':'M254 73l20 20m0-20-20 20')}</g>`);
}

function wall(zone) {
  return sketch(`<path d="M21 113H339M32 113l16-12h264l16 12" opacity=".5"/>
    ${repeat(3,i=>`<g transform="translate(${48+i*88} 6)" class="${i===zone?'oc-lit':''}">
      <rect width="86" height="95" fill="currentColor" fill-opacity="${i===zone?'.12':'.02'}"/>
      ${i===zone ? repeat(9,j=>line(`M${11+8*j} 5v85`)) : '<path d="M0 64l22-8 12-15 24-2L86 9M24 55l20 12 9 22" opacity=".45"/>'}
    </g>`)}
    <g fill="var(--bg)"><rect x="107" y="63" width="146" height="40" rx="11"/><rect x="94" y="76" width="172" height="31" rx="8"/>
    <path d="M111 76v18h138V76M180 64v30m-71 13v8m142-8v8"/></g>`);
}

function tickets(count, weekend) {
  return sketch(`<path d="M22 18H338V51a13 13 0 0 0 0 26v33H22V77a13 13 0 0 0 0-26Z"/>
    <path d="M269 18v92" stroke-dasharray="3 5"/>
    <g class="oc-lit">${repeat(count,i=>`<g transform="translate(${49+(i%5)*47} ${i<5 ? 41 : 82})"><circle r="7"/>${line('M-13 16q0-9 13-9t13 9')}</g>`)}
    ${text(303,70,weekend ? 'СБ':'ПН')}</g>`);
}

// Схемы для задач с несколькими исходами. Цифры в сравнении берём с тех же бланков.
function bars(values) {
  const max = Math.max(...values);
  return sketch(values.map((v,i)=>`<g class="${i?'oc-lit':''}" transform="translate(6 ${26+i*54})">
    ${text(33,8,i?'После':'До')}<path d="M80 0h210" stroke-width="14" opacity=".14"/>
    <rect class="oc-bar" x="80" y="-7" width="${210*v/max}" height="14" rx="4" fill="currentColor" stroke="none"/>
    ${text(326,8,v)}</g>`).join(''));
}

function route(labels, stop = 2) {
  return `<ol class="oc-route">${labels.map((label,i)=>`<li class="${i<=stop?'oc-lit':''}">${label}</li>`).join('')}</ol>`;
}

const scenes = {
  jetron: ['Какие размеры можно заказать?', 'Проверка двух расцветок',
    ['Есть в наличии', 'Доступны S, M и L. При переходе к заказу выбранный размер S сохранился.', shirt(true)],
    ['Распродана', 'У фиолетовой формы закончились все размеры. Список пуст, оформить заказ нельзя.', shirt(false)]],
  andrianov: ['На скольких страницах есть описание для поиска?', 'Проверка сайта в октябре',
    ['15 октября', '12 из 20. На восьми страницах поле описания осталось пустым.', pages(12)],
    ['20 октября', '20 из 20. Я добавил недостающие описания, переписал остальные и сверил заголовки.', pages(20)]],
  sparks: ['Что покупатель знает о приводе?', 'Подбор для заявки в amoCRM',
    ['Старый код', 'Ассистент разбирает обозначение и предлагает замену. Инженер проверяет, подойдёт ли она.', request(0)],
    ['Мощность', 'Ассистент уточняет остальные параметры. Менеджер получает их вместе с перепиской.', request(1)],
    ['Маркировку', 'Ассистент ищет модель в каталоге. В заявке остаётся исходная маркировка.', request(2)]],
  englishgamematters: ['Кому откроется платная игра?', 'Проверка доступа',
    ['Учителю с подпиской', 'Сервис проверяет срок подписки. Учитель открывает игру в кабинете и приглашает класс по QR-коду.', lock(true)],
    ['Получателю ссылки на файл', 'Пересылка адреса файла не даёт доступа. При проверке все 62 прямые ссылки на платные ресурсы остались закрыты.', lock(false)]],
  stenarium: ['Как сочетаются соседние панели?', 'Схема стены. Выберите зону',
    ...['Слева','В центре','Справа'].map((side,i)=>[side, `${side} меняется фактура. Остальные панели и свет остаются прежними. Выбранный вариант можно отправить менеджеру ссылкой.`, wall(i)])],
  neurochessai: ['Что изменилось на тех же 13 бланках?', 'Сравнение версий распознавания',
    ['Точные ходы', 'Сумма полуходов до первой ошибки выросла с 352 до 652.', bars([352,652])],
    ['Уточнения', 'Число вопросов игрокам сократилось с 454 до 264.', bars([454,264])],
    ['Пропуски', 'В первой версии без уточнения прошли бы 59 ошибок, во второй 48.', bars([59,48])]],
  'field-report': ['Что скрывает общий итог?', 'Пример смены на восемь часов',
    ['Бригада', 'За двоих вышло 15 часов 30 минут. До плана не хватает получаса.', route(['6 ч','9 ч 30 мин','15 ч 30 мин'])],
    ['По сотрудникам', 'Один сотрудник недоработал два часа, другой переработал полтора. Оба отклонения видны в отчёте.', route(['−2 ч','+1 ч 30 мин','−30 мин'])]],
  'sales-assistant': ['Когда «да» меняет сумму заказа?', 'Пример диалога в пилоте',
    ['«Показать варианты?»', 'Покупатель согласился посмотреть варианты. Доплаты в заказе нет.', route(['Вопрос','Да','Варианты'])],
    ['«Добавить за доплату?»', 'Здесь покупатель подтверждает выбор. Ассистент меняет состав заказа и пересчитывает сумму.', route(['Вопрос','Да','Пересчёт'])]],
  'chess-tools': ['Что можно исправить в архиве?', 'Сверка с данными FIDE',
    ['Вариант фамилии', 'Программа уточняет имя в заголовке PGN, сохраняет правку в журнале и оставляет ходы партии без изменений.', route(['Список FIDE','Заголовок','Журнал'])],
    ['Однофамильцы', 'Если запись подходит двум игрокам, оператор решает, чьё имя указать в заголовке.', route(['Список FIDE','Проверка','Решение'])]],
  'ux-audit': ['Где прервалась запись?', 'Проверка сайта клиники',
    ['Обычная версия', 'На странице врача я открыл форму и дошёл до выбора времени.', route(['Врач','Форма','Время'])],
    ['Для слабовидящих', 'В этой версии форма исчезла. При приёмке исправления нужно снова дойти до выбора времени.', route(['Врач','Форма','Время'],0)]],
  sheymarket: ['Что узнает менеджер до звонка?', 'Формы на сайте производства',
    ['Быстрый запрос', 'Посетитель оставляет имя и телефон. Детали заказа можно обсудить при звонке.', route(['Имя','Телефон','Звонок'])],
    ['Подробный запрос', 'Посетитель выбирает одну из четырёх тем. Менеджер заранее знает, с чего начать разговор.', route(['Каталог','Тема','Звонок'])]],
  gglass: ['Где искать обращение?', 'Приём заявок на хостинге школы',
    ['Письмо задержалось', 'На сервере школы остаётся запись. При проверке я нашёл тестовую заявку в журнале.', route(['Форма','Журнал','Почта'],1)],
    ['Штатная отправка', 'После проверки полей обработчик сохраняет обращение и передаёт письмо почтовой службе.', route(['Форма','Журнал','Почта'])]],

  // dom-garri-five/event/index.html → mg-fees.dynamo, программа accio, до 10 детей.
  'visitor-guide': ['Сколько стоит праздник для десяти детей?', 'Пример расчёта · «Акцио» у Динамо',
    ['Будни', '34 900 ₽ за группу. При переходе в форму сохраняются программа, тип дня и сумма.', tickets(10,false)],
    ['Выходные', '49 900 ₽ за ту же программу. В форму перейдёт сумма по тарифу выходного дня.', tickets(10,true)]],
};

const choiceRoutes = {
  lookup: [['Телефон','Нет данных','Новый?'],['Телефон','Права','Справочник']],
  estimate: [['Прайс','Метраж','Уточнение'],['Прайс','Бухта','Проверка']],
  visibility: [['Ссылка','Площадка','Автор?'],['Ссылка','Статья','Автор']],
  inventory: [['Артикул','Конфликт','Риск'],['Артикул','Конфликт','Проверка']],
  analytics: [['Корзина','Оформление','Покупка'],['Корзина','Оформление','Покупка']],
};

export function outcome(c) {
  // У этих кейсов уже есть интерактив. Добавляем рисунки в ответы.
  const routes = choiceRoutes[c.slug];
  if (routes) return `<template data-oc-answers>${routes.map(labels=>route(labels,c.slug==='analytics'?1:2)).join('')}</template>`;
  if (!scenes[c.slug]) return '';
  const [title, caption, ...states] = scenes[c.slug];
  return `<section class="oc wrap" aria-labelledby="oc-heading">
    <div>
      <p class="mono">${caption}</p>
      <h2 id="oc-heading">${title}</h2>
      <div class="oc-options" role="radiogroup" aria-labelledby="oc-heading">
        ${states.map(([label],i)=>`<label><input type="radio" name="oc-mode" value="${i}" aria-describedby="oc-summary-${i}"${i===0?' checked':''}><span>${label}</span></label>`).join('')}
      </div>
    </div>
    <div class="oc-stage">
      ${states.map(([,summary,visual],i)=>`<div class="oc-item" data-scene="${i}">${visual}<p id="oc-summary-${i}">${summary}</p></div>`).join('')}
    </div>
  </section>`;
}
