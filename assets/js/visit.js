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
  for (const link of gallery.querySelectorAll('.visit-media a')) {
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      picture.alt = link.firstElementChild.alt;
      picture.src = link.href;
      zoom.append(picture);
      zoom.showModal();
    });
  }
  zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
}
