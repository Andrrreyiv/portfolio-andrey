// Ссылки работают и без JS. После загрузки превью можно менять с клавиатуры.
for (const group of document.querySelectorAll('[data-recent]')) {
  const list = group.querySelector('.choices');
  const tabs = [...list.querySelectorAll('.pick')];
  const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
  const glyph = group.querySelector('.case-glyph');
  const layer = group.querySelector('.sketch-layer');
  const toggle = layer.querySelector('button');
  function setSketchMode(on) {
    group.classList.toggle('show-sketch',on);
    toggle.setAttribute('aria-pressed',String(on));
    toggle.querySelector('span').textContent = on ? 'Обложки' : 'Эскизы';
    toggle.setAttribute('aria-label', on ? 'Показать обложки проектов' : 'Показать эскизы из точек');
  }
  import('./particles.js?v=3').then(({mountParticles}) => {
    mountParticles(glyph);
    layer.hidden = false;
    toggle.addEventListener('click',()=>setSketchMode(!group.classList.contains('show-sketch')));
    group.addEventListener('keydown', e => { if (e.key==='Escape') setSketchMode(false); });
  });
  const counter = document.createElement('span');
  counter.className = 'case-number';
  counter.setAttribute('aria-hidden','true');
  layer.parentElement.append(counter);
  const picker = group.querySelector('.case-picker');
  const select = picker.querySelector('select');
  list.setAttribute('role','tablist');
  list.setAttribute('aria-orientation','vertical');
  picker.hidden = false;
  select.addEventListener('change', () => choose(select.selectedIndex));
  picker.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    choose((select.selectedIndex + Number(button.dataset.change) + tabs.length) % tabs.length);
  }));

  function choose(i, focus = false) {
    for (const [j, tab] of tabs.entries()) {
      tab.setAttribute('aria-selected', String(i === j));
      tab.tabIndex = i === j ? 0 : -1;
      panels[j].hidden = i !== j;
    }
    const current = tabs[i];
    counter.textContent = (i+1) + ' / ' + tabs.length;
    glyph.dataset.shape = current.dataset.glyph;
    if (focus) {
      current.focus({preventScroll:true});
      const rect = current.getBoundingClientRect();
      if (rect.top<82 || rect.bottom>innerHeight-8) current.scrollIntoView({block:'center',behavior:'instant'});
    }
    select.selectedIndex = i;
    picker.querySelector('label span').textContent = select.options[i].textContent;
    try { sessionStorage.setItem('recent-work',current.id); } catch {}
  }

  for (const [i, tab] of tabs.entries()) {
    tab.setAttribute('role','tab');
    panels[i].setAttribute('role','tabpanel');
    tab.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      choose(i, true);
    });
    tab.addEventListener('keydown', e => {
      const delta = {ArrowRight:1,ArrowLeft:-1,ArrowUp:-1,ArrowDown:1};
      if (e.key === ' ') { e.preventDefault(); choose(i, true); return; }
      if (!(e.key in delta) && !['Home','End'].includes(e.key)) return;
      e.preventDefault();
      choose(e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length-1 :
        (i + delta[e.key] + tabs.length) % tabs.length, true);
    });
  }
  let start = 0;
  try {
    if (performance.getEntriesByType('navigation')[0]?.type === 'back_forward')
      start = Math.max(0, tabs.findIndex(t => t.id === sessionStorage.getItem('recent-work')));
  } catch {}
  choose(start);
  group.classList.add('is-interactive');
  // Sync the background with the current preview height.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => window.ScrollTrigger?.refresh()).observe(group);
  }
}
