for (const el of document.querySelectorAll('.proof')) {
  const group = el.querySelector('.proof-nav');
  const buttons = [...group.querySelectorAll('button')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const show = step => {
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === step));
      panels[i].hidden = i !== step;
    });
    el.dataset.step = String(step);
  };
  buttons.forEach((button, i) => {
    button.addEventListener('click', () => show(i));
    button.addEventListener('keydown', event => {
      const n = buttons.length;
      const next = {ArrowLeft:(i+n-1)%n, ArrowRight:(i+1)%n, Home:0, End:n-1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      buttons[next].focus();
      show(next);
    });
  });
  const selected = panels.findIndex(panel => '#' + panel.id === location.hash);
  show(Math.max(0, selected));
  group.hidden = false;
}
