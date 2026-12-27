import { readFileSync } from 'node:fs';

// Тарифы остаются рядом с калькулятором, в браузер попадают только нужные числа.
const eventPage = readFileSync(new URL('../dom-garri-five/event/index.html', import.meta.url), 'utf8');
const fees = JSON.parse(eventPage.match(/<script id="mg-fees"[^>]*>([\s\S]*?)<\/script>/)[1]);
const { weekday, weekend, base, extra } = fees.dynamo.find(item => item.id === 'accio');
const rub = n => n.toLocaleString('ru-RU') + ' ₽';

const kit = `<div class="pd pd-kit" data-fabric="blue">
  <svg class="pd-uniform" viewBox="0 0 490 275" aria-hidden="true">
    <defs>
      <linearGradient id="pd-fold" x2="100%" y2="10%">
        <stop stop-color="#fff" stop-opacity=".24"/><stop offset=".18" stop-color="#071633" stop-opacity=".17"/>
        <stop offset=".24" stop-color="#071633" stop-opacity=".48"/><stop offset=".29" stop-color="#fff" stop-opacity=".08"/>
        <stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#071633" stop-opacity=".38"/>
        <stop offset=".88" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#071633" stop-opacity=".3"/>
      </linearGradient>
      <pattern id="pd-weave" width="4" height="4" patternUnits="userSpaceOnUse">
        <path d="M1 0v2m2 0v2" stroke="white" opacity=".16"/>
      </pattern>
      <path id="pd-shirt" d="M117 11L67 27Q53 31 44 49L9 111l51 26 17-28-7 143Q150 265 230 252l-7-143 17 28 51-26-35-62q-9-18-23-22L183 11Q150 26 117 11Z"/>
      <path id="pd-shorts" d="M310 101Q387 109 464 101L479 238 401 247 387 191 373 247 295 238Z"/>
      <g id="pd-pair"><use href="#pd-shirt"/><use href="#pd-shorts"/></g>
    </defs>
    <use href="#pd-pair" fill="currentColor"/>
    <use href="#pd-pair" fill="url(#pd-weave)"/>
    <path d="M117 11Q150 26 183 11L193 14Q150 63 107 14ZM9 111l51 26 6-10-51-26ZM291 111l-51 26-6-10 51-26Z" fill="#e2f2ff"/>
    <path d="M63 31Q80 52 77 109M237 31Q220 52 223 109M70 239Q150 253 230 239M307 118Q387 126 467 118M296 226l80 9M478 226l-80 9" stroke="#badfff" stroke-width="4" fill="none"/>
    <path d="M69 30Q95 45 77 130L75 216Q107 78 69 30M231 30Q205 45 223 130L225 216Q193 78 231 30M311 105l14 3-13 128-17-2M463 105l-14 3 13 128 17-2" fill="#071633" opacity=".42"/>
    <g fill="#fff" text-anchor="middle" font-weight="700">
      <text x="150" y="85" font-size="24" letter-spacing="2">JETRON</text>
      <text x="150" y="183" font-size="106" data-print>27</text>
      <text x="430" y="210" font-size="37" data-print>27</text>
    </g>
    <use href="#pd-pair" fill="url(#pd-fold)"/>
    <path d="M375 121q-17 6-7 12t19-12q10 18 19 12t-8-12m-11 0-7 27m7-27 4 22" stroke="#fff" stroke-width="2.4" fill="none"/>
  </svg>
  <div class="pd-row">
    <label class="pd-field">Номер <input type="text" inputmode="numeric" maxlength="2" value="27" data-kit-number autocomplete="off"></label>
    <div class="pd-group" role="group" aria-label="Размер">
      ${['S','M','L'].map(s=>`<button type="button" data-kit-size="${s}" aria-pressed="${s==='M'}">${s}</button>`).join('')}
    </div>
  </div>
  <div class="pd-group" role="group" aria-label="Расцветка формы">
    <button type="button" data-kit-color="blue" aria-pressed="true">Синяя</button>
    <button type="button" data-kit-color="violet" aria-pressed="false">Фиолетовая</button>
  </div>
  <span class="pd-note" data-kit-info>В примере доступны S, M и L</span>
</div>`;

// Два кадра 960 × 466 с одинаковой геометрией. Каждая кнопка показывает 194 px комнаты.
function wall(i, side, wood, alternative) {
  const alt = i === 1;
  return `<button type="button" data-wall="${i}" data-wood="${wood}" data-other="${alternative}" data-alt="${alt}">
    <span class="pd-pane" aria-hidden="true">
      <svg viewBox="${12+i*194} 0 194 328">
        <image href="../../assets/img/room-wood-960.webp" width="960" height="466"/>
      </svg>
      <svg class="pd-inlay" viewBox="${12+i*194} 0 194 328">
        <image href="../../assets/img/room-stone-960.webp" width="960" height="466"/>
      </svg>
      <span class="pd-swap">↻</span>
    </span>
    <span class="pd-side">${side}</span>
    <strong>${alt ? alternative : wood}</strong>
  </button>`;
}

