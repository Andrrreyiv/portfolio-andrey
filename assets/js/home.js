// Сценарий главной страницы.
import { gsap, ScrollTrigger, SplitText, reduce, lenis, withMotion, ready, splitHeading, batchReveal, loopVideos } from './core.js';

const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

ready(() => {
  // Opening either cover from a partially scrolled view should show the complete scene.
  addEventListener('orbit-scene', () => {
    const bottom = Math.max(0, $('.hero').offsetHeight - innerHeight);
    if (scrollY <= bottom + 1) return;
    if (lenis) lenis.scrollTo(bottom, {immediate:true,force:true});
    else scrollTo({top:bottom,behavior:'instant'});
    ScrollTrigger.update();
  });
  loopVideos();
  alignInitialSection();
  withMotion(() => {
    hero();
    $$('main [data-split]').forEach((h) => { if (!h.closest('.hero')) splitHeading(h); });
    batchReveal('main [data-reveal]:not(.hero [data-reveal])');
    const tickers = [ticker('.ticker-track', 34), ticker('.contact-track', 17)];
    const stopOrbit = orbit();
    finale();
    const sheet = $('#about');
    if (matchMedia('(pointer:fine) and (min-width:768px)').matches) {
      gsap.fromTo(sheet, {clipPath:'inset(0 3% 0 3% round 36px)'}, {
        clipPath:'inset(0 0% 0 0% round 0px)', ease:'none',
        scrollTrigger:{trigger:sheet,start:'top 96%',end:'top 26%',scrub:true}
      });
    }
    startGLAfter();
    return () => { stopOrbit(); tickers.forEach(dispose => dispose?.()); };
  });
});
/* ── первый экран: заголовок по словам, потом подводка лесенкой ── */
function hero() {
  if (reduce) return null;
  const title = $('.hero-title');
  const { words } = SplitText.create(title, { type: 'words', mask: 'words', wordsClass: 'w', reduceWhiteSpace: false });
  gsap.set(title, { visibility: 'visible' });
  return gsap.timeline({ delay: 0 })
    .from(words, { yPercent: 100, duration: .68, ease: 'expo.out', stagger: 0.06 }, 0)
    .to($$('.hero [data-reveal]'), { opacity: 1, y: 0, duration: .56, ease: 'expo.out', stagger: 0.05 }, 0.13);
}

/* ── бегущие строки: бесконечная петля; рывок прокрутки разгоняет её и задаёт направление,
   разгон гаснет сам в общем тике (без новых твинов на каждое событие прокрутки) ── */
function ticker(sel, dur) {
  const track = $(sel);
  if (!track || reduce) return;
  const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: dur, repeat: -1 });
  let dir = 1, boost = 0;
  ScrollTrigger.create({
    onUpdate(self) {
      const v = self.getVelocity();
      if (v) dir = Math.sign(v);
      boost = Math.max(boost, Math.min(Math.abs(v) / 350, 5));
    },
  });
  // скорость подтягивается к цели, а не прыгает: смена направления прокрутки разворачивает строку плавно, через ноль;
  // затухания по времени (deltaRatio), иначе на экране 144 Гц всё гасло в 2,4 раза быстрее
  let ts = 1, on = true;
  const update = () => {
    if (!on) return;
    const k = gsap.ticker.deltaRatio(60);
    boost *= 0.93 ** k; ts += (dir * (1 + boost) - ts) * (1 - 0.92 ** k); loop.timeScale(ts);
  };
  gsap.ticker.add(update);
  // вне экрана строка стоит: зачем двигать то, чего не видно
  ScrollTrigger.create({ trigger: track, start: 'top bottom', end: 'bottom top', onToggle: (s) => { on = s.isActive; loop.paused(!on); } });
  return () => gsap.ticker.remove(update);
}

