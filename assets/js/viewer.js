// Снимки внутри кейса. Кадр и его исходное изображение остаются на месте:
// их появлением по-прежнему управляют core.js и case.js.
import { moments } from './moments.js?v=16';
import { lenis, reduce } from './core.js?v=2';

const photos = [...document.querySelectorAll(
  ':is(.c-gallery, .c-screens, .c-prod, .c-split) .shot > img',
)].filter(img => !img.closest('a,button'));
photos.push(...document.querySelectorAll('.ix-th[data-full]'));
if (photos.length && window.HTMLDialogElement?.prototype.showModal) mount();

function mount() {
  const icon = path => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const plus = icon('M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5M7.5 10.5h6M10.5 7.5v6');
  const minus = icon('M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM16 16l5 5M7.5 10.5h6');
  const count = n => String(n).padStart(2, '0');
  const single = photos.length === 1;
  const modal = document.createElement('dialog');
  modal.className = 'viewer';
  modal.setAttribute('aria-label', 'Снимки проекта');
  modal.setAttribute('aria-describedby', 'viewer-caption');
  modal.setAttribute('data-lenis-prevent', '');
  modal.innerHTML = `
    <div class="viewer-bar">
      <div class="viewer-index mono">${single ? 'Снимок проекта' : 'Кадр <b></b> / ' + count(photos.length)}</div>
      <button type="button" class="viewer-zoom"></button>
      <button type="button" class="viewer-close" aria-label="Закрыть" autofocus>${icon('M5 5l14 14M19 5 5 19')}</button>
    </div>
    <div class="viewer-stage" role="group">
      <img alt="" draggable="false">
      <p class="viewer-error" role="status" hidden>Не удалось загрузить снимок</p>
    </div>
    <div class="viewer-foot">
      <button type="button" class="viewer-prev" aria-label="Предыдущий снимок" ${single ? 'hidden' : ''}>${icon('M21 12H3M10 5l-7 7 7 7')}</button>
      <p id="viewer-caption" aria-live="polite" aria-atomic="true"></p>
      <button type="button" class="viewer-next" aria-label="Следующий снимок" ${single ? 'hidden' : ''}>${icon('M3 12h18M14 5l7 7-7 7')}</button>
    </div>`;
  document.body.append(modal);
  const find = sel => modal.querySelector(sel);
  const stage = find('.viewer-stage'), picture = find('img'), zoom = find('.viewer-zoom');
  const error = find('.viewer-error'), root = document.documentElement;
  let position = 0, trigger, resume = false, touch, drag;

  function scale(on, point) {
    // В точке нажатия остаётся та же деталь, если позволяют края фотографии.
    const r = picture.getBoundingClientRect();
    const x = point ? (point.clientX - r.left) / r.width : .5;
    const y = point ? (point.clientY - r.top) / r.height : .5;
    stage.classList.toggle('is-zoom', on);
    zoom.innerHTML = on ? minus : plus;
    zoom.title = on ? 'Показать целиком' : 'Увеличить';
    zoom.setAttribute('aria-label', zoom.title);
    picture.style.width = on ? Math.max(picture.naturalWidth, r.width * 1.7) + 'px' : '';
    if (on) {
      stage.scrollLeft = x * picture.clientWidth - (point ? point.clientX - stage.getBoundingClientRect().left : stage.clientWidth / 2);
      stage.scrollTop = y * picture.clientHeight - (point ? point.clientY - stage.getBoundingClientRect().top : stage.clientHeight / 2);
      stage.tabIndex = 0;
      stage.setAttribute('aria-label', 'Увеличенный снимок');
      stage.focus({ preventScroll: true });
    } else {
      stage.removeAttribute('tabindex');
      stage.removeAttribute('aria-label');
      if (document.activeElement === stage) zoom.focus({ preventScroll: true });
    }
  }

  // srcset сборки упорядочен по ширине. Полный файл запрашиваем только при открытии.
  function show(index) {
    position = (index + photos.length) % photos.length;
    const source = photos[position];
    if (!single) find('.viewer-index b').textContent = count(position + 1);
    const caption = find('#viewer-caption');
    caption.textContent = source.dataset.description || source.alt;
    caption.scrollTop = 0;
    scale(false);
    zoom.disabled = true;
    error.hidden = true;
    picture.hidden = true;
    stage.setAttribute('aria-busy', 'true');
    picture.src = source.dataset.full || source.srcset.split(',').pop().trim().split(/\s/)[0] || source.src;
  }
  picture.onload = () => {
    stage.removeAttribute('aria-busy');
    zoom.disabled = false;
    picture.hidden = false;
    if (!reduce) picture.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 230, easing: 'cubic-bezier(.23,1,.32,1)' });
  };
  picture.onerror = () => {
    const fallback = photos[position].currentSrc || photos[position].src;
    if (fallback !== picture.src) { picture.src = fallback; return; }
    stage.removeAttribute('aria-busy');
    error.hidden = false;
  };
  photos.forEach((photo, i) => {
    const link = photo.closest('.ix-a');
    const button = link || document.createElement('button');
    button.setAttribute('aria-haspopup', 'dialog');
    if (!link) {
      button.type = 'button';
      button.className = 'viewer-open';
      button.setAttribute('aria-label', 'Открыть снимок. ' + photo.alt);
      button.innerHTML = `<span>${icon('M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6')}</span>`;
      photo.after(button);
    }
    button.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      trigger = button;
      if (innerWidth > root.clientWidth) root.classList.add('viewer-gutter');
      resume = !lenis?.isStopped;
      if (resume) lenis?.stop();
      root.classList.add('viewer-active');
      show(i);
      modal.showModal();
    };
  });
  modal.onclose = () => {
    root.classList.remove('viewer-active', 'viewer-gutter');
    if (resume) lenis?.start();
    trigger.focus({ preventScroll: true });
    drag = touch = null;
  };
  find('.viewer-close').onclick = () => modal.close();
  find('.viewer-prev').onclick = () => show(position - 1);
  find('.viewer-next').onclick = () => show(position + 1);
  modal.onkeydown = e => {
    if (single || stage.classList.contains('is-zoom') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      show(position + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  };
  zoom.onclick = () => scale(!stage.classList.contains('is-zoom'));
  stage.onclick = e => {
    if (drag?.moved) { drag = null; return; }
    if (e.target === picture) scale(!stage.classList.contains('is-zoom'), e);
    else if (e.target === stage) modal.close();
  };
  // Увеличенный снимок на телефоне прокручивается нативно, мышью его можно перетаскивать.
  picture.onpointerdown = e => {
    drag = null;
    if (e.pointerType !== 'mouse' || e.button !== 0 || !stage.classList.contains('is-zoom')) return;
    picture.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
  };
  picture.onpointermove = e => {
    if (!drag || !picture.hasPointerCapture(e.pointerId)) return;
    const dx = drag.x - e.clientX, dy = drag.y - e.clientY;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true;
    stage.scrollTo(drag.left + dx, drag.top + dy);
  };
  stage.ontouchstart = e => {
    touch = !single && !stage.classList.contains('is-zoom') && e.touches.length === 1 ? e.touches[0] : null;
  };
  stage.ontouchend = e => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.clientX, dy = e.changedTouches[0].clientY - touch.clientY;
    touch = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.4)) {
      if (e.cancelable) e.preventDefault();
      show(position + (dx < 0 ? 1 : -1));
    }
  };
}

