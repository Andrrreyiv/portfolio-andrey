// Without scripting every page has a working screenshot link and a live demo.
for (const gallery of document.querySelectorAll('.visit-showcase')) {
  const tabs = gallery.querySelector('.visit-tabs');
  const buttons = Array.from(tabs.children);
  const screens = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const zoom = gallery.querySelector('.visit-zoom');
  function activate(index) {
    buttons.forEach((button, i) => {
      button.tabIndex = i === index ? 0 : -1;
      button.setAttribute('aria-selected', String(i === index));
      if(i===index && screens[i].hidden) for(const img of screens[i].querySelectorAll('img')) img.loading='eager';
      screens[i].hidden = i !== index;
    });
  }
  tabs.setAttribute('role','tablist');
  buttons.forEach((button,i) => {
    button.setAttribute('role','tab');
    screens[i].setAttribute('role','tabpanel');
    screens[i].setAttribute('aria-labelledby',button.id);
    button.addEventListener('click', () => activate(i));
    button.addEventListener('keydown', e => {
      const n = buttons.length;
      const next = { ArrowRight:(i+1)%n, ArrowLeft:(i+n-1)%n, Home:0, End:n-1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      activate(next);
      buttons[next].focus();
    });
  });
  activate(0);
  tabs.hidden = false;
  if (!zoom?.showModal) continue;
  const picture = new Image();
  const pane = document.createElement('div');
  pane.className = 'visit-viewport';
  pane.setAttribute('role','region');
  pane.setAttribute('aria-label','Просмотр снимка');
  const scale = document.createElement('button');
  scale.className = 'chip';
  scale.type = 'button';
  scale.textContent = 'Крупнее +';
  zoom.querySelector('form').prepend(scale);
  zoom.append(pane);
  function magnify(event) {
    if (!picture.naturalWidth) return;
    const rect = picture.getBoundingClientRect();
    const x = event.target===picture ? (event.clientX - rect.x)/rect.width : .5;
    const y = event.target===picture ? (event.clientY - rect.y)/rect.height : .5;
    const large = pane.classList.toggle('is-large');
    pane.tabIndex = large ? 0 : -1;
    scale.textContent = large ? 'Вписать' : 'Крупнее +';
    if (large) {
      // Keep the detail being inspected in view, even on a narrow phone.
      picture.style.width = Math.max(rect.width*2, picture.naturalWidth*.9)+'px';
      pane.scrollLeft = x * picture.clientWidth - pane.clientWidth/2;
      pane.scrollTop = y * picture.clientHeight - pane.clientHeight/2;
    } else {
      picture.style.removeProperty('width');
      pane.scrollTo(0,0);
    }
  }
  scale.addEventListener('click',magnify);
  picture.addEventListener('click',magnify);
  zoom.addEventListener('close',()=>{
    pane.classList.remove('is-large');
    pane.tabIndex = -1;
    scale.textContent = 'Крупнее +';
    picture.style.removeProperty('width');
    picture.remove();
  });
  for (const link of gallery.querySelectorAll('.visit-media a')) {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      picture.alt = link.firstElementChild.alt;
      picture.src = link.href;
      pane.append(picture);
      zoom.showModal();
    });
  }
  zoom.addEventListener('click', e => { if (e.target === zoom || e.target === pane) zoom.close(); });
}
