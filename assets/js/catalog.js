// Без модуля все работы и прямые ссылки доступны, фильтры скрыты.
const catalog = document.querySelector('[data-catalog]');
if (catalog) {
  const filters = catalog.querySelector('.catalog-filters');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const list = catalog.querySelector('.catalog-list');
  const works = [...list.children];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active;

  function reveal(el) {
    if (motion.matches || !el.animate) return;
    el.animate([
      { opacity: .35, transform: 'translateY(14px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 480, easing: 'cubic-bezier(.23,1,.32,1)' });
  }

  function applyFilter() {
    const key = location.hash.slice(1);
    const next = buttons.find(button => button.dataset.filter === key)?.dataset.filter || 'all';
    if (next === active) return;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === next));
    }
    for (const work of works) {
      work.hidden = next !== 'all' && work.dataset.category !== next;
    }
    list.classList.toggle('is-trio', works.filter(work => !work.hidden).length === 3);
    if (active) {
      list.getAnimations?.().forEach(animation => animation.cancel());
      reveal(list);
      window.ScrollTrigger?.refresh();
    }
    active = next;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const key = button.dataset.filter;
      if (key === active) return;
      const url = new URL(location.href);
      url.hash = key === 'all' ? '' : key;
      history.pushState(history.state, '', url);
      applyFilter();
    });
  }
  addEventListener('popstate', applyFilter);
  addEventListener('hashchange', applyFilter);
  filters.hidden = false;
  applyFilter();

  // Карточки видны и до вызова наблюдателя. Не скрываем их на время загрузки JS.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (entry.boundingClientRect.top > innerHeight * .8) reveal(entry.target);
      }
    });
    works.forEach(work => observer.observe(work));
  }
}
