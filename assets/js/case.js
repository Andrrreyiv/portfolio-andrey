// Сценарий страницы кейса: заголовок по словам, управляемый фрагмент с действием продукта,
// цифра-табло перекатывается по разрядам, схемы и шаги дорисовываются прокруткой.
// Разметку сборка отдаёт в финальном состоянии: без JS и при reduced-motion всё видно сразу.
import { gsap, ScrollTrigger, withMotion, ready, batchReveal, countUp, loopVideos } from './core.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

ready(() => {
  loopVideos();
  withMotion(animateCase);
});

function animateCase() {
  // These decorative fragments rearrange text nodes. Restore them along with GSAP's styles.
  const snapshots = $$('.c-num-v, .c-frag .rm-n')
    .map(el => [el, el.cloneNode(true)]);
  // С первого кадра читаются и задача, и способы связи.
  gsap.from('.c-title', {y: 10, duration: .58, ease: 'power3.out'});
  gsap.from('.c-frag', {scale: .975, y: 12, duration: .76, ease: 'power3.out'});
  gsap.from('.c-implementation', {'--progress':0, duration:.85, ease:'power2.out',
    scrollTrigger:{trigger:'.c-implementation', start:'top 94%', once:true}});
  gsap.from('.c-kicker, .c-task, .c-acts, .work-tools', {y:6, duration:.45, ease:'power2.out', stagger:.04});
  // Запускаем только при появлении схемы, один раз. withMotion учитывает настройку ОС.
  const flow = $('.scope-flow');
  if (flow) {
    const timeline = gsap.timeline({scrollTrigger:{trigger:flow,start:'top 84%',once:true}});
    $$('.scope-flow li').forEach((item, index) => {
      const t = index * .16;
      timeline.from($('.scope-symbol',item), {scale:.8, duration:.45, ease:'back.out(1.7)'}, t)
        .from(item, {'--draw':0, duration:.47, ease:'power2.inOut'}, t)
        .from([$('h3',item),$('p',item)], {y:10,opacity:.6,stagger:.05,duration:.48,ease:'power2.out'},t);
    });
  }
  shots();   // до batchReveal: кадры работ выходят своим языком, а не общим проявлением
  batchReveal('main [data-reveal]:not(.c-hero [data-reveal])');
  countUp('.c-metrics dt');
  odometer($('.c-num-v'));
  const frag = $('.c-frag [data-frag]');
  const play = frag && players[frag.dataset.frag]?.(frag);
  let release;
  if (play && frag.dataset.frag !== 'video') release = sceneControls(frag, play);
  else if (play) ScrollTrigger.create({ trigger: frag, start: 'top 80%', once: true, onEnter: () => play.delay(0.55).play() });
  $$('.c-dg').forEach(diagram);
  $$('.c-steps').forEach(steps);
  // бежевая полоса цифр входит карточкой, как листы главной и финал (только мышь: clip-path по прокрутке на таче дорог)
  if (matchMedia('(pointer: fine)').matches) {
    $$('.c-band').forEach((b) => gsap.fromTo(b, { clipPath: 'inset(0% 4% 0% 4% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: b, start: 'top 95%', end: 'top 35%', scrub: true },
    }));
  }
  // обложка следующего кейса раскрывается из карточки тем же языком, что бежевые листы и финал главной;
  // на тач-экранах без анимации: clip-path по прокрутке перерисовывает картинку в каждом кадре
  if (matchMedia('(pointer: fine)').matches) {
    gsap.fromTo('.c-next-shot', { clipPath: 'inset(10% 8% 10% 8% round 28px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 18px)', ease: 'none',
      scrollTrigger: { trigger: '.c-next', start: 'top 85%', end: 'bottom bottom', scrub: true },
    });
  }
  return () => {
    release?.();
    snapshots.forEach(([el, original]) => el.replaceChildren(...original.childNodes));
    $$('.c-steps').forEach(el => el.style.removeProperty('--p'));
    $$('.c-steps .on').forEach(el => el.classList.remove('on'));
  };
}

