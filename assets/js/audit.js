// Меняется только локальный макет. Сравнение версий не зависит от JS.
function initAudit(demo) {
  const sheet = demo.querySelector('.ux-sheet');
  const pages = [...sheet.querySelectorAll('[data-page]')];
  const book = sheet.querySelector('.ux-book');
  const slots = [...sheet.querySelectorAll('[data-slot]')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const easing = 'cubic-bezier(.23,1,.32,1)';
  const schedule = {
    'Ортопед': ['09:00', '11:30', '14:00', '16:30'],
    'Терапевт': ['10:30', '12:00', '15:30', '17:00']
  };
  let doctor, selected;

  function reveal(node, frames, duration = 220) {
    if (!node.animate || reduced.matches) return;
    node.animate(frames, { duration, easing });
  }
  function stopMotion() {
    sheet.getAnimations?.({ subtree: true }).forEach(animation => animation.cancel());
  }
  reduced.addEventListener('change', stopMotion);
  if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      reveal(sheet.querySelector('.ux-trace'), [
        { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }
      ], 920);
    }, { threshold: .35 });
    observer.observe(sheet);
  }

  function show(step, focus, back = false) {
    stopMotion();
    sheet.dataset.step = step;
    demo.querySelector('[data-guide]').textContent = {
      start:'Предложил вернуть запись в версию для слабовидящих. Попробуйте выбрать врача и время без звонка.',
      doctor:'Крупные кнопки доступны с клавиатуры. Выберите специальность, чтобы увидеть свободное время.',
      time:'У каждого врача своё расписание. Выберите время или вернитесь к списку специалистов.',
      result:'Пациент дошёл до выбора времени без звонка. В плане приёмки я указал, как проверить этот путь с клавиатуры.'
    }[step];
    for (const page of pages) page.hidden = page.dataset.page !== step;
    const page = pages.find(node => !node.hidden);
    focus?.focus();
    reveal(page, [
      { opacity: .4, transform: 'translateX(' + (back ? -14 : 14) + 'px)' },
      { opacity: 1, transform: 'none' }
    ]);
    if (step === 'result') {
      reveal(page.querySelector('path'), [
        { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }
      ], 600);
    }
  }

  demo.addEventListener('change', ({ target }) => {
    if (target.name !== 'ux-state') return;
    show('start');
  });
  book.addEventListener('click', () => show('doctor', sheet.querySelector('[data-doctor]')));
  const specialty = sheet.querySelector('#ux-specialty');
  function fillTimes(button) {
    specialty.textContent = button.querySelector('span').textContent;
    slots.forEach((slot, i) => {
      const day = document.createElement('span');
      day.textContent = i < 2 ? 'Вторник' : 'Среда';
      slot.replaceChildren(day, ' ' + schedule[specialty.textContent][i]);
    });
  }
  // Скрытый шаг сразу занимает нужную высоту и не сдвигает страницу при открытии.
  fillTimes(sheet.querySelector('[data-doctor]'));
  sheet.querySelectorAll('[data-doctor]').forEach(button => {
    button.addEventListener('click', () => {
      doctor = button;
      fillTimes(button);
      show('time', slots[0]);
    });
  });
  for (const slot of slots) {
    slot.addEventListener('click', () => {
      selected = slot;
      const time = document.createElement('em');
      time.textContent = slot.textContent.toLowerCase();
      sheet.querySelector('#ux-summary').replaceChildren(specialty.textContent + ', ', time);
      show('result', sheet.querySelector('.ux-result'));
    });
  }
  sheet.querySelector('[data-edit]').addEventListener('click', () => show('time', selected, true));
  sheet.querySelector('[data-back="doctor"]').addEventListener('click', () => show('doctor', doctor, true));
  sheet.querySelectorAll('[data-back="start"], [data-restart]').forEach(button => {
    button.addEventListener('click', () => show('start', book, true));
  });
  show('start');
  book.disabled = false;
}

document.querySelectorAll('.ux-demo').forEach(initAudit);
