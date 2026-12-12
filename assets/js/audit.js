// Нативное сравнение полностью работает без JS. Движение только поясняет смену акцента.
function initAudit(demo) {
  const pulse = demo.querySelector('.ux-trace');
  const sheet = demo.querySelector('.ux-sheet');
  if (!pulse?.animate || !sheet) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const easing = 'cubic-bezier(.23,1,.32,1)';
  let trace, focus, note;

  function reveal() {
    if (reduced.matches) return;
    trace = pulse.animate(
      [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }],
      { duration: 920, easing }
    );
  }
  if ('IntersectionObserver' in window && !navigator.connection?.saveData) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      reveal();
    }, { threshold: .35 });
    observer.observe(sheet);
  }

  demo.addEventListener('change', ({ target }) => {
    if (!target.matches('input[name="ux-state"]') || reduced.matches) return;
    const plan = target.id === 'ux-plan';
    const action = sheet.querySelector(plan ? '.ux-book' : '.ux-call');
    const text = demo.querySelector('#' + target.id + '-note');
    focus?.cancel();
    note?.cancel();
    focus = action.animate(
      [{ opacity: .35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 210, easing }
    );
    note = text.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 190, easing });
  });

  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    trace?.cancel();
    focus?.cancel();
    note?.cancel();
  });
}

document.querySelectorAll('.ux-demo').forEach(initAudit);