// Тот же элемент сохраняет фокус, пока действие меняется с паузы на повтор.
// Выход за экран и открытие видео не сбрасывают ручную паузу.
function sceneControls(fig, timeline) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'frag-play';
  const caption = $('.frag-cap', fig);
  caption.append(button);
  const label = { play: 'Продолжить', pause: 'Пауза', replay: 'Повторить' };
  let inView = false, paused = false, finished = false;
  function sync() {
    const active = inView && !document.hidden && !paused && !finished &&
      !document.documentElement.classList.contains('viewer-active');
    timeline.paused(!active);
    fig.classList.toggle('is-running', active);
    const state = finished ? 'replay' : paused ? 'play' : 'pause';
    if (button.dataset.action !== state) {
      button.dataset.action = state;
      button.textContent = label[state];
    }
  }
  timeline.eventCallback('onComplete', () => { finished = true; sync(); });
  button.addEventListener('click', () => {
    if (finished) {
      finished = false;
      timeline.pause(0);
      if (fig.getBoundingClientRect().top < 0) fig.scrollIntoView({block:'start', behavior:'instant'});
    } else paused = !paused;
    sync();
  });
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  }, {rootMargin:'0px 0px -14% 0px'});
  observer.observe(fig);
  const viewer = new MutationObserver(sync);
  viewer.observe(document.documentElement, {attributes:true, attributeFilter:['class']});
  document.addEventListener('visibilitychange', sync);
  sync();
  return () => {
    observer.disconnect();
    viewer.disconnect();
    document.removeEventListener('visibilitychange', sync);
    fig.classList.remove('is-running');
    button.remove();
    $('.tg-typing', fig)?.remove();
  };
}

/* ── кадры работы в кейсе раскрываются тем же языком, что сцены ленты на главной: шторка снизу и лёгкий наезд,
   текст продукта — следом лесенкой. Один раз, по времени, когда кадр доехал до экрана. ── */
function shots() {
  const corner = getComputedStyle(document.documentElement).getPropertyValue('--r').trim();
  $$('.c-prod, .c-screens > .shot, .c-gallery > .shot, .c-split-shot, .c-video').forEach((f) => {
    f.removeAttribute('data-reveal');
    const frame = f.matches('.shot') ? f : $('.shot', f);
    if (!frame) return;
    const tl = gsap.timeline({ paused: true })
      .from(frame, { clipPath: `inset(100% 0% 0% 0% round ${corner})`, duration: .85, ease: 'expo.out' }, 0)
      .from($$('img, video', frame), { scale: 1.055, duration: 1.1, ease: 'expo.out' }, 0);
    const text = $$('.c-prod-body > *, figcaption', f);
    if (text.length) tl.from(text, { x: () => Math.min(innerWidth * .03, 36), autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.06 }, 0.1);
    ScrollTrigger.create({ trigger: f, start: 'top 82%', once: true, onEnter: () => tl.play() });
  });
}

/* ── цифра-табло: каждая цифра — барабан 0…9 0…9, крутится на полный круг и встаёт на свою ──
   Читалке остаётся исходный текст, барабаны скрыты от неё. */
