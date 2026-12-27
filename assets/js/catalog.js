import { mountParticles } from './particles.js?v=12';

// Без модуля видна вся подборка с прямыми ссылками, фильтры скрыты.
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
  tools.prepend(task);
  let active;
  let hovered;
  let focused;

  function showSymbol(work = focused || hovered) {
    canvas.dataset.shape = work?.dataset.glyph || symbols[active?.direction] || 'ab';
  }

  function reveal(el,index=0) {
    if (motion.matches || !el.animate) return;
    el.getAnimations().forEach(a=>a.cancel());
    el.animate([
      { opacity:.6, transform:'translateY(24px) scale(.98)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 580, delay:index*48, fill:'backwards', easing: 'cubic-bezier(.23,1,.32,1)' });
  }

  // A single selection keeps its old URL. Pairs use #automation+tech-python.
  const technologies = new Set([...selectTech.options].map(option => option.value));
  const summary = document.createElement('div');
  summary.className = 'catalog-summary';
  const clear = document.createElement('button');
  clear.type = 'button';
  clear.textContent = 'Сбросить';
  clear.setAttribute('aria-label', 'Сбросить оба фильтра');
  clear.setAttribute('aria-controls', list.id);
  tools.append(summary);
  summary.append(status, clear);
  const empty = document.createElement('p');
  empty.className = 'catalog-empty';
  empty.textContent = 'В этом направлении нет проектов с выбранной технологией. Измените один из фильтров или сбросьте оба.';
  list.before(empty);
  const resetButton = reset.querySelector('button');
  resetButton.firstChild.textContent = 'Сбросить фильтры ';

  function applyFilter() {
    const keys = location.hash.slice(1).split('+').map(k => k === 'apps' ? 'automation' : k);
    const selected = buttons.find(b => keys.includes(b.dataset.filter)) || buttons[0];
    const direction = selected.dataset.filter;
    const tech = keys.find(k => technologies.has(k)) || 'all';
    task.value = direction;
    selectTech.value = tech;
    if (active?.direction === direction && active.tech === tech) return;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }

    const all = direction === 'all' && tech === 'all';
    const group = direction === 'all' ? works : selected.dataset.order.split(' ').map(slug => bySlug.get(slug));
    const visible = tech === 'all' ? group : group.filter(work => work.dataset.tech.split(' ').includes(tech));
    const order = new Set(visible);
    // Reordering a focused result would otherwise drop focus on browser Back.
    const current = document.activeElement;
    const hadFocus = list.contains(current);
    for (const el of original) el.hidden = !all && !order.has(el);
    if (all) list.replaceChildren(...original);
    else list.replaceChildren(...visible, ...original.filter(el => !order.has(el)));
    list.classList.toggle('is-default', all);
    list.classList.toggle('is-trio', visible.length === 3);
    list.classList.toggle('is-single', visible.length === 1);
    reset.hidden = clear.hidden = all;
    empty.hidden = visible.length > 0;
    status.textContent = all ? 'В подборке ' + works.length + ' проектов'
      : visible.length ? 'Показано ' + visible.length + ' из ' + works.length : 'Совпадений нет';

    if (active) {
      list.getAnimations?.().forEach(animation => animation.cancel());
      visible.slice(0,4).forEach((el,i) => reveal(el,i));
    }
    active = { direction, tech };
    hovered = focused = null;
    showSymbol();
    if (hadFocus && !current.closest('[hidden]')) current.focus({ preventScroll: true });
    else if (hadFocus || (all && (current === clear || current === resetButton))) focusFilters();
    window.ScrollTrigger?.refresh();
  }

  function select(direction, tech) {
    if (active.direction === direction && active.tech === tech) return;
    const url = new URL(location.href);
    url.hash = [direction, tech].filter(k => k !== 'all').join('+');
    history.pushState(history.state, '', url);
    applyFilter();
  }

  function focusFilters() {
    (task.clientWidth ? task : buttons[0]).focus({ preventScroll: true });
  }
  for (const button of buttons) {
    button.addEventListener('click', () => select(button.dataset.filter, selectTech.value));
  }
  for (const control of [task, selectTech]) {
    control.addEventListener('change', () => select(task.value, selectTech.value));
  }
  for (const button of [clear, resetButton]) {
    button.addEventListener('click', () => {
      select('all', 'all');
      focusFilters();
      if (button === resetButton) catalog.scrollIntoView({ block: 'start' });
    });
  }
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