function orbit() {
  const shape = $('.route-art svg');
  gsap.fromTo(shape, {rotate:-20, scale:.84}, {
    rotate:20, scale:1, ease:'none',
    scrollTrigger:{trigger:'#explore',start:'top 95%',end:'bottom 12%',scrub:.6}
  });
  const links = $$('.route');
  const fan = $$('ellipse',shape);
  const twist = (angle) => gsap.to(fan,{
    attr:{transform:i=>'rotate('+((i-7.5)*angle)+')'}, duration:.65, ease:'power3.out', overwrite:true
  });
  // A single short preview in view. Keep the poster on small screens and data saver.
  const movie = $('.samples video');
  const ctrl = new AbortController();
  if (!navigator.connection?.saveData) {
    ScrollTrigger.create({
      trigger:movie, start:'top 78%', once:true,
      onEnter() {
        if(movie.clientWidth && !reduce) movie.play().catch(()=>{});
      }
    });
    movie.addEventListener('timeupdate', () => {
      if(movie.currentTime >= 4.5) movie.pause();
    }, {signal:ctrl.signal});
  }
  for(const a of links) {
    const active = () => twist(a.dataset.symbol==='knight' ? 10 : 2.4);
    for(const ev of ['mouseenter','focus']) a.addEventListener(ev, active, {signal:ctrl.signal});
    for(const ev of ['mouseleave','blur']) a.addEventListener(ev, () => twist(5.8), {signal:ctrl.signal});
  }
  return () => { ctrl.abort(); movie.pause(); gsap.killTweensOf(fan); twist(5.8).progress(1); };
}

function finale() {
  const el = $('#contact');
  // на телефоне clip-path перерисовывал всю сцену в каждом кадре (замер 18.10, ×4: медиана 15,4 → 8,0 мс без него)
  if (!el || reduce || matchMedia('(max-width: 767px), (pointer: coarse)').matches) return;
  gsap.fromTo(el, { clipPath: 'inset(0% 5% 0% 5% round 48px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 25%', scrub: true },
  });
}
let glApi=null;
const SEQ=[0,1,1,0];

function canGL() {
  if (reduce || navigator.connection?.saveData) return false;
  if ((navigator.hardwareConcurrency || 4) < 4) return false;
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch (e) { return false; }
}

function layout(aspect) {
  const landscape = matchMedia('(min-width:520px) and (min-aspect-ratio:3/2) and (max-height:500px)').matches;
  const wide = aspect >= 1.2 && (innerWidth > 800 || landscape);
  // формы сцен (2–5) стоят призраком за текстом: слева на десктопе, по центру на телефоне
  const scene = wide ? [-aspect * 0.44, -0.04, 0.82] : [0, 0.18, aspect * 0.9];
  // фигуры бежевых глав встают в свободное поле главы: лупа — слева над карточками, напротив
  // заголовка; сеть — справа от шапки, выше первого примера; вопрос — под заголовком слева; на телефоне призраком по центру
  const ghost = [0, 0.2, aspect * 0.86];
  // «АБ» крупнее и выше (низ знака над цифрами первого экрана); альфы на чёрном ниже, чем были: точки теперь
  // светятся и складываются, свет не должен спорить с текстом. На телефоне «?» — у заголовка, а не на ответах.
  return wide
    ? { anchors: [[aspect * 0.50, 0.06, Math.min(0.76, aspect * 0.46)], [0, 0, 1], scene, scene, scene, scene,
        [-aspect * 0.5, 0.22, 0.52], [aspect * 0.5, 0.2, 0.55], [-aspect * 0.62, -0.62, 0.46],
        [aspect * 0.5, -0.5, 0.3], [aspect * 0.5, -0.5, 0.3]],
        alphas: [0.72, 0.3, 0.26, 0.26, 0.26, 0.26, 0.45, 0.4, 0.5, 0.62, 0.62], size: 2.2 }
    : { anchors: [innerWidth <= 800 || aspect <= .9 ? [0, -.46, Math.min(.38, aspect * .78)] : [aspect * .5, .04, aspect * .44], [0, 0, 1], scene, scene, scene, scene, ghost, ghost, [0, 0.62, aspect * 0.5], ghost, ghost],
        alphas: [0.60, 0.26, 0.24, 0.24, 0.24, 0.24, 0.24, 0.22, 0.26, 0.24, 0.24], size: 1.8 };
}