function odometer(el) {
  if (!el) return;
  const text = el.textContent;
  const vis = el.cloneNode(true);
  const walk = document.createTreeWalker(vis, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  const cols = [];
  for (const node of nodes) {
    if (!/\d/.test(node.data)) continue;
    const frag = document.createDocumentFragment();
    for (const ch of node.data) {
      if (!/\d/.test(ch)) { frag.append(ch); continue; }
      const d = document.createElement('span');
      d.className = 'odo';
      const reel = document.createElement('span');
      reel.innerHTML = '0123456789'.repeat(2).split('').map((x) => `<span>${x}</span>`).join('');
      d.append(reel);
      frag.append(d);
      cols.push([reel, +ch]);
    }
    node.replaceWith(frag);
  }
  if (!cols.length) return;
  const sr = document.createElement('span');
  sr.className = 'sr';
  sr.textContent = text;
  const box = document.createElement('span');
  box.setAttribute('aria-hidden', 'true');
  box.append(...vis.childNodes);
  el.replaceChildren(sr, box);
  // правый разряд крутится дольше — табло «доезжает» справа налево, как механическое
  cols.forEach(([reel, d], i) => gsap.fromTo(reel, { yPercent: 0 }, {
    yPercent: -(10 + d) * 5, duration: 1.5 + (i / cols.length) * 0.9, ease: 'expo.out', delay: 0.5,
  }));
}

/* ── живые фрагменты: каждый возвращает остановленный таймлайн, стартует по появлению ── */
const players = {
  // старые кейсы: видео играет само (loopVideos), а второй предмет той же работы въезжает к окну
  video(fig) {
    const sub = $('.frag-sub', fig);
    if (!sub || getComputedStyle(sub).display === 'none') return null;
    return gsap.timeline({ paused: true }).from(sub, { autoAlpha: 0, y: 70, rotation: 5, duration: 1.2, ease: 'expo.out' });
  },

  // Телефон подносят к QR, ученики входят, комната готова к игре.
  room(fig) {
    const n = $('.rm-n', fig), qr = $('.rm-qr', fig), beam = $('.rm-beam', fig), status = $('.rm-ready', fig), phone = $('.rm-phone', fig);
    const people = $$('.rm-players li', fig);
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    gsap.set(people, { autoAlpha: 0, scale: 0.6 });
    gsap.set(status, { autoAlpha: 0 });
    n.textContent = '0';
    if (getComputedStyle(phone).display !== 'none') {
      gsap.set(phone, { yPercent: 70, rotation: -16, autoAlpha: 0 });
      tl.to(phone, { yPercent: 0, rotation: -7, autoAlpha: 1, duration: 1.1 });
    }
    beam.style.top = `${qr.offsetTop}px`;
    tl.fromTo(beam, { autoAlpha: 1, y: 0 }, { y: qr.offsetHeight, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, '-=0.5')
      .to(beam, { autoAlpha: 0, duration: 0.25 });
    const joined = tl.duration();
    people.forEach((p, i) => {
      const time = joined + i * .28;
      tl.to(p, { autoAlpha: 1, scale: 1, duration: .55 }, time)
        .set(n, { textContent: String(i + 1) }, time)
        .fromTo(n, { yPercent: 45, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .24, immediateRender: false }, time);
    });
    tl.to(status, { autoAlpha: 1, duration: .3 });
    return tl;
  },

  // Все реплики на одной шкале времени. Пауза и повтор не переставляют сообщения в DOM.
  chat(fig) {
    const feed = $('.tg-feed', fig), items = $$('.tg-feed > li', fig), sheet = $('.ch-sheet', fig);
    const typing = document.createElement('li');
    typing.className = 'tg-m tg-typing';
    typing.setAttribute('aria-hidden', 'true');
    typing.innerHTML = '<i></i><i></i><i></i>';
    feed.append(typing);
    const sizes = items.map(li => li.offsetHeight + 8);
    const indicator = typing.offsetHeight + 8;
    gsap.set([...items, typing], { display: 'none' });
    const tl = gsap.timeline({ paused: true });
    if (sheet && getComputedStyle(sheet).display !== 'none') {
      tl.from(sheet, { autoAlpha: 0, y: 28, rotation: -11, duration: .65, ease: 'expo.out' });
    }
    items.forEach((li, i) => {
      const answer = li.classList.contains('tg-answer');
      const bot = i > 0 && !answer;
      if (bot) tl.set(typing, { display:'flex' }, '+=.22')
        .fromTo(feed, {y:indicator}, {y:0, duration:.28, immediateRender:false})
        .set(typing, {display:'none'}, '+=.32');
      const at = tl.duration() + (answer ? .85 : 0);
      tl.set(li, {display: i ? 'block' : 'grid'}, at)
        .fromTo(feed, {y:sizes[i] - (bot ? indicator : 0)}, {y:0, duration:.42, ease:'expo.out', immediateRender:false}, at)
        .fromTo(li, {opacity:0}, {opacity:1, duration:.32, immediateRender:false}, at);
    });
    return tl;
  },

  // ассистент: покупатель пишет в телефоне → в CRM видно, что получила модель, метки на глазах закрывают имя и телефон →
  // поля карточки заполняются → ассистент отвечает → «передано менеджеру»
  mask(fig) {
    const msgs = $$('.as-m', fig), crm = $('.as-crm', fig), prompt = $('.as-prompt', fig), plates = $$('.as-prompt .tag b', fig);
    const dds = $$('.as-crm dd', fig), hand = $('.as-hand', fig), phone = $('.as-phone', fig);
    const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
    gsap.set(plates, { clipPath: 'inset(0 100% 0 0 round 5px)' });
    gsap.set(msgs.slice(1), { autoAlpha: 0, y: 18 });
    tl.from(phone, { autoAlpha: 0, y: 50, duration: 1 })
      .to(msgs[1], { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.3')
      .from(crm, { autoAlpha: 0, x: -30, duration: 1 }, '-=0.2')
      .from(prompt, { autoAlpha: 0, y: 12, duration: 0.6 }, '-=0.5');
    plates.forEach((p, i) => tl.to(p, { clipPath: 'inset(0 0% 0 0 round 5px)', duration: 0.55, ease: 'power3.inOut' }, i ? '+=0.2' : '+=0.3'));
    tl.from(dds, { autoAlpha: 0, x: -10, duration: 0.5, stagger: 0.2 }, '+=0.15')
      .to(msgs[2], { autoAlpha: 1, y: 0, duration: 0.7 }, '-=0.3')
      .from(hand, { autoAlpha: 0, x: -12, duration: 0.6 }, '+=0.1')
      .fromTo($('i', hand), { boxShadow: '0 0 0 0 rgba(30,138,94,.55)' }, { boxShadow: '0 0 0 10px rgba(30,138,94,0)', duration: 1.2, ease: 'power2.out', repeat: 1 }, '-=0.2');
    return tl;
  },

  // ML: зёрна прорастают из центров кристаллизации, потом три входа сходятся в модель

};

/* ── схема: узлы проявляются по порядку чтения, связи прорисовываются (pathLength=1), один раз ── */
function diagram(fig) {
  const svg = [...fig.querySelectorAll('svg')].find((s) => s.getBoundingClientRect().width > 0);
  if (!svg) return;
  const nodes = $$('.dg-node', svg), edges = $$('.dg-edge[pathLength]', svg);
  if (!nodes.length) return;
  // наконечники стрелок живут в <marker> и иначе видны раньше своих линий — проявляются в конце
  const tips = $$('.dg-tip, .dg-alt', svg);
  gsap.set(nodes, { autoAlpha: 0, y: 14 });
  gsap.set(edges, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(tips, { autoAlpha: 0 });
  const tl = gsap.timeline({ paused: true });
  tl.to(nodes, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'expo.out', stagger: 0.11 })
    .to(edges, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut', stagger: 0.11 }, 0.25)
    .to(tips, { autoAlpha: 1, duration: 0.45, ease: 'power2.out' }, '-=0.3');
  ScrollTrigger.create({ trigger: fig, start: 'top 72%', once: true, onEnter: () => tl.play() });
}

/* ── шаги: линия дорисовывается прокруткой, точка шага загорается, когда линия до неё дошла ── */
function steps(ol) {
  const items = $$('li', ol);
  ol.style.setProperty('--p', 0);
  ScrollTrigger.create({
    trigger: ol, start: 'top 72%', end: 'bottom 62%', scrub: true,
    onUpdate: ({ progress }) => {
      ol.style.setProperty('--p', progress.toFixed(3));
      const at = progress * ol.offsetHeight;
      items.forEach((li) => li.classList.toggle('on', li.offsetTop + 20 <= at + 1));
    },
  });
}
