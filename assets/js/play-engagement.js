const minimum = { smooth: [1, 1.75], moderate: [1.25, 2], heavy: [1.5, 2.2] };

export function init(root, report, motion) {
  const find = selector => root.querySelector(selector);
  const scene = find('.ep');
  const original = scene.cloneNode(true);
  const action = name => find('[data-ep="' + name + '"]');
  const pressed = button => button.getAttribute('aria-pressed') === 'true';
  const edit = (button, key, label) => {
    button.dataset.ep = key;
    button.textContent = label;
  };
  function animate(element, frames, delay = 0, duration = 390) {
    if (motion() && element.animate) {
      element.getAnimations().forEach(effect => effect.cancel());
      element.animate(frames, { duration, delay, easing:'cubic-bezier(.23,1,.32,1)', fill:'backwards' });
    }
  }
  const reveal = (el, delay) => animate(el, [
    { opacity: .25, transform:'translateY(8px)' }, { opacity: 1, transform:'none' }
  ], delay);

  function audit(key) {
    const complete = key === 'after';
    scene.classList.toggle('ep-complete', complete);
    find('.ep-score strong').textContent = complete ? '20' : '12';
    find('.ep-note').textContent = complete ? '✓ 8 новых описаний · 12 обновлённых' : '8 страниц без описания для поиска';
    scene.querySelectorAll('.ep-pages svg:nth-child(n+13)').forEach((el, i) => reveal(el, i * 36));
    reveal(find('.ep-score strong'));
    if (complete) report('Все 20 страниц получили описания', 'Галочки отмечают восемь новых текстов. Ещё двенадцать я переписал. Поисковик сам выбирает, какой фрагмент показать под ссылкой.');
    else report('У 8 страниц нет описания', 'Из 70 проверенных страниц я выбрал 20 для повторной проверки. На восьми из них поле описания было пустым.');
  }

  function drives() {
    const kind = find('.ep-options [aria-pressed="true"]').dataset.ep;
    const many = pressed(action('many'));
    const limit = minimum[kind][Number(many)];
    const threshold = limit.toFixed(2).replace('.', ',');
    find('.ep-limit strong').textContent = threshold;
    find('.ep-plot').style.setProperty('--ep-cut', limit / 3.5);
    const matches = [];
    scene.querySelectorAll('[data-sf]').forEach(row => {
      const match = Number(row.dataset.sf) >= limit;
      row.classList.toggle('ep-out', !match);
      const mark = row.querySelector('.ep-mark');
      mark.textContent = match ? '✓' : '×';
      mark.setAttribute('aria-label', match ? 'Для проверки' : 'Ниже порога');
      if (match) matches.push(row.firstElementChild.textContent);
    });
    const machine = { smooth: 'насоса', moderate: 'смесителя', heavy: 'пресса' }[kind];
    const starts = many ? 'от 100 до 200' : 'меньше 10';
    find('.ep-count strong').textContent = matches.length;
    find('.ep-brief p').textContent = 'Нужен привод для ' + machine + ' на 1,5 кВт и 140 об/мин. Работаем 8 часов в день, ' + starts + ' пусков в час.';
    find('.ep-brief p:last-child').textContent = 'Проверьте совместимость ' +
      (matches.length === 1 ? 'модели ' : 'моделей ') + matches.join(', ') + '.';
    reveal(find('.ep-count'));
    report('Для ' + machine + (matches.length === 1 ? ' осталась 1 модель' : ' осталось ' + matches.length + ' модели') + ' из 4',
      (many ? 'При частых пусках нужен больший запас.' : 'Чем выше нагрузка, тем больше нужен запас.') +
      ' Черта показывает минимум ' + threshold + '. Инженеру останется проверить совместимость.');
  }

  function school(key) {
    const failure = action('fail');
    const main = find('.ep-main');
    const record = find('#ep-record');
    const log = find('.ep-log p');
    const stages = scene.querySelectorAll('.ep-route strong');
    const failed = pressed(failure);
    if (key === 'journal' || key === 'close') {
      record.hidden = key === 'close';
      main.setAttribute('aria-expanded', String(!record.hidden));
      edit(main, record.hidden ? 'journal' : 'close', record.hidden ? 'Открыть запись' : 'Свернуть запись');
      if (!record.hidden) reveal(record);
      report('Заявка доступна школе', 'В журнале есть цель обучения и контакт для звонка. Ученику не придётся повторно заполнять форму.');
      return;
    }
    const saved = key === 'simulate' || scene.classList.contains('ep-saved');
    if (!saved) {
      report(failed ? 'Письмо не дойдёт' : 'Почта работает', 'Оставьте учебную заявку. Сравните, что получит школа в журнале и по почте.');
      return;
    }
    scene.classList.add('ep-saved');
    scene.classList.toggle('ep-failed', failed);
    const labels = ['Принята', 'Сохранено', failed ? 'Сбой' : 'Принято'];
    stages.forEach((stage, i) => {
      stage.textContent = labels[i];
      if (key === 'simulate' || i === 2) reveal(stage.parentElement, key === 'simulate' ? i * 180 : 0);
    });
    log.textContent = '1 заявка · Контакт сохранён';
    if (key === 'simulate') {
      edit(main, 'journal', 'Открыть запись');
      main.setAttribute('aria-controls', 'ep-record');
      main.setAttribute('aria-expanded', 'false');
      reveal(log, 180);
    }
    report(failed ? 'Письмо не дошло, заявка сохранена' : 'Почта приняла письмо',
      failed ? 'Школа может позвонить ученику по номеру из журнала. Переключите режим почты и сравните записи.' :
        'В журнале осталась одна заявка. Письмо дублирует её данные.');
  }

  function shop(key) {
    const added = key === 'add';
    const preview = key === 'show';
    const amount = 100 + (added ? 10 : 0);
    const [main, second] = scene.querySelectorAll('.ep-answers button');
    find('.ep-extra span').textContent = added ? 'Подарочная коробка' : 'Без упаковки';
    find('.ep-extra span:last-child').textContent = added ? '10 ₽' : '0 ₽';
    find('.ep-total strong').textContent = amount + ' ₽';
    const change = added ? '+10 ₽' : key === 'remove' ? '−10 ₽' : 'без доплаты';
    find('.ep-change').textContent = '«' + action(key).textContent + '» · ' + change;
    reveal(find('.ep-change'));
    scene.classList.toggle('ep-paid', added);
    find('.ep-offer p').textContent = preview ? 'Подарочная коробка стоит 10 ₽. Добавить к заказу?' :
      added ? 'Добавил коробку за 10 ₽. Хотите изменить заказ?' : 'Оставил два изделия без упаковки.';
    if (preview) edit(main, 'add', 'Да, добавьте');
    else if (added) edit(main, 'remove', 'Уберите коробку');
    else edit(main, 'show', 'Показать упаковку');
    if (second === document.activeElement && !preview) main.focus({preventScroll:true});
    second.hidden = !preview;
    reveal(find('.ep-offer p'));
    if (added || key === 'remove') reveal(find('.ep-total strong'));
    report('Итого ' + amount + ' ₽', preview ? 'Покупатель попросил показать упаковку. Ассистент называет цену и ждёт отдельного согласия.' :
      added ? 'Покупатель согласился на доплату. В заказе появилась коробка за 10 ₽.' :
      key === 'remove' ? 'Покупатель передумал. Ассистент убрал коробку и вычел её стоимость из суммы заказа.' :
      'Покупатель отказался от коробки. Состав и стоимость заказа сохранились.');
  }

  const handlers = { andrianov: audit, sparks: drives, gglass: school, 'sales-assistant': shop };
  scene.addEventListener('click', event => {
    const button = event.target.closest('[data-ep]');
    if (!button) return;
    const group = button.closest('.ep-options');
    if (group) {
      if (pressed(button)) return;
      for (const option of group.children) option.setAttribute('aria-pressed', String(button === option));
    }
    handlers[root.dataset.scene](button.dataset.ep);
  });
  return () => {
    scene.className = original.className;
    scene.replaceChildren(...original.cloneNode(true).childNodes);
  };
}
