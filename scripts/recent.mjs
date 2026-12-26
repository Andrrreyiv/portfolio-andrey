export function recentWork(cases, index, image, esc) {
  const featured = index.recent.map(slug => cases.find(c => c.slug === slug));
  if (new Set(featured).size !== featured.length || featured.some(c => !c?.recent || c.nda)) {
    throw new Error('Проверьте порядок, доступность и тексты свежих работ');
  }
  const tabs = featured.map(({slug, recent: r}) => `
      <a class="pick" href="cases/${slug}/" id="pick-${slug}" aria-controls="story-${slug}">
        <span>${esc(r.name)}</span><small>${esc(r.tag)}</small><span class="pick-arrow" aria-hidden="true">→</span>
      </a>`).join('');
  const stories = featured.map(({slug,cover,recent:r}) => `
      <article class="latest-story" id="story-${slug}" aria-labelledby="pick-${slug}">
        <a class="latest-link" href="cases/${slug}/">
          <div class="latest-shot">${image(cover,'','(min-width: 1200px) 705px, (min-width: 900px) 56vw, 94vw')}</div>
          <div class="latest-heading"><h3>${esc(r.title)}</h3><span>Смотреть кейс <b aria-hidden="true">↗</b></span></div>
        </a>
        <p>${esc(r.summary)}</p>
      </article>`).join('');
  return `    <div class="latest" data-recent>
      <div class="latest-head">
        <h2 id="latest-h">Свежие <em>работы</em></h2>
        <a class="latest-all" href="#catalog">Все работы <span aria-hidden="true">↓</span></a>
      </div>
      <div class="latest-body">
        <div class="choices" aria-label="Свежие работы">${tabs}
        </div>
        <div class="latest-window">${stories}
        </div>
      </div>
    </div>`;
}
