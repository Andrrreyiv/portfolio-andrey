const loaders = {
  products: () => import('./play-products.js?v=1'),
  operations: () => import('./play-operations.js?v=1'),
  engagement: () => import('./play-engagement.js?v=1'),
  studio: () => import('./play-studio.js?v=1')
};

// Reveal the relevant part once. Never delay input or hide a control.
const entrances = {
  jetron: ['.pd-uniform','translateY(-10px) scale(.93)'],
  stenarium: ['.pd-pane','translateX(-10px)'],
  'visitor-guide': ['.pd-candles i:not([hidden])','translateY(12px)'],
  sheymarket: ['.pd-stack','rotate(-5deg) scale(.92)'],
  andrianov: ['.ep-pages svg','translateY(8px) scale(.88)'],
  sparks: ['.ep-track i','scaleX(.06)'],
  gglass: ['.ep-route svg','translateX(-12px)'],
  'sales-assistant': ['.ep-bill','translateY(-12px) rotate(2deg)'],
  inventory: ['[data-op-row]','translateY(12px)'],
  estimate: ['.op-slip','translateY(14px) rotate(-1deg)'],
  'field-report': ['.op-track','scaleX(.1)'],
  lookup: ['.op-avatar','rotate(-35deg) scale(.7)'],
  englishgamematters: ['.sp-ticket','perspective(700px) rotateX(10deg) translateY(12px)'],
  'chess-tools': ['.sp-letter','translate(-110px,32px)'],
  neurochessai: ['.sp-choice circle','scale(.5)']
};

function introduce(root, reduced) {
  if (reduced.matches || !window.IntersectionObserver || !root.animate) return;
  const [selector, transform] = entrances[root.dataset.scene];
  const animations = [];
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    if (reduced.matches) return;
    const elements = root.querySelectorAll(selector);
    elements.forEach((element, index) => {
      animations.push(element.animate([{opacity:.32,transform}, {opacity:1,transform:'none'}],
        {duration:480,delay:index*Math.min(80,270/elements.length),easing:'cubic-bezier(.23,1,.32,1)',fill:'backwards'}));
    });
  }, {threshold:.2});
  observer.observe(root);
  function finish() {
    observer.disconnect();
    for (const animation of animations) animation.cancel();
    root.removeEventListener('pointerdown',finish);
    root.removeEventListener('keydown',finish);
    reduced.removeEventListener('change',finish);
  }
  root.addEventListener('pointerdown',finish);
  root.addEventListener('keydown',finish);
  reduced.addEventListener('change',finish);
}

async function activate(section) {
  const root = section.querySelector('.try-scene');
  const reset = section.querySelector('.try-reset');
  const feedback = section.querySelector('.try-feedback');
  const title = feedback.querySelector('strong');
  const text = feedback.querySelector('p');
  const initial = [title.textContent, text.textContent];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = () => !reduced.matches;
  let reveal;
  function report(name, reason) {
    title.textContent = name;
    text.textContent = reason;
    reveal?.cancel();
    if (motion() && feedback.animate) {
      reveal = feedback.animate([{opacity:.5,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:280,easing:'cubic-bezier(.23,1,.32,1)'});
    }
  }

  try {
    const { init } = await loaders[section.dataset.module]();
    const restore = init(root, report, motion, () => {restore();report(...initial);});
    reset.addEventListener('click', () => {
      restore();
      report(...initial);
      if (motion()) reset.querySelector('svg').animate?.([{transform:'rotate(-300deg)'},{transform:'rotate(0)'}],{duration:420});
      // Make the first action reachable after reset, including on small screens.
      root.focus({preventScroll:true});
      if (root.getBoundingClientRect().top < 70) root.scrollIntoView({block:'start',behavior:motion()?'smooth':'instant'});
    });
    root.removeAttribute('inert');
    reset.hidden = false;
    section.dataset.active = '';
    introduce(root, reduced);
  } catch (error) {
    section.querySelector('.try-fallback').hidden = false;
    console.error('Ошибка в интерактивном примере', error);
  }
}

const section = document.querySelector('.tryout[data-module]');
if (section) activate(section);
