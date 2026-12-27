function access(root, report, restart) {
  const panel = root.querySelector('.sp-pass');
  const stats = panel.querySelectorAll('.sp-log b');
  const key = panel.querySelector('[data-pass]');
  const cancel = panel.querySelector('[data-off]');
  const caption = panel.querySelector('.sp-face small');
  const label = panel.querySelector('.sp-face strong');
  const renewal = panel.querySelector('[data-renew]');
  const count = panel.querySelector('[data-term]');
  function stop() {
    panel.dataset.step = 3;
    renewal.textContent = 'Отключено';
    caption.textContent = 'Отмена подтверждена кассой';
    label.textContent = 'Доступ открыт';
    key.textContent = 'Пройти заново';
    if (cancel===document.activeElement) key.focus({preventScroll:true});
    cancel.hidden = true;
    report('Уроки остаются доступны', 'Касса подтвердила отмену. В кабинете видно, что новых списаний не будет. Учитель сохраняет доступ на весь оплаченный срок.');
  }
  cancel.onclick = stop;
  key.onclick = () => {
    switch (panel.dataset.step) {
      case '3': return restart();
      case '2': return stop();
      case '1':
        panel.dataset.step = 2;
        stats[0].textContent = '2';
        caption.textContent = 'Повторный сигнал · +0 дней';
        count.textContent = '30 дней';
        cancel.hidden = true;
        key.textContent = 'Отключить автопродление';
        report('Вторая оплата не появилась', 'Сервис сверил номер платежа и распознал повтор. Владелице сайта не нужно вручную исправлять срок доступа и историю оплат.');
        return;
      default:
        panel.dataset.step = 1;
        label.textContent = 'Доступ открыт';
        caption.textContent = 'Платёж принят · +30 дней';
        stats[0].textContent = stats[1].textContent = '1';
        count.textContent = '30 дней';
        renewal.textContent = 'Включено';
        key.textContent = 'Повторить сигнал кассы';
        cancel.hidden = false;
        report('Можно открывать игру', 'Оплата открыла доступ на 30 дней. Повторите уведомление об этой же оплате или сразу отключите следующее списание.');
    }
  };
}

function mail(root, report, restart) {
  const panel = root.querySelector('.sp-post');
  const key = panel.querySelector('[data-mail]');
  const options = [...panel.querySelectorAll('[data-route]')];
  let interrupted = true;
  const count = panel.querySelector('[data-count]');
  const flag = panel.querySelector('[data-flag]');
  const label = panel.querySelector('[data-queue]');
  for (const opt of options) opt.onclick = () => {
    interrupted = opt.dataset.route === 'fault';
    for (const b of options) b.setAttribute('aria-pressed',String(b===opt));
    count.textContent='0';
    flag.textContent='Ожидает';
    label.textContent='Готов';
    delete panel.dataset.step;
    key.textContent='Отправить в примере';
    if (interrupted) report('Связь прервётся после отправки', 'Проверьте, как возобновляется обработка письма, если почтовый сервер успел его принять, но отметку не сохранил.');
    else report('Проверка обычной отправки', 'Программа передаст один комплект партий и отметит запрос как обработанный. Затем можно повторить с отключением связи.');
  };
  key.onclick = () => {
    if (panel.dataset.step === '2') return restart();
    const retry = panel.dataset.step === '1';
    const failed = interrupted && !retry;
    panel.dataset.step = failed ? '1' : '2';
    if (!retry) count.textContent = '1';
    flag.textContent = failed ? 'Сбой связи' : 'Сохранена';
    label.textContent=failed?'Принят почтой':'Отправлен';
    key.textContent = failed ? 'Возобновить очередь' : 'Пройти заново';
    if (retry) report('Одно письмо вместо двух', 'Программа повторила только установку отметки. Оператору не пришлось проверять отправленные письма, а игрок получил архив один раз.');
    else if (failed) report('Сервер уже принял письмо', 'Осталось сохранить отметку об обработке. Возобновите очередь и проверьте, сколько писем уйдёт игроку.');
    else report('Запрос обработан', 'Почта приняла архив. В очереди сохранена отметка о завершении. Для сравнения выберите вариант со сбоем.');
  };
}

function chess(root, report) {
  const board = root.querySelector('.sp-board');
  const buttons = root.querySelectorAll('[data-move]');
  const next = root.querySelector('[data-line]');
  const move = root.querySelector('[data-notation]');
  const forks = 'Белый конь на e7 одновременно атакует короля на g8 и ферзя на c8.';
  const quiet = 'Белый конь на f4 не нападает на короля и ферзя.';
  board.querySelectorAll('.sp-choice circle').forEach((circle,index) => {
    circle.onclick = () => buttons[1-index].click();
  });
  for (const button of buttons) button.onclick = () => {
    const square = button.dataset.move;
    for (const b of buttons) b.setAttribute('aria-pressed',String(b===button));
    delete board.dataset.step;
    board.dataset.to = square;
    const fork = square === 'e7';
    board.setAttribute('aria-label',fork?forks:quiet);
    next.disabled=false;
    next.textContent = 'Ответ чёрных';
    move.textContent = fork ? '1. Кe7+' : '1. Кf4';
    if (fork) report('Шах и нападение на ферзя', 'С e7 конь атакует короля на g8 и ферзя на c8. Посмотрите, что останется под ударом после ответа чёрных.');
    else report('У чёрных есть время', 'С f4 конь не угрожает ни королю, ни ферзю. Посмотрите, как чёрные могут избежать вилки.');
  };
  next.onclick = () => {
    const fork = board.dataset.to==='e7';
    if (board.dataset.step==='end') {
      root.querySelector('[data-move="'+(fork?'f4':'e7')+'"]').click();
    } else if (board.dataset.step==='reply') {
      board.dataset.step='end';
      board.setAttribute('aria-label','Конь забрал ферзя на c8. Чёрный король на h8.');
      move.textContent='1. Кe7+ Крh8 2. К:c8';
      next.textContent='Сравнить с f4';
      report('Конь забрал ферзя', 'Чёрным пришлось отвечать на шах. В разборе можно пройти эту линию на доске и увидеть, где возникла двойная угроза.');
    } else if (fork) {
      board.dataset.step='reply';
      board.setAttribute('aria-label','Король ушёл на h8. Конь на e7 атакует ферзя на c8.');
      move.textContent='1. Кe7+ Крh8';
      next.textContent='Взять ферзя';
      report('Король ушёл из-под шаха', 'Ферзь остался на c8. Завершите комбинацию ходом коня.');
    } else {
      board.dataset.step='end';
      board.setAttribute('aria-label','Ферзь перешёл на f5. Конь на f4.');
      move.textContent='1. Кf4 Фf5';
      next.textContent='Сравнить с e7';
      report('Ферзь успел уйти', 'С поля e7 конь уже не достанет ферзя на f5. Сравните с линией, в которой белые сразу дают шах.');
    }
  };
}

const setup = {englishgamematters: access, 'chess-tools': mail, neurochessai: chess};
export function init(root, report, motion, restart) {
  const start = root.firstElementChild.cloneNode(true);
  function mount() {
    setup[root.dataset.scene](root, report, () => {
      restart();
      root.querySelector('.sp-go').focus({preventScroll:true});
    });
  }
  mount();
  return () => {root.replaceChildren(start.cloneNode(true));mount();};
}
