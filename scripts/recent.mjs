export function recentWork(cases, index, image, esc) {
  if (index.recent.length !== 6) throw new Error('Для главной нужны шесть проектов из каталога');
  const featured = index.recent.map(slug => cases.find(c => c.slug === slug));
  if (new Set(featured).size !== featured.length || featured.some(c => !c?.recent || !c.clips?.length || c.nda || c.unlisted)) {
    throw new Error('Проверьте порядок, доступность и тексты свежих работ');
  }
  const tabs = featured.map(({slug,cover,recent: r,row}) => `
      <a class="pick" href="cases/${slug}/" id="pick-${slug}" aria-controls="story-${slug}" data-glyph="${esc(row.glyph)}">
        <img class="pick-cover" width="72" height="50" loading="lazy" decoding="async" alt="" src="assets/img/${esc(cover.img)}-${cover.widths[0]}.webp">
        <span class="pick-label">${esc(r.name)}<small>${esc(r.tag)}</small></span><span class="pick-arrow" aria-hidden="true">→</span>
      </a>`).join('');
  const preview = (slug, cover) => slug === 'englishgamematters'
    ? `<div class="lesson-stage">
            <div class="lesson-browser"><img src="assets/img/egm-catalog.png" width="1315" height="897" alt="Каталог игр для учителя" loading="lazy" decoding="async"></div>
            <div class="lesson-device"><img src="assets/img/egm-speaker-390.webp" width="390" height="800" alt="На телефоне ученика задание для объяснения напарнику" loading="lazy" decoding="async"></div>
          </div>`
    : image(cover,'','(min-width: 1200px) 705px, (min-width: 900px) 56vw, 94vw');
  const stories = featured.map(({slug,cover,row,recent:r,clips:films}) => `
      <article class="latest-story" id="story-${slug}" aria-labelledby="pick-${slug}">
        <a class="latest-link" href="cases/${slug}/">
          <div class="latest-shot">${preview(slug,cover)}</div>
          <div class="latest-heading"><h3>${esc(r.title)}</h3><span>Смотреть кейс <b aria-hidden="true">↗</b></span></div>
        </a>
        <p>${esc(r.summary)}</p>
        <div class="project-tools">${esc(row.stack)}</div>${films ? `\n        ${clips({clips:films}, '', esc, true)}` : ''}
      </article>`).join('');
  return `    <div class="latest" data-recent>
      <div class="latest-head">
        <h2 id="latest-h">Кейсы</h2>
        <a class="latest-all" href="cases/">Работы <span aria-hidden="true">↗</span></a>
      </div>
      <p class="work-selection">Здесь только часть моих проектов. <a href="#contact">Опишите задачу</a>, и я подберу другие примеры.</p>
      <div class="latest-body">
        <div class="choices" aria-label="Кейсы">${tabs}
        </div>
        <div class="latest-window" aria-live="polite">
          <div class="sketch-layer" hidden>
            <canvas class="case-glyph" width="680" height="380" aria-hidden="true"></canvas>
            <button type="button" class="sketch-toggle" aria-pressed="false" aria-label="Эскизы из точек">
              <svg width="17" height="17" viewBox="0 0 17 17" fill="currentColor" aria-hidden="true">
                <path d="M1 1h3v3H1zM7 1h3v3H7zM13 1h3v3h-3zM1 7h3v3H1zM7 7h3v3H7zM13 7h3v3h-3zM1 13h3v3H1zM7 13h3v3H7zM13 13h3v3h-3z"/>
              </svg>
              <span>Эскизы</span>
            </button>
          </div>${stories}
        </div>
      </div>${index.items.length ? `
      <div class="more-examples">
        ${index.items.map(item => `<a class="ix-a" href="${esc(item.href)}">
          <img class="ix-th" data-full="${esc(item.href)}" data-description="${esc(item.t+'. '+item.did)}" src="assets/img/${esc(item.shot.img)}-800.webp" width="80" height="56" alt="" loading="lazy">
          <span>${esc(item.t)}<small>${esc(item.stack)}</small></span><b aria-hidden="true">↗</b>
        </a>`).join('')}
      </div>` : ''}
    </div>`;
}

// Обычные ссылки сохраняют доступ к видео, даже если скрипты отключены.
export function clips(c, root, esc, first = false) {
  if (!c.clips?.length) return '';
  const videos = first ? c.clips.slice(0, 1) : c.clips;
  return `<div class="watch"${first ? '' : ' id="recordings" tabindex="-1"'}>${videos.map((clip,i) => {
    const title = esc(clip.title);
    const poster = !first && i===0;
    return `<a href="${root}assets/video/${clip.name}.mp4" data-film="${title}" data-explain="${esc(clip.description)}"${clip.source ? ' data-source="'+esc(clip.source)+'"' : ''} aria-label="Смотреть видео. ${title}${clip.source ? ', '+esc(clip.source) : ''}, ${clip.seconds} с">
        ${poster ? '<span aria-hidden="true" class="watch-thumb"><img width="96" height="54" src="'+root+'assets/video/'+clip.name+'.webp" alt="">' : ''}<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 2.8c0-1 .9-1.6 1.8-1.1L14 7c.8.5.8 1.5 0 2l-9.2 5.3c-.9.5-1.8-.1-1.8-1.1Z"/></svg>${poster ? '</span>' : ''}
        ${first ? 'Видео' : clip.source ? '<b class="watch-detail">'+title+'<small>'+esc(clip.source)+'</small></b>' : title} <span>${clip.seconds} с</span>
      </a>`;
  }).join('')}</div>`;
}
