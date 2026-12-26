import { mountParticles } from './particles.js';

// Без модуля все работы и прямые ссылки доступны, фильтры скрыты.
const catalog = document.querySelector('[data-catalog]');
if (catalog) {
  const filters = catalog.querySelector('.catalog-filters');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const list = catalog.querySelector('.catalog-list');
  const works = [...list.children];
  const reset = catalog.querySelector('.catalog-return');
  const canvas = catalog.querySelector('.catalog-art');
  const symbols = { sites: 'browser', builders: 'jersey', ai: 'chat', automation:'spool', apps: 'knight', audit: 'loupe', editing: 'net' };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let active;
  let hovered;
  let focused;

  function showSymbol(work = focused || hovered) {
    canvas.dataset.shape = work?.dataset.glyph || symbols[active] || 'ab';
  }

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
    reset.hidden = next === 'all';
    if (reset.hidden) buttons[0].removeAttribute('title');
    else buttons[0].title = 'Показать все работы';
    list.classList.toggle('is-trio', works.filter(work => !work.hidden).length === 3);
    if (active) {
      list.getAnimations?.().forEach(animation => animation.cancel());
      reveal(list);
      window.ScrollTrigger?.refresh();
    }
    active = next;
    hovered = focused = null;
    showSymbol();
  }

  function select(key) {
    if (key === active) return;
    const url = new URL(location.href);
    url.hash = key === 'all' ? '' : key;
    history.pushState(history.state, '', url);
    applyFilter();
  }

  for (const button of buttons) {
    button.addEventListener('click', () => select(button.dataset.filter));
  }
  reset.querySelector('button').addEventListener('click', () => {
    select('all');
    buttons[0].focus({ preventScroll: true });
    buttons[0].scrollIntoView({ block: 'start' });
  });
  for (const work of works) {
    work.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = work;
      showSymbol(work);
    });
    work.addEventListener('pointerleave', () => {
      hovered = null;
      showSymbol();
    });
    work.addEventListener('focusin', () => {
      focused = work;
      showSymbol(work);
    });
    work.addEventListener('focusout', () => {
      focused = null;
      showSymbol();
    });
  }
  addEventListener('popstate', applyFilter);
  addEventListener('hashchange', applyFilter);
  filters.hidden = false;
  applyFilter();
  canvas.hidden = false;
  mountParticles(canvas);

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
