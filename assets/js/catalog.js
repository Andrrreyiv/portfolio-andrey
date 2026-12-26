import { mountParticles } from './particles.js?v=3';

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
  const tools=catalog.querySelector('.catalog-tools');
  const selectTech=tools.querySelector('select');
  const status=tools.querySelector('[role=status]');
  let active;
  let hovered;
  let focused;

  function showSymbol(work = focused || hovered) {
    canvas.dataset.shape = work?.dataset.glyph || symbols[active] || 'ab';
  }

  function reveal(el,index=0) {
    if (motion.matches || !el.animate) return;
    el.getAnimations().forEach(a=>a.cancel());
    el.animate([
      { opacity:.6, transform:'translateY(24px) scale(.98)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 580, delay:index*48, fill:'backwards', easing: 'cubic-bezier(.23,1,.32,1)' });
  }

  function applyFilter() {
    const key = location.hash.slice(1);
    const tech = [...selectTech.options].some(o=>o.value===key && key!=='all');
    const next = tech ? key : buttons.find(button => button.dataset.filter === key)?.dataset.filter || 'all';
    selectTech.value=tech ? next : 'all';
    if (next === active) return;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === next));
    }
    for (const work of works) {
      work.hidden = tech ? !work.dataset.tech.split(' ').includes(next) : next !== 'all' && work.dataset.category !== next;
    }
    reset.hidden = next === 'all';
    if (reset.hidden) buttons[0].removeAttribute('title');
    else buttons[0].title = 'Показать все работы';
    const visible=works.filter(work => !work.hidden);
    status.textContent='Показано '+visible.length+' из '+works.length;
    list.classList.toggle('is-trio',visible.length===3);
    list.classList.toggle('is-single',visible.length===1);
    if (active) {
      list.getAnimations?.().forEach(animation => animation.cancel());
      visible.slice(0,4).forEach((el,i)=>reveal(el,i));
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
  addEventListener('pageshow',applyFilter);
  addEventListener('popstate', applyFilter);
  addEventListener('hashchange', applyFilter);
  tools.hidden=false;
  selectTech.addEventListener('change',()=>select(selectTech.value));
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
