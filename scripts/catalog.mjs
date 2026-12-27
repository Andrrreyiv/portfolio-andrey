import { hasExample } from './examples.mjs';

// Одну работу можно открыть по разным задачам. В каждой подборке свой порядок.
export function catalog(cases, index, esc) {
  const available = new Map(cases.map(c => [c.slug, c]));
  const unique = ids => new Set(ids).size === ids.length;
  if (available.size !== cases.length || !unique(index.listed)) throw new Error('В каталоге повторяются ссылки на работы');
  const directions = index.directions;
  if (!unique(directions.map(d => d.id)) || directions.some(d =>
    !d.works.length || !unique(d.works) || d.works.some(slug => !index.listed.includes(slug)))) {
    throw new Error('Проверьте состав направлений каталога');
  }
  cases = index.listed.map(slug => {
    const item = available.get(slug);
    if (!item || item.unlisted || item.nda || !directions.some(d => d.works.includes(slug))) throw new Error('Не найдена работа или её направление: '+slug);
    return item;
  });
  const groups = directions.map(d=>[d.id, d.label, d.works.join(' ')]);
  const grid = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 16 16" fill="currentColor"><path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z"/></svg>';
  const filters = [['all', grid + 'Работы'], ...groups].map(([key, title, order]) =>
    `<button type="button" id="${key}" data-filter="${key}" data-order="${order || ''}" aria-controls="catalog-list" aria-pressed="${key === 'all'}">${title}</button>`
  ).join('\n      ');

  // Платформы ищем только по данным об инструментах конкретной работы.
  const technologies = [
    ['wordpress','WordPress'],['tilda','Tilda'],['woocommerce','WooCommerce'],['amocrm','amoCRM'],
    ['bitrix24','Битрикс24'],['seo','SEO'],['metrica','Яндекс Метрика'],['telegram','Telegram'],
    ['android','Android'],['windows','Windows'],['python','Python'],['opencv','OpenCV'],['sqlite','SQLite'],['js','JavaScript'],['php','PHP'],['node','Node.js'],
    ['postgres','PostgreSQL'],['yandexgpt','YandexGPT']
  ];
  const bySlug = new Map(cases.map(c=>{
    const tools = [c.row.stack, ...c.meta.filter(([key])=>['Стек','Инструменты'].includes(key)).map(([,value])=>value)];
    const tags = technologies.filter(([,label])=>tools.some(t=>t.includes(label))).map(([id])=>'tech-'+id);
    return [c.row, tags];
  }));
  const options = technologies.map(([id,label])=>{
    const count = [...bySlug.values()].filter(tags=>tags.includes('tech-'+id)).length;
    return count ? `<option value="tech-${id}">${label} (${count})</option>` : '';
  }).join('');
  const entries = [
    ...cases.map(({ slug, cover, row, clips }) => ({ slug, href: `./${slug}/`, cover, row, film: clips?.[0] })),
    ...index.items.map(row => ({ href: `../${row.href}`, cover: row.shot, row, photo: true })),
  ];
  if (new Set(entries.map(entry => entry.href)).size !== entries.length) {
    throw new Error('В каталоге повторяются ссылки на работы');
  }
  const works = entries.map(({ slug, href, cover, row, photo, film }, i) => {
    const category = directions.filter(d=>d.works.includes(slug)).map(d=>d.id).join(' ');
    const chapter = index.collections[slug];
    const label = chapter ? '<li class="catalog-chapter" role="presentation"><h2>'+esc(chapter)+'</h2></li>':'';
    const demo = film || hasExample(slug) || slug === 'ux-audit';
    const stage = ({'sales-assistant':'Пилот',lookup:'Прототип',estimate:'Прототип',inventory:'Тестовые данные','field-report':'Тестовая сборка'})[slug];

    const { img, w, h, widths = [800, w] } = cover;
    const src = width => `../assets/img/${img}-${width}.webp`;
    const srcset = widths.map(width => `${src(width)} ${width}w`).join(', ');
    const did = row.did[0].toUpperCase() + row.did.slice(1).replace(/\.$/, '') + '.';
    const viewer = photo
      ? ` class="ix-th" data-full="${esc(href)}" data-description="${esc(row.t + '. ' + did)}"`
      : '';
    const icon = photo ? 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6' : 'M5 19 19 5M6 5h13v13';
    const fit = h > w ? ' is-tall' : w / h > 1.8 ? ' is-wide' : '';
    return `${label}<li data-category="${category}" data-tech="${(bySlug.get(row) || []).join(' ')}" data-work="${slug}" data-glyph="${esc(row.glyph || 'ab')}">
        <a class="catalog-link${photo ? ' ix-a' : ''}" href="${esc(href)}">
          <div class="catalog-cover${fit}${cover.center ? ' is-center' : ''}">
            <img${viewer} src="${esc(src(widths[0]))}" srcset="${esc(srcset)}"
              sizes="(min-width: 1320px) 600px, (min-width: 700px) 45vw, 92vw"
              width="${w}" height="${h}" alt="" ${i < 2 ? 'loading="eager"' : 'loading="lazy"'} decoding="async">
          </div>
          <h2>${esc(row.t)}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg></h2>
          <p>${esc(did)}</p>
        </a>
        <div class="project-tools">${stage ? '<strong>'+stage+' · </strong>' : ''}${esc(row.stack)}</div>${film ? `
        <a class="catalog-film" href="../assets/video/${esc(film.name)}.mp4" data-film="${esc(film.title)}"
           data-project="${esc(row.t)}" data-explain="${esc(film.description)}"${film.source ? ' data-source="'+esc(film.source)+'"' : ''}
           aria-label="Смотреть видео. ${esc(row.t)}${film.source ? ', '+esc(film.source) : ''}, ${film.seconds} с">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 3q0-2 2-1l9 5q1.6 1 0 2l-9 5q-2 1-2-1Z"/></svg>
          <span>${film.seconds} с</span>
        </a>` : ''}${demo ? `
        <a class="catalog-try" href="${esc(href)}#example" aria-label="Попробовать интерактивный пример. ${esc(row.t)}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7l13 6-5 1-1 6zM8 1v2M1 8h2m0-5 1.5 1.5m7-1 1-1m-9 9-1 1"/></svg>
          Попробовать
        </a>` : ''}
      </li>`;
  }).join('\n      ');
  return `<section class="catalog wrap" data-catalog aria-labelledby="catalog-title">
    <div class="catalog-head">
      <h1 id="catalog-title">Кейсы</h1>
      <div class="catalog-tools" hidden>
        <label class="technology">
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg>
          <select aria-label="Выбрать проекты по технологии" aria-controls="catalog-list">
            <option value="all">Все технологии</option>${options}
          </select>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 6 5 5 5-5"/></svg>
        </label>
        <span role="status" aria-atomic="true"></span>
      </div>
      <canvas class="catalog-art" aria-hidden="true" data-shape="ab" width="230" height="125" hidden></canvas>
    </div>
    <p class="work-selection">В подборке только часть моих работ. Нужны другие примеры? <a href="../#contact">Напишите мне</a>.</p>
    <div class="catalog-filters" role="group" aria-label="Фильтр по задаче" hidden>
      ${filters}
    </div>
    <ul class="catalog-list is-default" id="catalog-list">
      ${works}
    </ul>
    <div class="catalog-return" hidden>
      <button type="button" class="btn btn-line" aria-controls="catalog-list">
        Сбросить фильтр
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
      </button>
    </div>
  </section>`;
}
