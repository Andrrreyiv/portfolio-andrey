for (const demo of document.querySelectorAll('.handoff')) {
  const field = name => demo.querySelector('[data-hf-' + name + ']');
  const button = demo.querySelector('button');
  const fields = ['reply', 'term', 'state', 'why'].map(field);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dot = demo.querySelector('.hf-route i');
  let effects = [];
  function stopEffects() {
    effects.forEach(effect => effect.cancel());
    effects = [];
  }
  reduced.addEventListener('change', stopEffects);
  const steps = [
    ['Записал цвет и доставку. К какому дню нужен заказ?', 'Не указан', 'Отвечает ассистент',
      'Ассистент переносит пожелания из сообщения в карточку сделки и уточняет срок.'],
    ['Проверю, могу ли подтвердить срок.', 'К пятнице?', 'Проверка по базе',
      'Покупатель просит доставить к пятнице. В базе знаний нет точного срока, поэтому ассистент не обещает доставку.'],
    fields.map(el => el.textContent),
  ];
  let step = 0;
  function draw(animate = false) {
    stopEffects();
    field('question').hidden = step === 0;
    fields.forEach((el, i) => { el.textContent = steps[step][i]; });
    button.firstElementChild.textContent = ['Спросить про срок', 'Передать менеджеру', 'Повторить'][step];
    button.lastElementChild.textContent = step === 2 ? '↺' : '→';
    if (animate && !reduced.matches && dot.animate) {
      effects = [
        field('reply').animate([{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 210),
        dot.animate([{ left: '0%' }, { left: '100%' }], { duration: 370, easing: 'ease-in-out' }),
        field('state').animate([{ opacity: .55 }, { opacity: 1 }], { delay: 170, duration: 200, fill:'backwards' }),
      ];
    }
  }
  button.hidden = false;
  button.onclick = () => { step = (step + 1) % steps.length; draw(step !== 0); };
  draw();
}
