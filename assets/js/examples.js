// Модели работают только в памяти вкладки. Нет отправок заказов, запросов или форм.
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
reduce.addEventListener('change', () => {
  if (reduce.matches) demo?.getAnimations?.({subtree:true}).forEach(a=>a.cancel());
});
function lift(node, x = 0, y = 8) {
  if (reduce.matches || !node.animate) return;
  for (const effect of node.getAnimations()) if (effect.id === 'example') effect.cancel();
  node.animate([
    {opacity:.55, transform:`translate(${x}px,${y}px)`},
    {opacity:1, transform:'none'}
  ],{id:'example',duration:340,easing:'cubic-bezier(.23,1,.32,1)'});
}

function showResult(stage, title, copy) {
  const box = stage.querySelector('.trial-feedback');
  box.querySelector('strong').textContent = title;
  box.querySelector('p').textContent = copy;
  if (!stage.hidden) lift(box);
}

function visibility(stage) {
  const buttons = [...stage.querySelectorAll('[data-ref]')];
  const person = stage.querySelector('.ref-person');
  const reports = [
    [
      ['Ссылка ведёт в каталог','Здесь читателю придётся искать специалиста. Выберите другой источник и проверьте, как меняется путь к автору.'],
      ['Имя есть, прямой ссылки нет','Читателю придётся искать специалиста в каталоге. В отчёте я отмечаю упоминание отдельно от перехода к автору.']
    ],
    [
      ['Статья ведёт к автору','Я связал статью с профилем автора. Даже без имени в ответе читатель может перейти к услугам из публикации.'],
      ['Можно проверить авторство','Читатель видит имя и может открыть статью. Я сверяю подпись на странице с тем, кого назвал ответ.']
    ],
    [
      ['Прямой путь к эксперту','В ответе нет имени, но ссылка открывает профиль. Посетитель может сразу изучить услуги специалиста.'],
      ['Указаны имя и профиль','Читатель сразу видит имя и может открыть профиль. При повторном замере я проверяю, что ссылка ведёт к тому же специалисту.']
    ]
  ];
  let source = 0, mentioned = false;
  function paint() {
    stage.dataset.source = String(source);
    stage.dataset.named = String(mentioned);
    buttons.forEach((b,i) => b.setAttribute('aria-pressed',String(i===source)));
    person.setAttribute('aria-checked',String(mentioned));
    stage.querySelector('[data-mention]').textContent = mentioned ? 'Есть' : 'Нет';
    stage.querySelector('[data-profile]').textContent = ['Через поиск','Из статьи','Напрямую'][source];
    showResult(stage,...reports[source][Number(mentioned)]);
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{
    if (source===i) return;
    source=i;
    paint();
    lift(b,6,0);
  }));
  person.addEventListener('click',()=>{ mentioned=!mentioned; paint(); });
  paint();
}

function analytics(stage) {
  const main = stage.querySelector('[data-order="main"]');
  const alt = stage.querySelector('[data-order="other"]');
  const events = [...stage.querySelectorAll('.order-scene li')];
  // Количество учтённых шагов, два перехода и вывод по одной учебной сессии.
  const states = {
    cart:[1,'Открыть форму','form','Уйти без покупки','leftCart',
      'Товар в корзине','Пройдите путь покупателя. В отчёте пока видно только добавление товара в корзину.'],
    form:[2,'Оформить заказ','sent','Закрыть форму','leftForm',
      'Оформление началось','Счётчик отметил переход к форме. Закройте её или завершите заказ и сравните события.'],
    leftCart:[1,'Вернуться в корзину','cart','Перейти к форме','form',
      'До формы не дошли','Виден только интерес к товару. Стоит проверить, легко ли найти кнопку оформления.'],
    leftForm:[2,'Вернуться к форме','form','Начать заново','cart',
      'Форму закрыли','Цель начала оформления уже сработала. Если считать её продажей, в отчёте появится лишняя покупка.'],
    sent:[3,'Смоделировать сбой','lost','Начать заново','cart',
      'Покупка учтена','Магазин и счётчик показывают одну покупку. Смоделируйте сбой передачи, сохранив сам заказ.'],
    lost:[2,'Восстановить учёт','sent','Начать заново','cart',
      'Заказ есть, события нет','Магазин принял заказ, но Метрика его не видит. Сначала стоит проверить передачу данных, иначе можно ошибочно переделать форму заказа.']
  };
  function render(key) {
    const [n,label,next,other,alternate,headline,description]=states[key];
    stage.dataset.orderState=key;
    main.dataset.to=next;
    main.firstElementChild.textContent=label;
    alt.dataset.to=alternate;
    alt.textContent=other;
    events.forEach((li,i)=>{
      li.classList.toggle('is-counted',i<n);
      li.classList.toggle('is-lost',i===2 && key==='lost');
      li.lastElementChild.textContent=i<n ? ' учтено' : ' нет события';
    });
    const shop = stage.querySelector('[data-shop]');
    const meter = stage.querySelector('[data-metrika]');
    shop.textContent = key==='sent' || key==='lost' ? '1' : '0';
    meter.textContent = key==='sent' ? '1' : '0';
    if (!stage.hidden) lift(meter,0,4);
    showResult(stage,headline,description);
  }
  for(const button of [main,alt]) button.addEventListener('click',()=>render(button.dataset.to));
  render('cart');
}

