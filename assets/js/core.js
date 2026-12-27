// Общее для главной и страниц кейсов: тема, плавная прокрутка, навигация, появления, магнит, счётчики.
// GSAP, ScrollTrigger, SplitText и Lenis подключены обычными <script defer> перед модулем.
const { gsap, ScrollTrigger, SplitText, Lenis } = window;
gsap.registerPlugin(ScrollTrigger, SplitText);
// Mark the page ready only once its own module has initialized.

export { gsap, ScrollTrigger, SplitText };
const motion = matchMedia('(prefers-reduced-motion: reduce)');
export let reduce = motion.matches;
export const fine = matchMedia('(pointer: fine)').matches;
const root = document.documentElement;

// Снимок пришёл (или не придёт) — гасим блик ожидания в рамке .shot (base.css).
document.querySelectorAll('.shot > img').forEach((img) => {
  const shot = img.parentElement;
  const done = () => shot.classList.add('is-ready');
  if (img.complete) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
});

/* ── плавная прокрутка. Lenis крутит тот же тик, что и GSAP: один кадр — одно обновление.
   На тач-экранах Lenis сам отдаёт прокрутку системе (syncTouch выключен по умолчанию). ── */
export let lenis = null;
const tick = (t) => lenis?.raf(t * 1000);
function syncMotion() {
  reduce = motion.matches;
  if (reduce) {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  } else if (Lenis && !lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    if (root.classList.contains('menu-open') || root.classList.contains('viewer-active')) lenis.stop();
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
  }
}
syncMotion();
motion.addEventListener('change', syncMotion);

// Keep one instance of each scroll effect and revert it when the OS preference changes.
export function withMotion(setup) {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', setup);
}

export function scrollToTarget(target) {
  // высота меню при прокрутке — 64 px; сверху страницы она 76, и цель уходила на 12 px
  // Use one CSS scroll margin for clicks, browser history and direct fragment links.
  // плавный разгон и торможение (quart in-out): у Lenis по умолчанию expo-out, он срывается с места рывком
  const ease = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
  if (lenis) lenis.scrollTo(target, { duration: 1.5, easing: ease });
  else target.scrollIntoView({ block: 'start', behavior: 'instant' });
}

// Якоря этой же страницы ведём через Lenis, иначе браузер прыгает мимо плавной прокрутки.
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href*="#"]');
  if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
      a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  // Save the previous position before moving, including for instant jumps.
  if (location.hash !== url.hash) history.pushState(history.state, '', url.hash);
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  scrollToTarget(target);
});

/* ── навигация: плотный фон после первого экрана, прячется при прокрутке вниз ── */
const nav = document.getElementById('nav');
if (nav) {
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      nav.classList.toggle('scrolled', y > 40);
      nav.classList.toggle('hide', y > 480 && y > last && !nav.contains(document.activeElement) && !nav.classList.contains('open'));
      last = y;
    },
  });

  /* меню перенимает тон главы под собой (tokens.css, «Тона секций»): над бумагой — бумажное.
     Наблюдатель смотрит на настоящую вёрстку, поэтому отступ закреплённой ленты ему не мешает. */
  // Бежевых глав несколько, поэтому тон считаем по всему набору под меню: иначе запоздалое «ушла»
  // от одной главы снимало класс, который поставила другая. Слой .tone-bands лежит вне main и не считается.
  const tones = document.querySelectorAll('main .tone-paper');
  if (tones.length) {
    const under = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => (isIntersecting ? under.add(target) : under.delete(target)));
      nav.classList.toggle('tone-paper', under.size > 0);
    }, { rootMargin: '0px 0px -95% 0px' });
    tones.forEach((sec) => io.observe(sec));
  }

  /* меню разделов на узких экранах: Esc, клик по пункту или поворот экрана закрывают его */
  const btn = document.getElementById('menu-btn');
  const setOpen = (open) => {
    if (open === nav.classList.contains('open')) return;
    nav.classList.toggle('open', open);
    root.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (lenis) open ? lenis.stop() : lenis.start();
    const links = nav.querySelector('.nav-links');
    links.toggleAttribute('data-lenis-prevent', open);
    if (open) links.scrollTop = 0;
  };
  if (btn) {
    btn.addEventListener('click', (e) => {
      setOpen(!nav.classList.contains('open'));
      if (!e.detail && nav.classList.contains('open')) requestAnimationFrame(() => {
        if (nav.classList.contains('open') && document.activeElement === btn)
          nav.querySelector('.nav-links a').focus({ preventScroll: true });
      });
    });
    nav.querySelectorAll('a[href]').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus({ preventScroll: true }); }
    });
    const outside = e => { if (!nav.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    addEventListener('popstate', () => setOpen(false));
    addEventListener('pagehide', () => setOpen(false));
    matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }
}

/* ── прогресс прокрутки: одна линия scaleX, компоновщику — только transform ── */
const bar = document.querySelector('.progress');
if (bar) gsap.to(bar, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });   // без своего сглаживания: его даёт Lenis

