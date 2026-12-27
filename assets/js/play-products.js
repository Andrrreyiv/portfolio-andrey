const get = (el, sel) => el.querySelector(sel);
const all = (el, sel) => [...el.querySelectorAll(sel)];
const rub = n => n.toLocaleString('ru-RU')+' ₽';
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
  const field = get(el, '[data-kit-name]');
  const label = get(el, '[data-kit-label]');
  const price = +el.dataset.price, fee = +el.dataset.printFee;
  let size = 'M';
  function draw() {
    const number = numeric(input, 2);
    const name = field.value.trim().toUpperCase();
    label.textContent = name;
    label.removeAttribute('textLength');
    if (name && label.getComputedTextLength() > 137) {
      label.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      label.setAttribute('textLength', '137');
    }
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
    const full = name && number;
    const blank = !name && !number;
    const total = get(el, '[data-kit-total]');
    const spec = get(el, '[data-kit-spec]');
    const bill = get(el, '[data-kit-bill]');
    get(el, '[data-kit-info]').textContent = sold ? 'Все размеры закончились' :
      (blank ? 'Без печати' : 'В печать')+' · Синяя · '+size;
    total.textContent = sold ? '' : full ? rub(price + fee) : blank ? rub(price) : '';
    const back = [name,number].filter(Boolean).join(' ');
    spec.textContent = sold ? 'Заказ недоступен' :
      'Спина · '+(back || 'без печати')+'\nШорты · '+(number || 'без печати');
    bill.textContent = sold ? 'Выберите синий комплект.' : full ? 'Форма '+rub(price)+' + печать '+rub(fee) :
      blank ? 'Только стоимость формы.' : 'Для расчёта полного комплекта '+(name ? 'введите номер.' : 'добавьте надпись.');
    if (sold) return report('Фиолетовая форма распродана', 'Верните синий цвет. Надпись, номер и размер сохранятся.');
    report('Синяя форма · '+(number ? '№ '+number : 'без номера')+' · '+size,
      full ? 'Магазин получит макет, размер и задание на печать вместе с заказом.' :
      blank ? 'Без нанесения в расчёте остаётся только комплект.' : bill.textContent);
  }
  input.addEventListener('input', draw);
  field.addEventListener('input', draw);
  for (const b of all(el, '[data-kit-color],[data-kit-size]')) b.onclick = () => {
    if (b.dataset.kitColor) el.dataset.fabric = b.dataset.kitColor;
    else size = b.dataset.kitSize;
    animate(get(el, '.pd-uniform'), 'translateY(-5px) scale(.96)');
    draw();
  };
}

function room(el, report) {
  const walls = all(el, '[data-wall]');
  const selected = walls.map(w => w.dataset.alt === 'true');
  function show(original = false, initial = false) {
    mark(el, 'data-room-view', original ? 'original' : 'chosen');
    const changes = [];
    const names = walls.map((wall,i) => {
      const {wood, other} = wall.dataset;
      const side = get(wall,'.pd-side').textContent;
      const alt = !original && selected[i];
      const name = alt ? other : wood;
      if (selected[i]) changes.push(side+' · '+wood.toLowerCase()+' → '+other.toLowerCase());
      wall.dataset.alt = String(alt);
      wall.disabled = original;
      get(wall,'strong').textContent = name;
      wall.setAttribute('aria-label', side+' сейчас '+name.toLowerCase()+(original ? '' : '. Заменить на '+(alt ? wood : other).toLowerCase()));
      return i ? name.toLowerCase() : name;
    });
    const diff = changes.length ? changes.join('\n') : 'Все три панели совпадают с исходными.';
    get(el,'[data-room-diff]').textContent = diff;
    if (!initial) report(names.join(', '), original ?
      'Исходная отделка из дерева. Нажмите «Мой выбор», чтобы вернуться к своим панелям.' :
      'Визуализатор запоминает каждую панель. По ссылке менеджер откроет комнату с теми же покрытиями.');
  }
  walls.forEach((wall,i) => wall.onclick = () => {
    selected[i] = !selected[i];
    show();
  });
  for (const b of all(el, '[data-room-view]')) b.onclick = () => show(b.dataset.roomView === 'original');
  show(false, true);
}

function party(el, report, animate) {
  const base = Number(el.dataset.base), extra = Number(el.dataset.extra);
  const candles = all(el,'.pd-candles i');
  let n = base, day = 'weekday';
  function draw() {
    const add = Math.max(0, n-base), fee = +el.dataset[day];
    const amount = key => (add ? 'от ' : '') + rub(+el.dataset[key] + add * extra);
    const total = amount(day);
    for (const b of all(el, '[data-event-day]')) get(b,'b').textContent = amount(b.dataset.eventDay);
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
    get(el,'[data-event-diff]').textContent = 'В будни дешевле на '+rub(el.dataset.weekend-el.dataset.weekday)+'. '+
      (add ? 'Доплата за гостей от '+rub(add*extra)+'.' : n===base ? 'За следующего гостя от '+rub(extra)+'.' : 'Свободных мест в пакете · '+(base-n)+'.');
    report((day === 'weekday' ? 'Будни' : 'Выходные')+' · '+total, add ?
      '«Акцио» на Динамо. Детей в группе · '+n+'. Менеджер подтвердит дату и вместимость площадки.' :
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
  const draft = get(el,'.pd-draft'), text = get(el,'[data-sew-text]'), copy = get(el,'[data-sew-copy]');
  let hardware = false, i = 0;
  function show(brief = false, direction = 0) {
    const qty = Number(numeric(input,6));
    draft.hidden = !brief || !qty;
    text.textContent = '';
    copy.textContent = 'Скопировать';
    input.setAttribute('aria-invalid', String(!qty));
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
    if (brief) {
      const materials = ['тесьмы','резинки','термоэтикеток'];
      text.textContent = hardware
        ? 'Здравствуйте! Нужно '+count+(meters ? ' м ' : ' шт. ')+materials[i]+'. Есть ли такой объём в наличии? Подскажите оптовую цену и срок отгрузки.'
        : 'Здравствуйте! Сколько будет стоить пошив партии из '+count+' шт. по образцу «'+name+'»? Когда сможете подготовить образец?';
      animate(draft, 'translateY(-8px)');
      report('Черновик запроса', 'Фабрика сразу увидит образец и объём партии. Текст можно скопировать.');
    }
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
  copy.onclick = async () => {
    const message = text.textContent;
    try {
      await navigator.clipboard.writeText(message);
      if (text.textContent === message) copy.textContent = 'Скопировано';
    } catch {
      if (text.textContent !== message) return;
      text.focus();
      window.getSelection()?.selectAllChildren(text);
      report('Текст выделен', 'Скопируйте запрос через меню браузера или клавишами Ctrl+C.');
    }
  };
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
