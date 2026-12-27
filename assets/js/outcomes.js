// В выборочных задачах схема дополняет объяснение внутри существующего details.
const answers = document.querySelector('template[data-oc-answers]');
if (answers) {
  const routes = [...answers.content.children];
  document.querySelectorAll('.choice-list details').forEach((choice, index) => {
    if (routes[index]) choice.append(routes[index]);
  });
}

const scene = document.querySelector('.oc');
if (scene) {
  const panels = [...scene.querySelectorAll('.oc-item')];
  const mark = () => {
    const current = scene.querySelector('input:checked')?.value;
    for (const panel of panels) panel.classList.toggle('oc-current', panel.dataset.scene === current);
  };
  scene.addEventListener('change', mark);
  if (!CSS.supports('selector(:has(*))')) {
    scene.classList.add('oc-legacy');
    mark();
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        mark();
      }
    }, { threshold: .22 });
    observer.observe(scene);
  }
}
