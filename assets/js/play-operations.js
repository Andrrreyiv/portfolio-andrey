function select(button) {
  for (const option of button.parentElement.children) {
    option.setAttribute('aria-pressed', String(option === button));
  }
}

function stock(root, button, report, reveal) {
  const guard = root.querySelector('.op-guard');
  const item = root.querySelectorAll('.op-row[data-op-row]')[1];
  if (button === guard) {
    const protect = guard.getAttribute('aria-pressed') !== 'true';
    guard.setAttribute('aria-pressed', String(protect));
    item.dataset.opRow = protect ? 'protected' : 'changed';
    item.lastElementChild.textContent = protect ? 'Исключить' : 'Обновить';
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
    report('Обновлять нечего', 'S0002 и строка 301 под защитой. У S0001 цена совпала. В магазине ничего не изменилось.');
  } else if (filter === 'protected') {
    report('Строка 301 исключена', 'Даже если поставщик изменил цену, защищённый товар нужно проверить вручную. S0002 остаётся в списке обновления.');
  } else {
    report('К импорту только S0002', 'У S0001 цена прежняя, строка 301 под защитой. Можно проверить одну правку со 100 до 110 до загрузки файла.');
  }
}

function quote(root, button, report, reveal) {
  select(button);
  const cable = root.querySelector('.op-cable');
  const wire = root.querySelector('.op-wire');
  const tray = root.querySelector('.op-tray');
  const longest = Number(button.dataset.opReel);
  const fits = longest >= Number(wire.dataset.length);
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
  reveal(wire, 1);
  reveal(sum, 2);
  report(fits ? 'В КП обе позиции' : 'В КП только лоток', fits
    ? 'Первая бухта целиком покрывает заказ. В сумму вошли 600 м кабеля и 2 м лотка.'
    : 'В каждой бухте на 140 м меньше, чем нужно. Строку 41 можно вернуть поставщику для подбора замены.');
}

function shift(root, button, report, reveal) {
  const row = button.closest('.op-shift');
  const hours = Number(row.dataset.hours) + (button.hasAttribute('data-op-more') ? 0.5 : -0.5);
  if (hours < 0 || hours > 12) return;
  const duration = n => n.toLocaleString('ru-RU') + ' ч';
  row.dataset.hours = hours;
  row.querySelector('[data-op-more]').disabled = hours === 12;
  row.querySelector('[data-op-less]').disabled = hours === 0;
  row.querySelector('strong').textContent = duration(hours);
  row.querySelector('b').textContent = hours === 8 ? 'По норме' : (hours > 8 ? '+' : '−') + duration(Math.abs(hours - 8));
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
  const title = sum === 24 ? 'Бригада выполнила норму' : sum < 24 ? 'До нормы ещё ' + duration(24 - sum) : 'Сверх нормы ' + duration(sum - 24);
  report(title, less || more
    ? `Всего ${duration(sum)}. В отчёте отдельно видны недоработка (${duration(less)}) и переработка (${duration(more)}).`
    : 'Каждый сотрудник отработал по 8 ч. В отчёте нет отклонений.');
}

function lookup(root, button, report, reveal) {
  const access = root.querySelector('.op-access');
  if (button.hasAttribute('data-op-doc')) {
    access.textContent = button.dataset.opDoc === '0' ? 'Доступ к договору закрыт' : 'Доступ к предложению закрыт';
    access.classList.add('op-denied');
    reveal(button.querySelector('svg'));
    reveal(access);
    report('Файл остался закрыт', 'Имени коллеги достаточно для передачи звонка. Права на его документы у менеджера не появились.');
    return;
  }
  select(button);
  const owner = ['Анна К.', 'Илья М.'][Number(button.dataset.opPhone)];
  const id = root.querySelector('.op-id');
  id.querySelector('strong').textContent = owner || 'Нет подсказки';
  id.querySelector('.op-avatar').textContent = owner ? owner[0] : '?';
  id.querySelector('.op-next').textContent = owner ? 'Контакт уже в базе' : 'Контрольный номер';
  for (const doc of root.querySelectorAll('[data-op-doc]')) doc.disabled = !owner;
  access.textContent = owner ? 'Проверьте доступ к файлам коллеги' : 'Документы недоступны';
  access.classList.remove('op-denied');
  reveal(id);
  if (owner) report('Ответственный найден', 'Передайте звонок коллеге или согласуйте с ним новую сделку. Попробуйте открыть договор.');
  else report('Нужна дополнительная проверка', 'Пустой ответ ещё не означает, что клиент новый. Проверьте права менеджера и актуальность копии базы.');
}

const actions = {inventory: stock, estimate: quote, 'field-report': shift, lookup};

export function init(root, report, motion) {
  const initial = root.firstElementChild.cloneNode(true);
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    const reveal = (node, order = 0) => {
      if (!motion() || !event.detail || !node.animate) return;
      node.getAnimations().forEach(a => a.cancel());
      node.animate([{opacity: 0.35, transform: 'translateY(6px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 220, delay: order * 45, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards'});
    };
    actions[root.dataset.scene](root, button, report, reveal);
  });
  return () => root.replaceChildren(initial.cloneNode(true));
}
