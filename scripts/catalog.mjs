// Короткие подписи и постоянные адреса фильтров. Состав и порядок групп заданы в content/index.json.
const labels = new Map([
  ['Сайты, сервисы и продвижение', ['sites', 'Сайты и сервисы']],
  ['Конструкторы и визуализаторы', ['builders', 'Конструкторы']],
  ['AI-ассистенты и боты', ['ai', 'AI и боты']],
  ['Приложения для Android и Windows', ['apps', 'Приложения']],
  ['Аудит', ['audit', 'Аудит']],
  ['Редактура и проверка фактов', ['editing', 'Редактура']],
]);

export function catalog(cases, index, esc) {
  const groups = new Map(index.groups.map(group => {
    if (!labels.has(group)) throw new Error(`Добавьте фильтр для группы «${group}»`);
    return [group, labels.get(group)];
  }));
  const filters = [['all', 'Все'], ...groups.values()].map(([key, title]) =>
    `<button type="button" id="${key}" data-filter="${key}" aria-controls="catalog-list" aria-pressed="${key === 'all'}">${title}</button>`
  ).join('\n      ');

  const entries = [
    ...cases.map(({ slug, cover, row }) => ({ href: `./${slug}/`, cover, row })),
    ...index.items.map(row => ({ href: `../${row.href}`, cover: row.shot, row, photo: true })),
  ];
  if (new Set(entries.map(entry => entry.href)).size !== entries.length) {
    throw new Error('В каталоге повторяются ссылки на работы');
  }
  const works = entries.map(({ href, cover, row, photo }, i) => {
    if (!groups.has(row.group)) throw new Error(`Неизвестная группа работы «${row.t}»`);
    const [category] = groups.get(row.group);
    const { img, w, h, widths = [800, w] } = cover;
    const src = width => `../assets/img/${img}-${width}.webp`;
    const srcset = widths.map(width => `${src(width)} ${width}w`).join(', ');
    const did = row.did[0].toUpperCase() + row.did.slice(1).replace(/\.$/, '') + '.';
    const viewer = photo
      ? ` class="ix-th" data-full="${esc(href)}" data-description="${esc(row.t + '. ' + did)}"`
      : '';
    const icon = photo ? 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6' : 'M5 19 19 5M6 5h13v13';
    const fit = h > w ? ' is-tall' : w / h > 1.8 ? ' is-wide' : '';
    return `<li data-category="${category}">
        <a class="catalog-link${photo ? ' ix-a' : ''}" href="${esc(href)}">
          <div class="catalog-cover${fit}${cover.center ? ' is-center' : ''}">
            <img${viewer} src="${esc(src(widths[0]))}" srcset="${esc(srcset)}"
              sizes="(min-width: 1320px) 600px, (min-width: 700px) 45vw, 92vw"
              width="${w}" height="${h}" alt="" ${i < 2 ? 'loading="eager"' : 'loading="lazy"'} decoding="async">
          </div>
          <h2>${esc(row.t)}<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icon}"/></svg></h2>
          <p>${esc(did)}</p>
        </a>
      </li>`;
  }).join('\n      ');
  return `<section class="catalog wrap" data-catalog aria-labelledby="catalog-title">
    <h1 id="catalog-title">Все работы</h1>
    <div class="catalog-filters" role="group" aria-label="Фильтр по задаче" hidden>
      ${filters}
    </div>
    <ul class="catalog-list" id="catalog-list">
      ${works}
    </ul>
  </section>`;
}
