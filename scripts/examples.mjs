// Самостоятельные примеры метода. Здесь нет идентификаторов, запросов и данных клиентов.
const svg = (body, w = 24, h = w) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
const icon = d => svg(`<path d="${d}"/>`);
const arrow = icon('M4 12h16m-7-7 7 7-7 7');
const check = icon('m4 12 5 5L20 6');
const redo = icon('M4 5v6h6M4 11a8 8 0 1 1 1 6');
function heading(symbol, label) {
  return `<div class="trial-label">${icon(symbol)}${label}</div>`;
}
const feedback = `<div class="trial-feedback" role="status" aria-atomic="true"><strong></strong><p></p></div>`;

function sources() {
  const sources = [
    ['Каталог','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
    ['Статья','M5 3h14v18H5zM9 8h6M9 12h6M9 16h3'],
    ['Профиль','M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 1 1 16 0']
  ];
  const paths = [36,108,180].map((y,i) => {
    const d = `M0 108C52 108 44 ${y} 100 ${y}`;
    return `<g class="ref-arm" data-arm="${i}"><path d="${d}" pathLength="1"/><circle cx="97" cy="${y}" r="3" fill="currentColor"/></g>`;
  }).join('');
  return `${heading('M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0m-2 4 6 6','SEO эксперта · Пример')}
    <h2>Найдут ли эксперта?</h2>
    <div class="ref-map">
      <div class="ref-response" aria-hidden="true">
        <b>Ответ ИИ</b>
        <svg viewBox="0 0 136 84" fill="currentColor">
          <path d="M1 4h106v6H1zM1 22h132v6H1zM1 40h29v6H1zM101 40h32v6h-32zM1 58h123v6H1zM1 76h72v6H1z" opacity=".27"/>
          <rect x="36" y="40" width="59" height="6" rx="1" class="ref-mark"/>
        </svg>
        <span>${icon('M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2m3 4a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2')} Источник</span>
      </div>
      <svg class="ref-wires" viewBox="0 0 100 216" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>
      <div role="group" aria-label="Выберите, куда ведёт ссылка в ответе" class="ref-picks">
        ${sources.map(([label,path],i)=>`<button type="button" data-ref="${i}" aria-pressed="${!i}">${icon(path)}${label}</button>`).join('')}
      </div>
    </div>
    <button type="button" class="ref-person" role="switch" aria-checked="false">
      <i aria-hidden="true"></i>В ответе назван эксперт
    </button>
    <div class="ref-verdict" aria-hidden="true"><span>Имя в ответе<b data-mention>Нет</b></span><span>Путь к профилю<b data-profile>Через поиск</b></span></div>
    ${feedback}`;
}

// Пространственная иллюстрация на упаковке связана с тремя разными сигналами магазина.
function parcel() {
  return `<svg class="order-parcel" viewBox="0 0 220 222" aria-hidden="true" fill="none">
    <g class="parcel-floor" stroke="currentColor" stroke-width=".8" opacity=".36">
      ${Array.from({length:6},(_,i)=>`<path d="M${6+i*20} ${155-i*10}l107 55M${7+i*20} ${155+i*10}l107-55"/>`).join('')}
    </g>
    <g class="parcel-case">
      <path d="M35 105 109 68 185 106 110 147Z" fill="var(--night-deep)"/>
      <path class="parcel-flap flap-a" d="M35 105 109 68 83 48 10 84Z" fill="var(--sea)"/>
      <path class="parcel-flap flap-b" d="M109 68 185 106 209 82 133 45Z" fill="var(--ember)"/>
      <g class="parcel-bill">
        <path d="M78 26h66v106H78z" fill="var(--bone)"/>
        <path d="M87 41h18m-18 6h32m-32 13h48m-48 8h48m-48 8h28" stroke="var(--paper-ember)" stroke-width="3"/>
        <path d="M88 89h46" stroke="var(--night)" stroke-dasharray="2 4" stroke-width="11"/>
      </g>
      <path d="M35 105 110 143v58l-75-38Z" fill="var(--metal)"/>
      <path d="M110 143 185 106v58l-75 37Z" fill="var(--ember)"/>
      <path d="M64 120l16 8v22l-16-8Z" fill="var(--bone)" opacity=".86"/>
      <path d="M45 153l14 7m-14-12 21 11" stroke="var(--bone)" stroke-width="2.8"/>
      <path d="M158 156v-12m-5 7 5-7 5 2m5 5v-12m-5 7 5-7 5 2" stroke="var(--night-raised)" stroke-width="2.2"/>
      <path class="parcel-lid" d="M35 105 109 68 185 106 110 143Z" fill="var(--ember-soft)"/>
      <path class="parcel-lid" d="M64 120 138 83l16 8-74 37Z" fill="var(--bone)"/>
    </g>
    <g class="parcel-seal">
      <circle cx="166" cy="72" r="30" fill="var(--paper-ember)" stroke="var(--bone)" stroke-width="3"/>
      <path d="m153 72 9 9 18-19" stroke="var(--bone)" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    </g>
  </svg>`;
}
function checkout() {
  return `${heading('M3 4h3l3 11h10l2-8H7M11 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0m9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0','Учебный заказ · Без отправки')}
    <h2>Покупка попала в Метрику?</h2>
    <div class="order-scene">
      ${parcel()}
      <ol aria-label="События в учебном отчёте">
        ${['Корзина','Оформление','Покупка'].map(label=>`<li><i aria-hidden="true">${check}</i>${label}<span class="trial-sr"></span></li>`).join('')}
      </ol>
    </div>
    <div class="order-ledger" aria-hidden="true"><span>Заказы в магазине <b data-shop>0</b></span><span>Покупки в Метрике <b data-metrika>0</b></span></div>
    <div class="order-actions">
      <button type="button" class="trial-next" data-order="main"><span>Открыть форму</span>${arrow}</button>
      <button type="button" data-order="other">Уйти без покупки</button>
    </div>
    ${feedback}`;
}

function citations() {
  return `${heading('M12 6c-3-2-6-2-10-2v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15','Редактура · Учебный пример')}
    <h2>Чем подтвердить факт?</h2>
    <div class="cite-paper">
      <div class="cite-meta"><b>Проверка фактов</b><span data-count>0 / 2</span></div>
      <div class="cite-line" data-item="0">Кто выступал<sup>?</sup></div>
      <div class="cite-line" data-item="1">Каков итог выступления<sup>?</sup></div>
      <div class="cite-foot"></div>
    </div>
    <div class="cite-controls" role="group" aria-label="Выберите подтверждение выделенного факта">
      <button type="button" data-source-id="1">Справочник<small>Места и баллы без имён</small></button>
      <button type="button" data-source-id="2">Заметка в прессе<small>Список участников</small></button>
    </div>
    <div class="cite-review" hidden>
      <button type="button" class="cite-locate">Найти сноску 1</button>
      <button type="button" class="cite-reset">${redo}Сначала</button>
    </div>
    ${feedback}`;
}

const examples = { visibility:sources, analytics:checkout, editorial:citations };
export const hasExample = slug => Object.hasOwn(examples, slug);
export function renderExample(slug) {
  const render = examples[slug];
  return render ? `<section class="trial trial-${slug}" aria-label="Интерактивный пример" data-example="${slug}" hidden>${render()}</section>` : '';
}