// Пользователь сам запускает показ. Загружать записи при открытии страницы не нужно.
if (document.querySelector('[data-film]') && window.HTMLDialogElement?.prototype.showModal) {
  const film = document.createElement('dialog');
  film.className = 'film';
  film.setAttribute('aria-labelledby', 'film-name');
  film.setAttribute('data-lenis-prevent', '');
  film.innerHTML = `
    <div class="film-head">
      <strong id="film-name"></strong>
      <button class="film-focus" type="button" hidden aria-pressed="false" aria-label="Увеличить детали">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path class="zoom-plus" d="M10 7v6"/>
        </svg>
      </button>
      <button autofocus type="button" aria-label="Закрыть видео" class="film-close">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M6 6l12 12M6 18L18 6"/>
        </svg>
      </button>
    </div>
    <video playsinline controls muted preload="none" aria-labelledby="film-name" aria-describedby="film-description"></video>
    <label class="film-pan" hidden>Область кадра
      <input type="range" min="0" max="100" step="1" value="50" aria-label="Сместить крупный план по горизонтали">
    </label>
    <div class="film-chapters" role="group" aria-label="Перейти к моменту видео"></div>
    <div class="film-browse" hidden>
      <a class="film-project"></a>
      <div class="film-paging">
        <button type="button" aria-label="Предыдущий ролик" data-skip="-1">←</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="Следующий ролик" data-skip="1">→</button>
      </div>
    </div>
    <p id="film-description"></p>
    <a class="film-file" hidden>Открыть файл MP4</a>`;
  document.body.append(film);
  const player = film.querySelector('video');
  const fallback = film.querySelector('.film-file');
  const browse = film.querySelector('.film-browse');
  const caseLink = browse.querySelector('a');
  const chapters = film.querySelector('.film-chapters');
  const focus = film.querySelector('.film-focus');
  const transcript = film.querySelector('#film-description');
  let steps = [], activeStep = -1;
  const rail = film.querySelector('.film-pan');
  const pan = rail.querySelector('input');
  let manualPan = false;
  function moveTo(percent) {
    pan.value = percent;
    player.style.objectPosition = percent + '% 50%';
  }
  pan.addEventListener('input', () => {
    manualPan = true;
    moveTo(pan.value);
  });
  const portrait = matchMedia('(max-width:760px) and (min-height:501px)');
  portrait.addEventListener('change',() => setFocus(false));
  function setFocus(on) {
    rail.hidden = !on;
    manualPan = false;
    moveTo(steps[activeStep]?.[2] ?? 50);
    player.classList.toggle('is-detail',on);
    focus.setAttribute('aria-pressed',String(on));
    focus.title = on ? 'Показать весь кадр' : 'Увеличить детали';
    focus.setAttribute('aria-label',focus.title);
  }
  focus.onclick = () => setFocus(!player.classList.contains('is-detail'));
  player.addEventListener('loadedmetadata',() => {
    focus.hidden = player.videoWidth <= 1.2 * player.videoHeight;
  });
  function markStep() {
    const n = Math.max(0,steps.findLastIndex(([sec]) => sec <= player.currentTime + 0.02));
    if (n === activeStep || !steps.length) return;
    activeStep = n;
    for (const [i, line] of [...transcript.children].entries()) line.style.visibility = i === n ? 'visible' : 'hidden';
    if (!manualPan) moveTo(steps[n][2] ?? 50);
    for (const [i,button] of [...chapters.children].entries()) {
      if (i===n) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    }
  }
  for (const e of ['timeupdate','seeking','seeked','loadedmetadata']) player.addEventListener(e,markStep);
  function cueFilm(link) {
    const key = new URL(link.href).pathname.split('/').pop().replace(/\.mp4$/,'');
    steps = moments[key] || [];
    // Stack the captions in one cell so seeking never moves the player controls.
    transcript.style.display = steps[0]?.[3] ? 'grid' : '';
    if (steps[0]?.[3]) {
      transcript.replaceChildren(...steps.map(([, , , text]) => {
        const line = document.createElement('span');
        line.style.gridArea = '1 / 1';
        line.textContent = text;
        return line;
      }));
    } else {
      transcript.textContent = link.dataset.explain;
    }
    activeStep = -1;
    setFocus(false);
    focus.hidden = true;
    chapters.hidden = steps.length===0;
    chapters.replaceChildren(...steps.map(([sec,caption]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = caption;
      button.title = caption + ' · ' + sec.toLocaleString('ru') + ' с';
      button.onclick = () => {
        manualPan = false;
        activeStep = -1;
        player.currentTime = sec;
        markStep();
        player.play().catch(() => {});
      };
      return button;
    }));
    markStep();
  }
  let opener, resumeScroll, paused, playlist, position;
  function showClip(link) {
    const name = film.querySelector('strong');
    name.textContent = link.dataset.film;
    if (link.dataset.source) {
      const byline = document.createElement('small');
      byline.textContent = link.dataset.source;
      name.append(byline);
    }
    fallback.href = link.href;
    fallback.hidden = true;
    const entry = link.closest('.reel-story, .latest-story');
    const project = entry?.querySelector('.reel-case, .latest-link') || link.parentElement.querySelector('.catalog-link');
    const label = link.dataset.project || entry?.querySelector('h3')?.textContent;
    browse.hidden = !project && playlist.length < 2;
    caseLink.hidden = !project || !label;
    if (!browse.hidden) {
      caseLink.href = project?.href || '#';
      const selected = entry?.closest('.latest') ? document.getElementById(entry.getAttribute('aria-labelledby')) : null;
      caseLink.textContent = (selected?.querySelector('.pick-label')?.firstChild?.textContent || label || '') + ' ↗';
      caseLink.setAttribute('aria-label', 'Открыть кейс «' + label + '»');
      browse.querySelector('.film-paging').hidden = playlist.length < 2;
      browse.querySelector('span').textContent = (position + 1) + ' / ' + playlist.length;
    }
    const source = link.href.split('#')[0];
    player.poster = source.replace(/\.mp4$/, '.webp');
    player.src = source;
    if (link.dataset.start) player.currentTime = Number(link.dataset.start);
    cueFilm(link);
    player.play().catch(() => { /* Остаются штатные кнопки видео. */ });
  }
  film.addEventListener('keydown',e=>{
    if (playlist.length < 2 || !['ArrowLeft','ArrowRight'].includes(e.key) || e.target.matches('video,input')) return;
    e.preventDefault();
    position = (position + (e.key==='ArrowRight' ? 1 : -1) + playlist.length) % playlist.length;
    showClip(playlist[position]);
  });
  for (const button of browse.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      position = (position + Number(button.dataset.skip) + playlist.length) % playlist.length;
      showClip(playlist[position]);
    });
  }
  for (const link of document.querySelectorAll('a[data-film]')) {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      playlist = link.dataset.project
        ? Array.from(document.querySelectorAll('.catalog-list > li:not([hidden]) .catalog-film'))
        : link.closest('.latest-story') ? [...document.querySelectorAll('.latest-story [data-film]')]
        : link.closest('.c-hero') ? [...document.querySelectorAll('.c-hero [data-film]')]
        : link.closest('.reel-story') ? [...document.querySelectorAll('.reel-story [data-film]')]
        : [link];
      position = playlist.indexOf(link);
      paused = [...document.querySelectorAll('video.loop')].filter(v => !v.paused);
      paused.forEach(v => v.pause());
      resumeScroll = !lenis?.isStopped;
      if (resumeScroll) lenis?.stop();
      document.documentElement.classList.add('viewer-active');
      film.showModal();
      showClip(link);
    });
  }
  player.addEventListener('error', () => { if (film.open) fallback.hidden = false; });
  film.querySelector('.film-close').onclick = () => film.close();
  film.addEventListener('click', e => {
    if (e.target !== film) return;
    const rect = film.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) film.close();
  });
  film.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    setFocus(false);
    steps = [];
    chapters.replaceChildren();
    player.load();
    // Пока возвращаем фокус, превью главы должно оставаться на паузе.
    opener.focus({preventScroll:true});
    document.documentElement.classList.remove('viewer-active');
    if (resumeScroll) lenis?.start();
    if (!reduce && !document.hidden) paused.forEach(v => v.play().catch(() => {}));
  });
  window.addEventListener('pagehide', () => { if (film.open) film.close(); });
}