function editorial(stage) {
  const page = stage.querySelector('.cite-paper');
  const reset = stage.querySelector('.cite-reset');
  const review = stage.querySelector('.cite-review');
  const locate = stage.querySelector('.cite-locate');
  const controls = stage.querySelector('.cite-controls');
  const foot = stage.querySelector('.cite-foot');
  const lines = [...stage.querySelectorAll('.cite-line')];
  const count = stage.querySelector('[data-count]');
  const choices = [...controls.querySelectorAll('button')];
  let step;
  function select(index) {
    delete stage.dataset.mismatch;
    step=index;
    lines.forEach((item,i)=>item.classList.toggle('is-current',i===index));
    count.textContent=index+' / 2';
  }
  function start() {
    foot.replaceChildren();
    lines.forEach(line=>line.querySelector('sup').textContent='?');
    select(0);
    controls.hidden=false;
    review.hidden=true;
    locate.textContent='Найти сноску 1';
    lines.forEach(line=>line.classList.remove('is-linked'));
    stage.dataset.complete='false';
    showResult(stage,'Кто участвовал?','Найдите источник для выделенной строки. Имя и результат подтверждаются разными публикациями.');
  }
  for(const [index,button] of choices.entries()) button.addEventListener('click',()=>{
    if (step>=2) return;
    if (index!==1-step) {
      stage.dataset.mismatch = 'true';
      if (step===0) showResult(stage,'Сверьте имя участника','В этом примере справочник содержит только итог. В какой публикации можно проверить, кто выступал?');
      else showResult(stage,'Участие уже подтверждено','Заметка сообщает об участии, но не приводит итог. Подберите отдельное подтверждение результата.');
      lift(lines[step],-6,0);
      return;
    }
    const note = document.createElement('span');
    const mark = lines[step].querySelector('sup');
    mark.textContent=String(step+1);
    note.textContent=(step+1)+'. '+button.firstChild.textContent;
    foot.append(note);
    lift(mark,0,9);
    lift(note,-9,0);
    select(step+1);
    if(step===1) {
      showResult(stage,'Теперь проверьте результат','Каким источником можно подтвердить итог выступления?');
    } else {
      stage.dataset.complete='true';
      controls.hidden=true;
      review.hidden=false;
      showResult(stage,'Оба факта можно проверить','При переносе статьи я проверил 47 сносок. Нажмите «Найти сноску» и проследите связь каждой строки с источником.');
      locate.focus({preventScroll:true});
    }
  });
  locate.addEventListener('click',()=>{
    const index = lines[0].classList.contains('is-linked') ? 1 : 0;
    for(const [i,line] of lines.entries()) {
      line.classList.toggle('is-linked',i===index);
      foot.children[i].classList.toggle('is-linked',i===index);
    }
    lift(foot.children[index],8,0);
    locate.textContent='Найти сноску '+(index===0 ? '2' : '1');
    if(index===0) showResult(stage,'Сноска 1. Участие','Заметка подтверждает, кто выступал. Редактор может проверить этот факт отдельно от результата.');
    else showResult(stage,'Сноска 2. Результат','Итог сверяют со справочником. Для книги я указываю издание и страницу, чтобы сразу найти нужный фрагмент.');
  });
  reset.addEventListener('click',()=>{
    start();
    lift(page,0,-12);
    choices[0].focus({preventScroll:true});
  });
  start();
}

const demo=document.querySelector('[data-example]');
if (demo) {
  const fallback=demo.nextElementSibling;
  const legacyAnchor = () => /^#(?:sample-[0-2]|proof)$/.test(location.hash);
  const selectView = () => {
    demo.hidden=legacyAnchor();
    fallback.hidden=!demo.hidden;
  };
  ({ visibility, analytics, editorial })[demo.dataset.example](demo);
  selectView();
  addEventListener('hashchange',selectView);
}
