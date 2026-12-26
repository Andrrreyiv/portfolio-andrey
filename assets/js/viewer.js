// Снимки внутри кейса. Кадр и его исходное изображение остаются на месте:
// их появлением по-прежнему управляют core.js и case.js.
import { lenis, reduce } from './core.js';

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
      <button autofocus type="button" aria-label="Закрыть видео">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M6 6l12 12M6 18L18 6"/>
        </svg>
      </button>
    </div>
    <video playsinline controls muted preload="none" aria-labelledby="film-name" aria-describedby="film-description"></video>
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
  let opener, resumeScroll, paused, playlist, position;
  function showClip(link) {
    film.querySelector('strong').textContent = link.dataset.film;
    film.querySelector('p').textContent = link.dataset.explain;
    fallback.href = link.href;
    fallback.hidden = true;
    browse.hidden = !link.dataset.project;
    if (!browse.hidden) {
      caseLink.href = link.parentElement.querySelector('.catalog-link').href;
      caseLink.textContent = link.dataset.project + ' ↗';
      caseLink.setAttribute('aria-label', 'Открыть кейс «' + link.dataset.project + '»');
      browse.querySelector('.film-paging').hidden = playlist.length < 2;
      browse.querySelector('span').textContent = (position + 1) + ' / ' + playlist.length;
    }
    player.poster = link.href.replace(/\.mp4$/, '.webp');
    player.src = link.href;
    player.play().catch(() => { /* Остаются штатные кнопки видео. */ });
  }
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
  film.querySelector('button').onclick = () => film.close();
  film.addEventListener('click', e => {
    if (e.target !== film) return;
    const rect = film.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) film.close();
  });
  film.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    player.load();
    document.documentElement.classList.remove('viewer-active');
    if (resumeScroll) lenis?.start();
    if (!reduce && !document.hidden) paused.forEach(v => v.play().catch(() => {}));
    opener.focus({preventScroll:true});
  });
  window.addEventListener('pagehide', () => { if (film.open) film.close(); });
}
