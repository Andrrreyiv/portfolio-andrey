/* Keep the original program buttons, their listeners and their current prices. */
;(() => {
  const root = document.querySelector('#mg5[data-page="event"]');
  const list = root?.querySelector('#mg-pick .mg-choices');
  const recap = root?.querySelector('.mg-recap');
  if (!list || !recap || list.querySelector('.dg-pair')) return;

  const fees = JSON.parse(root.querySelector('#mg-fees').textContent);
  const count = root.querySelector('#mg-count');
  const money = n => n.toLocaleString('ru-RU') + '\u00a0₽';
  const pairs = [];
  const text = (node, value) => {
    if (node.textContent !== value) node.textContent = value;
  };

  function pair(venue, first, second) {
    const ids = [first, second];
    const plans = ids.map(id => fees[venue].find(plan => plan.id === id));
    const buttons = ids.map(id => list.querySelector('[data-venue="' + venue + '"][data-pkg="' + id + '"]'));
    if (!buttons.every(Boolean) || !plans.every(Boolean)) return;

    const [short, long] = plans;
    const graduation = short.occasion === 'graduation';
    const sorting = first === 'leviosa';
    const table = document.createElement('table');
    table.className = 'dg-pair';
    table.dataset.pair = first;
    table.hidden = true;
    const caption = table.createCaption();
    const common = document.createElement('span');
    common.textContent = sorting ? 'Распределение по факультетам без квеста' :
      graduation ? 'Квест с персонажем, мантии, палочки и подарки' : 'Квест с актёром и помощь аниматора';
    const limit = document.createElement('span');
    limit.className = 'dg-limit';
    limit.textContent = 'до\u00a0' + short.base + (graduation ? '\u00a0человек' : '\u00a0детей');
    caption.append(common, limit);

    const header = table.createTHead().insertRow();
    const body = table.createTBody();
    const details = body.insertRow();
    const extras = body.insertRow();
    extras.className = 'dg-surcharge';
    const actions = body.insertRow();
    actions.className = 'dg-actions';
    const foot = table.createTFoot().insertRow().insertCell();
    foot.colSpan = 2;
    const difference = document.createElement('div');
    difference.className = 'dg-difference';
    const why = document.createElement('span');
    const delta = document.createElement('b');
    difference.append(why, delta);
    foot.append(difference);

    buttons[0].before(table);
    const columns = buttons.map((button, i) => {
      const plan = plans[i];
      const title = document.createElement('th');
      title.scope = 'col';
      const time = document.createElement('span');
      time.textContent = plan.minutes / 60 + '\u00a0часа';
      title.append(plan.title.replace(' +', '\u00a0+'), time);
      header.append(title);
      const detail = details.insertCell();
      detail.textContent = sorting ? (i ? 'Начало по согласованию' : 'Начало в 12:00') :
        (i ? 'С мастер-классом' : 'Без мастер-класса');
      const extra = extras.insertCell();
      const action = actions.insertCell();
      const label = document.createElement('span');
      label.className = 'dg-choice-label';
      button.type = 'button';
      button.append(label);
      action.append(button);
      return { button, plan, label, extra };
    });

    pairs.push(() => {
      const hidden = buttons.some(b => b.hidden);
      if (hidden !== table.hidden) table.hidden = hidden;
      if (table.hidden) return;
      const weekend = root.querySelector('[data-day=weekend]').getAttribute('aria-pressed') === 'true';
      if (sorting) text(details.cells[1], weekend ? 'Начало в 12:00' : 'Начало по согласованию');
      const over = Math.max(0, count.valueAsNumber - short.base);
      extras.hidden = graduation || !over;
      columns.forEach(({button, plan, label, extra}) => {
        if (!extras.hidden) text(extra, '+ ' + over + ' × ' + money(plan.extra));
        const active = button.getAttribute('aria-pressed') === 'true';
        text(label, active ? 'Выбрано' : 'Выбрать');
        const price = button.querySelector('b').textContent;
        const name = label.textContent + ' «' + plan.title + '», ' + plan.minutes / 60 + ' часа, ' + price;
        if (button.getAttribute('aria-label') !== name) button.setAttribute('aria-label', name);
      });
      const [a, b] = buttons.map(button => button.dataset.amount);
      const known = !!a && !!b;
      const estimate = short.from || long.from || over > 0;
      text(why, !known ? 'Для вашей группы нужен отдельный расчёт.' :
        estimate ? 'Разница начальных цен' : sorting ? 'Ещё час праздника' : 'Ещё час и мастер-класс');
      delta.hidden = !known;
      text(delta, known ? '+' + money(Number(b) - Number(a)) : '');
    });
  }

  for (const venue of Object.keys(fees)) pair(venue, 'accio', 'lumus');
  pair('museum', 'leviosa', 'leviosa-plus');
  pair('slytherin', 'avada', 'expelliarmus');
  const sync = () => pairs.forEach(render => render());
  new MutationObserver(sync).observe(recap, {childList: true});
  sync();
})();
