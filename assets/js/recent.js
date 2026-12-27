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
  import('./particles.js?v=12').then(({mountParticles}) => {
    mountParticles(glyph);
    layer.hidden = false;
    toggle.addEventListener('click',()=>setSketchMode(!group.classList.contains('show-sketch')));
    group.addEventListener('keydown', e => { if (e.key==='Escape') setSketchMode(false); });
  });
  const counter = document.createElement('span');
  counter.className = 'case-number';
  counter.setAttribute('aria-hidden','true');
  layer.parentElement.append(counter);
  list.setAttribute('role','tablist');
  const compact = matchMedia('(max-width:760px)');
  const orientation = () => list.setAttribute('aria-orientation',compact.matches?'horizontal':'vertical');
  compact.addEventListener('change',orientation);
  orientation();
  let selected = -1;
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
    if (i !== selected && selected >= 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const shot = panels[i].querySelector('.latest-shot');
      const from = selected < i ? 'inset(0 60% 0 0 round 18px)' : 'inset(0 0 0 60% round 18px)';
      shot.getAnimations?.().forEach(a=>a.cancel());
      shot.animate?.([{clipPath:from},{clipPath:'inset(0 0 0 0 round 18px)'}],
        {duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
    }
    selected=i;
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
      const stride=compact.matches?2:1;
      const delta = {ArrowRight:1,ArrowLeft:-1,ArrowUp:-stride,ArrowDown:stride};
      if (e.key === ' ') { e.preventDefault(); choose(i, true); return; }
      if (!(e.key in delta) && !['Home','End'].includes(e.key)) return;
      e.preventDefault();
      choose(e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length-1 :
        (i + delta[e.key] + tabs.length) % tabs.length, true);
    });
  }
  let start = 0;
  let touch;
  const stage = group.querySelector('.latest-window');
  stage.addEventListener('touchstart', e => {
    touch = e.touches.length===1 && e.target.closest('.latest-shot,.case-glyph') ? e.touches[0] : null;
  },{passive:true});
  stage.addEventListener('touchend', e => {
    const end = e.changedTouches[0];
    if (!touch || !end || e.touches.length) return;
    const dx=end.clientX-touch.clientX, dy=end.clientY-touch.clientY;
    touch=null;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.8) choose((selected+(dx<0?1:-1)+tabs.length)%tabs.length);
  },{passive:true});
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
