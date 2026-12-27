function select(button) {
  for (const option of button.parentElement.children) {
    option.setAttribute('aria-pressed', String(option === button));
  }
}

function stock(root, button, report, reveal) {
  const guard = root.querySelector('.op-guard');
  const item = root.querySelector('[data-op-sku="S0002"]');
  if (button === guard) {
    const protect = guard.getAttribute('aria-pressed') !== 'true';
    guard.setAttribute('aria-pressed', String(protect));
    item.dataset.opRow = protect ? 'protected' : 'changed';
    item.lastElementChild.textContent = protect ? 'Исключить' : 'Обновить';
    const preview = root.querySelector('[data-op-price]');
    preview.textContent = item.children[protect ? 1 : 2].textContent;
    reveal(preview);
  } else select(button);

  const filter = root.querySelector('[data-op-filter][aria-pressed=true]').dataset.opFilter;
  const rows = [...root.querySelectorAll('[data-op-row]')];
  let visible = 0;
  for (const row of rows) {
    row.hidden = filter !== 'all' && row.dataset.opRow !== filter;
    if (!row.hidden) reveal(row, visible++);
  }
  root.querySelector('.op-empty').hidden = !!visible;
  const ready = rows.filter(row => row.dataset.opRow === 'changed').length;
  root.querySelector('.op-ready').textContent = ready;
  root.querySelector('.op-locked').textContent = rows.filter(row => row.dataset.opRow === 'protected').length;
  if (!ready) {
    report('Цена S0002 останется 100', 'Обе правки под защитой. Снимите защиту с S0002, чтобы вернуть новую цену 110 в список к импорту.');
  } else if (filter === 'protected') {
    report('Строка 301 исключена', 'Даже если поставщик изменил цену, защищённый товар нужно проверить вручную. S0002 остаётся в списке обновления.');
  } else {
    report('К импорту только S0002', 'Цена вырастет со 100 до 110. У S0001 цена прежняя, строка 301 под защитой. В магазине пока ничего не изменилось.');
  }
}

function quote(root, button, report, reveal) {
  select(button);
  const cable = root.querySelector('.op-cable');
  const wire = root.querySelector('.op-wire');
  const tray = root.querySelector('.op-tray');
  const longest = Number(button.dataset.opReel);
  const shortage = Number(wire.dataset.length) - longest;
  const fits = shortage <= 0;
  const check = root.querySelector('.op-check');
  check.querySelector('strong').textContent = fits ? '600 м без стыков' : `Не хватает ${shortage} м на одной бухте`;
  check.querySelector('span').textContent = fits
    ? 'Строка 41 вошла в предложение.'
    : 'Есть ли другая бухта КБ-102 от 600 м?';
  check.dataset.fit = String(fits);
  const price = item => Number(item.dataset.length) * Number(item.dataset.cost);
  const money = value => value.toLocaleString('ru-RU') + ' ₽';
  const sum = root.querySelector('.op-total strong');
  cable.style.setProperty('--op-length', (100 * longest / 920) + '%');
  cable.children[0].textContent = longest + ' м';
  cable.children[1].textContent = 920 - longest + ' м';
  cable.dataset.fit = String(fits);
  wire.dataset.fit = String(fits);
  wire.lastElementChild.textContent = fits ? money(price(wire)) : 'Вне КП';
  sum.textContent = money(price(tray) + (fits ? price(wire) : 0));
  reveal(cable.firstElementChild);
  reveal(check);
  reveal(wire, 1);
  reveal(sum, 2);
  report(fits ? 'В КП обе позиции' : 'В КП только лоток', fits
    ? `Кабель добавил к сумме ${money(price(wire))}. Вторая бухта для заказа не нужна.`
    : `Кабель на ${money(price(wire))} пока не вошёл в расчёт. Попросите поставщика подобрать замену для строки 41.`);
}

const duration = n => n.toLocaleString('ru-RU') + ' ч';
const deviation = n => n === 8 ? 'По норме' : (n > 8 ? '+' : '−') + duration(Math.abs(n - 8));

