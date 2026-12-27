const passes = [
  ['Доступ открыт', 'Автопродление включено', 'Повторить уведомление', 'Тридцать дней доступа', 'Касса подтвердила платёж. Сервис записал его один раз, и учитель уже может открыть игру для класса.'],
  ['Доступ открыт', 'Повтор учтён', 'Отключить автопродление', 'Срок остался прежним', 'По идентификатору сервис узнаёт уже учтённую оплату. Повторный сигнал от кассы не добавляет ещё 30 дней.'],
  ['Доступ открыт', 'Автопродление отключено', 'Пройти заново', 'Уроки остаются доступны', 'Касса подтвердила отмену. В кабинете видно, что новых списаний не будет, а оплаченный срок сохранён.']
];

function access(root, report, advance) {
  const panel = root.querySelector('.sp-pass');
  const stats = panel.querySelectorAll('.sp-log b');
  const key = panel.querySelector('[data-pass]');
  let step = 0;
  key.onclick = () => {
    if (step === passes.length) { advance(); return; }
    const [label, caption, next, name, reason] = passes[step++];
    panel.dataset.step = step;
    panel.querySelector('.sp-face strong').textContent = label;
    panel.querySelector('.sp-face small').textContent = caption;
    panel.querySelector('.sp-stub strong').textContent = '30 дней';
    stats[0].textContent = Math.min(2,step);
    stats[1].textContent = '1';
    key.textContent = next;
    report(name,reason);
  };
}

function mail(root, report, advance) {
  const panel = root.querySelector('.sp-post');
  const key = panel.querySelector('[data-mail]');
  key.onclick = () => {
    if (panel.dataset.step === '2') { advance(); return; }
    const retry = panel.dataset.step === '1';
    panel.dataset.step = retry ? '2' : '1';
    panel.querySelector('[data-count]').textContent = '1';
    panel.querySelector('[data-flag]').textContent = retry ? 'Сохранена' : 'Сбой связи';
    key.textContent = retry ? 'Пройти заново' : 'Возобновить очередь';
    if (retry) report('Одно письмо вместо двух', 'Программа повторила только установку отметки. Игрок получил единственный комплект, оператору не нужно вручную сверять отправленные письма.');
    else report('Письмо уже принято', 'Почтовый сервер успел принять письмо, но отметку об обработке сохранить не удалось. Попробуйте продолжить с этого места.');
  };
}

function chess(root, report) {
  const board = root.querySelector('.sp-board');
  const buttons = root.querySelectorAll('[data-move]');
  board.querySelectorAll('.sp-choice circle').forEach((circle,index) => {
    circle.onclick = () => buttons[1-index].click();
  });
  for (const button of buttons) button.onclick = () => {
    const square = button.dataset.move;
    for (const b of buttons) b.setAttribute('aria-pressed',String(b===button));
    board.dataset.to = square;
    const fork = square === 'e7';
    board.setAttribute('aria-label', 'Белый конь на ' + square + (fork ? ' одновременно атакует короля на g8 и ферзя на c8.' : ' не нападает на короля и ферзя.'));
    if (fork) report('Шах и нападение на ферзя', 'С e7 конь атакует g8 и c8. Чёрным приходится увести короля на h8 или f8. Следующим ходом белые забирают ферзя.');
    else report('У чёрных есть время', 'С f4 конь не угрожает ни королю, ни ферзю. Чёрные могут перевести ферзя с c8 на f5 и избежать вилки. Попробуйте e7.');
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
