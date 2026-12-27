// Источники: content/cases.json (октябрьская выборка), публичная демоверсия
// подбора (DEMO_ITEMS и SF_TABLE, 2_8). Заказ и заявка учебные.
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
${i >= 12 ? '<path class="ep-gap" d="M11 41h34" stroke-dasharray="4 3"/>' : ''}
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
    title: 'Сколько страниц с описанием?',
    prompt: 'Сравните две проверки одних и тех же страниц агентства. Каждый значок обозначает одну страницу, строки внутри показывают, есть ли описание для поиска.',
    html: `<div class="ep ep-audit">
      ${choices('Дата проверки', [['before', '15 октября'], ['after', '20 октября']])}
      <div class="ep-score"><strong>12</strong> из 20 <span>страниц с описанием</span></div>
      <div class="ep-pages" aria-hidden="true">${pages}</div>
      <div class="ep-note">8 страниц без описания</div>
    </div>`,
    result: ['Пропуски на 8 страницах', 'Я проверил 70 страниц сайта. Для повторной проверки выбрал 20 адресов. Пунктиром отмечены страницы без описания.']
  },
  sparks: {
    title: 'Что меняет нагрузка?',
    prompt: 'Для привода на 1,5 кВт и 140 об/мин есть четыре варианта. Выберите оборудование и число пусков. Посмотрите, какие артикулы стоит передать инженеру.',
    html: `<div class="ep ep-drives">
      ${choices('Оборудование', [['smooth', 'Насос'], ['moderate','Смеситель'], ['heavy','Пресс']])}
      <div class="ep-sub">Пусков в час за 8-часовую смену</div>
      ${choices('Пусков в час', [['few', 'Меньше 10'], ['many','От 100 до 200']])}
      <div class="ep-limit">Сервис-фактор от <strong>1,00</strong></div>
      <div class="ep-datum"><span>Артикул</span><span>Сервис-фактор</span></div>
      <ul class="ep-plot" aria-label="Сравнение по сервис-фактору">${rows}</ul>
      <div class="ep-count">Для проверки инженером · 4 из 4</div>
    </div>`,
    result: ['Четыре варианта для насоса', 'Сервис-фактор показывает запас привода по нагрузке. Черта на графике показывает минимум по таблице подбора. Совместимость проверит инженер.']
  },
  gglass: {
    title: 'Если письмо не дошло',
    prompt: 'Запустите тестовую запись на курс и откройте журнал школы. Здесь можно разыграть сбой почты без отправки данных.',
    html: `<div class="ep ep-school">
      <div class="ep-toolbar">Заявка на курс${button('fail','Сбой почты','aria-pressed="true"')}</div>
      <div class="ep-route">${diagram}</div>
      <div class="ep-log">
        <div class="ep-sub">Журнал школы</div>
        <p>Пока нет записей</p>
        <div id="ep-record" hidden>Цель · Освоить профессию<br>Контакт · Учебный номер</div>
      </div>
      ${button('simulate', 'Проверить отправку', 'class="ep-main"')}
    </div>`,
    result: ['Сначала запись в журнале', 'Обработчик на хостинге школы проверяет заполненные поля и сохраняет заявку. Только потом он передаёт письмо почтовой службе.']
  },
  'sales-assistant': {
    title: 'Когда меняется сумма?',
    prompt: 'Попросите показать упаковку, согласитесь на доплату, затем передумайте. Сверьте сумму после каждой реплики. Цены в примере условные.',
    html: `<div class="ep ep-shop">
      <div class="ep-bill">
        <div class="ep-sub">Учебный заказ</div>
        <div class="ep-line">Два изделия <span>100 ₽</span></div>
        <div class="ep-line ep-extra">Упаковка <span>0 ₽</span></div>
        <div class="ep-total">Итого <strong>100 ₽</strong></div>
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
    result: ['Упаковка пока не в заказе', 'Ассистент учитывает, на какой вопрос ответил покупатель. Согласие посмотреть вариант ещё не означает согласия на доплату.']
  }
};
