// Автономные демонстрации. Никаких запросов к сервисам заказчиков.
const q = (el, sel) => el.querySelector(sel);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function appear(el) {
  if (!reduced.matches) el.animate?.([{ opacity: .35, transform: 'translateY(7px)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
}
function choices(el, select) {
  const keys = [...el.querySelectorAll('button')];
  keys.forEach((b, i) => b.addEventListener('click', () => {
    if (b.getAttribute('aria-pressed') === 'true') return;
    keys.forEach(k => k.setAttribute('aria-pressed', String(k === b)));
    select(i);
  }));
  el.addEventListener('keydown', e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = keys[(keys.indexOf(e.target) + d + keys.length) % keys.length];
    next.focus({preventScroll: true});
    next.click();
  });
  el.hidden = false;
}

for (const el of document.querySelectorAll('[data-choice]')) {
  const samples = [...el.querySelectorAll('.sample')];
  choices(q(el, '.studio-nav'), i => {
    samples.forEach((s,j) => { s.hidden = i !== j; });
    appear(samples[i]);
    // На телефоне высота меняется. Пересчитываем бумажные полосы и метки прокрутки.
    window.ScrollTrigger?.refresh();
  });
}
for (const el of document.querySelectorAll('.kit')) {
  const imgs = [...el.querySelectorAll('img')];
  choices(q(el,'.kit-colors'), i => {
    imgs.forEach((img,j) => { img.hidden = i !== j; });
    appear(imgs[i]);
  });
}
for (const el of document.querySelectorAll('.room-compare')) {
  const slider = q(el, 'input');
  const paint = () => {
    el.style.setProperty('--divide', slider.value + '%');
    slider.setAttribute('aria-valuetext', 'Дерево ' + slider.value + '%, камень ' + (100 - slider.value) + '%');
  };
  slider.addEventListener('input', paint);
  for (const btn of el.querySelectorAll('button')) btn.addEventListener('click', () => {
    slider.value = btn.dataset.value;
    paint();
  });
  paint();
  el.classList.add('can-compare');
}
for (const el of document.querySelectorAll('[data-study]')) {
  const btn = q(el,'button'), hint = q(el,'.study-hint');
  const initial = hint.textContent;
  btn.hidden = false;
  btn.addEventListener('click', () => {
    const moved = el.classList.toggle('is-moved');
    q(el, '.study-notes').textContent = moved ? 'Qb8+' : 'Qb?';
    q(el, '.study-position').setAttribute('aria-label', moved ? 'Белый ферзь на b8, шах чёрному королю' : 'Белый ферзь на b3, путь на b8 выделен');
    hint.textContent = moved ? 'Ход записан. Ферзь даёт шах.' : initial;
    btn.textContent = moved ? 'Повторить' : 'Подтвердить Qb8+';
  });
}
for (const el of document.querySelectorAll('[data-post]')) {
  const btn = q(el,'button'), response = q(el,'.post-response');
  const messages = [response.textContent, 'Нашёлся файл с партиями за ноябрь. Проверьте вложение.', 'Черновик готов. Теперь оператор может проверить письмо и отправить его.'];
  let step = 0;
  btn.hidden = false;
  btn.addEventListener('click', () => {
    step = (step + 1) % messages.length;
    el.classList.toggle('has-file', step > 0);
    el.classList.toggle('has-draft', step === 2);
    response.textContent = messages[step];
    btn.textContent = ['Подобрать файл', 'Собрать ответ', 'Повторить'][step];
    appear(response);
  });
}