let loadingGL = false;
function startGL() {
  if (glApi || loadingGL || !canGL()) return;
  loadingGL = true;
  const go = () => import('./gl.js').then(async ({ createGL }) => {
    if (reduce) return;
    const mobile = innerWidth < 768;
    const count = mobile ? 3600 : (navigator.hardwareConcurrency || 4) >= 8 ? 11000 : 7500;
    let api;
    try { api = await createGL($('#gl'), { count, layout }); } catch (e) { console.warn('[gl]', e); return; }
    if (!api) return;
    root.classList.toggle('gl-on', !reduce);
    glApi = api;
    signature(api);
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    preference.addEventListener('change', () => root.classList.toggle('gl-on', !preference.matches));
    driveGL(api);
    dispatchEvent(new Event('gl-ready'));
  }).catch(e => console.warn('[gl]', e)).finally(() => { loadingGL = false; });
  ('requestIdleCallback' in window) ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 600);
}
// WebGL стартует после вступления первого экрана: импорт, компиляция и выборка фигур на телефоне ×4 давали
// кадры 160/55/38 мс прямо посреди выезда заголовка (замер 18.10)
// При уходе с обложки возвращаем их прокрутке.
function signature(api) {
  const box = $('.signature'), link = $('a', box);
  const items = [
    ['', 'Все работы', 'cases/'],
    ['knight', 'Проверка хода', 'cases/chess-tools/'],
    ['jersey', 'Форма Jetron', 'cases/jetron/'],
    ['chat', 'Ассистент в чате', 'cases/sparks/'],
    ['wall', 'Стенариум', 'cases/stenarium/'],
    ['browser', 'Сайт агентства', 'cases/andrianov/'],
    ['loupe', 'UX-аудит', 'cases/ux-audit/']
  ];
  let pos = 0;
  function show(next) {
    pos = (next + items.length) % items.length;
    const [key, title, href] = items[pos];
    const a = innerWidth / innerHeight;
    if (key) {
      api.place(a * .50, .06, Math.min(.45, .29 * a));
      api.glyph(key);
    }
    api.focus(key ? 1 : 0);
    link.textContent = title;
    link.href = href;
  }
  box.hidden = false;
  link.href = items[0][2];
  $$('button', box).forEach(btn => btn.addEventListener('click', () => show(pos + Number(btn.dataset.step))));
  box.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    show(pos + (e.key === 'ArrowRight' ? 1 : -1));
  });
  const reset = () => { if (pos) show(0); };
  addEventListener('resize', reset);
  addEventListener('orbit-scene', reset);
  addEventListener('scroll', () => { if (pos && scrollY > innerHeight * .12) reset(); }, { passive: true });
}

function startGLAfter() {
  // The particle program is only needed for the monogram or the next section.
  const gate = new AbortController();
  const startWhenNeeded = () => {
    if (!$('.hero').classList.contains('classic') && scrollY < 12 && !location.hash) return;
    if (gate.signal.aborted) return;
    gate.abort();
    startGL();
  };
  for (const event of ['scroll','orbit-scene','hashchange']) {
    addEventListener(event,startWhenNeeded,{passive:true,signal:gate.signal});
  }
  startWhenNeeded();
}

