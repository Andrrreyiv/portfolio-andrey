const get = (el, sel) => el.querySelector(sel);
const all = (el, sel) => [...el.querySelectorAll(sel)];
function mark(el, attr, value) {
  for (const b of all(el, '['+attr+']')) b.setAttribute('aria-pressed', String(b.getAttribute(attr) === value));
}
function numeric(field, max) {
  const clean = field.value.replace(/\D/g,'').slice(0, max);
  if (clean !== field.value) field.value = clean;
  return clean;
}

function kit(el, report, animate) {
  const input = get(el, '[data-kit-number]');
  let size = 'M';
  function draw() {
    const number = numeric(input, 2);
    const sold = el.dataset.fabric === 'violet';
    all(el,'[data-print]').forEach(label => {
      if (number !== label.textContent) {
        label.textContent = number;
        animate(label, 'scale(.78)');
      }
    });
    mark(el, 'data-kit-color', el.dataset.fabric);
    mark(el, 'data-kit-size', sold ? '' : size);
    for (const b of all(el,'[data-kit-size]')) b.disabled = sold;
    get(el, '[data-kit-info]').textContent = sold ? 'Все размеры закончились' : 'В примере доступны S, M и L';
    if (sold) return report('Фиолетовая форма распродана', 'Выбрать размер нельзя. Верните синий цвет, чтобы продолжить с тем же номером и размером.');
    report('Синяя форма · '+(number ? '№ '+number : 'без номера')+' · '+size,
      number ? 'Номер на спине и шортах совпадает. Покупатель может проверить комплект до оформления заказа.' : 'Нанесение убрано сразу с обеих вещей. Введите новый номер для всего комплекта.');
  }
  input.addEventListener('input', draw);
  for (const b of all(el, '[data-kit-color],[data-kit-size]')) b.onclick = () => {
    if (b.dataset.kitColor) el.dataset.fabric = b.dataset.kitColor;
    else size = b.dataset.kitSize;
    animate(get(el, '.pd-uniform'), 'translateY(-5px) scale(.96)');
    draw();
  };
}

function room(el, report) {
  const walls = all(el, '[data-wall]');
  for (const wall of walls) {
    const name = get(wall,'strong');
    const describe = () => {
      const next = wall.dataset.alt === 'true' ? wall.dataset.wood : wall.dataset.other;
      wall.setAttribute('aria-label', get(wall,'.pd-side').textContent+' сейчас '+name.textContent+'. Заменить на '+next.toLowerCase());
    };
    describe();
    wall.onclick = () => {
      const alt = wall.dataset.alt !== 'true';
      wall.dataset.alt = String(alt);
      name.textContent = alt ? wall.dataset.other : wall.dataset.wood;
      describe();
      const names = walls.map((b,i) => i ? get(b,'strong').textContent.toLowerCase() : get(b,'strong').textContent);
      report(names.join(', '), 'Меняется только одна панель. Соседние покрытия, свет и мебель остаются на месте, поэтому проще сравнить фактуры.');
    };
  }
}

function party(el, report, animate) {
  const base = Number(el.dataset.base), extra = Number(el.dataset.extra);
  const rub = n => n.toLocaleString('ru-RU')+' ₽';
  const candles = all(el,'.pd-candles i');
  let n = base, day = 'weekday';
  function draw() {
    const add = Math.max(0, n-base), fee = +el.dataset[day];
    const total = (add ? 'от ' : '') + rub(fee + add * extra);
    mark(el,'data-event-day',day);
    get(el,'[data-event-count]').textContent = n;
    get(el,'[data-event-add="-1"]').disabled = n <= 1;
    get(el,'[data-event-add="1"]').disabled = n >= candles.length;
    candles.forEach((c,i) => {
      const start = c.hidden && i < n;
      c.hidden = i >= n;
      if (start) animate(c, 'translateY(12px) scaleY(.5)');
    });
    const output = get(el,'.pd-total');
    if (output.textContent !== total) {
      output.textContent = total;
      animate(output, 'translateY(8px)');
    }
    get(el,'[data-event-cost]').textContent = add ? rub(fee)+' + '+add+' × '+rub(extra) : 'Пакет до '+base+' детей';
    report((day === 'weekday' ? 'Будни' : 'Выходные')+' · '+total, add ?
      'Доплата за дополнительных участников составит '+rub(add*extra)+'. Менеджер подтвердит дату и вместимость площадки.' :
      'Доплаты за детей нет. Взрослые участвуют бесплатно, их количество нужно согласовать с менеджером.');
  }
  for (const b of all(el,'[data-event-day],[data-event-add]')) b.onclick = () => {
    if (b.dataset.eventDay) day = b.dataset.eventDay;
    else n += Number(b.dataset.eventAdd);
    draw();
  };
}