// A single decoder follows the active preview. Each still is a full
// frame of the corresponding chapter and stays visible until seeking finishes.
function previewChapters(links) {
  if (!links.length || !window.IntersectionObserver || navigator.connection?.saveData) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(hover: none)');
  const video = document.createElement('video');
  video.muted = video.playsInline = true;
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  let active;
  const played = new WeakSet();
  function stop() {
    active = null;
    video.pause();
    video.remove();
  }
  function preview(link) {
    if (active === link || still.matches || document.hidden || document.documentElement.classList.contains('viewer-active') || document.querySelector('dialog[open]')) return;
    stop();
    active = link;
    const url = link.href.split('#')[0];
    if (video.src !== url) video.src = url;
    video.currentTime = Number(link.dataset.start) + 0.13;
    video.play().catch(() => { if (active === link && video.paused) stop(); });
  }
  function sync() {
    if (!active || video.seeking || video.paused) return;
    const { start, end } = active.dataset;
    if (video.currentTime >= Number(end) - .42) return stop();
    if (video.currentTime >= Number(start) && !video.parentNode) active.querySelector('.episode').append(video);
  }
  video.onseeked = video.onplaying = video.ontimeupdate = sync;
  video.onerror = video.onended = stop;
  const io = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const link = entry.target;
      if (active === link && entry.intersectionRatio < .25) stop();
      if (touch.matches && entry.intersectionRatio >= .68 && !played.has(link)) {
        played.add(link);
        preview(link);
      }
    }
  }, { threshold: [.25,.68] });
  for (const link of links) {
    io.observe(link);
    link.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') preview(link); });
    link.addEventListener('focus', () => { if (link.matches(':focus-visible')) preview(link); });
    for (const event of ['pointerleave', 'blur']) {
      link.addEventListener(event, () => { if (active === link) stop(); });
    }
  }
  document.addEventListener('click', stop, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && active) stop(); });
  document.addEventListener('visibilitychange', stop);
  window.addEventListener('pagehide', stop);
  still.addEventListener('change', stop);
}
previewChapters(document.querySelectorAll('.module-art[data-start]'));