const room = `<div class="pd pd-room" role="group" aria-label="Нажмите на панель, чтобы сменить покрытие">
  ${wall(0, 'Слева', 'Белёный дуб', 'Орех')}
  ${wall(1, 'По центру', 'Дуб', 'Мрамор')}
  ${wall(2, 'Справа', 'Дуб', 'Камень')}
</div>`;

const party = `<div class="pd pd-event" data-weekday="${weekday}" data-weekend="${weekend}" data-base="${base}" data-extra="${extra}">
  <div class="pd-ticket">
    <span>«Акцио» · Динамо · 2 часа</span>
    <div class="pd-candles" aria-hidden="true">${Array.from({ length: 60 }, (_,i) => `<i${i >= base ? ' hidden' : ''}></i>`).join('')}</div>
    <div class="pd-total">${rub(weekday)}</div>
    <span data-event-cost>Пакет до ${base} детей</span>
  </div>
  <div class="pd-group" role="group" aria-label="День праздника">
    <button type="button" data-event-day="weekday" aria-pressed="true">Будни</button>
    <button type="button" data-event-day="weekend" aria-pressed="false">Выходные</button>
  </div>
  <div class="pd-row">
    <span>Детей</span>
    <div class="pd-group">
      <button type="button" data-event-add="-1" aria-label="Убрать одного ребёнка">−</button>
      <strong data-event-count>${base}</strong>
      <button type="button" data-event-add="1" aria-label="Добавить одного ребёнка">+</button>
    </div>
  </div>
  <span class="pd-note">В пакет входит до ${base} детей. За каждого следующего ещё ${rub(extra)}.</span>
</div>`;

const factory = `<div class="pd pd-sew">
  <div class="pd-group" role="group" aria-label="Направление">
    <button type="button" data-sew="clothes" aria-pressed="true">Пошив</button>
    <button type="button" data-sew="parts" aria-pressed="false">Фурнитура</button>
  </div>
  <div class="pd-shelf">
    <button type="button" data-sew-prev aria-label="Предыдущий образец">←</button>
    <div class="pd-sample">
      <div class="pd-stack" aria-hidden="true">
        <img src="../../assets/img/sewing/robe.webp" width="160" height="210" alt="" loading="lazy">
        <img src="../../assets/img/sewing/sport-suit.webp" width="160" height="210" alt="" loading="lazy">
        <img src="../../assets/img/sewing/pants.webp" width="160" height="210" alt="" loading="lazy">
      </div>
      <strong>Спортивные костюмы</strong><small>1 / 12</small>
    </div>
    <button type="button" data-sew-next aria-label="Следующий образец">→</button>
  </div>
  <label class="pd-field"><span data-sew-count>Партия, шт.</span><input type="text" maxlength="6" inputmode="numeric" autocomplete="off" data-sew-qty value="100"></label>
  <button type="button" data-sew-brief>Составить запрос</button>
</div>`;

export const demos = {
  jetron: {
    title: 'Один номер на весь комплект',
    prompt: 'Введите номер игрока, выберите размер и смените цвет. Остатки в примере условные.',
    html: kit,
    result: ['Синяя форма · № 27 · M', 'Номер на спине и шортах совпадает. Покупатель может проверить комплект до оформления заказа.']
  },
  stenarium: {
    title: 'Три панели в одной комнате',
    prompt: 'Нажимайте на участки стены. У каждого два покрытия. Чтобы вернуть прежний вариант, нажмите ещё раз.',
    html: room,
    result: ['Белёный дуб, мрамор, дуб', 'Поменяйте центральную панель и сравните, как светлая мебель выглядит на фоне дерева и мрамора.']
  },
  'visitor-guide': {
    title: 'Сколько стоит праздник?',
    prompt: 'Выберите день и добавьте гостей на квест «Акцио». Посмотрите, когда появится доплата.',
    html: party,
    result: [`Будни · ${rub(weekday)}`, `В пакет входят квест с актёром и помощь аниматора. Для группы до ${base} детей цена одна.`]
  },
  sheymarket: {
    title: 'От образца к расчёту партии',
    prompt: 'Переключайтесь между пошивом и фурнитурой. Укажите образец и объём партии. Сайт покажет, что указать в запросе на расчёт. Отправки нет.',
    html: factory,
    result: ['Пошив одежды', 'В фотокаталоге покупатель находит похожую модель, а в запросе указывает, сколько изделий нужно сшить.']
  }
};
