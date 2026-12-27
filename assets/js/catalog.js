import { mountParticles } from './particles.js?v=3';

// Без модуля все работы и прямые ссылки доступны, фильтры скрыты.
const catalog = document.querySelector('[data-catalog]');
if (catalog) {
  const filters = catalog.querySelector('.catalog-filters');
  const buttons = [...filters.querySelectorAll('[data-filter]')];
  const list = catalog.querySelector('.catalog-list');
  const original = [...list.children];
  const works = original.filter(el => el.hasAttribute('data-work'));
  const bySlug = new Map(works.map(work => [work.dataset.work, work]));
  const reset = catalog.querySelector('.catalog-return');
  const canvas = catalog.querySelector('.catalog-art');
  const symbols = { sites: 'browser', builders: 'jersey', ai: 'chat', automation:'spool', apps: 'knight', audit: 'loupe', subscriptions:'game', landing:'thread', stock:'spool' };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const tools=catalog.querySelector('.catalog-tools');
  const selectTech=tools.querySelector('select');
  const status=tools.querySelector('[role=status]');
  const task = document.createElement('select');
  task.setAttribute('aria-label','Выбрать проекты по задаче');
  task.setAttribute('aria-controls','catalog-list');
  task.className='catalog-task';
  task.replaceChildren(...buttons.map(b=>new Option(b.dataset.filter==='all'?'Все направления':b.textContent.trim(),b.dataset.filter)));
  task.addEventListener('change',()=>select(task.value));
  tools.prepend(task);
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
    const hash = location.hash.slice(1);
    const key = hash === 'apps' ? 'automation' : hash;
    const tech = [...selectTech.options].some(o=>o.value===key && key!=='all');
    const next = tech ? key : buttons.find(button => button.dataset.filter === key)?.dataset.filter || 'all';
    selectTech.value=tech ? next : 'all';
    task.value=tech?'all':next;
    if (next === active) return;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === next));
    }
    const selected = buttons.find(button => button.dataset.filter === next);
    const visible = tech ? works.filter(work => work.dataset.tech.split(' ').includes(next))
      : next === 'all' ? works : selected.dataset.order.split(' ').map(slug => bySlug.get(slug));
    // Keep the focus order and the visual order identical, also on browser Back.
    const order = new Set(visible);
    for (const el of original) el.hidden = next !== 'all' && !order.has(el);
    if (next === 'all') list.replaceChildren(...original);
    else list.replaceChildren(...visible, ...original.filter(el=>!order.has(el)));
    list.classList.toggle('is-default', next === 'all');
    reset.hidden = next === 'all';
    if (reset.hidden) buttons[0].removeAttribute('title');
    else buttons[0].title = 'Показать все работы';

    status.textContent='Показано '+visible.length+' из '+works.length;
    list.classList.toggle('is-trio',visible.length===3);
    list.classList.toggle('is-single',visible.length===1);
    if (active) {
      list.getAnimations?.().forEach(animation => animation.cancel());
      visible.slice(0,4).forEach((el,i)=>reveal(el,i));
    }
    window.ScrollTrigger?.refresh();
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
    const first = task.clientWidth ? task : buttons[0];
    first.focus({ preventScroll: true });
    catalog.scrollIntoView({ block: 'start' });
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