/* ── тема: новая вырастает кругом из кнопки. Радиус — до дальнего угла экрана,
   чтобы круг всегда закрывал страницу, где бы кнопка ни стояла. ── */
const themeBtn = document.getElementById('theme');
const meta = document.querySelector('meta[name="theme-color"]');
const paintMeta = () => meta?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg').trim());
if (themeBtn) {
  const flip = () => {
    const light = root.dataset.theme === 'light';
    if (light) delete root.dataset.theme; else root.dataset.theme = 'light';
    try { localStorage.setItem('theme', light ? 'dark' : 'light'); } catch (e) { /* хранилище закрыто — тема живёт до перезагрузки */ }
    // чтение стилей для meta и частиц — следующим кадром: в колбэке перехода оно стоило 16–22 мс
    requestAnimationFrame(() => { paintMeta(); window.dispatchEvent(new Event('themechange')); });
  };
  themeBtn.addEventListener('click', () => {
    if (!document.startViewTransition || reduce) { flip(); return; }
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    root.style.setProperty('--vt-x', x + 'px');
    root.style.setProperty('--vt-y', y + 'px');
    root.style.setProperty('--vt-r', Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 'px');
    // круг — только у смены темы; переход между страницами — свой (vt-theme отличает их в base.css)
    root.classList.add('vt-theme');
    document.startViewTransition(flip).finished.finally(() => root.classList.remove('vt-theme'));
  });
  paintMeta();
}

/* Связываем выбранную обложку с первым экраном кейса. После возврата
   из кэша браузера временное имя не должно остаться у предыдущей карточки. */
let pendingCover;
document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href]');
  pendingCover = null;
  if (!link || reduce || event.button || event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
  if (link.matches('.latest-link,.catalog-link:not(.ix-a),.c-next-in')) {
    pendingCover = {href:link.href, node:link.querySelector('.latest-shot,.catalog-cover,.c-next-shot')};
  }
}, true);
addEventListener('pageswap', event => {
  const cover = pendingCover;
  pendingCover = null;
  if (reduce || !event.viewTransition || !cover?.node || !cover.node.isConnected) return;
  if (event.activation?.entry?.url && event.activation.entry.url !== cover.href) return;
  const previous = document.querySelector('.c-frag');
  if (previous) previous.style.viewTransitionName = 'none';
  cover.node.style.viewTransitionName = 'shot';
  const reset = () => {
    cover.node.style.removeProperty('view-transition-name');
    previous?.style.removeProperty('view-transition-name');
    removeEventListener('pageshow', reset);
  };
  addEventListener('pageshow',reset,{once:true});
  event.viewTransition.finished.then(reset,reset);
});

/* ── магнит на главных кнопках: пишет только --tx/--ty, нажатие остаётся за CSS ── */
if (fine) {
  document.querySelectorAll('[data-magnet]').forEach((b) => {
    let raf = 0, ev = null;
    const apply = () => {
      raf = 0;
      if (reduce) return;
      const r = b.getBoundingClientRect();
      b.style.setProperty('--tx', ((ev.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + 'px');
      b.style.setProperty('--ty', ((ev.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px');
    };
    b.addEventListener('pointermove', (e) => { ev = e; if (!reduce && !raf) raf = requestAnimationFrame(apply); });
    b.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf); raf = 0;
      b.style.removeProperty('--tx'); b.style.removeProperty('--ty');
    });
  });
}

/* ── заголовки по словам: слово выезжает из-под маски. Режем после загрузки шрифтов,
   иначе переносы посчитаются по запасному шрифту и строки поедут. ── */
export function splitHeading(el, { delay = 0, trigger = true } = {}) {
  if (reduce) return null;
  const split = SplitText.create(el, { type: 'words', mask: 'words', wordsClass: 'w', reduceWhiteSpace: false });
  gsap.set(el, { visibility: 'visible' });
  const tween = gsap.from(split.words, {
    yPercent: 125, duration: 1.15, ease: 'expo.out', stagger: 0.05, delay,
    scrollTrigger: trigger ? { trigger: el, start: 'top 86%', once: true } : undefined,
  });
  return { split, tween };
}

/* ── появления блоков пачками: соседи в одной пачке идут лесенкой ── */
export function batchReveal(selector) {
  if (reduce) return;
  ScrollTrigger.batch(selector, {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true }),
  });
}

/* ── счётчики: в разметке уже стоит итоговое число, анимация только поверх ── */
/* ── видео работ: играют только пока видны (экономия батареи и трафика), грузятся при первом показе.
   reduced-motion и saveData — только постер: видео не стартует вовсе. ── */