function factory(el, report, animate) {
  // Собственные снимки из sheymarket-landing, без кадрирования из скриншотов.
  const clothes = [["sport-suit.webp","Спортивные костюмы"],["pants.webp","Брюки"],["joggers.webp","Джоггеры"],["shorts.webp","Шорты"],["telnyashka.webp","Тельняшки"],["leggings.webp","Лосины"],["sweatshirt.webp","Свитшоты"],["hoodie.webp","Худи"],["dress.webp","Платья"],["tank.webp","Майки"],["tunic.webp","Туники"],["robe.webp","Халаты"]];
  const parts = [["tesma.jpg","Тесьма"],["rezinka.jpg","Резинка"],["thermolabel.jpg","Термоэтикетка"]];
  const sample = get(el,'.pd-sample'), cards = all(el,'.pd-sample img');
  const input = get(el,'[data-sew-qty]');
  let hardware = false, i = 0;
  function show(brief = false, direction = 0) {
    const qty = Number(numeric(input,6));
    const list = hardware ? parts : clothes;
    const name = list[i][1];
    const title = hardware ? 'Фурнитура оптом' : 'Пошив одежды';
    mark(el,'data-sew', hardware ? 'parts' : 'clothes');
    cards.forEach((card, j) => {
      const file = list[(i+j-1+list.length)%list.length][0];
      const url = '../../assets/img/sewing/' + file;
      if (card.getAttribute('src') !== url) card.setAttribute('src',url);
    });
    get(sample,'strong').textContent = name;
    get(sample,'small').textContent = (i+1)+' / '+list.length;
    if (direction) animate(cards[1], 'translateX('+direction*32+'px) rotate('+direction*4+'deg) scale(.92)');
    const meters = hardware && i!==2;
    get(el,'[data-sew-count]').textContent = meters ? 'Длина, м' : 'Партия, шт.';
    if (!qty) {
      report('Укажите объём партии', 'Для расчёта введите целое число больше нуля.');
      if (brief) input.focus();
      return;
    }
    const count = qty.toLocaleString('ru-RU');
    const order = name+', '+count+(meters ? ' м.' : ' шт.');
    if (brief) report('Черновик запроса', order+' Подскажите, пожалуйста, '+(hardware ? 'оптовую цену, наличие и срок отгрузки.' : 'стоимость пошива партии и срок подготовки образца.'));
    else report(title, order+' '+(hardware ? 'Для закупки стоит уточнить наличие и оптовую цену.' : 'Для пошива стоит уточнить сроки изготовления образца.'));
  }
  for (const b of all(el,'[data-sew]')) b.onclick = () => {
    hardware = b.dataset.sew === 'parts';
    i = 0;
    show(false,1);
  };
  function step(d) {
    const n = hardware ? parts.length : clothes.length;
    i = (i+d+n)%n;
    show(false, d);
  }
  let start;
  sample.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    start = [e.clientX,e.clientY];
    sample.setPointerCapture(e.pointerId);
  });
  sample.addEventListener('pointerup', e => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX-start[0], dy = e.clientY-start[1];
    if (Math.abs(dx) > Math.max(30, Math.abs(dy)*1.5)) step(dx>0?-1:1);
    start = null;
  });
  sample.addEventListener('pointercancel', () => {start=null;});
  get(el,'[data-sew-next]').onclick = () => step(1);
  get(el,'[data-sew-prev]').onclick = () => step(-1);
  input.oninput = () => show();
  get(el,'[data-sew-brief]').onclick = () => show(true);
}

const editors = { jetron: kit, stenarium: room, 'visitor-guide': party, sheymarket: factory };
export function init(root, report, motion) {
  const fresh = get(root,'.pd').cloneNode(true);
  function animate(el, transform) {
    if (!motion()) return;
    el.animate?.([{ opacity:.42, transform },{ opacity:1, transform:'none' }], { duration:340, easing:'cubic-bezier(.23,1,.32,1)' });
  }
  function bind() {
    editors[root.dataset.scene](get(root,'.pd'), report, animate);
  }
  bind();
  return () => {
    root.replaceChildren(fresh.cloneNode(true));
    bind();
  };
}