function shift(root, button, report, reveal) {
  const row = button.closest('.op-shift');
  const hours = Number(row.dataset.hours) + (button.hasAttribute('data-op-more') ? 0.5 : -0.5);
  if (hours < 0 || hours > 12) return;
  row.dataset.hours = hours;
  row.querySelector('[data-op-more]').disabled = hours === 12;
  row.querySelector('[data-op-less]').disabled = hours === 0;
  row.querySelector('strong').textContent = duration(hours);
  row.querySelector('b').textContent = deviation(hours);
  row.querySelector('.op-track i').style.transform = `scaleX(${hours / 12})`;
  const crew = [...root.querySelectorAll('.op-shift')].map(r => Number(r.dataset.hours));
  const sum = crew.reduce((a, b) => a + b, 0);
  const less = crew.reduce((a, b) => a + Math.max(0, 8 - b), 0);
  const more = crew.reduce((a, b) => a + Math.max(0, b - 8), 0);
  root.querySelectorAll('.op-metrics b').forEach((el, i) => {
    const value = duration([sum, less, more][i]);
    if (value !== el.textContent) {
      el.textContent = value;
      reveal(el, i);
    }
  });
  const changes = root.querySelector('[data-op-deviations]');
  changes.textContent = crew.map((n, i) => n === 8 ? '' : `№ ${i + 1} ${deviation(n)}`).filter(Boolean).join(' · ') || 'Все отработали по норме';
  reveal(changes);
  const title = sum === 24 ? 'За смену ровно 24 ч' : sum < 24 ? 'До нормы ещё ' + duration(24 - sum) : 'Сверх нормы ' + duration(sum - 24);
  report(title, less || more
    ? `Бригада отработала ${duration(sum)}. В черновике отдельно видны недоработка (${duration(less)}) и переработка (${duration(more)}).`
    : 'Каждый сотрудник отработал по 8 ч. В отчёте нет отклонений.');
}

function lookup(root, button, report, reveal, checked) {
  const access = root.querySelector('.op-access');
  const docs = root.querySelectorAll('[data-op-doc]');
  if (button.hasAttribute('data-op-doc')) {
    const phone = root.querySelector('[data-op-phone][aria-pressed=true]');
    checked.add(phone.dataset.opPhone + '/' + button.dataset.opDoc);
    const count = root.querySelector('[data-op-count]');
    count.textContent = checked.size + ' из 4';
    button.classList.add('op-denied');
    button.setAttribute('aria-label', button.textContent.trim() + ', доступ закрыт');
    access.textContent = button.dataset.opDoc === '0' ? 'Доступ к договору закрыт' : 'Доступ к предложению закрыт';
    access.classList.add('op-denied');
    reveal(button.querySelector('svg'));
    reveal(access);
    report('Файл остался закрыт', checked.size === 4
      ? 'Менеджер нашёл обоих коллег по телефону. Ни один из четырёх документов ему не открылся.'
      : 'Менеджер знает, кому передать звонок. Проверьте другой документ или смените номер.');
    return;
  }
  select(button);
  const owner = ['Анна К.', 'Илья М.'][Number(button.dataset.opPhone)];
  const id = root.querySelector('.op-id');
  id.querySelector('strong').textContent = owner || 'Нет подсказки';
  id.querySelector('.op-avatar').textContent = owner ? owner[0] : '?';
  id.querySelector('.op-next').textContent = owner ? 'Передайте звонок коллеге' : 'Проверьте права и базу';
  let denied = 0;
  for (const doc of docs) {
    doc.disabled = !owner;
    const seen = checked.has(button.dataset.opPhone + '/' + doc.dataset.opDoc);
    doc.classList.toggle('op-denied', seen);
    if (seen) denied++;
    doc.setAttribute('aria-label', doc.textContent.trim() + (seen ? ', доступ закрыт' : ''));
  }
  access.textContent = !owner ? 'Пустой ответ не исключает дубль' : denied === 2 ? 'Оба документа закрыты' : 'Проверьте доступ к файлам коллеги';
  access.classList.remove('op-denied');
  reveal(id);
  if (owner) report('Ответственный найден', denied === 2
    ? 'Документы коллеги остались закрыты. С ним можно согласовать повторное обращение до создания новой сделки.'
    : 'Вторую сделку можно пока не создавать. Согласуйте обращение с коллегой и проверьте доступ к его документам.');
  else report('Нужна дополнительная проверка', 'Пустой ответ ещё не означает, что клиент новый. Проверьте права менеджера и актуальность копии базы.');
}

const actions = {inventory: stock, estimate: quote, 'field-report': shift, lookup};

export function init(root, report, motion) {
  const initial = root.firstElementChild.cloneNode(true);
  const checked = new Set();
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const reveal = (node, order = 0) => {
      if (!motion() || !event.detail || !node.animate) return;
      node.getAnimations().forEach(a => a.cancel());
      node.animate([{opacity: 0.35, transform: 'translateY(6px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 220, delay: order * 45, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards'});
    };
    actions[root.dataset.scene](root, button, report, reveal, checked);
  });
  return () => {
    checked.clear();
    root.replaceChildren(initial.cloneNode(true));
  };
}
