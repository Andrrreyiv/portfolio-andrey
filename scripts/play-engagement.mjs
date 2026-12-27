// Источники: content/cases.json (октябрьская выборка), публичная демоверсия
// подбора (DEMO_ITEMS и SF_TABLE, 2_8). Заказ и заявка учебные.
// Текст /otzyvy/ взят из meta description опубликованной страницы.
// Это отдельный пример, состав октябрьской выборки по URL не указан.
const button = (action, label, attrs = '') =>
  `<button type="button" data-ep="${action}" ${attrs}>${label}</button>`;
const choices = (name, items) => `<div class="ep-options" role="group" aria-label="${name}">
  ${items.map(([action, label], i) => button(action, label, `aria-pressed="${!i}"`)).join('')}
</div>`;
const pages = Array.from({length: 20}, (_, i) => `
  <svg viewBox="0 0 56 60" fill="none" stroke="currentColor" stroke-width="2.5">
    <rect x="2" y="2" width="52" height="56" rx="6" fill="currentColor" fill-opacity=".08"/>
    <path d="M2 14h52M9 8h3m3 0h3M10 24h24"/>
    <path class="ep-lines" d="M10 34h36M10 41h36M10 48h23"/>
${i >= 12 ? '<path class="ep-gap" d="M11 41h34" stroke-dasharray="4 3"/><path class="ep-tick" d="M12 37l10 10 21-22" stroke-width="5"/>' : ''}
  </svg>`).join('');

const drives = [[1038186, 1.13], [1038187, 1.47], [1038189, 2.11], [1038345, 3.35]];
const rows = drives.map(([sku, sf]) => `<li data-sf="${sf}">
  <span>${sku}</span><span class="ep-track" aria-hidden="true"><i style="width:${sf/3.5*100}%"></i></span>
  <span>${sf.toFixed(2).replace('.', ',')}</span><span class="ep-mark" aria-label="Для проверки">✓</span>
</li>`).join('');

const diagram = [
  ['Форма', 'M9 3h30v42H9zM15 14h13M15 21h18M15 28h18M15 35h9'],
  ['Журнал', 'M5 11c0-10 38-10 38 0s-38 10-38 0v26c0 10 38 10 38 0V11M5 24c0 10 38 10 38 0'],
  ['Почта', 'M3 9h42v30H3zM3 10l21 17 21-17M3 39l15-16m12 0 15 16']
].map(([label, path]) => `<div><svg aria-hidden="true" viewBox="0 0 48 48"><path d="${path}"/></svg>
  ${label}<strong></strong></div>`).join('');

export const demos = {
  andrianov: {
    title: 'Что изменилось на 20 страницах?',
    prompt: 'Сравните описания для поиска до и после правок. Пунктиром отмечены пропуски.',
    html: `<div class="ep ep-audit">
      ${choices('Дата проверки', [['before', 'До · 15 октября'], ['after', 'После · 20 октября']])}
      <div class="ep-score"><strong>12</strong> из 20 <span>страниц с описанием</span></div>
      <div class="ep-pages" aria-hidden="true">${pages}</div>
      <div class="ep-note">8 страниц без описания для поиска</div>
      <details class="ep-detail ep-description">
        <summary>Пример со страницы отзывов</summary>
        <p>Отзывы клиентов об Александре Андрианове и работе PR-агентства. Цитаты, оценки Яндекса и 2ГИС, ссылки на оригиналы отзывов.</p>
      </details>
    </div>`,
    result: ['Зачем странице описание', 'Поисковик может показать его под ссылкой. Например, читатель ещё до перехода узнает, где посмотреть оценки и проверить отзывы.']
  },
  sparks: {
    title: 'Какие приводы стоит проверить?',
    prompt: 'Смените насос на пресс и увеличьте число пусков. Из четырёх моделей останутся те, у которых хватает запаса по нагрузке.',
    html: `<div class="ep ep-drives">
      ${choices('Оборудование', [['smooth', 'Насос'], ['moderate','Смеситель'], ['heavy','Пресс']])}
      <div class="ep-sub">Пусков в час при работе 8 часов в день</div>
      ${choices('Пусков в час', [['few', 'Меньше 10'], ['many','От 100 до 200']])}
      <div class="ep-count"><span><strong>4</strong> из 4</span> на проверку инженеру</div>
      <div class="ep-datum"><span>Артикул</span><span class="ep-limit">Запас от <strong>1,00</strong></span></div>
      <ul class="ep-plot" aria-label="Сравнение по сервис-фактору">${rows}</ul>
      <details class="ep-detail ep-brief">
        <summary>Черновик запроса инженеру</summary>
        <p>Нужен привод для насоса на 1,5 кВт и 140 об/мин. Работаем 8 часов в день, меньше 10 пусков в час.</p>
        <p>Проверьте совместимость моделей ${drives.map(([sku]) => sku).join(', ')}.</p>
      </details>
    </div>`,
    result: ['Для насоса подходят по нагрузке все четыре', 'У всех моделей мощность 1,5 кВт и скорость 140 об/мин. Черта показывает минимальный запас по нагрузке. В каталоге его называют сервис-фактором. Совместимость проверит инженер.']
  },
  gglass: {
    title: 'Где найти заявку при сбое почты?',
    prompt: 'Оставьте учебную заявку и откройте запись в журнале. Данные останутся в этом примере.',
    html: `<div class="ep ep-school">
      ${choices('Работа почты', [['fail', 'Сбой почты'], ['normal', 'Почта работает']])}
      <div class="ep-route">${diagram}</div>
      <div class="ep-log">
        <div class="ep-sub">Журнал школы</div>
        <p>Пока нет записей</p>
        <div id="ep-record" hidden>
          <div class="ep-sub">Цель ученика</div>Освоить профессию
          <div class="ep-sub">Телефон для звонка</div>+7 (•••) •••-••-••
        </div>
      </div>
      ${button('simulate', 'Оставить учебную заявку', 'class="ep-main"')}
    </div>`,
    result: ['Сначала запись, потом письмо', 'Сервер школы сохраняет контакт ученика до отправки уведомления. Сравните два режима почты.']
  },
  'sales-assistant': {
    title: 'Когда «да» меняет сумму?',
    prompt: 'Сначала попросите показать коробку, затем добавьте её к заказу. Проверьте сумму после каждого «да». Цены условные.',
    html: `<div class="ep ep-shop">
      <div class="ep-bill">
        <div class="ep-sub">Учебный заказ</div>
        <div class="ep-line">Два изделия <span>100 ₽</span></div>
        <div class="ep-line ep-extra"><span>Без упаковки</span><span>0 ₽</span></div>
        <div class="ep-total">Итого <strong>100 ₽</strong></div>
        <div class="ep-change">Доплату ещё не согласовали</div>
      </div>
      <div class="ep-offer">
        <svg aria-hidden="true" viewBox="0 0 64 64">
          <path d="M9 30v28h46V30M27 29v29m10-29v29"/>
          <g><path d="M5 19h54v11H5zM27 19v11m10-11v11M32 19C9 19 9 2 20 5c7 2 9 8 12 14Zm0 0C55 19 55 2 44 5c-7 2-9 8-12 14Z"/></g>
        </svg>
        <p>Показать подарочную упаковку?</p>
      </div>
      <div class="ep-answers">${button('show','Да, покажите','class="ep-main"')}${button('decline','Без упаковки')}</div>
    </div>`,
    result: ['Ассистент ждёт ответа', 'Он предложит коробку и назовёт цену. Доплата появится только после отдельного согласия покупателя.']
  }
};
