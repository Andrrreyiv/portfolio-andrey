// Источники учебных строк и часов: кадры screen-estimate, show-inventory,
// show-field-report и content/cases.json. Цены для КП и имена вымышлены.
const lock = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
  <path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v4"/><rect x="4" y="10" width="16" height="12" rx="3"/></svg>`;

const inventory = {
  title: 'Какую цену оставить?',
  prompt: 'Поставщик поднял цену S0002. Включите защиту и сравните, какая цена останется после импорта.',
  result: ['Одно изменение к импорту', 'S0001 уже стоит 100, а строка 301 под защитой. Сверка учебного файла не меняет цены в магазине.'],
  html: `<div class="op op-stock">
    <div class="op-pair"><strong>Сверка прайса</strong><span class="op-meta">Учебный CSV</span></div>
    <div class="op-toggle" role="group" aria-label="Строки отчёта">
      <button type="button" data-op-filter="all" aria-pressed="true">Все</button>
      <button type="button" data-op-filter="changed" aria-pressed="false">К импорту</button>
      <button type="button" data-op-filter="protected" aria-pressed="false">Защита</button>
    </div>
    <div class="op-sheet">
      <div class="op-row op-meta"><span>Строка</span><span>Было</span><span>Прайс</span><span>Решение</span></div>
      <div class="op-row" data-op-row="same"><span>2 <b>S0001</b></span><span>100</span><span>100</span><span>Совпало</span></div>
      <div class="op-row" data-op-row="changed" data-op-sku="S0002"><span>3 <b>S0002</b></span><span>100</span><span>110</span><span>Обновить</span></div>
      <div class="op-row" data-op-row="protected"><span>301</span><span class="op-diff">Есть правки</span><span>Исключить</span></div>
      <div class="op-empty" hidden>Все изменения под защитой</div>
    </div>
    <button type="button" class="op-guard" aria-pressed="false">${lock}<span>Защитить S0002</span><i aria-hidden="true"></i></button>
    <div class="op-preview op-pair">
      <div><span class="op-meta">Предпросмотр</span><b>S0002 после импорта</b></div>
      <strong>100 → <span data-op-price>110</span></strong>
    </div>
    <div class="op-pair op-caption"><span>К импорту <b class="op-ready">1</b></span><span>Под защитой <b class="op-locked">1</b></span></div>
  </div>`
};

const estimate = {
  title: 'Хватит ли одной бухты?',
  prompt: 'Нужно 600 м без стыков. Сравните два ответа склада и проверьте сумму предложения.',
  result: ['Кабель на проверке', 'Артикул КБ-102 совпал. Пока склад не подтвердил длину отрезка, в расчёте только лоток.'],
  html: `<div class="op op-quote">
    <div class="op-pair"><strong>На складе 920 м</strong><span class="op-meta">КБ-102</span></div>
    <div class="op-rule" aria-hidden="true"><span>Нужно 600 м</span></div>
    <div class="op-cable"><span>Длина бухт неизвестна</span><span></span></div>
    <div class="op-toggle" role="group" aria-label="Ответ склада о длине бухт">
      <button type="button" data-op-reel="600" aria-pressed="false">600 + 320 м</button>
      <button type="button" data-op-reel="460" aria-pressed="false">460 + 460 м</button>
    </div>
    <div class="op-check"><strong>Вопрос поставщику</strong><span>Есть ли 600 м КБ-102 на одной бухте?</span></div>
    <div class="op-slip">
      <div class="op-pair op-meta"><span>Черновик КП</span><span>Учебные цены</span></div>
      <div class="op-pair op-wire" data-cost="80" data-length="600"><span>41. Кабель <span class="op-cost">600&nbsp;м × 80&nbsp;₽</span></span><b>Проверить</b></div>
      <div class="op-pair op-tray" data-cost="450" data-length="2"><span>42. Лоток <span class="op-cost">2&nbsp;м × 450&nbsp;₽</span></span><b>900 ₽</b></div>
      <div class="op-pair op-total"><span>Итого</span><strong>900 ₽</strong></div>
    </div>
  </div>`
};

const crew = [6, 8, 9.5];
const field = {
  title: 'Все отработали смену?',
  prompt: 'Добавьте третьему сотруднику полчаса. Проверьте, какие отклонения увидит офис при общем итоге 24 ч.',
  result: ['До нормы не хватает 30 минут', 'Первый сотрудник отработал на два часа меньше нормы, третий на полтора больше. Один итог скрыл бы оба отклонения.'],
  html: `<div class="op op-time">
    <div class="op-pair"><strong>Учебная смена</strong><span>Норма 8 ч</span></div>
    ${crew.map((hours, i) => `<div class="op-shift" data-hours="${hours}">
      <div><span>Сотрудник ${i+1}</span><b>${hours === 8 ? 'По норме' : hours === 6 ? '−2 ч' : '+1,5 ч'}</b></div>
      <div class="op-step">
        <button type="button" data-op-less="${i}" aria-label="Сотрудник ${i+1}, вычесть 30 минут">−</button>
        <strong>${String(hours).replace('.',',')} ч</strong>
        <button type="button" data-op-more="${i}" aria-label="Сотрудник ${i+1}, прибавить 30 минут">+</button>
      </div>
      <div class="op-track" aria-hidden="true"><i style="transform:scaleX(${hours/12})"></i></div>
    </div>`).join('')}
    <div class="op-letter">
      <div class="op-pair"><strong><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/></svg> Письмо в офис</strong><span class="op-meta">Черновик</span></div>
      <div class="op-metrics"><span>За смену<b>23,5 ч</b></span><span>Недоработка<b>2 ч</b></span><span>Переработка<b>1,5 ч</b></span></div>
      <div data-op-deviations>№ 1 −2 ч · № 3 +1,5 ч</div>
    </div>
  </div>`
};

const lookup = {
  title: 'Кому передать звонок?',
  prompt: 'Найдите коллегу по учебному номеру. Проверьте, можно ли открыть его договор и предложение.',
  result: ['До сохранения сделки', 'Поиск идёт по трём тестовым номерам. Менеджер сможет выяснить, кто уже работает с клиентом, до создания второй сделки.'],
  html: `<div class="op op-find">
    <div class="op-pair"><strong>Поиск по телефону</strong><span class="op-meta">Битрикс24</span></div>
    <div class="op-toggle" role="group" aria-label="Последние цифры учебного номера">
      ${[0,1,2].map(i=>`<button type="button" data-op-phone="${i}" aria-pressed="false">••• 0${i+1}</button>`).join('')}
    </div>
    <div class="op-id">
      <div class="op-avatar" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 36 36" stroke="currentColor" stroke-width="2.5" fill="none"><circle cx="15" cy="15" r="10"/><path d="m22 22 9 9"/></svg></div>
      <div><span class="op-meta">Ответственный</span><strong>Выберите номер</strong><span class="op-next">Сделка ещё не создана</span></div>
    </div>
    <div class="op-docs">
      <button type="button" data-op-doc="0" disabled>${lock} Договор</button>
      <button type="button" data-op-doc="1" disabled>${lock} Предложение</button>
    </div>
    <div class="op-access">Выберите номер, чтобы проверить доступ</div>
    <div class="op-pair op-audit"><span>Проверено документов</span><strong data-op-count>0 из 4</strong></div>
  </div>`
};

export const demos = {inventory, estimate, 'field-report': field, lookup};