export function loopVideos(scope = document) {
  const vids = [...scope.querySelectorAll('video.loop')];
  if (!vids.length || navigator.connection?.saveData) return;
  // Играет одно видео за раз — самое крупное из видимых: два ролика разом вдвое резали частоту кадров
  // (замер 18.10, сцена Jetron: 15,4 → 7,8 мс на кадр). Где видимых два, они сменяют друг друга по кругу:
  // доиграл круг — пауза, играет соседний, так что и форма, и футболки остаются живыми.
  const area = new Map();
  const held = new WeakSet();
  let playing = null;
  const visible = () => [...area].filter(([v, a]) => a > 0 && !held.has(v)).sort((x, y) => y[1] - x[1]).map(([v]) => v);
  const start = (v) => {
    const previous = playing;
    playing = v;
    if (previous && previous !== v) previous.pause();
    if (!v || document.hidden || document.querySelector('dialog[open]')) return;
    // play() сам начнёт загрузку даже при preload="none". load() сбросил бы выбранный источник.
    v.play().catch(() => { /* автозапуск запрещён — остаётся постер */ });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting, intersectionRatio, intersectionRect: r }) =>
      area.set(target, isIntersecting && intersectionRatio >= 0.25 ? r.width * r.height : 0));
    const vis = visible();
    if (!reduce && !vis.includes(playing)) start(vis[0] || null);
  }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
  const refresh = () => start(reduce || document.hidden ? null : (visible()[0] || null));
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  vids.forEach((v) => {
    io.observe(v);
    v.addEventListener('pause', () => {
      if (playing === v && !document.hidden && !document.querySelector('dialog[open]') && v.paused && !v.ended) {
        held.add(v);
        playing = null;
      }
    });
    v.addEventListener('play', () => {
      held.delete(v);
      if (playing && playing !== v) playing.pause();
      playing = v;
    });
    let last = 0;
    v.addEventListener('timeupdate', () => {
      const wrapped = v.currentTime < last - 0.5;   // loop не шлёт ended: круг узнаём по откату времени
      last = v.currentTime;
      if (!wrapped || v !== playing) return;
      const vis = visible();
      if (vis.length > 1) start(vis[(vis.indexOf(v) + 1) % vis.length]);
    });
  });
}

// Число ищем в тексте сами (разметку не трогаем, цифры по-прежнему из cases.json): «228 724», «700+», «−50%»,
// «0,13 → 0». Приставки и хвосты остаются как есть; у «было → стало» правое число считается от левого.
// В конце — ровно исходный текст. Ширину держим заранее, иначе соседние цифры ездили бы при счёте.
const NUM = /\d{1,3}(?:[\s  ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/;
const num = (s) => parseFloat(s.replace(/[\s  ]/g, '').replace(',', '.'));
/** Готовит счёт в элементе и возвращает запуск (повторный вызов — пустой), либо null, если считать нечего. */
export function counter(el) {
  if (reduce) return null;
  if (el._count) return el._count;   // уже подготовлен (смена раскладки десктоп ↔ телефон): второй раз от «0» не считать
  const nodes = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) if (/\d/.test(w.currentNode.data)) nodes.push(w.currentNode);
  if (!nodes.length) return null;
  const node = nodes[nodes.length - 1], orig = node.data, m = orig.match(NUM);
  const arrow = el.textContent.includes('→') && nodes.length > 1;
  const m0 = arrow ? nodes[0].data.match(NUM) : null;
  const to = num(m[0]), from = m0 ? num(m0[0]) : 0;
  const dec = Math.max((m[0].split(',')[1] || '').length, m0 ? (m0[0].split(',')[1] || '').length : 0);
  const fmt = (v) => v.toLocaleString('ru-RU', { minimumFractionDigits: dec, maximumFractionDigits: dec }).replace(/\s/g, ' ');
  const head = orig.slice(0, m.index), tail = orig.slice(m.index + m[0].length), o = { v: from };
  el.style.minWidth = `${Math.ceil(el.getBoundingClientRect().width)}px`;
  node.data = head + fmt(from) + tail;
  let started = false, tween;
  const finish = () => {
    started = true;
    tween?.kill();
    node.data = orig;
    motion.removeEventListener('change', finish);
  };
  motion.addEventListener('change', finish);
  return (el._count = () => {
    if (started) return;
    started = true;
    // The value belongs to the project, not the current desktop/mobile timeline.
    // Schedule outside the matchMedia context so its revert cannot reset the figure.
    requestAnimationFrame(() => {
      if (reduce || node.data === orig) return finish();
      tween = gsap.to(o, {
        v: to, duration: arrow ? 1.6 : 1.4, ease: 'expo.out', delay: 0.15,
        onUpdate: () => { node.data = head + fmt(o.v) + tail; },
        onComplete: finish,
      });
    });
  });
}
/** Счёт при появлении на экране (по вертикальной прокрутке). */
export function countUp(selector) {
  document.querySelectorAll(selector).forEach((el) => {
    const play = counter(el);
    if (play) ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: play });
  });
}

/* Запуск после шрифтов: от них зависят переносы, а значит и все отметки ScrollTrigger. */
export function ready(fn) {
  const go = () => {
    try {
      fn();
      ScrollTrigger.refresh();
      root.classList.add('js');
      window.__siteOk = true;
    } catch (error) {
      root.classList.remove('js');
      throw error;
    }
  };
  (document.fonts?.ready || Promise.resolve()).then(go);
  addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