function driveGL(api) {
  let keys = [], firstHold = 0;
  const docTop = (el) => el.getBoundingClientRect().top + scrollY;
  function build() {
    const vh = innerHeight;
    firstHold = Math.max(0, $('.hero').offsetHeight - vh);
    const contact = docTop($('#contact'));
    keys = [
      [firstHold, 0], [firstHold + vh * .56, 1],
      [contact - vh*.96, 2], [contact - vh*.22, 3]
    ];
    for (let k=1; k<keys.length; k++) keys[k][0] = Math.max(keys[k][0], keys[k-1][0]+1);
  }
  // Высота холста (100lvh), а не innerHeight: на телефоне адресная строка меняет innerHeight при прокрутке,
  // ScrollTrigger такие ресайзы пропускает, и «АБ» прыгал на ~20 px в момент, когда строка пряталась.
  let ch = innerHeight;
  const fine = matchMedia('(pointer: fine)').matches;
  // Вступление: если страница открыта сверху, «АБ» собирается из пыли — у первого экрана появляется событие.
  // Первая же прокрутка отдаёт фазу прокрутке, без борьбы двух анимаций.
  let intro = scrollY < innerHeight * 0.3 ? 0 : 1, introTw = null;
  const endIntro = () => { if (intro < 1) { introTw?.kill(); intro = 1; update(); } };
  if (intro < 1) {
    const o = { v: 0 };
    introTw = gsap.to(o, { v: 1, duration: 2.6, ease: 'power3.out', onUpdate: () => { intro = o.v; update(); } });
    ['wheel', 'touchmove', 'keydown'].forEach((t) => addEventListener(t, endIntro, { passive: true, once: true }));
  }
  // Reassemble the original signature when the illustration gives way to it.
  addEventListener('orbit-scene', () => {
    if (reduce || !$('.hero').classList.contains('classic') || scrollY > firstHold + innerHeight * .3) return;
    introTw?.kill();
    const o = { v: 0 };
    intro = 0;
    introTw = gsap.to(o, {v: 1, duration: 2.2, ease: 'power3.out',
      onUpdate: () => { intro = o.v; update(); }});
  });
  function phase(y) {
    if (!keys.length) return 0;
    if (y <= keys[0][0]) return keys[0][1];
    for (let k = 1; k < keys.length; k++) {
      const [y1, p1] = keys[k], [y0, p0] = keys[k - 1];
      if (y <= y1) return y1 === y0 ? p1 : p0 + (p1 - p0) * (y - y0) / (y1 - y0);
    }
    return keys[keys.length - 1][1];
  }
  function update(self) {
    // позиция из прохода ScrollTrigger (кэш), а не scrollY: чтение scrollY после записи стилей — пересчёт стиля в кадре
    const y = self && self.scroll ? self.scroll() : scrollY;
    if (intro < 1 && y > firstHold + 40) endIntro();
    const p = Math.max(0, Math.min(SEQ.length - 1, phase(y)));
    const seg = Math.min(Math.floor(p), SEQ.length - 2);
    if (intro < 1) api.set(1, 0, intro);   // пыль → «АБ»
    else api.set(SEQ[seg], SEQ[seg + 1], p - seg);
    api.scroll(y);
    api.shift(0, seg === 0 && fine ? Math.max(0, y - firstHold) / ch * 2 : 0);
  }
  // Опоры строятся до триггера: create() сразу зовёт onUpdate.
  const remeasure = () => { ch = $('#gl').clientHeight || innerHeight; build(); update(); };
  remeasure();
  ScrollTrigger.addEventListener('refresh', remeasure);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update });
}
// Align a fresh navigation after layout, without disturbing history or manual scrolling.
function alignInitialSection() {
  const hash = location.hash;
  const target = document.getElementById(hash.slice(1));
  if (!target || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return;
  const controller = new AbortController();
  const cancel = () => controller.abort();
  for (const event of ['pointerdown','wheel','touchstart','keydown','hashchange']) {
    addEventListener(event,cancel,{signal:controller.signal,once:true,passive:true});
  }
  const align = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (controller.signal.aborted || hash !== location.hash) return;
    if (target.closest('main')) {
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = target.getBoundingClientRect().top + scrollY - margin;
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(top,{immediate:true,force:true});
      } else scrollTo({top,behavior:'instant'});
      ScrollTrigger.update();
    }
    cancel();
  }));
  if(document.readyState==='complete') align();
  else addEventListener('load',align,{once:true,signal:controller.signal});
}
