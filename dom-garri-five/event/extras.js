;(() => {
  'use strict';
  const root = document.querySelector('#mg5[data-page="event"]');
  const section = root?.querySelector('#extras');
  if (!section || section.dataset.estimate) return;
  section.dataset.estimate = '1';

  const photographer = 'Фотограф';
  const cake = 'Торт из лавки Хагрида';
  const tesla = 'Шоу ученика Теслы';
  const disco = 'Дискотека с героем';
  const quiz = 'Квиз по Гарри Поттеру';
  const money = new Intl.NumberFormat('ru-RU');
  const rub = amount => money.format(amount) + ' ₽';
  const price = (amount, from) => (from ? 'от ' : '') + rub(amount);
  const priced = value => Number.isSafeInteger(value) && value > 0;

  // Overlaps apply to a particular venue, programme and choice of show.
  function coverage(place, item, show, name) {
    if (item?.occasion !== 'graduation') return '';
    const house = place === 'dynamo' && item.id === 'graduation';
    const museum = place === 'museum' && item.id === 'graduation';
    const maxima = place === 'slytherin' && item.id === 'lumos-maxima';
    if ((house || maxima) && name === disco) return 'Дискотека в программе';
    if ((maxima || (house && show === 'Тесла')) && name === tesla) return 'Шоу в программе';
    if (museum && name === quiz) return 'Квиз в программе';
    if (maxima && name === photographer) return 'Фотограф в программе';
    if ((museum || maxima) && name.startsWith('Фотосессия с ')) return 'В программе есть сова. Вид птицы и доплата по запросу';
    return '';
  }

  // No DOM access here. The on-page bill and the message use these same rows.
  function calculate({place, item, day, guests, show, services}) {
    const rows = [];
    const notes = [];
    const extraGuests = item ? Math.max(0, guests - item.base) : 0;
    const overCapacity = !!item && ((item.capacity && guests > item.capacity) ||
      (extraGuests > 0 && !priced(item.extra)));
    const valid = !!item && priced(item[day]) && Number.isInteger(guests) && guests > 0;
    let total = 0;
    let from = false;
    let partial = false;
    if (!valid) {
      notes.push('Выберите доступную программу и укажите число гостей.');
    } else if (overCapacity) {
      notes.push('В пакет входит до ' + item.base + ' чел. Для вашей группы менеджер проверит вместимость и рассчитает стоимость программы.');
    } else {
      from = !!item.from || extraGuests > 0;
      total = item[day] + extraGuests * (item.extra || 0);
      rows.push({label:'Программа', value:price(total, from)});
      if (extraGuests) {
        rows[0].detail = 'В том числе доплата за детей ' + extraGuests + ' × ' + rub(item.extra);
        notes.push('Менеджер проверит, хватит ли места всем гостям.');
      }
    }

    const chosen = new Set();
    for (const service of services) {
      const {name, rate, quantity, sponge} = service;
      if (chosen.has(name)) continue;
      chosen.add(name);
      const row = {label:name};
      rows.push(row);
      const covered = coverage(place, item, show, name);
      if (covered) {
        const owl = name.startsWith('Фотосессия с ');
        row.value = owl ? 'Уточнить' : 'Входит в пакет';
        if (owl) {
          row.detail = covered;
          partial = true;
        }
        if (name === photographer) row.detail = 'Продолжительность съёмки уточнит менеджер';
        continue;
      }
      const isCake = name === cake;
      const hours = name === photographer;
      const units = isCake || hours ? quantity : 1;
      if (isCake) row.label = sponge ? 'Бисквитный торт' : 'Муссовый торт';
      const min = isCake && sponge ? 2 : 1;
      if (units < min || !Number.isFinite(units) ||
          (hours && !Number.isInteger(units)) || (isCake && !Number.isInteger(units * 10))) {
        row.value = isCake ? 'От ' + min + ' кг' : 'Укажите часы';
        partial = true;
        continue;
      }
      const amount = Math.round(units * rate);
      if (!priced(rate) || !priced(amount) || !Number.isSafeInteger(total + amount)) {
        row.value = 'По запросу';
        partial = true;
        continue;
      }
      if (hours || isCake) row.detail = money.format(units) + (hours ? ' ч' : ' кг') + ' × ' + rub(rate);
      row.value = price(amount, service.from);
      total += amount;
      from = from || service.from;
    }
    if (partial) notes.push('Услуги без цены в сумму не входят. Доплату уточнит менеджер.');
    if (!valid || overCapacity) {
      if (total) rows.push({label:'Только дополнения', value:price(total, from)});
      total = null;
    }
    const caption = total == null ? 'Стоимость праздника' : partial ? 'По известным ценам' : 'Предварительно';
    const sum = total == null ? (valid ? 'по запросу' : 'выберите пакет') : price(total, from);
    const count = chosen.size;
    const details = rows.filter(row => row.label !== 'Программа').map(row =>
      row.label + (row.detail ? ' (' + row.detail + ')' : '') + ' · ' + row.value);
    const request = (count ? '\nДополнения. ' + details.join('. ') + '. ' + caption + ' ' + sum + '.' : '') +
      (partial || overCapacity ? ' ' + notes.filter(note => !note.startsWith('Менеджер проверит')).join(' ') : '');
    return {rows, count, notes, total, from, caption, sum, request};
  }

  const fees = JSON.parse(root.querySelector('#mg-fees').textContent);
  const q = selector => section.querySelector(selector);
  const selected = key => root.querySelector('[data-' + key + '][aria-pressed="true"]')?.dataset[key];
  const inputs = Array.from(section.querySelectorAll('[data-extra11]'));
  const effects = new Map(inputs.map(input => {
    const label = input.closest('label');
    const tag = label.querySelector('em');
    return [input, {label, tag, regular:tag.textContent}];
  }));
  const controls = document.createElement('div');
  controls.className = 'x16-controls';
  q('.x-group').before(controls);
  controls.append(...section.querySelectorAll('.x-group'));
  controls.insertAdjacentHTML('beforeend',
    '<div class="x16-heading"><a href="#x16-bill">Предварительно</a><strong></strong></div>');
  const bill = document.createElement('div');
  bill.id = 'x16-bill';
  bill.tabIndex = -1;
  bill.innerHTML = '<dl></dl><div class="x16-notes"></div>';
  q('.x-order').before(bill);
  const compact = document.createElement('div');
  compact.className = 'x16-compact';
  compact.hidden = true;
  root.querySelector('#mg-pick [data-request]').before(compact);
  const picked = q('.x-picked');
  picked.setAttribute('aria-atomic', 'true');
  const current = document.createElement('a');
  current.href = '#x16-bill';
  current.className = 'x16-current';
  current.setAttribute('aria-label', 'Посмотреть расчёт');

  function addFields(name, html) {
    const input = inputs.find(el => el.value === name);
    const fields = document.createElement('div');
    fields.className = 'x16-fields';
    fields.hidden = true;
    fields.innerHTML = html;
    effects.get(input).label.after(fields);
    effects.get(input).fields = fields;
    return fields.querySelector('input');
  }
  const hours = addFields(photographer,
    '<label>Часов съёмки<input type="number" min="1" step="1" value="1" inputmode="numeric" required></label>');
  const weight = addFields(cake,
    '<label>Вид торта<select><option value="mousse">Муссовый</option><option value="sponge">Бисквитный</option></select></label>' +
    '<label>Вес, кг<input type="number" min="1" step="0.1" value="1" inputmode="decimal" required aria-describedby="x16-min"></label>' +
    '<span id="x16-min"></span>');
  const flavor = q('.x16-fields select');
  const amount = field => field.validity.valid ? field.valueAsNumber : null;
  const tarif = input => Number(input.value === cake && flavor.value === 'sponge' ? input.dataset.sponge : input.dataset.rate);

  function snapshot() {
    const place = selected('spot');
    const item = fees[place]?.find(row => row.id === selected('pkg') && row.occasion === selected('occasion'));
    const guests = amount(root.querySelector('#mg-count'));
    const show = root.querySelector('#mg-show')?.value;
    const services = inputs.filter(input => input.checked).map(input => ({
      name:input.value, rate:tarif(input), from:input.dataset.from === 'true',
      quantity:amount(input.value === cake ? weight : hours), sponge:flavor.value === 'sponge'
    }));
    return {place, item, day:selected('day'), guests, show, services};
  }
  function setText(el, text) {
    if (el.textContent !== text) el.textContent = text;
  }
  function render() {
    const state = snapshot();
    const result = calculate(state);
    for (const [input, {tag, regular, fields}] of effects) {
      const included = coverage(state.place, state.item, state.show, input.value);
      const rate = tarif(input);
      const text = input.value === cake && priced(rate) ? price(rate, true) + '/кг' : regular;
      setText(tag, included || text);
      tag.classList.toggle('x16-included', !!included);
      if (fields) fields.hidden = !input.checked || !!included;
    }
    setText(q('#x16-min'), 'Минимальный вес ' + weight.min + ' кг');
    setText(q('.x16-heading a'), result.caption + ' ↓');
    setText(q('.x16-heading strong'), result.sum);
    const short = result.caption + ' ' + result.sum;
    setText(current, short + ' ↓');
    // sync() watches #mg-pick. Only change the compact summary when necessary.
    compact.hidden = !result.count;
    setText(compact, result.count ? short : '');
    const pickedText = result.count ? 'Выбрано услуг ' + result.count : 'Без дополнений';
    picked.replaceChildren(pickedText);
    const live = document.createElement('span');
    live.className = 'x16-sr';
    live.textContent = '. ' + short;
    picked.append(live);
    const list = bill.querySelector('dl');
    list.replaceChildren();
    for (const row of result.rows) {
      const pair = document.createElement('div');
      pair.innerHTML = '<dt></dt><dd></dd>';
      pair.firstChild.textContent = row.label;
      pair.lastChild.textContent = row.value;
      if (row.detail) {
        const detail = document.createElement('small');
        detail.textContent = row.detail;
        pair.firstChild.append(detail);
      }
      list.append(pair);
    }
    setText(q('.x16-notes'), result.notes.join(' '));
  }
  function normalize(field) {
    if (!field.validity.valid) {
      const value = Number(field.value) || 0;
      const factor = field === weight ? 10 : 1;
      field.value = Math.max(Number(field.min), Math.round(value * factor) / factor);
    }
    render();
  }
  flavor.addEventListener('change', () => {
    weight.min = flavor.value === 'sponge' ? '2' : '1';
    normalize(weight);
  });
  for (const field of [hours, weight]) {
    field.addEventListener('input', render);
    field.addEventListener('change', () => normalize(field));
    field.addEventListener('blur', () => normalize(field));
  }
  root.addEventListener('change', event => {
    if (event.target.id === 'mg-show') render();
    const active = effects.get(event.target);
    if (active && event.target.checked) (active.fields || active.label).after(current);
    else if (active) current.remove();
  });
  q('.x-reset').addEventListener('click', () => {
    current.remove();
    flavor.value = 'mousse';
    hours.value = weight.value = weight.min = '1';
  });
  window.MGExtras = {calculate, render, request:() => calculate(snapshot()).request};
})();
